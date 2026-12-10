#!/usr/bin/env node
// Tests for scripts/release.mjs against isolated temporary fixture repositories.
//
//   node scripts/release.test.mjs

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "release.mjs");

function run(args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
}

function git(cwd, args) {
  const res = spawnSync("git", ["-C", cwd, ...args], {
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
  return res.stdout.trim();
}

function writeFile(root, rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function makeFixture({ withDriver = true, unreleased = "- Added a feature.\n" } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "release-test-"));
  const desc = "Fixture plugin description.";
  writeFile(root, ".claude-plugin/marketplace.json", `${JSON.stringify({
    name: "nowely",
    plugins: [{ name: "demo", description: desc, source: "./plugins/demo/plugin" }],
  }, null, 2)}\n`);
  writeFile(root, "AGENTS.md", "# demo\n");
  writeFile(root, "RELEASING.md", "# Releasing\n");
  writeFile(root, "plugins/demo/plugin/.claude-plugin/plugin.json", `${JSON.stringify({
    name: "demo",
    version: "1.0.0",
    description: desc,
  }, null, 2)}\n`);
  writeFile(root, "plugins/demo/plugin/skills/alpha/SKILL.md", [
    "---",
    "name: alpha",
    "description: Alpha skill",
    "metadata:",
    '  version: "1.0.0"',
    "---",
    "",
    "# Alpha",
    "",
  ].join("\n"));
  writeFile(root, "plugins/demo/plugin/skills/beta/SKILL.md", [
    "---",
    "name: beta",
    "description: Beta skill",
    "metadata:",
    '  version: "1.0.0"',
    "license: MIT",
    "---",
    "",
    "# Beta",
    "",
  ].join("\n"));
  if (withDriver) {
    writeFile(root, "plugins/demo/plugin/skills/codex/scripts/driver.mjs", [
      "// fixture driver",
      'const VERSION = "1.0.0";',
      "export { VERSION };",
      "",
    ].join("\n"));
  }
  const changelog = [
    "# Changelog",
    "",
    ...(unreleased !== null ? ["## Unreleased", "", unreleased.trimEnd(), ""] : []),
    "## 1.0.0 — 2026-10-01",
    "",
    "- Initial release.",
    "",
  ].join("\n");
  writeFile(root, "plugins/demo/CHANGELOG.md", changelog);
  git(root, ["init", "-q"]);
  git(root, ["add", "."]);
  git(root, ["commit", "-q", "-m", "Initial fixture"]);
  return root;
}

const cases = [];
const test = (name, fn) => cases.push([name, fn]);

test("bump updates manifest, all skills, driver VERSION, and promotes Unreleased", () => {
  const root = makeFixture();
  try {
    const res = run(["bump", "demo", "1.1.0", "--date", "2026-12-01", "--root", root]);
    assert.equal(res.status, 0, res.stderr + res.stdout);

    const manifest = JSON.parse(fs.readFileSync(path.join(root, "plugins/demo/plugin/.claude-plugin/plugin.json"), "utf8"));
    assert.equal(manifest.version, "1.1.0");
    assert.match(fs.readFileSync(path.join(root, "plugins/demo/plugin/skills/alpha/SKILL.md"), "utf8"), /  version: "1\.1\.0"/);
    assert.match(fs.readFileSync(path.join(root, "plugins/demo/plugin/skills/beta/SKILL.md"), "utf8"), /  version: "1\.1\.0"/);
    assert.match(fs.readFileSync(path.join(root, "plugins/demo/plugin/skills/codex/scripts/driver.mjs"), "utf8"), /^const VERSION = "1\.1\.0";$/m);
    const cl = fs.readFileSync(path.join(root, "plugins/demo/CHANGELOG.md"), "utf8");
    assert.match(cl, /^## 1\.1\.0 — 2026-12-01$/m);
    assert.doesNotMatch(cl, /^## Unreleased$/m);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("bump fails atomically without writing when Unreleased is missing", () => {
  const root = makeFixture({ unreleased: null });
  try {
    const res = run(["bump", "demo", "1.1.0", "--date", "2026-12-01", "--root", root]);
    assert.notEqual(res.status, 0);
    assert.match(res.stderr, /Unreleased/);
    const manifest = JSON.parse(fs.readFileSync(path.join(root, "plugins/demo/plugin/.claude-plugin/plugin.json"), "utf8"));
    assert.equal(manifest.version, "1.0.0");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("notes extracts only the requested version section and writes --out", () => {
  const root = makeFixture({ unreleased: "- First item.\n- Second item.\n" });
  try {
    assert.equal(run(["bump", "demo", "1.1.0", "--date", "2026-12-01", "--root", root]).status, 0);
    const outPath = path.join(root, "notes.md");
    const res = run(["notes", "demo", "1.1.0", "--out", outPath, "--root", root]);
    assert.equal(res.status, 0, res.stderr);
    assert.equal(fs.readFileSync(outPath, "utf8"), "- First item.\n- Second item.\n");

    const stdoutRes = run(["notes", "demo", "1.0.0", "--root", root]);
    assert.equal(stdoutRes.status, 0, stdoutRes.stderr);
    assert.equal(stdoutRes.stdout, "- Initial release.\n");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("verify passes on clean bumped commit and detects version mismatch, dirty tree, and drift", () => {
  const root = makeFixture({ withDriver: false });
  try {
    assert.equal(run(["bump", "demo", "1.1.0", "--date", "2026-12-01", "--root", root]).status, 0);

    // Dirty tree must fail.
    const dirty = run(["verify", "demo", "1.1.0", "--root", root]);
    assert.equal(dirty.status, 1);
    assert.match(dirty.stdout, /FAIL\s+clean git working tree/);

    git(root, ["add", "."]);
    git(root, ["commit", "-q", "-m", "Bump demo to 1.1.0"]);
    const head = git(root, ["rev-parse", "HEAD"]);

    // Clean bumped commit passes.
    const ok = run(["verify", "demo", "1.1.0", "--head", head, "--root", root]);
    assert.equal(ok.status, 0, ok.stdout + ok.stderr);

    // Unrelated file change after head does not trip --head drift check.
    writeFile(root, "plugins/other/README.md", "# other\n");
    git(root, ["add", "."]);
    git(root, ["commit", "-q", "-m", "Other plugin change"]);
    const okOther = run(["verify", "demo", "1.1.0", "--head", head, "--root", root]);
    assert.equal(okOther.status, 0, okOther.stdout + okOther.stderr);

    // Release-path change after head trips --head drift check.
    writeFile(root, "plugins/demo/plugin/skills/alpha/SKILL.md", fs.readFileSync(
      path.join(root, "plugins/demo/plugin/skills/alpha/SKILL.md"), "utf8",
    ) + "\nExtra line\n");
    git(root, ["add", "."]);
    git(root, ["commit", "-q", "-m", "Drift in demo"]);
    const drifted = run(["verify", "demo", "1.1.0", "--head", head, "--root", root]);
    assert.equal(drifted.status, 1);
    assert.match(drifted.stdout, /FAIL\s+no drift from/);

    // Version mismatch trips verify.
    const wrongVer = run(["verify", "demo", "1.2.0", "--root", root]);
    assert.equal(wrongVer.status, 1);
    assert.match(wrongVer.stdout, /FAIL\s+manifest version/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("bump refuses noisy Unreleased entries atomically without editing files", () => {
  const badEntries = [
    ["### Validation\n\n- Ran 12 tests.", /disallowed heading "### Validation"/],
    ["### Known issues\n\n- Something open.", /disallowed heading "### Known issues"/],
    ["- Details in research/2026-12-01-foo/README.md.", /internal repository paths/],
    ["- Covered by evals/suite.test.mjs.", /internal repository paths/],
    ["- Recorded in decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md and DESIGN.md.", /internal repository paths/],
    ["- Fixed clarity invocation (E141) per D12 and ADR-0002.", /internal defect\/decision IDs \(E141, D12, ADR-0002\)/],
    ["- Known issues: see ISSUES.md.", /Known issues.*ISSUES\.md/],
    ["- Valid entry.\n\n## Fixed\n\n- Accidentally used level-2 heading.", /unexpected changelog heading "## Fixed"/],
    ["Unbulleted prose paragraph without a bullet.", /use "- " bullets instead of unbulleted prose/],
    [`- ${"x".repeat(401)}`, /is 401 chars \(max 400\)/],
  ];
  for (const [unreleased, want] of badEntries) {
    const root = makeFixture({ unreleased });
    try {
      const res = run(["bump", "demo", "1.1.0", "--date", "2026-12-01", "--root", root]);
      assert.notEqual(res.status, 0, `expected failure for: ${unreleased}`);
      assert.match(res.stderr, want, `wrong error for ${unreleased}: ${res.stderr}`);
      const manifest = JSON.parse(fs.readFileSync(path.join(root, "plugins/demo/plugin/.claude-plugin/plugin.json"), "utf8"));
      assert.equal(manifest.version, "1.0.0", "bump mutated plugin.json despite invalid Unreleased");
      const cl = fs.readFileSync(path.join(root, "plugins/demo/CHANGELOG.md"), "utf8");
      assert.match(cl, /^## Unreleased$/m, "bump mutated CHANGELOG.md despite invalid Unreleased");
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
});

test("notes and verify reject invalid sections and allow large multi-section releases with concise bullets", () => {
  const manyBullets = [
    "### Breaking",
    "",
    "- Require explicit invocation for clarity across hosts.",
    "",
    "### Added",
    "",
    ...Array.from({ length: 15 }, (_, i) => `- Add concise user-facing capability ${i + 1} with E2E, UTF-8, SHA-256, 3D, and Node 24 support.`),
    "",
    "### Fixed",
    "",
    "- Handle quoted paths cleanly on macOS and Linux.",
  ].join("\n");
  const root = makeFixture({ unreleased: manyBullets });
  try {
    const bumpRes = run(["bump", "demo", "2.0.0", "--date", "2026-12-09", "--root", root]);
    assert.equal(bumpRes.status, 0, bumpRes.stderr + bumpRes.stdout);
    assert.equal(run(["notes", "demo", "2.0.0", "--root", root]).status, 0);
    git(root, ["add", "."]);
    git(root, ["commit", "-q", "-m", "Bump demo to 2.0.0"]);
    const verOk = run(["verify", "demo", "2.0.0", "--root", root]);
    assert.equal(verOk.status, 0, verOk.stdout + verOk.stderr);

    // Inject internal noise into 2.0.0 and confirm both notes and verify reject it.
    const clPath = path.join(root, "plugins/demo/CHANGELOG.md");
    fs.writeFileSync(
      clPath,
      fs.readFileSync(clPath, "utf8").replace("## 1.0.0", "### Known issues\n\n- E999 remains open.\n\n## 1.0.0"),
      "utf8",
    );
    const badNotes = run(["notes", "demo", "2.0.0", "--root", root]);
    assert.notEqual(badNotes.status, 0);
    assert.match(badNotes.stderr, /disallowed heading "### Known issues"/);

    const badVerify = run(["verify", "demo", "2.0.0", "--root", root]);
    assert.equal(badVerify.status, 1);
    assert.match(badVerify.stdout, /FAIL\s+release notes format/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("notes and verify reject unexpected level-2 changelog headings such as ## Fixed", () => {
  const root = makeFixture({ unreleased: "- Valid feature.\n" });
  try {
    assert.equal(run(["bump", "demo", "1.1.0", "--date", "2026-12-09", "--root", root]).status, 0);
    const clPath = path.join(root, "plugins/demo/CHANGELOG.md");
    fs.writeFileSync(
      clPath,
      fs.readFileSync(clPath, "utf8").replace("## 1.0.0", "## Fixed\n\n- Mistyped heading.\n\n## 1.0.0"),
      "utf8",
    );
    git(root, ["add", "."]);
    git(root, ["commit", "-q", "-m", "Bump demo to 1.1.0"]);

    const badNotes = run(["notes", "demo", "1.1.0", "--root", root]);
    assert.notEqual(badNotes.status, 0);
    assert.match(badNotes.stderr, /unexpected changelog heading "## Fixed"/);

    const badVerify = run(["verify", "demo", "1.1.0", "--root", root]);
    assert.equal(badVerify.status, 1);
    assert.match(badVerify.stdout, /FAIL\s+changelog headings:.*unexpected changelog heading "## Fixed"/);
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
