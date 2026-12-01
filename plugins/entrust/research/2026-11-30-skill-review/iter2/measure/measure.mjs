#!/usr/bin/env node
// The measure of a review version on the frozen material, parts M2-M4 (design-v1.md, "The measure").
// Usage: node measure.mjs <dir with review.json, review.diff, ground.json> <repo> <head>
// Reads only; prints JSON. M1 is counted by hand from the field list in design-v1.md.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
const [dir, repo, head] = process.argv.slice(2);
const R = JSON.parse(fs.readFileSync(path.join(dir, "review.json"), "utf8"));
const G = fs.existsSync(path.join(dir, "ground.json")) ? JSON.parse(fs.readFileSync(path.join(dir, "ground.json"), "utf8")) : {};
const git = (...a) => spawnSync("git", ["-C", repo, ...a], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout;
const isPage = (p) => /\.(md|mdx|rst|txt)$/.test(p);
// M2: steps of routes at a block of a page file, and those among them with confirmedBy; the same for code steps.
const steps = R.routes.flatMap((r) => r.steps.map((s) => ({ s, p: s.block ? R.blocks[s.block - 1].path : String(s.at).replace(/:\d+(-\d+)?$/, "") })));
const page = steps.filter((x) => isPage(x.p)), code = steps.filter((x) => !isPage(x.p));
const M2 = { pageSteps: page.length, pageConfirmed: page.filter((x) => x.s.confirmedBy).length, codeSteps: code.length, codeConfirmed: code.filter((x) => x.s.confirmedBy).length,
  stepsWithActor: steps.filter((x) => x.s.actor !== undefined).length, routesWithLinks: R.routes.filter((r) => r.links).length };
// M3: places outside the diff's files that cite path:line of a diff file (the reference search), those past the end,
// those ground.json lists, and the record's own places (any "at") that fall in a citing file.
const files = [...new Set(R.blocks.map((b) => b.path))];
const tails = files.map((f) => f.split("/").slice(-2).join("/").replace(/\./g, "\\."));
const bases = files.filter((f) => !isPage(f)).map((f) => path.basename(f).replace(/\./g, "\\."));
const re = `(${[...tails, ...bases].join("|")}):[0-9]+`;
const out = git("grep", "-nIE", re, head, "--", ".", ...files.map((f) => `:!${f}`)).split("\n").filter(Boolean);
const len = Object.fromEntries(files.map((f) => [f, git("show", `${head}:${f}`).split("\n").length - 1]));
const cites = [];
for (const line of out) {
  const m = /^[^:]+:([^:]+):(\d+):(.*)$/.exec(line); if (!m) continue;
  for (const c of m[3].matchAll(new RegExp(re, "g"))) {
    const [, p] = c, n = +c[0].split(":").pop(), f = files.find((x) => x.endsWith("/" + p) || x === p);
    if (f) cites.push({ at: `${m[1]}:${m[2]}`, file: m[1], cites: `${f}:${n}`, beyond: n > len[f] });
  }
}
const citing = new Set(cites.map((c) => c.file));
const ats = []; (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") { if (typeof x.at === "string") ats.push(x.at); Object.values(x).forEach(walk); } })(R);
const M3 = { citations: cites.length, citingFiles: citing.size, pastEnd: cites.filter((c) => c.beyond).length,
  byFile: Object.entries(cites.reduce((a, c) => { const k = c.file.replace(/(research\/[^/]+)\/.*/, "$1/"); a[k] = (a[k] ?? 0) + 1; return a; }, {})),
  listedByScript: Array.isArray(G.citations) ? G.citations.length : 0,
  recordPlacesInCitingFiles: ats.filter((a) => citing.has(a.replace(/:\d+(-\d+)?(\s*\(base\))?$/, ""))).length };
// M4: blocks whose line ranges scaffold did not write: (path, added) pairs absent from a fresh scaffold of the same diff.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "measure-"));
fs.copyFileSync(path.join(dir, "review.diff"), path.join(tmp, "in.diff"));
spawnSync("node", [path.join(repo, "plugins/entrust/plugin/skills/review/scripts/report.mjs"), "scaffold", path.join(tmp, "in.diff"), path.join(tmp, "review.json")]);
const S = JSON.parse(fs.readFileSync(path.join(tmp, "review.json"), "utf8")), key = (b) => `${b.path}\n${b.added ?? ""}\n${b.removed ?? ""}`, made = new Set(S.blocks.map(key));
const M4 = { scaffolded: S.blocks.length, blocks: R.blocks.length, typedByHand: R.blocks.filter((b) => !made.has(key(b))).length,
  typedByHandPages: R.blocks.filter((b) => !made.has(key(b)) && isPage(b.path)).length };
console.log(JSON.stringify({ M2, M3, M4 }, null, 1));
