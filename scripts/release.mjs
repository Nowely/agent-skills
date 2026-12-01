#!/usr/bin/env node
// Release helper for plugins in this marketplace: version bump, release notes extraction, and pre-tag verification.
//
//   node scripts/release.mjs bump   <plugin> <version> [--date YYYY-MM-DD] [--root <dir>]
//   node scripts/release.mjs notes  <plugin> <version> [--out <file>] [--root <dir>]
//   node scripts/release.mjs verify <plugin> <version> [--head <sha>] [--root <dir>]

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SEMVER = /^\d+\.\d+\.\d+$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function die(message, code = 1) {
  console.error(`release: ${message}`);
  process.exit(code);
}

function parseArgs(argv) {
  const positionals = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--date" || arg === "--out" || arg === "--head" || arg === "--root") {
      const value = argv[++i];
      if (!value || value.startsWith("--")) die(`missing value for ${arg}`, 2);
      opts[arg.slice(2)] = value;
    } else if (arg.startsWith("-")) {
      die(`unknown option: ${arg}`, 2);
    } else {
      positionals.push(arg);
    }
  }
  return { command: positionals[0], plugin: positionals[1], version: positionals[2], extra: positionals.slice(3), opts };
}

function usage() {
  console.log([
    "Usage:",
    "  node scripts/release.mjs bump   <plugin> <version> [--date YYYY-MM-DD] [--root <dir>]",
    "  node scripts/release.mjs notes  <plugin> <version> [--out <file>] [--root <dir>]",
    "  node scripts/release.mjs verify <plugin> <version> [--head <sha>] [--root <dir>]",
  ].join("\n"));
}

function pluginPaths(root, plugin) {
  const base = path.join(root, "plugins", plugin);
  const installed = path.join(base, "plugin");
  const manifest = path.join(installed, ".claude-plugin", "plugin.json");
  if (!fs.existsSync(manifest)) die(`unknown plugin "${plugin}" (missing ${path.relative(root, manifest)})`, 2);
  const skillsDir = path.join(installed, "skills");
  const skills = fs.existsSync(skillsDir)
    ? fs.readdirSync(skillsDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && fs.existsSync(path.join(skillsDir, d.name, "SKILL.md")))
        .map((d) => path.join(skillsDir, d.name, "SKILL.md"))
        .sort()
    : [];
  const driverPath = path.join(installed, "skills", "codex", "scripts", "driver.mjs");
  return {
    base,
    installed,
    manifest,
    skills,
    driver: fs.existsSync(driverPath) ? driverPath : null,
    changelog: path.join(base, "CHANGELOG.md"),
    catalogue: path.join(root, ".claude-plugin", "marketplace.json"),
  };
}

function splitFrontmatter(text, label) {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error(`${label}: missing YAML frontmatter`);
  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error(`${label}: unterminated YAML frontmatter`);
  return { lines, end };
}

function findMetadataVersionLine(lines, end, label) {
  let inMetadata = false;
  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (/^metadata:[ \t]*$/.test(line)) {
      inMetadata = true;
      continue;
    }
    if (inMetadata) {
      if (/^\S/.test(line)) {
        inMetadata = false;
        continue;
      }
      const m = line.match(/^([ \t]+version:[ \t]*)("[^"]*"|'[^']*'|[^\s#]+)([ \t]*)$/);
      if (m) {
        const raw = m[2];
        const value = (raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))
          ? raw.slice(1, -1)
          : raw;
        return { index: i, prefix: m[1], suffix: m[3], value };
      }
    }
  }
  throw new Error(`${label}: missing metadata.version in frontmatter`);
}

function readDriverVersion(file, label) {
  const text = fs.readFileSync(file, "utf8");
  const m = text.match(/^const VERSION = "([^"]+)";$/m);
  if (!m) throw new Error(`${label}: missing \`const VERSION = "...";\``);
  return m[1];
}

function extractChangelogSection(text, headingMatch) {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => headingMatch(line));
  if (start < 0) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^## /.test(lines[i])) {
      end = i;
      break;
    }
  }
  const body = lines.slice(start + 1, end).join("\n").trim();
  return { start, end, body };
}

