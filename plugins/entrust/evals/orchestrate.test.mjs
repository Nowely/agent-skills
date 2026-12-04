#!/usr/bin/env node
// Portable orchestration boundaries and executable recipes. Behaviour is checked separately
// with independent agents; prose wording is not a stable runtime contract.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT, registry, runCases, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();

test("skills requests apply to each invocation with their stated scope",
  "task-wide requests must reach continuations, while one-off requests must not carry forward",
  () => {
    const policy = fs.readFileSync(path.join(ROOT, "skills/orchestrate/references/launch.md"), "utf8");
    const external = fs.readFileSync(path.join(ROOT, "skills/orchestrate/references/external.md"), "utf8");
    const claude = fs.readFileSync(path.join(ROOT, "skills/claude/SKILL.md"), "utf8");
    const codex = fs.readFileSync(path.join(ROOT, "skills/codex/references/models.md"), "utf8");
    return policy.includes("Do not use skills in this invocation")
      && policy.includes("every affected launch and continuation without asking")
      && policy.includes("for a single invocation, do not carry it to another")
      && policy.includes("not removal from the runtime's catalogue")
      && policy.includes("thread may still contain skills read earlier")
      && policy.includes("without inherited history") && policy.includes("omit `RESUME:`")
      && policy.includes("host's no-history fork") && codex.includes('fork_turns: "none"')
      && external.includes("launch.md#skills-per-invocation") && claude.includes("orchestrate/references/launch.md#skills-per-invocation")
      || "per-invocation skills policy or its entry points are missing";
  });

const dir = path.join(ROOT, "skills/orchestrate");
const page = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
const pageOf = (name) => fs.readFileSync(path.join(dir, "references", name), "utf8");
const core = ["SKILL.md", ...fs.readdirSync(path.join(dir, "references"))
  .filter((n) => n !== "incidents.md").map((n) => `references/${n}`)];
const hostBindings = /\$\{CLAUDE_[A-Z_]+\}|~\/\.claude\b|\b(?:Workflow|SendMessage)\b|\bAgent (?:call|tool)\b|codex\/(?:scripts|schemas)\//;
// A page may name a host's own tools in a section headed for that host ("### In Claude Code"), and only there:
// the rest of the page stays host-neutral.
const hostSection = /^(#{2,4}) In (?:Claude Code|Codex|OpenCode)\b/;
const outsideHostSections = (text) => {
  let skip = 0;
  return text.split(/^(?=#{1,6} )/m).filter((part) => {
    const level = /^(#{1,6}) /.exec(part)?.[1].length ?? 0;
    if (skip && level && level <= skip) skip = 0;
    const m = hostSection.exec(part);
    if (m) { skip = m[1].length; return false; }
    return !skip;
  }).join("");
};
const run = (file, args, cwd, opts = {}) => spawnSync(process.execPath, [file, ...args],
  { cwd, encoding: "utf8", timeout: 60000, ...opts });
const nativeCopy = () => {
  const to = tempDir("native-orchestrate-");
  fs.cpSync(dir, to, { recursive: true });
  return to;
};

test("both hosts keep orchestration explicit-only",
  "host metadata must preserve the user's chosen invocation policy",
  () => /^disable-model-invocation: true$/m.test(page)
    && /^policy:\s*\n\s+allow_implicit_invocation: false\s*$/m.test(fs.readFileSync(path.join(dir, "agents/openai.yaml"), "utf8")));

test("only the closed list joins the card with every or each",
  "a sentence that says every or each message, turn or phase shows the card brings back the card in every message",
  () => {
    const hits = [];
    for (const name of core) {
      const text = fs.readFileSync(path.join(dir, name), "utf8").replace(/`card\.mjs`|card\.mjs|`card\.md`/g, "");
      for (const sentence of text.replace(/\s+/g, " ").split(/(?<=[.;:])\s+/))
        if (/\bcards?\b/i.test(sentence) && /\b(every|each)\b/i.test(sentence)) hits.push(`${name}: ${sentence.slice(0, 80)}`);
    }
    const closed = /Show it in full once, for approval; as changed rows only, when the user must approve a change; and when asked\. Every other message is a phase report/;
    return (closed.test(pageOf("plan.md").replace(/\s+/g, " ")) && hits.length === 1 && /Every other message/.test(hits[0]))
      || `the closed list is missing, or another sentence joins card with every/each: ${hits.join(" || ")}`;
  });

test("operational core has no host tool bindings or external-driver paths",
  "a native plan must not depend on a Claude tool name, skill interpolation or external Codex launch",
  () => {
    const bad = core.filter((name) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(dir, name), "utf8"))));
    return bad.length === 0 || `host binding in ${bad.join(", ")}`;
  });

test("the boundary check rejects a host-specific command in a native reference",
  "a boundary invariant that admits a Claude path would pass the original incompatibility",
  () => hostBindings.test('node "${CLAUDE_SKILL_DIR}/scripts/run.mjs"')
    && hostBindings.test("Continue through SendMessage")
    && hostBindings.test("codex/scripts/driver.mjs")
    && hostBindings.test(outsideHostSections("## Run\n\n### In Claude Code\n\nOne Agent call.\n\n## Read\n\nThen the Agent tool.\n"))
    && !hostBindings.test(outsideHostSections("## Run\n\n### In Claude Code\n\nOne Agent call.\n\n### In Codex\n\nA subagent.\n\n## Read\n")));

test("the coordinator is a linked role, with no additional skill entrypoint",
  "packaging a role as another skill changes discovery and invocation",
  () => pageOf("launch.md").includes("](foreman.md)")
    && fs.existsSync(path.join(dir, "references/foreman.md"))
    && !fs.existsSync(path.join(ROOT, "skills/foreman/SKILL.md"))
    && !fs.existsSync(path.join(ROOT, "skills/coordinator/SKILL.md")));

