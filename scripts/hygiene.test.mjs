#!/usr/bin/env node
// Repository-wide hygiene checks: plugin/marketplace/README parity, Claude<->Codex invocation
// policy alignment, relative markdown links/anchors across all maintained docs, and tracked
// junk/size guardrails.
//
//   node scripts/hygiene.test.mjs

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listChangelogSections, validateChangelogHeadings, validateReleaseNotes } from "./release.mjs";

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX_FILE_BYTES = 512 * 1024;
const SIZE_ALLOWLIST = new Set([
  "plugins/entrust/plugin/skills/review/scripts/vendor/shiki.mjs",
]);
const FIXTURE_NODE_MODULES_RE = /^plugins\/entrust\/evals\/review\/cases\/[^/]+\/(?:base|clean|head)\/node_modules\//;

function toPosix(rel) {
  return rel.split(path.sep).join("/");
}

function readFrontmatter(filePath, label) {
  const text = fs.readFileSync(filePath, "utf8");
  const lines = text.split(/\r?\n/);
  if (lines[0] !== "---") throw new Error(`${label}: missing YAML frontmatter`);
  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error(`${label}: unterminated YAML frontmatter`);
  return lines.slice(1, end).join("\n");
}

function readMetadataVersion(fm, label) {
  const lines = fm.split("\n");
  let inMetadata = false;
  for (const line of lines) {
    if (/^metadata:[ \t]*$/.test(line)) {
      inMetadata = true;
      continue;
    }
    if (inMetadata) {
      if (/^\S/.test(line)) {
        inMetadata = false;
        continue;
      }
      const m = line.match(/^[ \t]+version:[ \t]*("[^"]*"|'[^']*'|[^\s#]+)[ \t]*$/);
      if (m) {
        const raw = m[1];
        return (raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))
          ? raw.slice(1, -1)
          : raw;
      }
    }
  }
  throw new Error(`${label}: missing metadata.version in frontmatter`);
}

function listPluginDirs(root) {
  const pluginsRoot = path.join(root, "plugins");
  if (!fs.existsSync(pluginsRoot)) return [];
  return fs.readdirSync(pluginsRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(pluginsRoot, e.name, "plugin")))
    .map((e) => e.name)
    .sort();
}

