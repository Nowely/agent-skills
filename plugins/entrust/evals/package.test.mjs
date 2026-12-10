#!/usr/bin/env node
// What ships, and what version it says it is.
//
//   node evals/package.test.mjs
//
// The marketplace entry names ROOT, the plugin's installed directory, as its source, so the payload IS that subtree:
// everything git tracks under it is installed into a user's plugin cache. Nothing asserted what must be
// in it, and nothing compared the places the version is written against each other or against the tag.

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { EVALS, ROOT, VERSION, measured, parseCount, registry, runCases, skip, spawnNode,
         summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const git = (args) => spawnSync("git", ["-C", ROOT, ...args], { encoding: "utf8" });
// A checkout with no .git in it (a source archive) has the payload and the suites and no git. Every
// case below that reads git announces itself there instead of failing, or run-all there is red on its
// second suite with a message saying every payload file is missing.
const hasRepo = git(["rev-parse", "--git-dir"]).status === 0;
// The repository's catalogue: .claude-plugin/ at the top of the checkout, three levels above ROOT.
const CATALOGUE = path.join(ROOT, "..", "..", "..", ".claude-plugin", "marketplace.json");
// Every skill page the tree holds, read from the directory rather than listed: a new skill is a new copy
// of the version and a new set of links the day its directory appears.
const skillPages = fs.readdirSync(path.join(ROOT, "skills"), { withFileTypes: true })
  .filter((d) => d.isDirectory()).map((d) => `skills/${d.name}/SKILL.md`).sort();

// ------------------------------------------------------------------ version

test("plugin.json, every SKILL.md and the driver state one version",
  "a saved report names the driver that produced it, and an install names the plugin; hand-maintained copies drifted silently for a release, and every new skill adds one nobody bumps",
  () => {
    const plugin = JSON.parse(read(".claude-plugin/plugin.json")).version;
    // The Agent Skills spec puts version under `metadata`; a top-level `version` is an unknown frontmatter
    // key and strict packaging rejects it, so this reads the nested one and nothing else.
    const metaVersion = (rel) =>
      /^metadata:\s*$[\s\S]*?^\s+version:\s*"?([^"\s]+)"?\s*$/m.exec(read(rel).split("---")[1] ?? "")?.[1] ?? null;
    const seen = {
      "plugin.json": plugin,
      ...Object.fromEntries(skillPages.map((p) => [`${p} metadata.version`, metaVersion(p)])),
      "driver VERSION": VERSION,
    };
    const disagree = Object.entries(seen).filter(([, v]) => v !== VERSION);
    return disagree.length === 0 || `versions disagree: ${JSON.stringify(seen)}`;
  });

test("marketplace.json describes the same plugin as plugin.json",
  "the marketplace entry is a second copy of the plugin's name and description, and a marketplace listing that names a plugin the manifest does not is an install that fails at the last step",
  () => {
    const plugin = JSON.parse(read(".claude-plugin/plugin.json"));
    // The catalogue is the repository's, not the plugin's: one file lists every plugin, so it sits three
    // levels above this tree. An installed plugin is a copy of this directory alone, with no marketplace
    // above it, so the case announces itself there rather than failing on a file that was never shipped.
    const catalogue = CATALOGUE;
    if (!fs.existsSync(catalogue)) return skip("no marketplace above this tree, so there is no entry to compare");
    const entry = JSON.parse(fs.readFileSync(catalogue, "utf8")).plugins.find((p) => p.name === plugin.name);
    if (!entry) return `marketplace.json lists no plugin named ${plugin.name}`;
    return entry.description === plugin.description || "the two descriptions differ";
  });

test("every marketplace source is a plugin's installed directory, and holds none of its working material",
  "an install copies the whole directory an entry's source names, and `claude plugin validate` passed a source naming a directory with no plugin.json and one naming no directory at all (2026-09-26): a source one level too high installs nothing, and one that holds the suites, the research, the ledger, the changelog, the decisions or the protocol schemas ships them to every user",
  () => {
    if (!fs.existsSync(CATALOGUE)) return skip("no marketplace above this tree, so there are no sources to resolve");
    const top = path.dirname(path.dirname(CATALOGUE));
    const WORKING = ["AGENTS.md", "DESIGN.md", "evals", "research", "decisions", "ISSUES.md", "CHANGELOG.md", "DECISIONS.md"];
    const problems = [];
    const entries = JSON.parse(fs.readFileSync(CATALOGUE, "utf8")).plugins ?? [];
    for (const e of entries) {
      if (typeof e.source !== "string" || !e.source.startsWith("./")) { problems.push(`${e.name}: source ${JSON.stringify(e.source)} is not a path in this repository`); continue; }
      const dir = path.resolve(top, e.source);
      const manifest = path.join(dir, ".claude-plugin", "plugin.json");
      if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) { problems.push(`${e.name}: source ${e.source} is not a directory`); continue; }
      if (!fs.existsSync(manifest)) { problems.push(`${e.name}: source ${e.source} holds no .claude-plugin/plugin.json`); continue; }
      const name = JSON.parse(fs.readFileSync(manifest, "utf8")).name;
      if (name !== e.name) problems.push(`${e.name}: source ${e.source} holds the plugin ${JSON.stringify(name)}`);
      const carried = [...WORKING.filter((w) => fs.existsSync(path.join(dir, w))),
        ...fs.readdirSync(dir).filter((n) => /^schema-\d/.test(n))];
      if (carried.length) problems.push(`${e.name}: source ${e.source} would install ${carried.join(", ")}`);
    }
    return entries.length > 0 && problems.length === 0 || problems.join("; ") || "marketplace.json lists no plugin";
  });

