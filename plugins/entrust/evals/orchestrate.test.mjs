#!/usr/bin/env node
// Portable orchestration boundaries and executable recipes. Behaviour is checked separately
// with independent agents; prose wording is not a stable runtime contract.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT, registry, runCases, summarize, tempDir } from "./lib/harness.mjs";
import { TIERS } from "../plugin/skills/orchestrate/scripts/card.mjs";

const { cases: CASES, test } = registry();

test("skills requests apply to each invocation with their stated scope",
  "task-wide requests must reach continuations, while one-off requests must not carry forward",
  () => {
    const policy = fs.readFileSync(path.join(ROOT, "modules/adapter/README.md"), "utf8");
    const external = fs.readFileSync(path.join(ROOT, "modules/adapter/external.md"), "utf8");
    const claude = fs.readFileSync(path.join(ROOT, "skills/claude/SKILL.md"), "utf8");
    const codex = fs.readFileSync(path.join(ROOT, "skills/codex/references/models.md"), "utf8");
    return policy.includes("Do not use skills in this invocation")
      && policy.includes("every affected launch and continuation without asking")
      && policy.includes("for a single invocation, do not carry it to another")
      && policy.includes("not removal from the runtime's catalogue")
      && policy.includes("thread may still contain skills read earlier")
      && policy.includes("without inherited history") && policy.includes("omit `RESUME:`")
      && policy.includes("host's no-history fork") && codex.includes('fork_turns: "none"')
      && external.includes("README.md#skills-per-invocation") && claude.includes("../../modules/adapter/README.md#skills-per-invocation")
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
  const root = tempDir("native-orchestrate-");
  const wsMod = path.join(root, "modules", "workspace");
  fs.mkdirSync(wsMod, { recursive: true });
  fs.copyFileSync(path.join(ROOT, "modules", "workspace", "run.mjs"), path.join(wsMod, "run.mjs"));
  fs.copyFileSync(path.join(ROOT, "modules", "workspace", "capture-check.mjs"), path.join(wsMod, "capture-check.mjs"));
  const adapterMod = path.join(root, "modules", "adapter");
  fs.mkdirSync(adapterMod, { recursive: true });
  fs.copyFileSync(path.join(ROOT, "modules", "adapter", "adapters.mjs"), path.join(adapterMod, "adapters.mjs"));
  fs.copyFileSync(path.join(ROOT, "modules", "adapter", "five-fields.schema.json"), path.join(adapterMod, "five-fields.schema.json"));
  const to = path.join(root, "skills", "orchestrate");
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
    const modulePages = ["modules/adapter/README.md", "modules/adapter/external.md", "modules/workspace/README.md"];
    const bad = [
      ...core.filter((name) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(dir, name), "utf8")))),
      ...modulePages.filter((rel) => hostBindings.test(outsideHostSections(fs.readFileSync(path.join(ROOT, rel), "utf8")))),
    ];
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