function listSkillDirs(root, plugin) {
  const skillsRoot = path.join(root, "plugins", plugin, "plugin", "skills");
  if (!fs.existsSync(skillsRoot)) return [];
  return fs.readdirSync(skillsRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

export function checkPluginParity(root) {
  const problems = [];
  const cataloguePath = path.join(root, ".claude-plugin", "marketplace.json");
  if (!fs.existsSync(cataloguePath)) return ["missing .claude-plugin/marketplace.json"];

  let catalogue;
  try {
    catalogue = JSON.parse(fs.readFileSync(cataloguePath, "utf8"));
  } catch (e) {
    return [`.claude-plugin/marketplace.json: invalid JSON (${e.message})`];
  }

  const entries = Array.isArray(catalogue.plugins) ? catalogue.plugins : [];
  const entryMap = new Map();
  for (const entry of entries) {
    if (!entry?.name) {
      problems.push(".claude-plugin/marketplace.json: plugin entry missing name");
      continue;
    }
    if (entryMap.has(entry.name)) {
      problems.push(`.claude-plugin/marketplace.json: duplicate plugin "${entry.name}"`);
      continue;
    }
    entryMap.set(entry.name, entry);
  }

  const pluginDirs = listPluginDirs(root);
  if (pluginDirs.length === 0) problems.push("no plugin directories found under plugins/*/plugin");

  for (const name of entryMap.keys()) {
    if (!pluginDirs.includes(name)) problems.push(`.claude-plugin/marketplace.json: lists "${name}", but plugins/${name}/plugin is missing`);
  }

  for (const plugin of pluginDirs) {
    const manifestPath = path.join(root, "plugins", plugin, "plugin", ".claude-plugin", "plugin.json");
    if (!fs.existsSync(manifestPath)) {
      problems.push(`plugins/${plugin}/plugin/.claude-plugin/plugin.json: missing`);
      continue;
    }
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    } catch (e) {
      problems.push(`plugins/${plugin}/plugin/.claude-plugin/plugin.json: invalid JSON (${e.message})`);
      continue;
    }
    if (manifest.name !== plugin) {
      problems.push(`plugins/${plugin}/plugin/.claude-plugin/plugin.json: name is ${JSON.stringify(manifest.name)}, expected ${JSON.stringify(plugin)}`);
    }

    const entry = entryMap.get(plugin);
    if (!entry) {
      problems.push(`.claude-plugin/marketplace.json: missing entry for "${plugin}"`);
    } else {
      const expectedSource = `./plugins/${plugin}/plugin`;
      if (entry.source !== expectedSource) {
        problems.push(`.claude-plugin/marketplace.json (${plugin}): source is ${JSON.stringify(entry.source)}, expected ${JSON.stringify(expectedSource)}`);
      }
      if (entry.description !== manifest.description) {
        problems.push(`.claude-plugin/marketplace.json (${plugin}): description disagrees with plugin.json`);
      }
    }

    const readmePath = path.join(root, "plugins", plugin, "plugin", "README.md");
    const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : null;
    if (readme === null) problems.push(`plugins/${plugin}/plugin/README.md: missing`);

    const skills = listSkillDirs(root, plugin);
    if (skills.length === 0) problems.push(`plugins/${plugin}/plugin/skills: no skills found`);

    for (const skill of skills) {
      const skillRel = `plugins/${plugin}/plugin/skills/${skill}/SKILL.md`;
      const skillPath = path.join(root, skillRel);
      if (!fs.existsSync(skillPath)) {
        problems.push(`${skillRel}: missing`);
        continue;
      }
      try {
        const fm = readFrontmatter(skillPath, skillRel);
        const ver = readMetadataVersion(fm, skillRel);
        if (ver !== manifest.version) {
          problems.push(`${skillRel}: metadata.version ${JSON.stringify(ver)} != plugin.json ${JSON.stringify(manifest.version)}`);
        }
      } catch (e) {
        problems.push(e.message);
      }

      if (readme !== null && !readme.includes(`skills/${skill}/SKILL.md`) && !readme.includes(`/${plugin}:${skill}`)) {
        problems.push(`plugins/${plugin}/plugin/README.md: does not list skill "${skill}"`);
      }
    }
  }

  return problems;
}

export function checkInvocationPolicy(root) {
  const problems = [];
  for (const plugin of listPluginDirs(root)) {
    for (const skill of listSkillDirs(root, plugin)) {
      const skillRel = `plugins/${plugin}/plugin/skills/${skill}/SKILL.md`;
      const skillPath = path.join(root, skillRel);
      if (!fs.existsSync(skillPath)) continue;

      let fm;
      try {
        fm = readFrontmatter(skillPath, skillRel);
      } catch (e) {
        problems.push(e.message);
        continue;
      }

      const disableModel = /^disable-model-invocation:\s*true\s*$/m.test(fm);
      const openaiRel = `plugins/${plugin}/plugin/skills/${skill}/agents/openai.yaml`;
      const openaiPath = path.join(root, openaiRel);
      const hasOpenai = fs.existsSync(openaiPath);

      let implicitValue = null;
      if (hasOpenai) {
        const raw = fs.readFileSync(openaiPath, "utf8");
        const normalized = raw
          .split(/\r?\n/)
          .map((line) => line.replace(/(?:^|\s)#.*$/, ""))
          .filter((line) => !/^[ \t]*$/.test(line))
          .join("\n");
        const m = /^policy:[ \t]*\n {2}allow_implicit_invocation:[ \t]*(true|false)[ \t]*$/.exec(normalized);
        if (!m) {
          problems.push(`${openaiRel}: malformed policy YAML (expected "policy:\\n  allow_implicit_invocation: true|false")`);
          continue;
        }
        implicitValue = m[1];
      }

      if (disableModel) {
        if (!hasOpenai) {
          problems.push(`${skillRel}: sets disable-model-invocation: true, but ${openaiRel} is missing`);
        } else if (implicitValue !== "false") {
          problems.push(`${openaiRel}: allow_implicit_invocation is ${implicitValue}, expected false for explicit-only skill`);
        }
      }
    }
  }
  return problems;
}

const stripCode = (text) => text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "").replace(/`[^`\n]*`/g, "");

function collectAnchors(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const withoutFences = raw.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
  const seen = new Map();
  const ids = new Set();
  for (const [, h] of withoutFences.matchAll(/^#{1,6}[ \t]+(.+?)[ \t#]*$/gm)) {
    const clean = h.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, "").replace(/`/g, "");
    const base = clean.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, "").replace(/ /g, "-");
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    ids.add(count ? `${base}-${count}` : base);
  }
  for (const [, id] of raw.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) ids.add(id);
  return ids;
}