test("an entrust@ tag on HEAD is the version the tree claims",
  "the tag is what a user installs at; a tree that says 0.6.0 under an entrust@0.7.0 tag ships the wrong driver under the right name",
  () => {
    if (!hasRepo) return skip("no git repository here, so no tag names this tree");
    // One tag namespace serves every plugin here, so a sibling's release must not answer for this
    // tree: `<plugin>@<version>` is the form the multi-package release tools generate.
    const tags = git(["tag", "--list", "entrust@*", "--points-at", "HEAD"]);
    if (tags.status !== 0) return `git tag --points-at failed: ${tags.error?.message ?? String(tags.stderr).trim()}`;
    const named = tags.stdout.split("\n").map((t) => t.trim()).filter(Boolean);
    const onHead = named.filter((t) => /^entrust@\d+\.\d+\.\d+$/.test(t));
    const malformed = named.filter((t) => !onHead.includes(t));
    if (malformed.length) return `HEAD carries ${malformed.join(", ")}, which is not <plugin>@<version>`;
    // Only the tag ON HEAD, because RELEASING.md tags after the merge and the suites run before it: the
    // newest tag in the repository names the PREVIOUS release for the whole of a release preparation,
    // and comparing against that makes every such run red. A shallow clone (actions/checkout's default)
    // fetches no tags and lands here too. Announced rather than silently counted as agreement, so a
    // green run cannot come to mean "there was nothing to check".
    if (!onHead.length) return skip("HEAD carries no entrust@ tag; the version is compared at the tag, not before it");
    const wrong = onHead.filter((t) => t.slice("entrust@".length) !== VERSION);
    return wrong.length === 0 || `HEAD carries ${wrong.join(", ")} and the tree says ${VERSION}`;
  });

// ------------------------------------------------------------------ content

// ------------------------------------------------------------------ model names

test("no skill page names a Codex model by its version",
  "the driver resolves astra, sol, terra and luna to the newest model of that name the catalogue lists; a version written on a page went stale the day GPT-6 Sol shipped and kept agents on GPT-5.6 Sol, while the Claude names beside it moved on their own",
  () => {
    const pages = [];
    const walk = (rel) => {
      for (const d of fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })) {
        const r = `${rel}/${d.name}`;
        if (d.isDirectory()) walk(r); else if (d.name.endsWith(".md")) pages.push(r);
      }
    };
    walk("skills");
    walk("modules");
    const hits = pages.flatMap((rel) => read(rel).split("\n").map((l, i) => [rel, i + 1, l]))
      .filter(([, , l]) => /\bgpt-\d/.test(l)).map(([rel, n, l]) => `${rel}:${n}: ${l.trim().slice(0, 80)}`);
    return pages.length > 0 && hits.length === 0 || `a page names a versioned model: ${hits.join("; ") || "no pages found"}`;
  });

// Everything git tracks under ROOT, which is exactly what an install copies: the marketplace source
// names that directory, and `git -C ROOT ls-files` lists it and nothing above or beside it.
const tracked = (() => {
  const r = git(["ls-files", "-z"]);
  return r.status === 0 ? r.stdout.split("\0").filter(Boolean)
    .filter((f) => fs.existsSync(path.join(ROOT, f))) : null;
})();

test("git can list the payload (the content cases below are sound)",
  "the content cases read this list; the floor sits far below the tree's real count but still catches an empty or near-empty list, which would let every content case below pass vacuously",
  () => {
    if (!hasRepo) return skip("no git repository here, so there is no payload list to build");
    return (tracked && tracked.length > 15) || `git ls-files returned ${tracked ? tracked.length : "an error"}`;
  });