test("the capture recipe works with only the orchestration skill and shared modules installed",
  "native checks must not require the external adapter; the full output and true failure survive",
  () => {
    const cwd = nativeCopy(), ledger = path.join(cwd, "checks.jsonl");
    const rel = /<skill-dir>\/(\.\.\/\.\.\/modules\/workspace\/capture-check\.mjs)/.exec(pageOf("launch.md"))?.[1];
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
    const p = run(path.join(cwd, "../../modules/workspace/capture-check.mjs"),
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
    const p = run(path.join(cwd, "../../modules/workspace/capture-check.mjs"), ["--label", "pipeline", "--ledger", ledger,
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
    const schema = JSON.parse(fs.readFileSync(path.join(ROOT, "modules/adapter/five-fields.schema.json"), "utf8"));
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
    const shared = fs.readFileSync(path.join(ROOT, "modules/adapter/external.md"), "utf8");
    if (!/never run it from your own shell/.test(shared)) bad.push("the shared page does not forbid a root --run");
    if (!shared.includes("--stop") || !shared.includes("--handback")) bad.push("the shared page lacks --stop or --handback");
    return bad.length === 0 || bad.join("; ");
  });

// E220: the approval classes, the tier words and the continue-or-fresh table are read from their pages. Each check is a
// function of the page text, so a case also runs it on a mutated copy and demands a failure there: a check that passes a
// dropped class, a renamed tier or a lost row pins nothing. Structure is pinned (the classes by a keyword each, the
// table by its columns, its rows and the thread each row decides), not the sentences around them.
const sectionOf = (heading) => {
  for (const name of core) {
    const text = fs.readFileSync(path.join(dir, name), "utf8");
    const m = new RegExp(`^## ${heading}\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m").exec(text);
    if (m) return m[1];
  }
  return null;
};
const tableOf = (text) => text.split("\n").filter((l) => /^\|/.test(l)).map((l) => l.slice(1, l.endsWith("|") ? -1 : undefined).split("|").map((c) => c.trim()))
  .filter((r) => !r.every((c) => /^-+$/.test(c)));
const mutates = (check, text, mutate, what) => {
  const mutated = mutate(text);
  if (mutated === text) return [`the mutation (${what}) changed nothing`];
  return check(mutated).length ? [] : [`the check passes a mutated copy: ${what}`];
};

const APPROVAL_CLASSES = {
  "invoking the skill approves": [/verifier/, /plan critic/, /final reader/, /scout/],
  "the card's standing rows": [/standing rows/, /continuations/, /ceiling/],
  "always the user's word": [/stronger model/, /another provider/, /rights/, /network/, /commits/, /publication/, /ceiling/, /pilot/, /required role/, /milestone/],
};
const approvalProblems = (section) => {
  if (section === null) return ["no section 'Approvals agreed once'"];
  const bullets = section.split(/\n(?=- )/).map((b) => b.trim()).filter((b) => b.startsWith("- "));
  const problems = [];
  if (bullets.length !== 3) problems.push(`${bullets.length} approval bullets, expected 3`);
  Object.entries(APPROVAL_CLASSES).forEach(([name, keys], i) => {
    const b = bullets[i] ?? "";
    for (const k of keys) if (!k.test(b)) problems.push(`'${name}' bullet lacks ${k}`);
  });
  if (!/^- Always the user's word/.test(bullets[2] ?? "")) problems.push("the third bullet does not open with the user's word");
  return problems;
};
test("the approval classes of 'Approvals agreed once' are three bullets, each carrying its classes, and the roles invoking approves are rows of roles.md",
  "a later edit that drops a class (a role the skill approves, a standing row, a thing that is always the user's word) was caught by no suite; the roles approved by invoking must also exist as roles",
  () => {
    const section = sectionOf("Approvals agreed once");
    const problems = approvalProblems(section);
    const roles = fs.readFileSync(path.join(dir, "references", "roles.md"), "utf8");
    for (const r of ["verifier", "plan critic", "final reader", "scout"]) if (!new RegExp(`^\\| ${r} \\|`, "m").test(roles)) problems.push(`roles.md has no row for ${r}`);
    if (section) {
      problems.push(...mutates(approvalProblems, section, (t) => t.replace(/final reader/, ""), "the final reader dropped from the invoking bullet"));
      problems.push(...mutates(approvalProblems, section, (t) => t.replace(/network/, ""), "'rights or network' dropped from the user's word"));
      problems.push(...mutates(approvalProblems, section, (t) => t.replace(/\n- Always[\s\S]*$/, "\n"), "the third bullet dropped"));
    }
    return problems.length === 0 || problems.join("; ");
  });

const tierRows = (file) => {
  const text = fs.readFileSync(path.join(ROOT, "skills", file), "utf8");
  return [...text.matchAll(/^\| (top|strong|cheap|bulk|relay|[a-z]+) \| [A-Z]/gm)].map((m) => m[1]);
};
const tierProblems = (rows, capacity) => {
  const problems = [];
  for (const [file, got] of Object.entries(rows)) if (JSON.stringify(got) !== JSON.stringify(TIERS)) problems.push(`${file} lists tiers ${got.join(",")}, card.mjs TIERS is ${TIERS.join(",")}`);
  if (capacity === null) problems.push("no section 'Capacity and models'");
  else for (const w of ["top", "strong", "cheap"]) if (!new RegExp(`\\b${w}[ -]tier\\b`).test(capacity)) problems.push(`'Capacity and models' never says '${w} tier'`);
  return problems;
};
test("the five tier words are one list: card.mjs TIERS, each host's models table in the same order, and the tier words 'Capacity and models' uses",
  "a tier renamed in the card's script, a models table or the capacity rules alone left the others naming a tier the card refuses; no suite read the three together",
  () => {
    const rows = { "claude/references/models.md": tierRows("claude/references/models.md"), "codex/references/models.md": tierRows("codex/references/models.md") };
    const capacity = sectionOf("Capacity and models");
    const problems = tierProblems(rows, capacity);
    const check = (r) => tierProblems(r, capacity);
    problems.push(...mutates(check, rows, (r) => ({ ...r, "claude/references/models.md": r["claude/references/models.md"].map((w) => (w === "strong" ? "mid" : w)) }), "strong renamed in the Claude models table"));
    problems.push(...mutates(check, rows, (r) => ({ ...r, "codex/references/models.md": r["codex/references/models.md"].slice(1) }), "a tier row dropped from the Codex models table"));
    if (capacity) {
      problems.push(...mutates((c) => tierProblems(rows, c), capacity, (t) => t.replace(/\bcheap tier\b/g, "economy tier"), "cheap renamed in Capacity and models"));
      if (!/coordinator's effort/i.test(capacity)) problems.push("'Capacity and models' drops the coordinator's effort default");
    }
    const adapterReadme = fs.readFileSync(path.join(ROOT, "modules/adapter/README.md"), "utf8");
    if (!/defaulting to the coordinator's effort/i.test(adapterReadme)) problems.push("modules/adapter/README.md drops the coordinator's effort default");
    if (!/variants=none/i.test(adapterReadme) || !/omit `EFFORT:`\/`VARIANT:`/.test(adapterReadme))
      problems.push("modules/adapter/README.md drops the no-variant omission exception");
    return problems.length === 0 || problems.join("; ");
  });

const THREADS = [/judges/, /corrects/, /next step/, /batch/, /compacted/], DECIDES = [/^fresh/, /^continue/, /^continue/, /^fresh/, /^fresh/];
const tableProblems = (section) => {
  if (section === null) return ["no section 'Continue or start fresh'"];
  const rows = tableOf(section), problems = [];
  if (JSON.stringify(rows[0]) !== JSON.stringify(["The next piece of work", "Thread"])) problems.push(`the columns are ${JSON.stringify(rows[0])}`);
  const body = rows.slice(1);
  if (body.some((r) => r.length !== 2)) problems.push("a row does not have two cells");
  if (body.length !== THREADS.length) problems.push(`${body.length} rows, expected ${THREADS.length}`);
  THREADS.forEach((re, i) => {
    if (!re.test(body[i]?.[0] ?? "")) problems.push(`row ${i + 1} does not open with ${re}`);
    else if (!DECIDES[i].test(body[i][1] ?? "")) problems.push(`row ${i + 1} decides '${(body[i][1] ?? "").slice(0, 20)}', expected ${DECIDES[i]}`);
  });
  return problems;
};
test("the continue-or-start-fresh table keeps its two columns, its five rows and the thread each row decides, and its anchor resolves from the pages that link it",
  "a row dropped or a decision flipped changes when a thread is re-read at the write price; the table is the one place that decides, and no suite read it",
  () => {
    const section = sectionOf("Continue or start fresh");
    const problems = tableProblems(section);
    for (const name of core) {
      const text = fs.readFileSync(path.join(dir, name), "utf8");
      if (/results\.md#continue-or-start-fresh/.test(text) && sectionOf("Continue or start fresh") === null) problems.push(`${name} links an anchor with no heading`);
    }
    if (section) {
      problems.push(...mutates(tableProblems, section, (t) => t.replace(/^\|[^\n]*batch[^\n]*\n/m, ""), "the batch row dropped"));
      problems.push(...mutates(tableProblems, section, (t) => t.replace("| Thread |", "| Thread | Why |"), "a column added"));
      problems.push(...mutates(tableProblems, section, (t) => t.replace(/^(\| corrects[^|]*\| )continue/m, "$1fresh"), "a decision flipped"));
    }
    return problems.length === 0 || problems.join("; ");
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