function walkDocs(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "cases"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkDocs(full, out);
    else if (entry.name.endsWith(".md") && entry.name !== "CHANGELOG.md" && entry.name !== "ISSUES.md") out.push(full);
  }
  return out;
}

export function checkDocLinks(root) {
  const problems = [];
  const anchorCache = new Map();
  const anchorsFor = (filePath) => {
    if (!anchorCache.has(filePath)) anchorCache.set(filePath, collectAnchors(filePath));
    return anchorCache.get(filePath);
  };

  for (const doc of walkDocs(root).sort()) {
    const relDoc = toPosix(path.relative(root, doc));
    const text = stripCode(fs.readFileSync(doc, "utf8"));
    const targets = [];
    for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) targets.push(m[1]);
    for (const m of text.matchAll(/^\[[^\]]+\]:\s*(\S+)/gm)) targets.push(m[1]);

    for (const raw of targets) {
      if (/^(?:[a-z][a-z0-9+.-]*:|#|mailto:|<)/i.test(raw)) continue;
      const [filePart, anchor] = raw.split("#");
      if (!filePart) continue;
      let resolved;
      try {
        resolved = path.resolve(path.dirname(doc), decodeURIComponent(filePart));
      } catch {
        problems.push(`${relDoc} -> ${raw}: invalid URI encoding`);
        continue;
      }
      if (!fs.existsSync(resolved)) {
        problems.push(`${relDoc} -> ${raw}: target does not exist`);
      } else if (anchor && fs.statSync(resolved).isFile() && resolved.endsWith(".md")) {
        if (!anchorsFor(resolved).has(anchor)) {
          problems.push(`${relDoc} -> ${raw}: anchor #${anchor} not found`);
        }
      }
    }
  }
  return problems;
}