test("every file the plugin needs to run is in the payload",
  "an install is a copy of this tree: a file left untracked is a file the user does not get, and the failure lands at delegation time as exit 90 or a missing reference",
  () => {
    if (!hasRepo) return skip("no git repository here; what an install carries is decided in the checkout it was cut from");
    // Fixed contract anchors at the root, plus recursive discovery across every skill's scripts,
    // schemas, Codex invocation policy, shared modules, and plugin agents so newly added files are covered on day one.
    const walk = (relDir, pred) => {
      const abs = path.join(ROOT, relDir);
      if (!fs.existsSync(abs)) return [];
      const out = [];
      for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
        const rel = `${relDir}/${e.name}`;
        if (e.isDirectory()) out.push(...walk(rel, pred));
        else if (pred(e.name)) out.push(rel);
      }
      return out.sort();
    };
    const skillDirs = fs.readdirSync(path.join(ROOT, "skills"), { withFileTypes: true })
      .filter((d) => d.isDirectory()).map((d) => `skills/${d.name}`).sort();
    const modulePages = walk("modules", (n) => n.endsWith(".md"));
    const required = [
      ".claude-plugin/plugin.json",
      "package.json",
      "skills/claude/adapter.json", "skills/codex/adapter.json", "skills/opencode/adapter.json",
      "LICENSE", "README.md",
      ...skillPages,
      ...skillDirs.flatMap((dir) => [
        ...walk(`${dir}/scripts`, (n) => /\.(mjs|js|css)$/.test(n)),
        ...walk(`${dir}/schemas`, (n) => n.endsWith(".json")),
        ...(fs.existsSync(path.join(ROOT, dir, "agents/openai.yaml")) ? [`${dir}/agents/openai.yaml`] : []),
      ]),
      ...walk("modules", (n) => /\.(mjs|json|md)$/.test(n)),
      ...walk("agents", (n) => n.endsWith(".md")),
    ];
    // The suites are not in that list: they sit beside ROOT, and what installs is ROOT alone.
    const have = new Set(tracked ?? []);
    const missing = required.filter((f) => !have.has(f));
    // Every reference a SKILL.md or shared module page sends the reader to, resolved rather than listed here:
    // a new one is covered the moment it is linked, and a link to a file nobody committed is caught before release.
    const linked = [...skillPages, ...modulePages].flatMap((page) => [...read(page).matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)]
      .map((m) => m[1].split("#")[0])
      .filter((t) => t && !/^[a-z]+:/.test(t))                     // an external URL is not part of the payload
      .map((t) => path.relative(ROOT, path.resolve(path.dirname(path.join(ROOT, page)), t)).split(path.sep).join("/")));
    const dangling = [...new Set(linked)].filter((f) => !have.has(f));
    const problems = [];
    if (missing.length) problems.push(`not tracked, so not shipped: ${missing.join(", ")}`);
    if (dangling.length) problems.push(`SKILL.md or module page links to files the payload does not carry: ${dangling.join(", ")}`);
    return problems.length === 0 || problems.join("; ");
  });

test("the shipped five-field schema is strict and carries the default size caps",
  "an orchestrated return gets one installed contract, with local limits the driver can enforce",
  () => {
    const file = path.join(ROOT, "modules/adapter/five-fields.schema.json");
    const s = JSON.parse(fs.readFileSync(file, "utf8"));
    const names = ["status", "result", "evidence", "artifacts", "open"];
    if (s.type !== "object" || s.additionalProperties !== false || JSON.stringify(s.required) !== JSON.stringify(names)
      || JSON.stringify(Object.keys(s.properties)) !== JSON.stringify(names)) return "five-field strict shape differs";
    if (JSON.stringify(s.properties.status.enum) !== JSON.stringify(["done", "partial", "blocked"])) return "status enum differs";
    if (s.properties.result.maxLength !== 4800 || s.properties.evidence.maxItems !== 40
      || s.properties.artifacts.maxItems !== 40 || s.properties.open.maxItems !== 20
      || s.properties.evidence.items.maxLength !== 1000 || s.properties.artifacts.items.maxLength !== 300
      || s.properties.open.items.maxLength !== 1000) return "default caps differ";
    return names.slice(2).every((k) => s.properties[k].type === "array" && s.properties[k].items.type === "string")
      || "an array does not contain strings";
  });

