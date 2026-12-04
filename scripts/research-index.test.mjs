#!/usr/bin/env node
// Does every research run have a row in its plugin's index, and does every row point at a run?
//
//   node scripts/research-index.test.mjs
//
// Reads each plugins/<name>/research/README.md and the directories beside it. A run directory with no row, a row
// whose first link points at no directory, and a research folder with runs but no index fail. A row is a table line
// whose first cell links `<directory>/...`. Run it after adding or renaming a run. The fixtures below prove the
// check fails on each defect, so a green run on the tree means something.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Problems of one research folder, as strings; an empty list is a pass.
export function check(dir) {
  const runs = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .map((e) => e.name);
  const index = path.join(dir, "README.md");
  if (!fs.existsSync(index)) return runs.length ? [`no README.md index beside ${runs.length} run directories`] : [];
  const rows = new Set();
  for (const line of fs.readFileSync(index, "utf8").split("\n")) {
    const m = line.match(/^\|\s*\[[^\]]*\]\(([^)\s]+)\)/);
    if (!m || /^(https?:|#|\.\.)/.test(m[1])) continue;
    rows.add(m[1].split("/")[0]);
  }
  return [
    ...runs.filter((r) => !rows.has(r)).map((r) => `${r}: no row in README.md`),
    ...[...rows].filter((r) => !runs.includes(r)).map((r) => `${r}: row points at no directory`),
  ];
}

function fixture(runs, indexRows) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "research-index-"));
  for (const r of runs) fs.mkdirSync(path.join(dir, r));
  const body = indexRows.map((r) => `| [${r}](${r}/) | question | result |`).join("\n");
  fs.writeFileSync(path.join(dir, "README.md"), `# Research\n\n| Directory | Question | Result |\n|---|---|---|\n${body}\n`);
  return dir;
}

const cases = [];
const test = (name, fn) => cases.push([name, fn]);

const researchDirs = fs.readdirSync(path.join(ROOT, "plugins"), { withFileTypes: true })
  .filter((p) => p.isDirectory() && fs.existsSync(path.join(ROOT, "plugins", p.name, "research")))
  .map((p) => path.join(ROOT, "plugins", p.name, "research"));

test("at least one plugin keeps a research folder", () => assert.ok(researchDirs.length > 0));

for (const dir of researchDirs) {
  test(`${path.relative(ROOT, dir)}: every run has a row and every row a run`, () => {
    assert.deepEqual(check(dir), []);
  });
}

test("a run directory with no row fails, naming the directory", () => {
  const dir = fixture(["2026-01-01-a", "2026-01-02-b"], ["2026-01-01-a"]);
  try { assert.deepEqual(check(dir), ["2026-01-02-b: no row in README.md"]); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("a row pointing at a missing directory fails", () => {
  const dir = fixture(["2026-01-01-a"], ["2026-01-01-a", "2026-01-03-gone"]);
  try { assert.deepEqual(check(dir), ["2026-01-03-gone: row points at no directory"]); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("runs with no index fail; an empty folder passes", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "research-index-"));
  try {
    assert.deepEqual(check(dir), []);
    fs.mkdirSync(path.join(dir, "2026-01-01-a"));
    assert.equal(check(dir).length, 1);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("a link to a file inside a run counts as its row", () => {
  const dir = fixture(["2026-01-01-a"], []);
  fs.writeFileSync(path.join(dir, "README.md"), "| [2026-01-01-a](2026-01-01-a/README.md) | q | r |\n");
  try { assert.deepEqual(check(dir), []); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

let failed = 0;
for (const [name, fn] of cases) {
  try {
    fn();
    console.log(`ok    ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}\n      ${e.message}`);
  }
}
console.log(`${cases.length - failed} of ${cases.length} passed`);
process.exit(failed ? 1 : 0);