export function checkTrackedHygiene(root, opts = {}) {
  const problems = [];
  const git = (args) => spawnSync("git", ["-C", root, ...args], { encoding: "utf8" });

  let tracked = opts.tracked;
  let ignoredTracked = opts.ignoredTracked;

  if (!tracked || !ignoredTracked) {
    if (git(["rev-parse", "--git-dir"]).status !== 0) return [];
    if (!tracked) {
      const ls = git(["ls-files", "-z"]);
      if (ls.status !== 0) return [`git ls-files failed: ${ls.stderr.trim()}`];
      tracked = ls.stdout.split("\0").filter(Boolean);
    }
    if (!ignoredTracked) {
      const ig = git(["ls-files", "-i", "-c", "--exclude-per-directory=.gitignore", "-z"]);
      if (ig.status !== 0) return [`git ls-files -i -c failed: ${ig.stderr.trim()}`];
      ignoredTracked = ig.stdout.split("\0").filter(Boolean);
    }
  }

  for (const f of ignoredTracked) {
    if (FIXTURE_NODE_MODULES_RE.test(f)) continue;
    problems.push(`${f}: tracked by git but ignored by .gitignore`);
  }

  for (const f of tracked) {
    if (/(^|\/)(\.DS_Store|Thumbs\.db|\.env(\.|$))/.test(f)) {
      problems.push(`${f}: local/OS/env artifact must not be tracked`);
      continue;
    }
    if (/^\.(?:claude|codex)\//.test(f)) {
      problems.push(`${f}: local agent state directory must not be tracked`);
      continue;
    }
    if (/\.(?:lock|log|orig|rej|swp|tmp)$/.test(f)) {
      problems.push(`${f}: lock/log/temp artifact must not be tracked`);
      continue;
    }
    if (/(^|\/)node_modules\//.test(f) && !FIXTURE_NODE_MODULES_RE.test(f)) {
      problems.push(`${f}: node_modules must not be tracked outside review case fixtures`);
      continue;
    }

    const size = opts.sizeOf
      ? opts.sizeOf(f)
      : (() => {
          const full = path.join(root, f);
          return fs.existsSync(full) ? fs.statSync(full).size : 0;
        })();
    if (size > MAX_FILE_BYTES && !SIZE_ALLOWLIST.has(f)) {
      problems.push(`${f}: ${size} bytes exceeds ${MAX_FILE_BYTES}-byte limit`);
    }
  }

  return problems;
}

export function checkChangelogs(root) {
  const problems = [];
  for (const plugin of listPluginDirs(root)) {
    const rel = `plugins/${plugin}/CHANGELOG.md`;
    const full = path.join(root, rel);
    if (!fs.existsSync(full)) continue;
    const text = fs.readFileSync(full, "utf8");
    problems.push(...validateChangelogHeadings(text, { label: rel }));
    const sections = listChangelogSections(text);
    if (sections.length === 0) {
      problems.push(`${rel}: has no ## release sections`);
      continue;
    }
    for (const section of sections) {
      problems.push(...validateReleaseNotes(section.body, { label: `${rel} (${section.title})` }));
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

function makeRepoFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "hygiene-test-"));
  const desc = "Demo plugin.";
  write(root, ".claude-plugin/marketplace.json", JSON.stringify({
    name: "nowely",
    plugins: [{ name: "demo", description: desc, source: "./plugins/demo/plugin" }],
  }, null, 2));
  write(root, "plugins/demo/plugin/.claude-plugin/plugin.json", JSON.stringify({
    name: "demo",
    version: "1.0.0",
    description: desc,
  }, null, 2));
  write(root, "plugins/demo/plugin/README.md", "# Demo\n\n| [alpha](skills/alpha/SKILL.md) |\n| [beta](skills/beta/SKILL.md) |\n");
  write(root, "plugins/demo/plugin/skills/alpha/SKILL.md", [
    "---",
    "name: alpha",
    "description: Alpha skill",
    "disable-model-invocation: true",
    "metadata:",
    '  version: "1.0.0"',
    "---",
    "",
    "# Alpha",
    "",
    "See [guide](../../README.md#demo).",
    "",
  ].join("\n"));
  write(root, "plugins/demo/plugin/skills/alpha/agents/openai.yaml", "policy:\n  allow_implicit_invocation: false\n");
  write(root, "plugins/demo/plugin/skills/beta/SKILL.md", [
    "---",
    "name: beta",
    "description: Beta skill",
    "metadata:",
    '  version: "1.0.0"',
    "---",
    "",
    "# Beta",
    "",
  ].join("\n"));
  // Model-invocable in Claude Code, explicit-only in Codex (like entrust:claude) is allowed:
  write(root, "plugins/demo/plugin/skills/beta/agents/openai.yaml", "policy:\n  allow_implicit_invocation: false\n");
  return root;
}