test("documented module commands succeed from a sibling-symlink skill installation",
  "linking individual skills/<name> directories side by side breaks lexical <skill-dir>/../../modules paths in Node; documented commands must resolve the physical plugin root before walking up",
  () => {
    // Guard against bare lexical ../../modules invocations returning in any skill or module page.
    const bareHits = [];
    for (const rel of [...skillPages, "skills/orchestrate/references/roles.md", "modules/adapter/README.md", "modules/adapter/external.md", "modules/workspace/README.md"]) {
      const text = read(rel);
      if (/node\s+["']?(?:<skill-dir>|\$\{CLAUDE_SKILL_DIR\})\/\.\.\/\.\.\/modules\//.test(text)
          || /\$\{CLAUDE_SKILL_DIR\}\/\.\.\/\.\.\/modules\//.test(text))
        bareHits.push(rel);
    }
    if (bareHits.length) return `bare lexical ../../modules path found in: ${bareHits.join(", ")}`;

    const base = tempDir("entrust-sibling-links-");
    const links = path.join(base, "skills"), scratch = path.join(base, "tmp"), state = path.join(base, "state"), proj = path.join(base, "proj");
    fs.mkdirSync(links, { recursive: true });
    fs.mkdirSync(scratch, { recursive: true });
    fs.mkdirSync(state, { recursive: true });
    fs.mkdirSync(proj, { recursive: true });
    for (const d of fs.readdirSync(path.join(ROOT, "skills"), { withFileTypes: true }).filter((e) => e.isDirectory()))
      fs.symlinkSync(path.join(ROOT, "skills", d.name), path.join(links, d.name));

    const env = { ...process.env, TMPDIR: scratch, ENTRUST_STATE_DIR: state, ENTRUST_TEMP_CONTEXT: "" };
    const runBash = (cmd) => spawnSync("bash", ["-c", cmd], { cwd: proj, env, encoding: "utf8", timeout: 30_000 });
    const problems = [];

    // 1. cleanup/SKILL.md step 1 listing command
    const cleanupLine = read("skills/cleanup/SKILL.md").split("\n").find((l) => l.includes("modules/workspace/run.mjs") && l.includes("cleanup.mjs"));
    if (!cleanupLine) problems.push("cleanup/SKILL.md listing command not found");
    else {
      const cmd = cleanupLine.trim().replaceAll("<skill-dir>", path.join(links, "cleanup"));
      const r = runBash(cmd);
      if (r.status !== 0 || !/^snapshot: /m.test(r.stdout))
        problems.push(`cleanup linked run failed (${r.status}): ${(r.stderr || r.stdout).trim().slice(0, 200)}`);
    }

    // 2. analyst/SKILL.md step 1 (latest + init)
    const analystText = read("skills/analyst/SKILL.md");
    const analystResolve = /PLUGIN_ROOT="\$\([^)]+\)"/.exec(analystText)?.[0];
    if (!analystResolve) problems.push("analyst/SKILL.md lacks physical PLUGIN_ROOT resolution");
    else {
      const prefix = analystResolve.replaceAll("<skill-dir>", path.join(links, "analyst"));
      const rLatest = runBash(`${prefix} && node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest`);
      const rInit = runBash(`${prefix} && node "$PLUGIN_ROOT/modules/workspace/run.mjs" init`);
      if (rLatest.status !== 0 || !/^RUN=none$/m.test(rLatest.stdout))
        problems.push(`analyst linked latest failed (${rLatest.status}): ${(rLatest.stderr || rLatest.stdout).trim().slice(0, 200)}`);
      if (rInit.status !== 0 || !fs.existsSync(rInit.stdout.trim()))
        problems.push(`analyst linked init failed (${rInit.status}): ${(rInit.stderr || rInit.stdout).trim().slice(0, 200)}`);
    }

    // 3. orchestrate/SKILL.md step 1 (run) + Other providers (adapter-status) + roles.md (capture-check)
    const orchRun = /`([^`]*modules\/workspace\/run\.mjs[^`]*)`/.exec(read("skills/orchestrate/SKILL.md"))?.[1];
    const orchStatus = /`([^`]*modules\/adapter\/adapter-status\.mjs[^`]*)`/.exec(read("skills/orchestrate/SKILL.md"))?.[1];
    const orchCheck = /`([^`]*modules\/workspace\/capture-check\.mjs[^`]*)`/.exec(read("skills/orchestrate/references/roles.md"))?.[1];
    if (!orchRun || !orchStatus || !orchCheck) problems.push("orchestrate documented module commands missing");
    else {
      const rRun = runBash(orchRun.replaceAll("<skill-dir>", path.join(links, "orchestrate")));
      if (rRun.status !== 0 || !/"scope":/.test(rRun.stdout))
        problems.push(`orchestrate linked run failed (${rRun.status}): ${(rRun.stderr || rRun.stdout).trim().slice(0, 200)}`);
      const rStatus = runBash(orchStatus.replaceAll("<skill-dir>", path.join(links, "orchestrate"))
        .replace("<the adapter of the host's own provider>", "codex --skip claude --skip opencode"));
      if (rStatus.status !== 0 || !/"adapters":/.test(rStatus.stdout))
        problems.push(`orchestrate linked adapter-status failed (${rStatus.status}): ${(rStatus.stderr || rStatus.stdout).trim().slice(0, 200)}`);
      const ledger = path.join(scratch, "check.jsonl");
      const rCheck = runBash(orchCheck.replaceAll("<skill-dir>", path.join(links, "orchestrate"))
        .replace("<question>", "smoke").replace("<file>", ledger).replace("<command>", "printf ok"));
      if (rCheck.status !== 0 || !fs.existsSync(ledger))
        problems.push(`orchestrate linked capture-check failed (${rCheck.status}): ${(rCheck.stderr || rCheck.stdout).trim().slice(0, 200)}`);
    }

    // 4. coordinate/SKILL.md and rnd/SKILL.md workspace commands
    const coordResolve = /PLUGIN_ROOT="\$\([^)]+\)"/.exec(read("skills/coordinate/SKILL.md"))?.[0];
    const rndRun = /`([^`]*modules\/workspace\/run\.mjs[^`]*)`/.exec(read("skills/rnd/SKILL.md"))?.[1];
    if (!coordResolve || !rndRun) problems.push("coordinate or rnd documented workspace command missing");
    else {
      const rCoord = runBash(`${coordResolve.replaceAll("<skill-dir>", path.join(links, "coordinate"))} && node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest`);
      if (rCoord.status !== 0 || !/^RUN=/m.test(rCoord.stdout))
        problems.push(`coordinate linked latest failed (${rCoord.status}): ${(rCoord.stderr || rCoord.stdout).trim().slice(0, 200)}`);
      const rRnd = runBash(`${rndRun.replaceAll("<skill-dir>", path.join(links, "rnd"))} latest`);
      if (rRnd.status !== 0 || !/^RUN=/m.test(rRnd.stdout))
        problems.push(`rnd linked latest failed (${rRnd.status}): ${(rRnd.stderr || rRnd.stdout).trim().slice(0, 200)}`);
    }

    // 5. codex/SKILL.md physical <plugin-root> expression resolves five-fields.schema.json and agent-run.mjs
    const codexExpr = /`<plugin-root>` is `(\$\([^`]+\))`/.exec(read("skills/codex/SKILL.md"))?.[1];
    if (!codexExpr) problems.push("codex/SKILL.md physical <plugin-root> expression missing");
    else {
      const rCodex = runBash(`P="${codexExpr.replaceAll("${CLAUDE_SKILL_DIR}", path.join(links, "codex"))}" && test -f "$P/modules/adapter/five-fields.schema.json" && node "$P/modules/adapter/agent-run.mjs" --help`);
      if (rCodex.status !== 0)
        problems.push(`codex linked <plugin-root> failed (${rCodex.status}): ${(rCodex.stderr || rCodex.stdout).trim().slice(0, 200)}`);
    }

    return problems.length === 0 || problems.join("; ");
  });

test("no local artifact is in the payload",
  "`source: \"./\"` makes every tracked file part of the install; a committed .claude/settings.local.json ships one machine's model pin to every user, and a stale .entrust.lock ships a lock",
  () => {
    if (!hasRepo) return skip("no git repository here, so there is no payload list to check for local artifacts");
    const REJECT = [
      [/^\.claude\//, "Claude Code's per-checkout state"],
      [/(^|\/)\.DS_Store$/, "a Finder artifact"],
      [/\.lock$/, "a lock file"],
      [/(^|\/)node_modules\//, "an installed dependency tree"],
      [/(^|\/)\.env(\.|$)/, "an environment file"],
    ];
    const bad = [];
    for (const f of tracked ?? [])
      for (const [re, what] of REJECT) if (re.test(f)) bad.push(`${f} (${what})`);
    return bad.length === 0 || `tracked and would ship: ${bad.join(", ")}`;
  });

test("nothing in the payload is ignored by .gitignore",
  "the two rules disagreeing means one of them is dead: either a shipped file is about to be dropped by a fresh clone's tooling, or the ignore rule is decorative",
  () => {
    if (!hasRepo) return skip("no git repository here, so there is nothing tracked for the two rules to disagree about");
    const r = git(["ls-files", "-i", "-c", "--exclude-standard", "-z"]);
    if (r.status !== 0) return `git ls-files -i -c failed: ${r.error?.message ?? String(r.stderr).trim()}`;
    const both = r.stdout.split("\0").filter(Boolean);
    return both.length === 0 || `tracked AND ignored: ${both.join(", ")}`;
  });

// ------------------------------------------------------------------ the runner, and an installed root

// Here rather than in a suite of their own because their subject is this repository's own machinery —
// what an install carries, and how run-all counts what it ran — not the driver's behaviour.

const CONFORMANCE = path.join(EVALS, "conformance.test.mjs");
const runConformance = (args, env) => spawnNode([CONFORMANCE, ...args], { env, killAfterMs: 15000 }).done;
function schemaGenerator(body) {
  const d = tempDir("conformance-generator-"), bin = path.join(d, "codex"), marker = path.join(d, "schema-dir");
  fs.writeFileSync(bin, `#!/bin/sh\nif [ "$1" = "--version" ]; then echo codex-cli-test; exit 0; fi\nprintf '%s' "$4" > "$SCHEMA_MARKER"\n${body}\n`, { mode: 0o755 });
  return { bin, marker };
}
const removedSchemaDir = (marker) => fs.existsSync(marker) && !fs.existsSync(fs.readFileSync(marker, "utf8"));

test("conformance requires an observed Codex version before generating schemas",
  "the result must name the version actually checked rather than inventing one",
  async () => {
    const d = tempDir("conformance-version-"), bin = path.join(d, "codex"), marker = path.join(d, "generated");
    fs.writeFileSync(bin, `#!/bin/sh\nif [ "$1" = "--version" ]; then exit 8; fi\nprintf ran > "$SCHEMA_MARKER"\n`, { mode: 0o755 });
    const r = await runConformance([], { ENTRUST_CODEX: bin, SCHEMA_MARKER: marker });
    return r.code !== 0 && /cannot read Codex version: exit 8/.test(r.out) && !fs.existsSync(marker)
      || `exit ${r.code}: ${r.out} ${r.err}`;
  });

test("an explicit conformance skip never resolves Codex",
  "CI must skip deliberately without a locally installed CLI",
  async () => {
    const r = await runConformance(["--skip-conformance"], { ENTRUST_CODEX: path.join(tempDir("conformance-skip-"), "missing") });
    return r.code === 0 && /conformance: NOT RUN/.test(r.out) || `exit ${r.code}: ${r.out} ${r.err}`;
  });

test("conformance fails when the requested Codex CLI is absent",
  "a direct check must not pass or fall back when its explicit CLI is missing",
  async () => {
    const d = tempDir("conformance-missing-"), marker = path.join(d, "fallback-ran");
    fs.writeFileSync(path.join(d, "codex"), `#!/bin/sh\nprintf ran > "$FALLBACK_MARKER"\n`, { mode: 0o755 });
    const r = await runConformance([], { ENTRUST_CODEX: path.join(d, "missing"), PATH: d, FALLBACK_MARKER: marker });
    return r.code !== 0 && /FAIL.*usable Codex CLI/.test(r.out) && /ENTRUST_CODEX must be an absolute path/.test(r.err)
      && !fs.existsSync(marker) || `exit ${r.code}: ${r.out} ${r.err}`;
  });

test("a failed schema generator reports the cause and removes its temporary directory",
  "a failed generation must not pass or leave the generated bundle behind",
  async () => {
    const { bin, marker } = schemaGenerator("echo synthetic-error >&2; exit 17");
    const r = await runConformance([], { ENTRUST_CODEX: bin, SCHEMA_MARKER: marker });
    return r.code !== 0 && /schema generation failed: exit 17/.test(r.out) && /synthetic-error/.test(r.out)
      && removedSchemaDir(marker) || `exit ${r.code}: ${r.out} ${r.err}`;
  });

test("an incomplete generated schema bundle fails and is removed",
  "a successful generator exit must not hide missing protocol schemas",
  async () => {
    const { bin, marker } = schemaGenerator("exit 0");
    const r = await runConformance([], { ENTRUST_CODEX: bin, SCHEMA_MARKER: marker });
    return r.code !== 0 && /cannot read generated schema ServerNotification\.json/.test(r.out) && removedSchemaDir(marker)
      || `exit ${r.code}: ${r.out} ${r.err}`;
  });

function counterFixture(lines) {
  const d = tempDir("conformance-counts-");
  fs.mkdirSync(path.join(d, "lib"));
  fs.copyFileSync(CONFORMANCE, path.join(d, "conformance.test.mjs"));
  fs.writeFileSync(path.join(d, "fake-app-server.mjs"), 'export const SCENARIOS = { counter: {} };\n');
  const harness = [
    'import fs from "node:fs";',
    'import path from "node:path";',
    'export const DRIVER = "unused";',
    'export const resolveCodexBin = () => process.env.ENTRUST_CODEX;',
    'export const tempDir = (prefix) => fs.mkdtempSync(path.join(process.env.COUNTER_SCRATCH, prefix));',
    'export const codexShim = () => {};',
    'export function spawnNode(args, opts) { fs.writeFileSync(opts.env.FAKE_EMIT_LOG, process.env.COUNTER_MESSAGES); return { done: Promise.resolve({ code: 0 }) }; }',
  ].join("\n");
  fs.writeFileSync(path.join(d, "lib", "harness.mjs"), harness);
  const names = ["ServerNotification.json", "ServerRequest.json", "JSONRPCError.json", "v1/InitializeResponse.json",
    "v2/ThreadStartResponse.json", "v2/ThreadResumeResponse.json", "v2/TurnStartResponse.json", "v2/ConfigReadResponse.json",
    "v2/TurnInterruptResponse.json", "v2/ModelListResponse.json", "v2/GetAccountRateLimitsResponse.json"];
  const { bin, marker } = schemaGenerator(`mkdir -p "$4/v1" "$4/v2"\nfor name in ${names.join(" ")}; do printf '{"type":"object"}' > "$4/$name"; done`);
  return spawnNode([path.join(d, "conformance.test.mjs")], { env: {
    ENTRUST_CODEX: bin, SCHEMA_MARKER: marker, COUNTER_SCRATCH: d, COUNTER_MESSAGES: lines.join("\n") + "\n",
  }, killAfterMs: 15000 }).done;
}

const counterMessages = () => [
  { jsonrpc: "2.0", method: "notice", params: {} },
  { jsonrpc: "2.0", id: 1, method: "request", params: {} },
  { jsonrpc: "2.0", id: 2, result: {}, __method: "initialize" },
  { jsonrpc: "2.0", id: 3, error: {} },
  { jsonrpc: "2.0", id: 4, result: {}, __method: "skills/list" },
  { jsonrpc: "2.0", id: 5, result: {}, __method: "skills/list" },
  { jsonrpc: "2.0", id: 6, result: {} },
].map((m) => JSON.stringify(m));

test("conformance counts checked and repeated unchecked responses separately",
  "each response without a mapped schema must be counted, even when method names repeat or are missing",
  async () => {
    const r = await counterFixture(counterMessages());
    return r.code === 0
      && r.out.includes("4 message(s) checked: 1 notification(s), 1 server request(s), 1 response(s), 1 error response(s)")
      && r.out.includes("3 response(s) not checked (no schema mapped): skills/list, (response: method not recorded)")
      || `exit ${r.code}: ${r.out} ${r.err}`;
  });

test("conformance excludes unclassified and unparsable messages but counts failed checks",
  "unclassified or unparsable messages fail the case; a rejected schema check is still a check",
  async () => {
    const bad = JSON.stringify({ jsonrpc: "2.0", id: 7, result: "wrong", __method: "initialize" });
    const r = await counterFixture([...counterMessages(), bad, '{}', '{invalid']);
    return r.code !== 0 && r.out.includes("5 message(s) checked: 1 notification(s), 1 server request(s), 2 response(s), 1 error response(s)")
      && r.out.includes("3 response(s) not checked (no schema mapped)")
      && r.out.includes("response initialize: $: expected object, got string")
      && r.out.includes("neither a notification, a request nor a response: {}") && r.out.includes("unparsable line: {invalid")
      || `exit ${r.code}: ${r.out} ${r.err}`;
  });

// The two cases that re-run this suite inside a copy set this, or the copy would copy itself.
const NESTED = process.env.ENTRUST_EVAL_NESTED === "1";

// A checkout with no .git, as a source archive makes one: the payload and the suites, each where it sits
// relative to the other, every tracked file and nothing else.
const TOP = (() => { let t = ROOT; while (path.relative(t, EVALS).startsWith("..")) t = path.dirname(t); return t; })();
function payloadCopy(name) {
  const d = tempDir(`codex-payload-${name}-`);
  const suites = git(["-C", EVALS, "ls-files", "-z"]).stdout.split("\0").filter(Boolean)
    .filter((f) => fs.existsSync(path.join(EVALS, f)));
  for (const [from, files] of [[ROOT, tracked], [EVALS, suites]]) for (const f of files) {
    const dest = path.join(d, path.relative(TOP, from), f);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(from, f), dest);
  }
  return d;
}
const runSuiteIn = (dir) => spawnNode([path.join(dir, path.relative(TOP, EVALS), "package.test.mjs")],
  { env: { ENTRUST_EVAL_NESTED: "1" }, killAfterMs: 120000 }).done;

test("this suite is green from a checkout that has no .git",
  "a source archive is a checkout without git metadata; there git answers nothing, and the cases that read it used to FAIL — three of seven — which stopped run-all on its second suite with a message saying every payload file was missing",
  async () => {
    if (NESTED) return skip("this run IS the copy");
    if (!tracked) return skip("no git repository here to copy a payload out of");
    const { code, out } = await runSuiteIn(payloadCopy("nogit"));
    if (code !== 0) return `exit ${code} without a repository: ${out.match(/^FAIL.*/m)?.[0] ?? out.trim().slice(-200)}`;
    const summary = out.trim().split("\n").at(-1);
    const m = /^all (\d+) passed, (\d+) skipped/.exec(summary);
    if (!m) return `the summary does not separate what ran from what could not: ${summary}`;
    return Number(m[2]) >= 3 || `expected the git cases to announce themselves; got ${summary}`;
  });

test("an entrust@ tag on HEAD that disagrees with the tree is a failure",
  "the tag comparison now waits for a tagged HEAD, so between releases nothing exercises it: without this case the gate could rot silently and ship a tree whose version is not the tag it was cut at",
  async () => {
    if (NESTED) return skip("this run IS the copy");
    if (!tracked) return skip("no git repository here to copy a payload out of");
    const d = payloadCopy("tagged");
    const g = (...a) => spawnSync("git", ["-C", d, "-c", "commit.gpgsign=false", "-c", "user.email=evals@invalid",
                                          "-c", "user.name=evals", ...a], { encoding: "utf8" });
    if (g("init", "-q").status !== 0) return skip("git init does not work here");
    if (g("add", "-A").status !== 0 || g("commit", "-q", "-m", "payload").status !== 0) return skip("git commit does not work here");
    if (g("tag", "entrust@9.9.9").status !== 0) return "git tag failed in the scratch repository";
    const { code, out } = await runSuiteIn(d);
    if (code === 0) return `an entrust@9.9.9 tag over ${VERSION} left the suite green: ${out.trim().split("\n").at(-1)}`;
    return /HEAD carries entrust@9\.9\.9 and the tree says/.test(out)
      || `it went red for another reason: ${out.match(/^FAIL.*/m)?.[0] ?? out.trim().slice(-200)}`;
  });

test("parseCount tells a suite that ran from one that did not",
  "run-all counts green suites out of these strings; the forms it cannot read used to land as \"?\" and count as green, so a suite whose summary prose drifted was reported as passing",
  () => {
    const forms = [
      ["\nall 76 passed\n", "76", true],
      ["\nall 74 passed, 2 skipped: a; b\n", "74 passed, 2 skipped", true],
      ["\n7 skipped (codex binary absent)\n", "7 skipped", false],
      ["\n3 skipped (codex binary absent)\nall 4 cases that ran agree\n", "4", true],
      ["orchestrate-live: NOT RUN (set ORCHESTRATE_LIVE=1)\n", "not run", false],
      ["\n2/76 failed\n", "?", false],
      // Parseable and green-looking, having measured nothing: every case skipped, or a suite whose
      // whole inventory was empty.
      ["\nall 0 passed, 11 skipped: a\n", "0 passed, 11 skipped", false],
      ["\nall 0 passed\n", "0", false],
      ["# pass 12\n# fail 0\n# skipped 0\n", "12", true],
      ["# pass 3\n# fail 0\n# skipped 2\n", "3 passed, 2 skipped", true],
      ["# pass 0\n# fail 0\n# skipped 2\n", "0 passed, 2 skipped", false],
      ["# pass 3\n# fail 1\n# skipped 0\n", "?", false],
      ["ℹ pass 17\nℹ fail 0\nℹ skipped 0\n", "17", true],
      ["ℹ pass 4\nℹ fail 0\nℹ skipped 1\n", "4 passed, 1 skipped", true],
      ["ℹ pass 2\nℹ fail 1\nℹ skipped 0\n", "?", false],
    ];
    const wrong = forms.filter(([out, want, green]) => parseCount(out) !== want || measured(parseCount(out)) !== green)
      .map(([out, want]) => `${JSON.stringify(out.trim())} -> ${parseCount(out)}, expected ${want}`);
    return wrong.length === 0 || wrong.join("; ");
  });

test("run-all skips only conformance when explicitly requested",
  "CI must report conformance as not run without skipping the other suites or starting Codex",
  async () => {
    const d = tempDir("codex-runall-skip-");
    fs.mkdirSync(path.join(d, "lib"));
    fs.copyFileSync(path.join(EVALS, "run-all.mjs"), path.join(d, "run-all.mjs"));
    fs.writeFileSync(path.join(d, "lib", "counts.mjs"),
      `export * from ${JSON.stringify(pathToFileURL(path.join(EVALS, "lib", "counts.mjs")).href)};\n`);
    // The real lock module too, and a lock of its own: the outer run-all holds the default one.
    fs.writeFileSync(path.join(d, "lib", "run-lock.mjs"),
      `export * from ${JSON.stringify(pathToFileURL(path.join(EVALS, "lib", "run-lock.mjs")).href)};\n`);
    const files = fs.readdirSync(EVALS).filter((n) => n.endsWith(".test.mjs"));
    for (const f of files) {
      const script = f === "conformance.test.mjs"
        ? `if (!process.argv.includes("--skip-conformance")) process.exit(9); console.log("conformance: NOT RUN");\n`
        : `if (process.argv.includes("--skip-conformance")) process.exit(9); console.log("all 1 passed");\n`;
      fs.writeFileSync(path.join(d, f), script);
    }
    const { code, out } = await spawnNode([path.join(d, "run-all.mjs"), "--skip-conformance"], { env: { RUN_ALL_LOCK: path.join(d, "lock") }, killAfterMs: 60000 }).done;
    return code === 0 && out.includes(`run-all: ${files.length - 1}/${files.length} suites green, 1 not run`)
      && /conformance not run/.test(out) || `exit ${code}: ${out.trim().split("\n").at(-1)}`;
  });

test("run-all fails on a suite a signal killed",
  "a killed child reports `code` null and `process.exit(null)` exits 0, so a suite that was killed — out of memory, out of a sandbox — used to end run-all green",
  async () => {
    const d = tempDir("codex-runall-");
    fs.mkdirSync(path.join(d, "lib"));
    fs.copyFileSync(path.join(EVALS, "run-all.mjs"), path.join(d, "run-all.mjs"));
    // The real counts through a one-line re-export: run-all resolves it relatively, and a copy of it
    // would be a second parseCount that could disagree with the one being tested.
    fs.writeFileSync(path.join(d, "lib", "counts.mjs"),
      `export * from ${JSON.stringify(pathToFileURL(path.join(EVALS, "lib", "counts.mjs")).href)};\n`);
    // The real lock module too, and a lock of its own: the outer run-all holds the default one.
    fs.writeFileSync(path.join(d, "lib", "run-lock.mjs"),
      `export * from ${JSON.stringify(pathToFileURL(path.join(EVALS, "lib", "run-lock.mjs")).href)};\n`);
    // run-all refuses to start unless its hand-ordered list matches the directory, so the stub tree
    // carries every suite name — each one killing itself, whichever the runner reaches first.
    for (const f of fs.readdirSync(EVALS).filter((n) => n.endsWith(".test.mjs")))
      fs.writeFileSync(path.join(d, f), `process.kill(process.pid, "SIGKILL");\n`);
    const { code, out } = await spawnNode([path.join(d, "run-all.mjs")], { env: { RUN_ALL_LOCK: path.join(d, "lock") }, killAfterMs: 60000 }).done;
    if (code === 0) return `run-all exited 0 on a suite that was killed: ${out.trim().split("\n").at(-1)}`;
    return /run-all: \S+ FAILED \(killed by SIG/.test(out) || `the summary does not name the signal: ${out.trim().split("\n").at(-1)}`;
  });

process.exit(summarize(await runCases(CASES), CASES.length));
