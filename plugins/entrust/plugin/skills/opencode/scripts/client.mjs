import { setTimeout as delay } from "node:timers/promises";
import { modelKey, SERVER_USER } from "./config.mjs";

// No route of the V2 server says that a location's model catalogue is final: the plugin-activation wait of
// 2.1.2 (up to 5 s, then HTTP 503), the plugin inventory and the `plugin.updated` event cover plugins only, and a
// refreshed or late-registering catalogue changes without a signal. What is measured
// (research/2026-12-03-opencode-catalogue/README.md, Linux x64, no credentials):
//   2.4.x answers the first read with `[]` in about 0.1 s (once it blocked 1.2 s) and the models arrive 0.6 to 0.74 s
//   after that first answer; in twelve cold runs every list stopped changing within 0.92 s of the first answer;
//   2.1.2 blocks the first read until plugins have activated (a 3 s plugin: 3.6 s) and answers 503 after about 5 s;
//   a variant can appear about 3.75 s after its model with no event.
// So a read waits for a window that opens when the first response arrives, and the listing helper takes the list
// that has held for SETTLE_MS, giving up at the cap. The first request keeps the client's own timeout.
export const CATALOGUE = {
  capMs: 5000, // the window after the first response
  pollMs: 250, // between re-reads
  settleMs: 1500, // how long a non-empty list (and plugin inventory) must stay unchanged
};

// The catalogue newest release first, then provider ID, then model ID, each by code unit (no locale or numeric
// collation). `time.released` is OpenCode's release date; a model without a finite one (OpenCode writes 0 for an
// unknown date) sorts as 0, after the dated models, and among those by ID.
export function newestFirst(models) {
  const released = (m) => (Number.isFinite(m.time?.released) ? m.time.released : 0);
  const order = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  return [...models].sort((a, b) => released(b) - released(a) || order(a.providerID, b.providerID) || order(a.id, b.id));
}

export class ApiError extends Error {
  constructor(message, status = null) { super(message); this.status = status; }
}

// A route read against a directory's configuration: the model catalogue, the default and the configuration
// itself answer for the server's own directory unless asked for another.
const located = (route, cwd) => (cwd ? `${route}?location[directory]=${encodeURIComponent(cwd)}` : route);

