// Verify the source addresses of a skill comparison. The reader supplies the fates and the search limits.
import { spawnSync } from "node:child_process";
import { placeOf } from "./ground.mjs";

export const SKILL_FATES = ["preserved", "moved", "changed", "lost", "unknown"];
const text = (value) => typeof value === "string" && value.trim() !== "";
const list = (value) => Array.isArray(value) && value.length > 0;
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const noCR = (line) => line.replace(/\r$/, "");

function sourceSide(files, side, revision, diff, repo) {
  const saved = new Map(), committed = new Map();
  const missing = new Set(files.filter((file) => file.status === (side === "old" ? "A" : "D")).map((file) => file.path));
  const git = (...args) => spawnSync("git", ["--no-replace-objects", "-C", repo, "cat-file", ...args],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  // A working-tree label can identify a saved diff but cannot authorize reading from the checkout.
  const hasCommit = repo && typeof revision === "string" && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(revision)
    && git("-t", revision).stdout?.trim() === "commit";
  const patchLines = (file) => {
    if (!saved.has(file)) {
      const index = new Map();
      for (const f of files.filter((f) => f.path === file)) for (const row of f.hunks.flat()) {
        const n = row[side];
        if (n === undefined) continue;
        const line = noCR(row.text);
        index.set(n, index.has(n) && index.get(n) !== line ? null : line);
      }
      saved.set(file, index);
    }
    return saved.get(file);
  };
  const commitLines = (file) => {
    if (!committed.has(file)) {
      const result = git("blob", `${revision}:${file}`);
      const content = result.status === 0 ? result.stdout : "";
      const lines = content ? content.replace(/\n$/, "").split("\n").map(noCR) : [];
      committed.set(file, lines);
    }
    return committed.get(file);
  };
  return {
    // Both are displayed: patch-only witnesses are tied to the saved bytes even for an uncommitted revision.
    label: { revision: text(revision) ? revision : null, diff },
    fault(p, quoteLines) {
      if (missing.has(p.path)) return "the file is absent on this side of the saved diff";
      const inPatch = patchLines(p.path);
      const inCommit = hasCommit ? commitLines(p.path) : null;
      for (let i = 0; i < quoteLines.length; i++) {
        const n = p.from + i, patch = inPatch.get(n), commit = inCommit?.[n - 1];
        if (inCommit && commit === undefined) return `line ${n} is absent from the trusted commit ${revision}`;
        if (patch === undefined && commit === undefined) return `line ${n} is outside this side of the saved diff; supply the trusted repository and a full commit hash, or use a saved diff with more context`;
        if ((patch !== undefined && patch !== quoteLines[i]) || (commit !== undefined && commit !== quoteLines[i]))
          return `the quote differs at line ${n} in this revision's ${patch !== undefined && patch !== quoteLines[i] ? "saved diff" : "trusted commit"}`;
      }
      return null;
    },
  };
}

export function checkSkillComparison(review, files, previous, trustedRepo) {
  const input = review.skillComparison;
  if (input === undefined) return { comparison: null, errors: [] };
  const errors = [], invalid = (error) => ({ comparison: null, errors: [error] });
  if (!object(input) || !["base", "previous"].includes(input.basis) || !list(input.routes))
    return invalid('skillComparison needs "basis" ("base" or "previous") and a nonempty "routes" list');
  const fromPrevious = input.basis === "previous";
  if (!fromPrevious && review.previous !== undefined) return invalid('skillComparison with a previous record needs basis "previous"');
  if (fromPrevious && (!previous || previous.fault)) return invalid('skillComparison basis "previous" needs a digest-checked previous record and diff');

  const before = fromPrevious
    ? sourceSide(previous.files, "new", previous.review.passport?.head, previous.review.diff.sha256, trustedRepo)
    : sourceSide(files, "old", review.passport?.base, review.diff.sha256, trustedRepo);
  const after = sourceSide(files, "new", review.passport?.head, review.diff.sha256, trustedRepo);
  const seenCurrent = new Set(), seenPrevious = new Set();
  const routeOf = (routes, n) => Number.isInteger(n) && n > 0 && Array.isArray(routes) && text(routes[n - 1]?.title) ? routes[n - 1] : null;

  const witnesses = (at, values, required, side) => {
    if (values === undefined && !required) return [];
    if (!list(values)) { errors.push(`${at}: give a nonempty list of {at, quote}`); return []; }
    return values.map((value, i) => {
      const who = `${at} ${i + 1}`, p = typeof value?.at === "string" && placeOf(value.at);
      if (!object(value) || Object.keys(value).some((key) => key !== "at" && key !== "quote") || !text(value.quote)
        || !p || value.at !== value.at.trim() || /[\\\x00-\x1f]/.test(p.path)
        || p.path.split("/").some((part) => !part || part === "." || part === "..")
        || !Number.isSafeInteger(p.from) || !Number.isSafeInteger(p.to) || p.from < 1 || p.to < p.from) {
        errors.push(`${who}: cite a repository-relative path:line or path:first-last and quote its full lines`);
        return null;
      }
      const lines = value.quote.split("\n").map(noCR);
      const fault = lines.length !== p.to - p.from + 1 ? "quote exactly the number of lines the address names" : side.fault(p, lines);
      if (fault) errors.push(`${who}: ${value.at}: ${fault}`);
      return { at: value.at, quote: lines.join("\n") };
    });
  };

  const routes = input.routes.map((entry, i) => {
    const who = `skillComparison route ${i + 1}`;
    if (!object(entry)) { errors.push(`${who}: give a route comparison object`); return null; }
    const past = fromPrevious ? routeOf(previous.review.routes, entry.previousRoute) : null;
    const now = routeOf(review.routes, entry.currentRoute);
    if (fromPrevious && !past) errors.push(`${who}: previousRoute must name a route of the previous review (from 1)`);
    if (!fromPrevious && entry.previousRoute !== undefined) errors.push(`${who}: previousRoute is for basis "previous"`);
    if ((!fromPrevious || entry.currentRoute !== undefined) && !now) errors.push(`${who}: currentRoute must name a route of this review (from 1)`);
    if (now && seenCurrent.has(entry.currentRoute)) errors.push(`${who}: currentRoute ${entry.currentRoute} already has a skill comparison`);
    if (past && seenPrevious.has(entry.previousRoute)) errors.push(`${who}: previousRoute ${entry.previousRoute} already has a skill comparison`);
    if (now) seenCurrent.add(entry.currentRoute);
    if (past) seenPrevious.add(entry.previousRoute);
    for (const field of ["reader", "limits"]) if (!text(entry[field])) errors.push(`${who}: give "${field}"`);
    if (entry.secondRead !== undefined && (!text(entry.secondRead?.by) || !text(entry.secondRead?.note)))
      errors.push(`${who}: secondRead needs "by" and "note", or is left out if no second read took place`);
    if (!list(entry.obligations)) { errors.push(`${who}: give a nonempty list of obligations`); return null; }
    const obligations = entry.obligations.map((row, j) => {
      const where = `${who} obligation ${j + 1}`;
      if (!text(row?.text) || !text(row?.reason)) errors.push(`${where}: name the obligation in "text" and explain its fate in "reason"`);
      if (!SKILL_FATES.includes(row?.fate)) errors.push(`${where}: fate is one of ${SKILL_FATES.join(", ")}`);
      if (row?.fate === "lost" && row.after !== undefined) errors.push(`${where}: a lost obligation cites the searched area, without "after"`);
      const step = row?.currentStep;
      if (step !== undefined && (!Number.isInteger(step) || step < 1 || !now?.steps?.[step - 1]))
        errors.push(`${where}: currentStep must name a step of the current route (from 1)`);
      else if (step !== undefined && row.fate !== "lost") errors.push(`${where}: currentStep is for a lost obligation`);
      return {
        text: row?.text, fate: row?.fate, reason: row?.reason, currentStep: step === undefined ? null : step - 1,
        before: witnesses(`${where} before`, row?.before, true, before),
        after: witnesses(`${where} after`, row?.after, ["preserved", "moved", "changed"].includes(row?.fate), after),
        searched: witnesses(`${where} searched`, row?.searched, row?.fate === "lost", after),
      };
    });
    return { previousTitle: past?.title ?? null, currentTitle: now?.title ?? null,
      previousRoute: past ? entry.previousRoute - 1 : null, currentRoute: now ? entry.currentRoute - 1 : null,
      reader: entry.reader, limits: entry.limits,
      secondRead: entry.secondRead ? { by: entry.secondRead.by, note: entry.secondRead.note } : null, obligations };
  });
  return { comparison: errors.length ? null : { before: before.label, after: after.label, routes }, errors };
}