function runSuite() {
  const cases = [];
  const test = (name, fn) => cases.push([name, fn]);

  test("repo: marketplace, plugin manifests, READMEs, and skill versions match", () => {
    assert.deepEqual(checkPluginParity(DEFAULT_ROOT), []);
  });

  test("repo: every explicit-only skill sets Codex allow_implicit_invocation: false", () => {
    assert.deepEqual(checkInvocationPolicy(DEFAULT_ROOT), []);
  });

  test("repo: every relative link and anchor in maintained markdown files resolves", () => {
    assert.deepEqual(checkDocLinks(DEFAULT_ROOT), []);
  });

  test("repo: no tracked junk, stray node_modules, oversized non-research files, or .gitignore collisions", () => {
    assert.deepEqual(checkTrackedHygiene(DEFAULT_ROOT), []);
  });

  test("repo: all changelog sections follow user-facing release-notes rules", () => {
    assert.deepEqual(checkChangelogs(DEFAULT_ROOT), []);
  });

  test("parity catches missing README entry, mismatched marketplace description, and version drift", () => {
    const root = makeRepoFixture();
    try {
      assert.deepEqual(checkPluginParity(root), []);

      write(root, "plugins/demo/plugin/README.md", "# Demo\n\n| [alpha](skills/alpha/SKILL.md) |\n");
      assert.ok(checkPluginParity(root).some((e) => e.includes('does not list skill "beta"')));

      write(root, "plugins/demo/plugin/README.md", "# Demo\n\n| [alpha](skills/alpha/SKILL.md) |\n| [beta](skills/beta/SKILL.md) |\n");
      write(root, ".claude-plugin/marketplace.json", JSON.stringify({
        name: "nowely",
        plugins: [{ name: "demo", description: "Stale description.", source: "./plugins/demo/plugin" }],
      }));
      assert.ok(checkPluginParity(root).some((e) => e.includes("description disagrees")));

      write(root, ".claude-plugin/marketplace.json", JSON.stringify({
        name: "nowely",
        plugins: [{ name: "demo", description: "Demo plugin.", source: "./plugins/demo/plugin" }],
      }));
      write(root, "plugins/demo/plugin/skills/beta/SKILL.md", "---\nname: beta\ndescription: x\nmetadata:\n  version: \"0.9.0\"\n---\n");
      assert.ok(checkPluginParity(root).some((e) => e.includes("metadata.version")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test("invocation policy catches missing, true, or malformed openai.yaml while allowing asymmetric model-invocable skills", () => {
    const root = makeRepoFixture();
    try {
      assert.deepEqual(checkInvocationPolicy(root), []);

      const yPath = path.join(root, "plugins/demo/plugin/skills/alpha/agents/openai.yaml");
      fs.writeFileSync(yPath, "# Codex invocation policy\n\npolicy: # section comment\n  # explicit only\n  allow_implicit_invocation: false # disable implicit trigger\n\n");
      assert.deepEqual(checkInvocationPolicy(root), []);

      fs.writeFileSync(yPath, "policy:\n  allow_implicit_invocation: false\nextra: true\n");
      assert.ok(checkInvocationPolicy(root).some((e) => e.includes("malformed policy YAML")));

      fs.writeFileSync(yPath, "policy:\n  allow_implicit_invocation: true\n");
      assert.ok(checkInvocationPolicy(root).some((e) => e.includes("expected false")));

      fs.writeFileSync(yPath, "policy:\n  allow_implicit_invocation: maybe\n");
      assert.ok(checkInvocationPolicy(root).some((e) => e.includes("malformed policy YAML")));

      fs.unlinkSync(yPath);
      assert.ok(checkInvocationPolicy(root).some((e) => e.includes("is missing")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test("doc links catch broken files and anchors (including in research/) while ignoring fenced blocks, CHANGELOG, and ISSUES", () => {
    const root = makeRepoFixture();
    try {
      assert.deepEqual(checkDocLinks(root), []);

      write(root, "plugins/demo/CHANGELOG.md", "[old](missing.md#gone)\n");
      write(root, "plugins/demo/ISSUES.md", "[example](references/gone.md)\n");
      write(root, "README.md", "# Root\n\n```md\n[fenced](missing.md#nope)\n```\n");
      assert.deepEqual(checkDocLinks(root), []);

      write(root, "plugins/demo/research/2026-01-01-note.md", "[old](missing.md)\n");
      assert.ok(checkDocLinks(root).some((e) => e.includes("plugins/demo/research/2026-01-01-note.md") && e.includes("target does not exist")));
      write(root, "plugins/demo/research/2026-01-01-note.md", "[readme](README.md)\n");
      write(root, "plugins/demo/research/README.md", "# Research\n");
      assert.deepEqual(checkDocLinks(root), []);

      write(root, "README.md", "# Root\n\nSee [anchor](plugins/demo/plugin/README.md#missing-anchor).\n");
      assert.ok(checkDocLinks(root).some((e) => e.includes("anchor #missing-anchor not found")));

      write(root, "README.md", "# Root\n\nSee [file](plugins/demo/plugin/NO_SUCH_FILE.md).\n");
      assert.ok(checkDocLinks(root).some((e) => e.includes("target does not exist")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test("tracked hygiene rejects junk, stray node_modules, oversized files (including research/), and gitignore collisions while allowing allowlisted fixtures", () => {
    const tracked = [
      ".DS_Store",
      ".env.local",
      ".claude/settings.local.json",
      "debug.log",
      "plugins/entrust/plugin/node_modules/pkg/index.js",
      "plugins/entrust/evals/review/cases/slot-edit/head/node_modules/@acme/forms/index.js",
      "plugins/entrust/plugin/skills/review/scripts/vendor/shiki.mjs",
      "plugins/entrust/evals/huge-dump.json",
      "plugins/entrust/research/2026-11-30-skill-review/iter7/review/review.html",
      "README.md",
    ];
    const sizes = new Map([
      ["plugins/entrust/plugin/skills/review/scripts/vendor/shiki.mjs", 1200 * 1024],
      ["plugins/entrust/evals/huge-dump.json", 600 * 1024],
      ["plugins/entrust/research/2026-11-30-skill-review/iter7/review/review.html", 3000 * 1024],
    ]);
    const problems = checkTrackedHygiene("/unused", {
      tracked,
      ignoredTracked: [
        "debug.log",
        "plugins/entrust/evals/review/cases/slot-edit/head/node_modules/@acme/forms/index.js",
      ],
      sizeOf: (f) => sizes.get(f) ?? 100,
    });
    assert.ok(problems.some((e) => e.startsWith("debug.log: tracked by git but ignored")));
    assert.ok(problems.some((e) => e.startsWith(".DS_Store:")));
    assert.ok(problems.some((e) => e.startsWith(".env.local:")));
    assert.ok(problems.some((e) => e.startsWith(".claude/settings.local.json:")));
    assert.ok(problems.some((e) => e.startsWith("plugins/entrust/plugin/node_modules/")));
    assert.ok(problems.some((e) => e.startsWith("plugins/entrust/evals/huge-dump.json:")));
    assert.ok(problems.some((e) => e.startsWith("plugins/entrust/research/2026-11-30-skill-review/iter7/review/review.html:")));
    assert.ok(!problems.some((e) => e.includes("slot-edit/head/node_modules/")));
    assert.ok(!problems.some((e) => e.includes("vendor/shiki.mjs")));
    assert.ok(!problems.some((e) => e.startsWith("README.md:")));
  });

  test("tracked hygiene ignores personal core.excludesFile while catching repo .gitignore collisions", () => {
    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), "hygiene-excludes-"));
    const repo = path.join(sandbox, "repo");
    const excludes = path.join(sandbox, "personal-ignore");
    const git = (args) => {
      const res = spawnSync("git", ["-C", repo, ...args], {
        encoding: "utf8",
        env: {
          ...process.env,
          GIT_AUTHOR_NAME: "Test",
          GIT_AUTHOR_EMAIL: "test@example.com",
          GIT_COMMITTER_NAME: "Test",
          GIT_COMMITTER_EMAIL: "test@example.com",
        },
      });
      assert.equal(res.status, 0, `git ${args.join(" ")} failed: ${res.stderr}`);
      return res.stdout;
    };
    try {
      fs.writeFileSync(excludes, "README.md\nnode_modules/\n", "utf8");
      write(repo, ".gitignore", "*.log\nnode_modules/\n");
      write(repo, "README.md", "# Repo\n");
      write(repo, "app.log", "log\n");
      write(repo, "plugins/entrust/evals/review/cases/slot-edit/head/node_modules/@acme/forms/index.js", "export {};\n");
      git(["init", "-q"]);
      git(["config", "core.excludesFile", excludes]);
      git(["add", "-f", "."]);
      git(["commit", "-q", "-m", "Init"]);

      const problems = checkTrackedHygiene(repo);
      assert.ok(problems.some((e) => e === "app.log: tracked by git but ignored by .gitignore"));
      assert.ok(!problems.some((e) => e.startsWith("README.md:")));
      assert.ok(!problems.some((e) => e.includes("slot-edit/head/node_modules/")));
    } finally {
      fs.rmSync(sandbox, { recursive: true, force: true });
    }
  });

  test("changelog check enforces release-notes rules across Unreleased and historical sections while allowing big clean releases", () => {
    const root = makeRepoFixture();
    try {
      // Missing ## sections fails.
      write(root, "plugins/demo/CHANGELOG.md", "# Changelog\n\nNo version headings.\n");
      assert.ok(checkChangelogs(root).some((e) => e.includes("has no ## release sections")));

      // Absent Unreleased with clean historical release is valid right after a release.
      write(root, "plugins/demo/CHANGELOG.md", "# Changelog\n\n## 1.0.0 — 2026-12-01\n\n- Initial release.\n");
      assert.deepEqual(checkChangelogs(root), []);

      // Big multi-section clean release with 12 short bullets + E2E/UTF-8/SHA-256/3D/Node 24 passes.
      const bigClean = [
        "# Changelog",
        "",
        "## Unreleased",
        "",
        "### Added",
        "",
        ...Array.from({ length: 12 }, (_, i) => `- Add user feature ${i + 1} with E2E, UTF-8, SHA-256, 3D, and Node 24 support.`),
        "",
        "### Fixed",
        "",
        "- Fix quoted command arguments.",
        "",
        "## 1.0.0 — 2026-12-01",
        "",
        "- Initial release.",
      ].join("\n");
      write(root, "plugins/demo/CHANGELOG.md", bigClean);
      assert.deepEqual(checkChangelogs(root), []);

      // Violations are each rejected across Unreleased and historical sections.
      const badBody = [
        "# Changelog",
        "",
        "## Unreleased",
        "",
        "### Validation",
        "",
        "- Ran evals/suite.test.mjs on research/2026-12-01-x/ (E141, D12).",
        "",
        "Unbulleted prose line.",
        "",
        `- ${"a".repeat(401)}`,
        "",
        "## Fixed",
        "",
        "- Mistyped level-2 heading.",
        "",
        "## 0.9.0 — 2026-11-01",
        "",
        "- Known issues: see ISSUES.md.",
      ].join("\n");
      write(root, "plugins/demo/CHANGELOG.md", badBody);
      const errs = checkChangelogs(root);
      assert.ok(errs.some((e) => e.includes("Unreleased") && e.includes('disallowed heading "### Validation"')));
      assert.ok(errs.some((e) => e.includes('unexpected changelog heading "## Fixed"')));
      assert.ok(errs.some((e) => e.includes("internal repository paths")));
      assert.ok(errs.some((e) => e.includes("internal defect/decision IDs (E141, D12)")));
      assert.ok(errs.some((e) => e.includes("use \"- \" bullets")));
      assert.ok(errs.some((e) => e.includes("(max 400)")));
      assert.ok(errs.some((e) => e.includes("0.9.0 — 2026-11-01") && /Known issues.*ISSUES\.md/.test(e)));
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