export class Client {
  constructor({ config, timeoutMs = 20000 }) {
    this.config = config; this.timeoutMs = timeoutMs;
  }
  headers() {
    return { "Content-Type": "application/json", ...(this.config.password ? {
      Authorization: `Basic ${Buffer.from(`${SERVER_USER}:${this.config.password}`).toString("base64")}`,
    } : {}) };
  }
  // V2 wraps most operation results as { "data": ... }; `unwrap` returns the inner value,
  // falling back to the whole body for the routes that answer in the clear (/api/info, interrupt).
  async call(method, route, body, { timeoutMs = this.timeoutMs, expectedStatus = null, unwrap = false, signal } = {}) {
    const timeout = AbortSignal.timeout(timeoutMs);
    const diagnosticRoute = route.split("?")[0];
    let r;
    try {
      r = await fetch(new URL(this.config.url + route), { method, headers: this.headers(),
        ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: signal ? AbortSignal.any([signal, timeout]) : timeout, redirect: "error" });
    } catch (e) { throw new ApiError(`${method} ${diagnosticRoute}: transport outcome unknown (${e.name})`); }
    if (r.ok && expectedStatus !== null && r.status !== expectedStatus) {
      await r.body?.cancel();
      throw new ApiError(`${method} ${diagnosticRoute}: unexpected success status ${r.status}; outcome unknown`);
    }
    const size = Number(r.headers.get("content-length"));
    if (size > 32 * 1024 * 1024) { await r.body?.cancel(); throw new ApiError(`${diagnosticRoute}: response exceeds 32 MiB`); }
    const raw = await r.text();
    if (Buffer.byteLength(raw) > 32 * 1024 * 1024) throw new ApiError(`${diagnosticRoute}: response exceeds 32 MiB`);
    if (!r.ok) throw new ApiError(`${method} ${diagnosticRoute}: HTTP ${r.status}`, r.status);
    if (!raw) return null;
    let parsed;
    try { parsed = JSON.parse(raw); } catch { throw new ApiError(`${diagnosticRoute}: response is not JSON`, r.status); }
    if (unwrap && parsed && typeof parsed === "object" && "data" in parsed) return parsed.data ?? null;
    return parsed;
  }
  async probe() {
    const info = await this.call("GET", "/api/info");
    if (typeof info?.version !== "string" || typeof info?.pid !== "number")
      throw new ApiError("endpoint is not a healthy OpenCode V2 server");
    const doc = await this.call("GET", "/openapi.json");
    const paths = doc?.paths ?? {};
    return { url: this.config.url, version: info.version, paths };
  }
  // The models a directory's configuration leaves enabled. A provider that is disabled, denied by a policy or
  // not connected is not in the catalogue at all.
  async models(cwd, { signal } = {}) {
    const models = await this.call("GET", located("/api/model", cwd), undefined, { unwrap: true, signal });
    if (!Array.isArray(models)) throw new ApiError("/api/model: expected a model array");
    return models.filter((m) => m?.enabled === true && typeof m.providerID === "string" && typeof m.id === "string");
  }
  // The location's plugin inventory: "empty" until its plugins have activated, "ready" once it lists some, and
  // "none" where the route does not exist or answers in a shape that cannot say.
  async pluginInventory(cwd, { signal } = {}) {
    try {
      const inventory = await this.call("GET", located("/api/plugin", cwd), undefined, { unwrap: true, signal });
      return !Array.isArray(inventory) ? "none" : inventory.length ? "ready" : "empty";
    } catch (e) {
      if (e.status === 404) return "none";
      if (signal?.aborted) throw e;
      return "empty";
    }
  }
  // The catalogue as a window of reads sees it: the first read keeps the client's request timeout, the window
  // opens when the first response arrives (an HTTP 503 included), and the list is re-read every `pollMs`. The plugin
  // inventory only ever becomes ready (it lists plugins once the location has activated), so it is read until it is
  // not empty, or its route is absent, and not again. A list is settled when it is not empty, the inventory is ready
  // and its models and variants, in order, have held for `settleMs` since the later of its last change and the moment
  // the inventory became ready. `models` and `settled` describe the same snapshot: a window that ends in the
  // inventory read returns the new list as not settled, and one that ends in a catalogue read returns the last
  // list with its own settled. `order` puts each read in the order the caller will print before it is compared and
  // returned. `untilCap` keeps reading to the cap, for the full-catalogue listing. HTTP 503 is retried; any other
  // error, and the caller's `signal`, end the listing at once.
  async listModels(cwd, { signal, capMs = CATALOGUE.capMs, pollMs = CATALOGUE.pollMs, settleMs = CATALOGUE.settleMs, untilCap = false, order = (models) => models } = {}) {
    let deadline = null, readSignal = signal, models = null, unavailable = null;
    let signature = null, changedAt = 0, readyAt = null, settled = false;
    const open = () => {
      if (deadline) return;
      deadline = AbortSignal.timeout(capMs);
      readSignal = signal ? AbortSignal.any([signal, deadline]) : deadline;
    };
    for (;;) {
      try {
        const list = order(await this.models(cwd, { signal: readSignal }));
        open();
        models = list; settled = false;
        if (readyAt === null && (await this.pluginInventory(cwd, { signal: readSignal })) !== "empty") readyAt = performance.now();
        const now = performance.now();
        // What the caller sees is what is compared: the list in `order`, with every field status prints, so a change
        // of the first model, its identity or its variants unsettles it, and a change of order the caller never sees does not.
        const seen = list.map((m) => JSON.stringify([m.providerID, m.id, m.modelID, m.family ?? null, m.name ?? null, (m.variants ?? []).map((v) => v?.id)])).join("\n");
        if (seen !== signature) { signature = seen; changedAt = now; }
        settled = list.length > 0 && readyAt !== null && now - Math.max(changedAt, readyAt) >= settleMs;
        if (settled && !untilCap) break;
      } catch (e) {
        if (signal?.aborted) throw e;
        if (deadline?.aborted) break;
        if (e.status !== 503) throw e;
        unavailable = e;
        open();
      }
      try { await delay(pollMs, undefined, { signal: readSignal }); }
      catch (e) { if (signal?.aborted) throw e; break; }
    }
    if (models === null) throw unavailable;
    return { models, settled };
  }
  // Use catalogue id: aliases can share an upstream modelID and have different variants. The window opens at the
  // first response; a model, and its variant when one is asked for, must appear together inside it.
  async model(ref, cwd, { variant = null, signal, waitMs = CATALOGUE.capMs, pollMs = CATALOGUE.pollMs } = {}) {
    let deadline = null, readSignal = signal, model = null, unavailable = null, answered = false;
    const open = () => {
      if (deadline) return;
      deadline = AbortSignal.timeout(waitMs);
      readSignal = signal ? AbortSignal.any([signal, deadline]) : deadline;
    };
    for (;;) {
      try {
        const catalogue = await this.models(cwd, { signal: readSignal });
        open();
        answered = true;
        model = catalogue.find((m) => m.providerID === ref.providerID && m.id === ref.modelID);
        if (model) {
          const variants = (model.variants ?? []).map((v) => v?.id).filter(Boolean);
          if (variant === null || variants.includes(variant)) return { ...ref, variants };
        }
      } catch (e) {
        if (signal?.aborted) throw e;
        if (deadline?.aborted) break;
        if (e.status !== 503) throw e;
        unavailable = e;
        open();
      }
      try { await delay(pollMs, undefined, { signal: readSignal }); }
      catch (e) { if (signal?.aborted) throw e; break; }
    }
    if (!answered) throw unavailable;
    const key = modelKey(ref), seconds = waitMs / 1000;
    const reason = model ? `variant ${variant} was not advertised for ${key}` : `model ${key} did not appear`;
    throw new ApiError(`${reason} within ${seconds} seconds; no substitute selected`);
  }
  // The model the effective configuration names, or null when no document sets one. OpenCode reads the last
  // `document` entry of /api/config that has a `model`, as a string `provider/model` (a `#variant` after it is
  // dropped: the configured variant is not inherited, as OpenCode's own default does not) or as an object
  // `{ providerID, model }`. /api/model/default is never asked: it names the server's fallback when the configured
  // model is not loaded (a cold 2.4.x server answers null, then another provider's model), and the caller waits for
  // this exact model through `model()`.
  async defaultModel(cwd, { signal } = {}) {
    const docs = await this.call("GET", located("/api/config", cwd), undefined, { signal });
    if (!Array.isArray(docs)) throw new ApiError("/api/config: expected a configuration array");
    const configured = docs.findLast((d) => d?.type === "document" && d.info?.model)?.info.model;
    if (configured === undefined) return null;
    if (typeof configured === "string") {
      const hash = configured.indexOf("#"), value = hash === -1 ? configured : configured.slice(0, hash), slash = value.indexOf("/");
      if (slash > 0 && slash < value.length - 1) return { providerID: value.slice(0, slash), modelID: value.slice(slash + 1) };
    } else if (typeof configured?.providerID === "string" && typeof (configured.model ?? configured.modelID) === "string")
      return { providerID: configured.providerID, modelID: configured.model ?? configured.modelID };
    throw new ApiError("/api/config: the configured model is not provider/model or { providerID, model }");
  }
}
