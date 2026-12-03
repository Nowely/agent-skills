#!/usr/bin/env node
// OpenCode status: the models to choose from and the configured default, as a private local server answers for
// the current directory's configuration, the way each run's server does. --catalogue lists the enabled catalogue,
// newest release first: a named family is resolved there. Without it, the list is what OpenCode Desktop's store
// marks `visibility: show`, in stored order, that the catalogue still offers (the whole catalogue without a store),
// for display only. Both read the catalogue through one listing: the first read, then re-reads until the list has
// held still or the cap, so a list read before the server finished loading is not reported as the catalogue.
import { Client, newestFirst } from "./client.mjs";
import { resolveFamily } from "./family.mjs";
import { desktopModels, modelKey } from "./config.mjs";
import { startLocalServer } from "./local-server.mjs";

const args = process.argv.slice(2);
let format = "text";
let fullCatalogue = false;
let formatSet = false;
const families = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--catalogue" && !fullCatalogue) fullCatalogue = true;
  else if (args[i] === "--family" && args[i + 1]?.trim()) families.push(args[++i].trim());
  else if (args[i] === "--format" && ["text", "json"].includes(args[i + 1]) && !formatSet) { format = args[++i]; formatSet = true; }
  else usage();
}
if (families.length && !fullCatalogue) usage();
function usage() { console.error("usage: status.mjs [--format text|json] [--catalogue [--family <name>]...]"); process.exit(2); }

// `configured` as every adapter's status says it: true once a server answered, false when there is no CLI,
// and null when one could not be started or read for another reason.
async function observe(cwd) {
  let server;
  try { server = await startLocalServer({ cwd }); }
  catch (e) { return e.code === "ENOENT" ? { status: "missing", configured: false, error: e.message } : { status: "unavailable", configured: null, error: e.message }; }
  try {
    const client = new Client({ config: server.config });
    const { version } = await client.probe();
    const desktop = fullCatalogue ? {} : await desktopModels();
    // The listing is compared in the order it prints: newest first for --catalogue; Desktop's stored entries first, in
    // stored order, then the rest as the server lists them, for the plain list (the server's order without a store).
    const stored = (all) => {
      const first = [...new Set((desktop.models ?? []).map((m) => all.find((c) => c.providerID === m.providerID && c.id === m.modelID)).filter(Boolean))];
      return [...first, ...all.filter((c) => !first.includes(c))];
    };
    const listing = await client.listModels(cwd, { untilCap: fullCatalogue, order: fullCatalogue ? newestFirst : stored });
    const { settled, models: catalogue } = listing;
    const preset = await client.defaultModel(cwd);
    const offered = (m) => catalogue.find((c) => c.providerID === m.providerID && c.id === m.modelID);
    // The catalogue ID to launch with, the variants it advertises and the identity it carries, which a family is matched on.
    const entry = (c, variant = null) => {
      const variants = (c.variants ?? []).map((v) => v?.id).filter(Boolean);
      return { providerID: c.providerID, modelID: c.id, variant: variants.includes(variant) ? variant : null, variants,
        family: typeof c.family === "string" && c.family ? c.family : null, name: typeof c.name === "string" ? c.name : null,
        upstreamModelID: typeof c.modelID === "string" ? c.modelID : null };
    };
    // Stored entries the settled catalogue does not offer: they cannot be launched until it does.
    const models = desktop.models
      ? { source: "desktop", note: null, list: desktop.models.filter(offered).map((m) => entry(offered(m), m.variant)),
          desktopNotOffered: desktop.models.filter((m) => !offered(m)).map(modelKey), desktopNotOfferedProvisional: !settled }
      : { source: "catalogue", note: fullCatalogue ? null : desktop.absent ?? desktop.error, list: catalogue.map((c) => entry(c)), desktopNotOffered: [], desktopNotOfferedProvisional: false };
    if (desktop.error) process.stderr.write(`entrust: ${desktop.error}; listing the whole catalogue\n`);
    return { status: "ready", configured: true, version, cli: server.config.cli, default: preset ? modelKey(preset) : null,
      catalogueCompleteness: "unknown", catalogueSettled: settled, models,
      ...(families.length ? { families: families.map((request) => resolveFamily(catalogue, request)) } : {}) };
  } catch (e) { return { status: "unavailable", configured: null, error: e.message }; }
  finally { await server.close(); }
}

const seen = await observe(process.cwd());
if (format === "json") {
  console.log(JSON.stringify({ schemaVersion: 2, adapter: "opencode", connectionMode: "local",
    checkedAt: new Date().toISOString(), ...seen, usage: { status: "unknown", scope: "route", source: "opencode-status", windows: [] } }));
} else if (seen.status !== "ready") console.log(`OPENCODE=${seen.status} (${seen.error})`);
else {
  console.log(`OPENCODE=ready version=${seen.version}`);
  console.log(`DEFAULT=${seen.default ?? "none"}`);
  console.log(`SOURCE=${seen.models.source}${seen.models.note ? ` (${seen.models.note})` : ""}`);
  if (!seen.models.list.length) console.log("MODEL=none");
  for (const m of seen.models.list)
    console.log(`MODEL=${modelKey(m)} variant=${m.variant ?? "none"} variants=${m.variants.join(",") || "none"} family=${m.family ?? "none"} name=${JSON.stringify(m.name)} upstream=${m.upstreamModelID ?? "none"}`);
  for (const key of seen.models.desktopNotOffered)
    console.log(`DESKTOP_NOT_OFFERED=${key}${seen.models.desktopNotOfferedProvisional ? " provisional=yes" : ""}`);
  for (const f of seen.families ?? [])
    console.log(`FAMILY=${JSON.stringify(f.request)} RESULT=${f.result}${f.model ? ` MODEL=${f.model}` : ""}${f.reason ? ` REASON=${f.reason}` : ""}${f.result === "ask" ? ` CANDIDATES=${f.candidates.join(",")}` : ""}`);
  console.log(`CATALOGUE_COMPLETENESS=${seen.catalogueCompleteness}`);
  console.log(`CATALOGUE_SETTLED=${seen.catalogueSettled ? "yes" : "no"}`);
  console.log(`CLI_SOURCE=${seen.cli.source}`);
  console.log(`CLI_PATH=${seen.cli.path === null ? "unknown" : JSON.stringify(seen.cli.path)}`);
}