const isVersionHeading = (version) => (line) => line === `## ${version}` || line.startsWith(`## ${version} `);

function bump(root, plugin, version, date) {
  if (!ISO_DATE.test(date)) die(`invalid --date "${date}" (expected YYYY-MM-DD)`, 2);
  const paths = pluginPaths(root, plugin);
  const rel = (p) => path.relative(root, p).split(path.sep).join("/");

  // Validate all targets before writing so a failure leaves the tree untouched.
  const manifestObj = JSON.parse(fs.readFileSync(paths.manifest, "utf8"));
  const skillEdits = paths.skills.map((file) => {
    const text = fs.readFileSync(file, "utf8");
    const { lines, end } = splitFrontmatter(text, rel(file));
    const found = findMetadataVersionLine(lines, end, rel(file));
    lines[found.index] = `${found.prefix}"${version}"${found.suffix}`;
    return { file, next: lines.join("\n") };
  });

  let driverEdit = null;
  if (paths.driver) {
    const text = fs.readFileSync(paths.driver, "utf8");
    readDriverVersion(paths.driver, rel(paths.driver));
    driverEdit = {
      file: paths.driver,
      next: text.replace(/^const VERSION = "[^"]+";$/m, `const VERSION = "${version}";`),
    };
  }

  if (!fs.existsSync(paths.changelog)) die(`missing ${rel(paths.changelog)}`);
  const changelogText = fs.readFileSync(paths.changelog, "utf8");
  if (extractChangelogSection(changelogText, isVersionHeading(version))) {
    die(`${rel(paths.changelog)} already has a section for ${version}`);
  }
  const unreleased = extractChangelogSection(changelogText, (line) => /^## Unreleased[ \t]*$/.test(line));
  if (!unreleased) die(`${rel(paths.changelog)} has no "## Unreleased" section to promote`);
  if (!unreleased.body) die(`${rel(paths.changelog)} "## Unreleased" section is empty`);
  const changelogLines = changelogText.split("\n");
  changelogLines[unreleased.start] = `## ${version} — ${date}`;

  // Apply all updates.
  manifestObj.version = version;
  fs.writeFileSync(paths.manifest, `${JSON.stringify(manifestObj, null, 2)}\n`, "utf8");
  const touched = [rel(paths.manifest)];

  for (const edit of skillEdits) {
    fs.writeFileSync(edit.file, edit.next, "utf8");
    touched.push(rel(edit.file));
  }
  if (driverEdit) {
    fs.writeFileSync(driverEdit.file, driverEdit.next, "utf8");
    touched.push(rel(driverEdit.file));
  }
  fs.writeFileSync(paths.changelog, changelogLines.join("\n"), "utf8");
  touched.push(rel(paths.changelog));

  for (const file of touched) console.log(`updated ${file}`);
  console.log(`bumped ${plugin} to ${version} (${touched.length} files)`);
}

function notes(root, plugin, version, outFile) {
  const paths = pluginPaths(root, plugin);
  const rel = (p) => path.relative(root, p).split(path.sep).join("/");
  if (!fs.existsSync(paths.changelog)) die(`missing ${rel(paths.changelog)}`);
  const section = extractChangelogSection(fs.readFileSync(paths.changelog, "utf8"), isVersionHeading(version));
  if (!section || !section.body) die(`${rel(paths.changelog)} has no non-empty section for ${version}`);
  const output = `${section.body}\n`;
  if (outFile) {
    fs.writeFileSync(outFile, output, "utf8");
    console.log(`wrote ${outFile}`);
  } else {
    process.stdout.write(output);
  }
}

function verify(root, plugin, version, head) {
  const paths = pluginPaths(root, plugin);
  const rel = (p) => path.relative(root, p).split(path.sep).join("/");
  const checks = [];
  const check = (name, fn) => {
    try {
      const err = fn();
      checks.push({ name, err: err || null });
    } catch (e) {
      checks.push({ name, err: e.message });
    }
  };

  check("manifest version", () => {
    const manifest = JSON.parse(fs.readFileSync(paths.manifest, "utf8"));
    return manifest.version === version ? null : `${rel(paths.manifest)} says ${manifest.version}, expected ${version}`;
  });

  check("skill frontmatter versions", () => {
    const mismatches = [];
    for (const file of paths.skills) {
      const { lines, end } = splitFrontmatter(fs.readFileSync(file, "utf8"), rel(file));
      const { value } = findMetadataVersionLine(lines, end, rel(file));
      if (value !== version) mismatches.push(`${rel(file)} (${value})`);
    }
    return mismatches.length ? `version mismatch: ${mismatches.join(", ")}` : null;
  });

  if (paths.driver) {
    check("driver VERSION", () => {
      const found = readDriverVersion(paths.driver, rel(paths.driver));
      return found === version ? null : `${rel(paths.driver)} says ${found}, expected ${version}`;
    });
  }

  check("marketplace entry", () => {
    if (!fs.existsSync(paths.catalogue)) return `missing ${rel(paths.catalogue)}`;
    const manifest = JSON.parse(fs.readFileSync(paths.manifest, "utf8"));
    const catalogue = JSON.parse(fs.readFileSync(paths.catalogue, "utf8"));
    const entry = (catalogue.plugins ?? []).find((p) => p.name === plugin);
    if (!entry) return `no "${plugin}" entry in ${rel(paths.catalogue)}`;
    const expectedSource = `./plugins/${plugin}/plugin`;
    if (entry.source !== expectedSource) return `source is ${JSON.stringify(entry.source)}, expected ${JSON.stringify(expectedSource)}`;
    if (entry.description !== manifest.description) return "marketplace description disagrees with plugin.json";
    return null;
  });

  check("changelog section", () => {
    if (!fs.existsSync(paths.changelog)) return `missing ${rel(paths.changelog)}`;
    const section = extractChangelogSection(fs.readFileSync(paths.changelog, "utf8"), isVersionHeading(version));
    return section && section.body ? null : `${rel(paths.changelog)} has no non-empty "## ${version} " section`;
  });

  const git = (args) => spawnSync("git", ["-C", root, ...args], { encoding: "utf8" });
  const inGit = git(["rev-parse", "--git-dir"]).status === 0;

  if (inGit) {
    check("clean git working tree", () => {
      const res = git(["status", "--porcelain"]);
      if (res.status !== 0) return res.stderr.trim() || "git status failed";
      return res.stdout.trim() ? `unclean tree:\n${res.stdout.trim()}` : null;
    });

    if (head) {
      check(`no drift from ${head} in release paths`, () => {
        const res = git(["diff", "--stat", head, "HEAD", "--", `plugins/${plugin}`, "AGENTS.md", "RELEASING.md", ".claude-plugin"]);
        if (res.status !== 0) return res.stderr.trim() || "git diff failed";
        return res.stdout.trim() ? `release paths changed between ${head} and HEAD:\n${res.stdout.trim()}` : null;
      });
    }
  } else if (head) {
    check("git repository for --head", () => "--head requires a git repository");
  }

  let failed = 0;
  for (const c of checks) {
    if (!c.err) console.log(`ok    ${c.name}`);
    else {
      failed++;
      console.log(`FAIL  ${c.name}: ${c.err}`);
    }
  }
  console.log(`${checks.length - failed} of ${checks.length} checks passed`);
  process.exit(failed ? 1 : 0);
}

const { command, plugin, version, extra, opts } = parseArgs(process.argv.slice(2));
if (opts.help || !command) {
  usage();
  process.exit(opts.help ? 0 : 2);
}
if (!["bump", "notes", "verify"].includes(command)) die(`unknown command "${command}"`, 2);
if (!plugin || !version || extra.length) {
  usage();
  process.exit(2);
}
if (!SEMVER.test(version)) die(`invalid version "${version}" (expected X.Y.Z)`, 2);

const root = opts.root ? path.resolve(opts.root) : DEFAULT_ROOT;

try {
  if (command === "bump") bump(root, plugin, version, opts.date ?? new Date().toISOString().slice(0, 10));
  else if (command === "notes") notes(root, plugin, version, opts.out);
  else if (command === "verify") verify(root, plugin, version, opts.head);
} catch (e) {
  die(e.message);
}
