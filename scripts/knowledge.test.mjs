#!/usr/bin/env node
// Knowledge architecture checks: per-plugin DESIGN.md contracts, 3-gate ADR indexes/schemas,
// flat privacy-verified research notes, and index parity across the repository.
//
//   node scripts/knowledge.test.mjs

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX_DESIGN_BYTES = 32 * 1024;
const MAX_ADR_BYTES = 16 * 1024;
const MAX_RESEARCH_BYTES = 32 * 1024;

const DESIGN_HEADINGS = [
  "## Mission",
  "## Core Principles",
  "## Non-Goals",
  "## Skill Map & Boundaries",
];

const ADR_SECTIONS = [
  "## Context & Motivation",
  "## Decision",
  "## Rejected Alternatives",
  "## Evidence",
  "## Revisit When",
];

const ADR_FILE_RE = /^(\d{4})-[a-z0-9][a-z0-9-]*\.md$/;
const RESEARCH_FILE_RE = /^\d{4}-\d{2}-\d{2}-[a-z0-9][a-z0-9-]*\.md$/;
const HOME_PATH_RE = /(?:\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/)/;

const stripCode = (text) => text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "").replace(/`[^`\n]*`/g, "");

function listPluginDirs(root) {
  const pluginsDir = path.join(root, "plugins");
  if (!fs.existsSync(pluginsDir)) return [];
  return fs.readdirSync(pluginsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(pluginsDir, e.name, "plugin")))
    .map((e) => e.name)
    .sort();
}

function hasHeading(text, heading) {
  return text.split(/\r?\n/).some((line) => line.trim() === heading);
}

export function checkDesignDocs(root) {
  const problems = [];
  for (const plugin of listPluginDirs(root)) {
    const rel = `plugins/${plugin}/DESIGN.md`;
    const full = path.join(root, rel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
      problems.push(`${rel}: missing plugin design doc`);
      continue;
    }
    const text = fs.readFileSync(full, "utf8");
    const bytes = Buffer.byteLength(text, "utf8");
    if (bytes > MAX_DESIGN_BYTES) {
      problems.push(`${rel}: ${bytes} bytes exceeds ${MAX_DESIGN_BYTES}-byte limit`);
    }
    for (const heading of DESIGN_HEADINGS) {
      if (!hasHeading(text, heading)) {
        problems.push(`${rel}: missing required heading "${heading}"`);
      }
    }
    if (HOME_PATH_RE.test(text)) {
      problems.push(`${rel}: contains personal home directory path`);
    }
  }
  return problems;
}

export function checkAdrs(root) {
  const problems = [];
  const adrDirs = [
    "decisions",
    ...listPluginDirs(root).map((p) => `plugins/${p}/decisions`),
  ];

  for (const relDir of adrDirs) {
    const absDir = path.join(root, relDir);
    if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
      problems.push(`${relDir}: missing decisions/ directory`);
      continue;
    }

    const entries = fs.readdirSync(absDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    const idxPath = path.join(absDir, "README.md");
    let hasIdx = false;
    let idxText = "";
    if (!fs.existsSync(idxPath) || !fs.statSync(idxPath).isFile()) {
      problems.push(`${relDir}/README.md: missing ADR index`);
    } else {
      hasIdx = true;
      idxText = fs.readFileSync(idxPath, "utf8");
    }

    const seenIds = new Map();
    const adrFiles = new Set();

    for (const entry of entries) {
      const rel = `${relDir}/${entry.name}`;
      if (entry.isDirectory()) {
        problems.push(`${rel}: subdirectories are not allowed inside decisions/`);
        continue;
      }
      if (!entry.isFile()) {
        problems.push(`${rel}: non-file entry is not allowed inside decisions/`);
        continue;
      }
      if (entry.name === "README.md") continue;

      const m = entry.name.match(ADR_FILE_RE);
      if (!m) {
        problems.push(`${rel}: invalid ADR filename (expected NNNN-short-slug.md)`);
        continue;
      }

      const id = m[1];
      if (seenIds.has(id)) {
        problems.push(`${rel}: duplicate ADR ID ${id} (already used by ${seenIds.get(id)})`);
      } else {
        seenIds.set(id, entry.name);
      }

      adrFiles.add(entry.name);
      const full = path.join(absDir, entry.name);
      const text = fs.readFileSync(full, "utf8");
      const bytes = Buffer.byteLength(text, "utf8");
      if (bytes > MAX_ADR_BYTES) {
        problems.push(`${rel}: ${bytes} bytes exceeds ${MAX_ADR_BYTES}-byte limit`);
      }

      const lines = text.split(/\r?\n/);
      if (!lines[0]?.startsWith(`# ADR-${id}: `)) {
        problems.push(`${rel}: first heading must start with "# ADR-${id}: "`);
      }
      if (!/^- \*\*Status:\*\* (?:Accepted|Deprecated|Superseded by \[ADR-\d{4}\]\([^)]+\))[ \t]*$/m.test(text)) {
        problems.push(`${rel}: missing or invalid "- **Status:**" metadata line`);
      }
      if (!/^- \*\*Date:\*\* \d{4}-\d{2}-\d{2}[ \t]*$/m.test(text)) {
        problems.push(`${rel}: missing or invalid "- **Date:** YYYY-MM-DD" metadata line`);
      }
      if (!/^- \*\*Scope:\*\* .+/m.test(text)) {
        problems.push(`${rel}: missing "- **Scope:**" metadata line`);
      }
      if (!/^- \*\*Stands at:\*\* .+/m.test(text)) {
        problems.push(`${rel}: missing "- **Stands at:**" metadata line`);
      }
      for (const sec of ADR_SECTIONS) {
        if (!hasHeading(text, sec)) {
          problems.push(`${rel}: missing required section "${sec}"`);
        }
      }
      if (HOME_PATH_RE.test(text)) {
        problems.push(`${rel}: contains personal home directory path`);
      }
      if (hasIdx && !idxText.includes(`[ADR-${id}](${entry.name})`)) {
        problems.push(`${relDir}/README.md: missing index entry [ADR-${id}](${entry.name})`);
      }
    }

    if (hasIdx) {
      const strippedIdx = stripCode(idxText);
      for (const m of strippedIdx.matchAll(/\[[^\]]*\]\(([^)#\s]+)(?:#[^)\s]*)?\)/g)) {
        const target = m[1].replace(/^\.\//, "");
        if (/^(?:https?:|mailto:)/i.test(target) || target.includes("/")) continue;
        if (/^\d/.test(target) && !adrFiles.has(target)) {
          problems.push(`${relDir}/README.md: index link target "${target}" does not exist in ${relDir}/`);
        }
      }
    }
  }

  return problems;
}

export function checkResearchNotes(root) {
  const problems = [];
  const plugins = listPluginDirs(root);
  const dirs = plugins
    .map((p) => ({ plugin: p, relDir: `plugins/${p}/research`, absDir: path.join(root, "plugins", p, "research") }))
    .filter((d) => fs.existsSync(d.absDir));

  if (dirs.length === 0) {
    return ["no plugin keeps a research/ directory"];
  }

  for (const { relDir, absDir } of dirs) {
    const entries = fs.readdirSync(absDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    const idxPath = path.join(absDir, "README.md");
    let hasIdx = false;
    let idxText = "";
    if (!fs.existsSync(idxPath) || !fs.statSync(idxPath).isFile()) {
      problems.push(`${relDir}/README.md: missing research index`);
    } else {
      hasIdx = true;
      idxText = fs.readFileSync(idxPath, "utf8");
    }

    const noteFiles = new Set();

    for (const entry of entries) {
      const rel = `${relDir}/${entry.name}`;
      if (entry.isDirectory()) {
        problems.push(`${rel}: subdirectories are forbidden in flat research/`);
        continue;
      }
      if (!entry.isFile()) {
        problems.push(`${rel}: non-file entry is not allowed in research/`);
        continue;
      }
      if (entry.name === "README.md") continue;

      if (!RESEARCH_FILE_RE.test(entry.name)) {
        problems.push(`${rel}: invalid research note filename (expected YYYY-MM-DD-short-slug.md)`);
        continue;
      }

      noteFiles.add(entry.name);
      const full = path.join(absDir, entry.name);
      const text = fs.readFileSync(full, "utf8");
      const bytes = Buffer.byteLength(text, "utf8");
      if (bytes > MAX_RESEARCH_BYTES) {
        problems.push(`${rel}: ${bytes} bytes exceeds ${MAX_RESEARCH_BYTES}-byte limit`);
      }
      if (HOME_PATH_RE.test(text)) {
        problems.push(`${rel}: contains personal home directory path`);
      }
      if (hasIdx) {
        const cleanIdx = stripCode(idxText);
        const linked = cleanIdx.includes(`(${entry.name})`) || cleanIdx.includes(`./${entry.name})`);
        if (!linked) {
          problems.push(`${relDir}/README.md: missing index link for ${entry.name}`);
        }
      }
    }

    if (hasIdx) {
      const strippedIdx = stripCode(idxText);
      for (const m of strippedIdx.matchAll(/\[[^\]]*\]\(([^)#\s]+)(?:#[^)\s]*)?\)/g)) {
        const target = m[1].replace(/^\.\//, "");
        if (/^(?:https?:|mailto:)/i.test(target) || target.includes("/")) continue;
        if (target !== "README.md" && !noteFiles.has(target)) {
          problems.push(`${relDir}/README.md: index link target "${target}" does not exist in ${relDir}/`);
        }
      }
    }
  }

  return problems;
}

// ------------------------------------------------------------------ unit fixtures

function write(root, rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function makeFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "knowledge-test-"));
  write(root, "plugins/demo/plugin/.claude-plugin/plugin.json", JSON.stringify({ name: "demo", version: "1.0.0" }));
  write(
    root,
    "plugins/demo/DESIGN.md",
    "# demo — Design\n\n## Mission\n\nServe demo.\n\n## Core Principles\n\n1. Simple.\n\n## Non-Goals\n\n- None.\n\n## Skill Map & Boundaries\n\n| Skill | Role |\n| --- | --- |\n",
  );
  const validAdr = (id, title) => [
    `# ADR-${id}: ${title}`,
    "",
    "- **Status:** Accepted",
    "- **Date:** 2026-12-10",
    "- **Scope:** demo",
    "- **Stands at:** AGENTS.md",
    "",
    "## Context & Motivation",
    "",
    "Context.",
    "",
    "## Decision",
    "",
    "Decision.",
    "",
    "## Rejected Alternatives",
    "",
    "- Other.",
    "",
    "## Evidence",
    "",
    "- Data.",
    "",
    "## Revisit When",
    "",
    "Later.",
    "",
  ].join("\n");

  write(root, "decisions/README.md", "# Root ADRs\n\n| ID | Title |\n| --- | --- |\n| [ADR-0001](0001-root-rule.md) | Root rule |\n");
  write(root, "decisions/0001-root-rule.md", validAdr("0001", "Root rule"));
  write(root, "plugins/demo/decisions/README.md", "# Demo ADRs\n\n| ID | Title |\n| --- | --- |\n| [ADR-0001](0001-demo-rule.md) | Demo rule |\n");
  write(root, "plugins/demo/decisions/0001-demo-rule.md", validAdr("0001", "Demo rule"));
  write(root, "plugins/demo/research/README.md", "# Research\n\n- [2026-12-10-pilot.md](2026-12-10-pilot.md)\n");
  write(root, "plugins/demo/research/2026-12-10-pilot.md", "# Pilot\n\nDistilled findings.\n");
  return { root, validAdr };
}

function runSuite() {
  const cases = [];
  const test = (name, fn) => cases.push([name, fn]);

  test("repo: every plugin DESIGN.md satisfies contract, limits, and privacy", () => {
    assert.deepEqual(checkDesignDocs(DEFAULT_ROOT), []);
  });

  test("repo: all root and plugin ADRs satisfy 3-gate schema, index parity, limits, and privacy", () => {
    assert.deepEqual(checkAdrs(DEFAULT_ROOT), []);
  });

  test("repo: all plugin research/ directories are strictly flat, indexed, bounded, and private", () => {
    assert.deepEqual(checkResearchNotes(DEFAULT_ROOT), []);
  });

  test("DESIGN checks catch missing file, missing heading, oversize doc, and home paths", () => {
    const { root } = makeFixture();
    try {
      assert.deepEqual(checkDesignDocs(root), []);

      write(root, "plugins/demo/DESIGN.md", "# demo\n\n## Mission\n\nSee /home/alice/secret.\n");
      const errs = checkDesignDocs(root);
      assert.ok(errs.some((e) => e.includes('missing required heading "## Core Principles"')));
      assert.ok(errs.some((e) => e.includes("personal home directory path")));

      write(root, "plugins/demo/DESIGN.md", `## Mission\n\n## Core Principles\n\n## Non-Goals\n\n## Skill Map & Boundaries\n\n${"x".repeat(33 * 1024)}\n`);
      assert.ok(checkDesignDocs(root).some((e) => e.includes("exceeds 32768-byte limit")));

      fs.unlinkSync(path.join(root, "plugins/demo/DESIGN.md"));
      assert.ok(checkDesignDocs(root).some((e) => e.includes("missing plugin design doc")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test("ADR checks catch subdirs, duplicate IDs, bad metadata/sections, index mismatch, oversize, and home paths", () => {
    const { root, validAdr } = makeFixture();
    try {
      assert.deepEqual(checkAdrs(root), []);

      fs.mkdirSync(path.join(root, "plugins/demo/decisions/extra"));
      write(root, "plugins/demo/decisions/0001-dup.md", validAdr("0001", "Dup").replace("Accepted", "Pending"));
      write(root, "plugins/demo/decisions/notes.txt", "stray");
      write(root, "decisions/0002-big.md", `${validAdr("0002", "Big")}${"y".repeat(17 * 1024)}\n- /Users/bob/src\n`);
      write(root, "decisions/README.md", "# Root\n\n[ADR-0001](0001-root-rule.md)\n[ADR-9999](9999-missing.md)\n");

      const errs = checkAdrs(root);
      assert.ok(errs.some((e) => e.includes("subdirectories are not allowed")));
      assert.ok(errs.some((e) => e.includes("duplicate ADR ID 0001")));
      assert.ok(errs.some((e) => e.includes('missing or invalid "- **Status:**"')));
      assert.ok(errs.some((e) => e.includes("invalid ADR filename")));
      assert.ok(errs.some((e) => e.includes("exceeds 16384-byte limit")));
      assert.ok(errs.some((e) => e.includes("personal home directory path")));
      assert.ok(errs.some((e) => e.includes("missing index entry [ADR-0002](0002-big.md)")));
      assert.ok(errs.some((e) => e.includes('index link target "9999-missing.md" does not exist')));

      write(root, "decisions/README.md", "");
      const emptyIdxErrs = checkAdrs(root);
      assert.ok(emptyIdxErrs.some((e) => e.includes("decisions/README.md: missing index entry [ADR-0001](0001-root-rule.md)")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test("research checks catch subdirs, non-md files, bad filenames, unindexed/stale links, oversize, and home paths", () => {
    const { root } = makeFixture();
    try {
      assert.deepEqual(checkResearchNotes(root), []);

      fs.mkdirSync(path.join(root, "plugins/demo/research/2026-12-10-run"));
      write(root, "plugins/demo/research/report.html", "<html></html>");
      write(root, "plugins/demo/research/2026-12-10-second.md", `# Second\n\n/Users/alice/tmp\n${"z".repeat(33 * 1024)}\n`);
      write(root, "plugins/demo/research/README.md", "# Research\n\n- [pilot](2026-12-10-pilot.md)\n- [gone](2026-12-10-gone.md)\n");

      const errs = checkResearchNotes(root);
      assert.ok(errs.some((e) => e.includes("subdirectories are forbidden")));
      assert.ok(errs.some((e) => e.includes("invalid research note filename")));
      assert.ok(errs.some((e) => e.includes("exceeds 32768-byte limit")));
      assert.ok(errs.some((e) => e.includes("personal home directory path")));
      assert.ok(errs.some((e) => e.includes("missing index link for 2026-12-10-second.md")));
      assert.ok(errs.some((e) => e.includes('index link target "2026-12-10-gone.md" does not exist')));

      write(root, "plugins/demo/research/README.md", "");
      const emptyIdxErrs = checkResearchNotes(root);
      assert.ok(emptyIdxErrs.some((e) => e.includes("plugins/demo/research/README.md: missing index link for 2026-12-10-pilot.md")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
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
}

const isMain = (() => {
  try {
    return fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();

if (isMain) runSuite();