test("every operational link resolves within an installed plugin",
  "installed references cannot rely on the source checkout or a deleted generated fragment",
  () => {
    const bad = [];
    for (const name of core) {
      for (const [, target] of fs.readFileSync(path.join(dir, name), "utf8").matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z]+:/i.test(target)) continue;
        const file = path.resolve(dir, path.dirname(name), target.split("#")[0]);
        if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) bad.push(`${name}: ${target}`);
      }
    }
    return bad.length === 0 || bad.join("; ");
  });

test("the capture recipe works with only the orchestration skill installed",
  "native checks must not require the external adapter; the full output and true failure survive",
  () => {
    const cwd = nativeCopy(), ledger = path.join(cwd, "checks.jsonl");
    const rel = /<skill-dir>\/(scripts\/capture-check\.mjs)/.exec(pageOf("launch.md"))?.[1];
    if (!rel) return "no capture recipe";
    const p = run(path.join(cwd, rel), ["--label", "failing check", "--ledger", ledger, "--", "printf 'one\\ntwo\\n'; exit 7"], cwd);
    const record = JSON.parse(fs.readFileSync(ledger, "utf8").trim());
    return p.status === 7 && /EXIT=7/.test(p.stdout) && Number(record.exit) === 7
      && fs.existsSync(record.log) || `exit=${p.status}; record=${JSON.stringify(record)}; ${p.stderr}`;
  });

test("an explicit temporary root contains the capture artifacts",
  "a user-restricted temporary scope must not leak logs into the default runtime folder",
  () => {
    const cwd = fs.realpathSync(nativeCopy()), ledger = path.join(cwd, "scoped.jsonl");
    const p = run(path.join(cwd, "scripts/capture-check.mjs"),
      ["--label", "scoped", "--ledger", ledger, "--", "printf 'bounded\\n'"], cwd,
      { env: { ...process.env, TMPDIR: cwd } });
    const record = JSON.parse(fs.readFileSync(ledger, "utf8").trim());
    return p.status === 0 && record.log.startsWith(cwd + path.sep) && fs.existsSync(record.log)
      || `exit=${p.status}; log=${record.log}`;
  });

test("a failed pipeline stays failed in a native check",
  "reading a short tail must not turn a failing stage into successful evidence",
  () => {
    const cwd = nativeCopy(), ledger = path.join(cwd, "pipeline.jsonl");
    const p = run(path.join(cwd, "scripts/capture-check.mjs"), ["--label", "pipeline", "--ledger", ledger,
      "--", "(printf 'bad\\n'; exit 9) | cat"], cwd);
    return p.status === 9 && /EXIT=9/.test(p.stdout) || `exit=${p.status}; ${p.stdout}`;
  });

test("the draft recipe lints without any external Codex files",
  "importing the driver made a common helper depend on the adapter's installed subtree",
  () => {
    const cwd = nativeCopy(), draft = path.join(cwd, "draft.md");
    fs.writeFileSync(draft, "Reader W1 examined both fixtures. Remaining coverage is unknown.\n");
    const rel = /<skill-dir>\/(scripts\/lint-draft\.mjs)/.exec(pageOf("answer.md"))?.[1];
    if (!rel) return "no draft recipe";
    const p = run(path.join(cwd, rel), ["--agents", "Reader W1", draft], cwd);
    return p.status === 0 && /HITS=0/.test(p.stdout) || `exit=${p.status}; ${p.stdout}; ${p.stderr}`;
  });

test("native header leakage is caught without importing an integration's vocabulary",
  "the common linter must recognise native prompt machinery as well as external headers",
  () => {
    const cwd = nativeCopy(), draft = path.join(cwd, "draft.md");
    fs.writeFileSync(draft, "TASK: inspect the tree\nAGENT_ROLE: verifier\n");
    const p = run(path.join(cwd, "scripts/lint-draft.mjs"), [draft], cwd);
    return p.status === 1 && /LINT=field/.test(p.stdout) || `exit=${p.status}; ${p.stdout}`;
  });

test("the shipped schema implements the shared return",
  "every external transport returns the common five fields through one installed contract",
  () => {
    const schema = JSON.parse(fs.readFileSync(path.join(ROOT, "skills/orchestrate/schemas/five-fields.schema.json"), "utf8"));
    const fields = [...pageOf("results.md").matchAll(/^ {4}(status|result|evidence|artifacts|open):/gm)].map((m) => m[1]);
    return JSON.stringify([...schema.required].sort()) === JSON.stringify(fields.sort())
      && schema.additionalProperties === false;
  });

test("every entry point that runs an external adapter under Codex names the Luna medium relay, and none offers a hand-made signal as the Stop",
  "2026-10-18: a coordinator not told where the relay is run the launcher itself, where no card could be stopped; and a Stop that read `signal that driver` was the manual cleanup the user rejected as the main path",
  () => {
    const bad = [];
    for (const rel of ["skills/claude/SKILL.md", "skills/claude/references/external.md", "skills/opencode/SKILL.md"]) {
      const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
      if (!/Luna[^.]*`medium`/.test(text)) bad.push(`${rel} does not name the Luna relay at medium effort`);
      if (/signal that driver/.test(text)) bad.push(`${rel} offers a hand-made signal as the Stop`);
    }
    const shared = fs.readFileSync(path.join(dir, "references/external.md"), "utf8");
    if (!/never run it from your own shell/.test(shared)) bad.push("the shared page does not forbid a root --run");
    if (!shared.includes("--stop") || !shared.includes("--handback")) bad.push("the shared page lacks --stop or --handback");
    return bad.length === 0 || bad.join("; ");
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
