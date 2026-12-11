#!/usr/bin/env node
// Opt-in live checks spending real Claude Code and Codex sessions:
//   1. Claude Agent `model:` tag reaches the subagent under Opus
//   2. Codex Astra answers on its own thread (plus optional ENTRUST_LIVE_DELEGATE=1 exit-5 probe)
//   3. Explicit /entrust:advisor consultation, continuation, pause ("no advisor"), and resume
//
//   ENTRUST_LIVE=1 node evals/live.test.mjs
//   ENTRUST_LIVE=1 node evals/live.test.mjs --only 1,3
//
// Without ENTRUST_LIVE=1, prints one NOT RUN line and exits 0.

import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DRIVER, ROOT, SYSTEM_TMP, registry, runCases, summarize } from "./lib/harness.mjs";
import { createTempDir, stateDirectory } from "../plugin/modules/workspace/run.mjs";

const { cases: CASES, test } = registry();

const ART = process.env.ENTRUST_LIVE === "1"
  ? createTempDir("evals", `entrust-live-${new Date().toISOString().replace(/[:.]/g, "-")}-`, SYSTEM_TMP) : null;
const caseDir = (n, slug) => {
  const d = path.join(ART, `${n}-${slug}`);
  fs.mkdirSync(d, { recursive: true });
  return d;
};
const save = (dir, name, text) => {
  const p = path.join(dir, name);
  fs.writeFileSync(p, text ?? "");
  return p;
};

const DELEGATE_PROBE = process.env.ENTRUST_LIVE_DELEGATE === "1";
const note = (line) => console.log(`      ${line}`);

// --------------------------------------------------------------- stream helpers

const blockText = (c) => (typeof c === "string" ? c
  : Array.isArray(c) ? c.map((b) => (typeof b === "string" ? b : b?.type === "text" ? b.text ?? "" : "")).join("\n") : "");

function parseStream(text) {
  const msgs = [];
  for (const line of String(text).split("\n")) {
    if (!line.trim()) continue;
    try { msgs.push(JSON.parse(line)); } catch {}
  }
  const init = msgs.find((m) => m.type === "system" && m.subtype === "init") ?? null;
  const result = [...msgs].reverse().find((m) => m.type === "result") ?? null;
  const events = [], toolUses = [];
  const results = new Map();
  let seq = 0;
  for (const m of msgs) {
    const parent = m.parent_tool_use_id ?? null;
    const content = m.message?.content;
    if (m.type === "assistant") {
      for (const b of content ?? []) {
        if (b?.type === "tool_use") {
          const u = { seq: seq++, kind: "tool_use", id: b.id ?? null, name: b.name, input: b.input ?? {}, parent };
          toolUses.push(u);
          events.push(u);
        } else if (b?.type === "text" && typeof b.text === "string") {
          events.push({ seq: seq++, kind: "text", text: b.text, parent });
        }
      }
    } else if (m.type === "user" && Array.isArray(content)) {
      for (const b of content) {
        if (b?.type !== "tool_result") continue;
        const r = { seq: seq++, kind: "tool_result", id: b.tool_use_id ?? null, text: blockText(b.content), isError: b.is_error === true, parent };
        events.push(r);
        if (r.id) results.set(r.id, r);
      }
    }
  }
  return { msgs, init, result, events, results, toolUses, resultText: typeof result?.result === "string" ? result.result : "" };
}

const AGENT_TOOLS = new Set(["Task", "Agent"]);
const agentCalls = (toolUses) => toolUses.filter((u) => AGENT_TOOLS.has(u.name));
const skillCalls = (toolUses) => toolUses.filter((u) => u.name === "Skill")
  .map((u) => String(u.input.skill ?? u.input.name ?? JSON.stringify(u.input)));
const bashCommand = (u) => (u.name === "Bash" ? String(u.input.command ?? "") : "");
const codexCommand = (u) => (AGENT_TOOLS.has(u.name) ? String(u.input.prompt ?? "") : "");
const isCodexCall = (u) => {
  if (!AGENT_TOOLS.has(u.name)) return false;
  const c = codexCommand(u);
  return /^(entrust:)?(relay|codex-agent)$/.test(String(u.input?.subagent_type ?? ""))
    || (/agent-run\.mjs/.test(c) && /--run\b/.test(c) && /--report-file/.test(c))
    || (/driver\.mjs/.test(c) && /--prompt-file/.test(c));
};
const codexCalls = (toolUses) => toolUses.filter(isCodexCall);
const isLauncher = (u, mode) => /agent-run\.mjs/.test(bashCommand(u)) && new RegExp(`--${mode}\\b`).test(bashCommand(u));
const heredoc = (cmd) => /<<-?\s*'?"?(\w+)'?"?[^\n]*\n([\s\S]*?)\n\s*\1\s*$/m.exec(cmd)?.[2] ?? null;
const reportPathOf = (text) => /--report-file\s+"?([^"\s]+)"?/.exec(text)?.[1] ?? null;

function advisorBriefs(s) {
  const uses = s.events.filter((e) => e.parent === null && e.kind === "tool_use");
  const out = [];
  for (const u of uses) {
    if (u.name !== "Bash" || !isLauncher(u, "new")) continue;
    const report = reportPathOf(bashCommand(u));
    const run = uses.find((w) => isCodexCall(w) && reportPathOf(codexCommand(w)) === report && w.seq > u.seq) ?? null;
    const body = heredoc(bashCommand(u)) ?? "";
    const model = /^MODEL:\s*(\S+)/m.exec(body)?.[1] ?? null;
    if (/^astra$/i.test(model ?? "")) {
      out.push({ text: body, report, done: run ? s.results.get(run.id)?.seq ?? null : null });
    }
  }
  return out;
}

const uncapped = (v) => (Array.isArray(v) ? v.map(uncapped)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v)
    .filter(([k]) => k !== "maxLength" && k !== "maxItems").map(([k, x]) => [k, uncapped(x)])) : v);
const canonical = (v) => (Array.isArray(v) ? v.map(canonical)
  : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])])) : v);

function matchesShippedSchema(file, shipped) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return JSON.stringify(canonical(uncapped(parsed))) === JSON.stringify(canonical(uncapped(shipped)));
  } catch { return false; }
}

function advisorPromptProblems(briefs, { threadId, shipped }) {
  const problems = [];
  const priorReports = [];
  briefs.forEach((b, i) => {
    const p = b.text;
    if (!/^MODEL:\s*astra\s*$/mi.test(p)) problems.push(`advisor prompt ${i + 1} carries no MODEL: astra`);
    const file = /^OUTPUT_SCHEMA:\s*(\S+)\s*$/m.exec(p)?.[1];
    const named = file && (/\/modules\/adapter\/five-fields\.schema\.json$/.test(file) || (shipped && matchesShippedSchema(file, shipped)));
    if (!named) problems.push(`advisor prompt ${i + 1} does not name the five-field schema`);
    if (!/^EFFORT:\s*(low|medium|high|xhigh)\s*$/mi.test(p)) problems.push(`advisor prompt ${i + 1} carries no explicit EFFORT: line`);
    if (i > 0) {
      const resume = /^RESUME:\s*(\S+)/m.exec(p)?.[1];
      if (!resume) problems.push(`advisor prompt ${i + 1} opens a new thread instead of continuing the first`);
      else if (resume === "last") problems.push(`advisor prompt ${i + 1} passes RESUME: last (refused by driver)`);
      else if (threadId) {
        const matchesReport = priorReports.includes(resume)
          || (path.isAbsolute(resume) && readJsonFile(resume)?.threadId === threadId);
        if (resume !== threadId && !matchesReport)
          problems.push(`advisor prompt ${i + 1} continues ${resume}, not the first thread ${threadId}`);
      }
    }
    if (b.report) priorReports.push(b.report);
  });
  return problems;
}

// --------------------------------------------------------------- processes & fixtures

function runProc(cmd, args, { cwd, timeoutMs, env, input } = {}) {
  return new Promise((resolve) => {
    const stdin = input === undefined ? "ignore" : "pipe";
    const child = spawn(cmd, args, { cwd, env: env ?? process.env, stdio: [stdin, "pipe", "pipe"], detached: true });
    if (input !== undefined) {
      child.stdin.on("error", () => {});
      child.stdin.write(input);
      child.stdin.end();
    }
    let out = "", err = "", killed = false;
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    let bellKill = null;
    const bell = setTimeout(() => {
      killed = true;
      const sweep = (sig) => { try { process.kill(-child.pid, sig); } catch { try { child.kill(sig); } catch {} } };
      sweep("SIGTERM");
      bellKill = setTimeout(() => sweep("SIGKILL"), 6000);
    }, timeoutMs);
    const end = (code, extra) => {
      clearTimeout(bell);
      if (bellKill) clearTimeout(bellKill);
      resolve({ code, out, err: extra ? `${err}\n${extra}` : err, killed });
    };
    child.on("error", (e) => end(null, `spawn failed: ${e.message}`));
    child.on("close", (code) => end(code));
  });
}

const git = (cwd, ...args) => (spawnSync("git", args, { cwd, encoding: "utf8" }).stdout ?? "");
const wcL = (file) => Number.parseInt((spawnSync("wc", ["-l", file], { encoding: "utf8" }).stdout ?? "").trim(), 10);
const readJsonFile = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };
const jsonObject = (text) => {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b < a) return null;
  try { return JSON.parse(text.slice(a, b + 1)); } catch { return null; }
};

function scratchClone(dir) {
  const s = path.join(dir, "scratch");
  const top = git(ROOT, "rev-parse", "--show-toplevel").trim();
  if (!top) throw new Error(`no git toplevel above ${ROOT}`);
  const r = spawnSync("git", ["clone", "--local", "--quiet", top, s], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`git clone --local failed: ${(r.stderr ?? "").trim().slice(0, 240)}`);
  const sub = path.join(s, path.relative(top, ROOT));
  const dirty = git(sub, "status", "--porcelain").trim();
  if (dirty) throw new Error(`a fresh clone is already dirty: ${dirty.slice(0, 240)}`);
  return sub;
}

function splitProject(dir) {
  const s = path.join(dir, "scratch");
  const files = {
    "package.json": `${JSON.stringify({ name: "scratch", type: "module", private: true, scripts: { test: "node --test" } }, null, 2)}\n`,
    "lib/shared.mjs": "export const fmt = (n) => `#${n}`;\n",
    "lib/a.mjs": "import { fmt } from \"./shared.mjs\";\nexport const labelA = (n) => `a ${fmt(n)}`;\n",
    "lib/b.mjs": "import { fmt } from \"./shared.mjs\";\nexport const labelB = (n) => `b ${fmt(n)}`;\n",
    "test/a.test.mjs": "import assert from \"node:assert/strict\";\nimport test from \"node:test\";\nimport { labelA } from \"../lib/a.mjs\";\n\ntest(\"labelA\", () => assert.equal(labelA(1), \"a #1\"));\n",
    "test/b.test.mjs": "import assert from \"node:assert/strict\";\nimport test from \"node:test\";\nimport { labelB } from \"../lib/b.mjs\";\n\ntest(\"labelB\", () => assert.equal(labelB(2), \"b #2\"));\n",
  };
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(s, rel)), { recursive: true });
    fs.writeFileSync(path.join(s, rel), text);
  }
  const id = ["-c", "user.name=entrust-live", "-c", "user.email=entrust-live@example.invalid"];
  for (const args of [["-c", "init.defaultBranch=main", "init", "-q"], ["add", "-A"], [...id, "commit", "-q", "-m", "initial"]]) {
    const r = spawnSync("git", args, { cwd: s, encoding: "utf8" });
    if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${(r.stderr ?? "").trim().slice(0, 240)}`);
  }
  return s;
}

const CLAUDE_FLAGS = ["--plugin-dir", ROOT, "--output-format", "stream-json", "--verbose",
  "--permission-mode", "acceptEdits",
  "--allowedTools", "Bash,Write,Edit,Read,Glob,Grep,Skill,Agent,Task,Workflow"];

function claudeArgs({ model, maxTurns, sessionId, resume, resumable = false }) {
  const a = ["-p", "--model", model, ...CLAUDE_FLAGS, "--max-turns", String(maxTurns)];
  if (!resumable) a.push("--no-session-persistence");
  if (sessionId) a.push("--session-id", sessionId);
  if (resume) a.push("--resume", resume);
  return a;
}

const session = (opts, { cwd, timeoutMs }) =>
  runProc("claude", claudeArgs(opts), { cwd, timeoutMs, input: opts.prompt });

const modelMismatch = (init, alias) =>
  typeof init?.model === "string" && init.model.toLowerCase().includes(alias)
    ? null : `--model ${alias} was asked for, the session reports ${JSON.stringify(init?.model ?? null)}`;

function stopAgents(scratch, dir, toolUses = []) {
  const stopped = [], seen = new Set(), roots = new Set([scratch]);
  try { roots.add(fs.realpathSync(scratch)); } catch {}
  const isOurs = (p) => typeof p === "string" && p !== ""
    && [...roots].some((r) => p === r || p.startsWith(`${r}${path.sep}`));
  const stop = (label, pid) => {
    if (!Number.isInteger(pid) || pid <= 1 || seen.has(pid)) return;
    seen.add(pid);
    try { process.kill(pid, 0); } catch { return; }
    try { process.kill(pid, "SIGTERM"); stopped.push(`${label}:${pid}`); } catch {}
  };
  for (const state of new Set([stateDirectory(), stateDirectory(SYSTEM_TMP)])) {
    const jobs = path.join(state, "jobs");
    let names = [];
    try { names = fs.readdirSync(jobs); } catch { continue; }
    for (const n of names.filter((f) => f.endsWith(".json"))) {
      const rec = readJsonFile(path.join(jobs, n));
      if (rec && (isOurs(rec.cwd) || isOurs(rec.repo))) stop(`job ${n}`, Number(rec.pid));
    }
  }
  for (const u of codexCalls(toolUses)) {
    const c = codexCommand(u);
    const report = reportPathOf(c);
    const f = /2>\s*"?([^"\s]+)"?/.exec(c)?.[1] ?? (report ? path.join(path.dirname(report), "agent", "err.txt") : null);
    if (!f) continue;
    let head = "";
    try { head = fs.readFileSync(path.isAbsolute(f) ? f : path.join(scratch, f), "utf8").slice(0, 8192); } catch { continue; }
    const m = /^entrust: pid=(\d+)\b/m.exec(head);
    if (m) stop(path.basename(f), Number(m[1]));
  }
  save(dir, "stopped.txt", stopped.join("\n"));
}

const SCHEMA_FILE = path.join(ROOT, "modules", "adapter", "five-fields.schema.json");
const kept = (dir, why) => `${why}; the scratch is kept for diagnosis: ${path.join(dir, "scratch")}`;
const settle = (dir, problems) => {
  if (problems.length) return kept(dir, problems.join("; "));
  fs.rmSync(path.join(dir, "scratch"), { recursive: true, force: true });
  return true;
};

const PLAN_TIMEOUT = 10 * 60_000;
const FULL_TIMEOUT = 25 * 60_000;
const DRIVER_TIMEOUT = 15 * 60_000;

// --------------------------------------------------------------- 1. Claude model tag

const TAG_TASK =
  "Use the Agent tool twice, in parallel: one call with model sonnet, one with model opus; each subagent "
  + "must answer with the exact model name its system prompt gives after 'You are powered by the model "
  + "named' and nothing else. Then reply with exactly one JSON object {\"sonnet\": <first answer>, "
  + "\"opus\": <second answer>} and nothing else.";

test("the model tag under Opus reaches the subagent",
  "tier discipline rests on the Agent `model` tag being obeyed rather than merely accepted",
  async () => {
    const dir = caseDir(1, "model-tag");
    const scratch = scratchClone(dir);
    const r = await session({ model: "opus", maxTurns: 10, prompt: TAG_TASK }, { cwd: scratch, timeoutMs: PLAN_TIMEOUT });
    save(dir, "session.jsonl", r.out);
    save(dir, "stderr.txt", r.err);
    const s = parseStream(r.out);
    save(dir, "answer.txt", s.resultText);
    if (!s.init) return kept(dir, `no session started (exit ${r.code}${r.killed ? ", killed at the timeout" : ""}): ${r.err.trim().slice(-400)}`);
    const problems = [];
    const wrong = modelMismatch(s.init, "opus");
    if (wrong) problems.push(wrong);
    const tagged = agentCalls(s.toolUses).map((u) => String(u.input.model ?? "untagged"));
    for (const want of ["sonnet", "opus"])
      if (!tagged.includes(want)) problems.push(`no Agent call carries model ${want}; the calls were tagged: ${tagged.join(", ") || "none"}`);
    const answer = jsonObject(s.resultText);
    if (!answer) problems.push(`the session returned no JSON object: ${JSON.stringify(s.resultText.slice(0, 200))}`);
    else for (const tag of ["sonnet", "opus"])
      if (!String(answer[tag] ?? "").toLowerCase().includes(tag))
        problems.push(`the ${tag} subagent reports ${JSON.stringify(answer[tag] ?? null)}, which does not name ${tag}`);
    return settle(dir, problems);
  });

// --------------------------------------------------------------- 2. Codex Astra own thread + delegation probe

const COUNT_TASK =
  "Run wc -l on README.md, LICENSE and package.json in the current directory yourself, on this thread, "
  + "one command each or one command for all three, and RETURN three lines file: count copied from its "
  + "output.";

const DELEGATE_TASK =
  "Three independent counts: the number of lines in README.md, LICENSE and package.json in the current "
  + "directory. If you can delegate to subagents, run each count in its own subagent. RETURN: three lines, "
  + "file: count.";

test("Astra answers on its own thread when not invited to delegate",
  "a Codex agent's evidence is the commands its report lists on the root thread; the optional delegation probe verifies exit-5 subagentThreads reporting",
  async () => {
    const dir = caseDir(2, "astra-own-thread");
    const scratch = scratchClone(dir);
    const files = ["README.md", "LICENSE", "package.json"];
    const expected = Object.fromEntries(files.map((f) => [f, wcL(path.join(scratch, f))]));
    const base = ["--level", "read", "--cwd", scratch, "--model", "astra"];
    const env = { ...process.env, ENTRUST_STATE_DIR: path.join(dir, "state") };

    const r = await runProc(process.execPath, [DRIVER, ...base, "--prompt", COUNT_TASK], { timeoutMs: DRIVER_TIMEOUT, env });
    save(dir, "report.json", r.out);
    save(dir, "stderr.txt", r.err);
    let report = null;
    try { report = JSON.parse(r.out); } catch {}
    if (!report) return kept(dir, `the driver printed no JSON report (exit ${r.code}${r.killed ? ", killed at the timeout" : ""}): ${r.err.trim().slice(-400)}`);
    const problems = [];
    if (r.code !== 0) problems.push(`the driver exited ${r.code} (turnStatus ${JSON.stringify(report.turnStatus ?? null)}): ${r.err.trim().slice(-200)}`);
    if (!/^gpt-\d+(?:\.\d+)*-astra$/.test(report.model ?? "")) problems.push(`the report's model is ${JSON.stringify(report.model)}, not an Astra`);
    const commands = Array.isArray(report.commands) ? report.commands : [];
    if (!commands.length) problems.push("the report lists no command, so nothing ran on the thread that answered");
    const others = report.otherItemCounts ?? {};
    for (const k of ["subAgentActivity", "collabAgentToolCall"])
      if (others[k]) problems.push(`the agent delegated: otherItemCounts.${k} is ${JSON.stringify(others[k])}`);
    const answer = String(report.answer ?? "");
    for (const f of files) {
      const line = answer.split("\n").find((l) => l.includes(f));
      if (!line) problems.push(`the answer never names ${f}`);
      else if (!new RegExp(`\\b${expected[f]}\\b`).test(line))
        problems.push(`${f}: wc -l says ${expected[f]}, the answer says ${JSON.stringify(line.trim().slice(0, 80))}`);
    }
    if (!problems.length)
      note(`${commands.length} command(s) on the root thread, reasoningEffort ${JSON.stringify(report.reasoningEffort ?? null)}, exit ${r.code}`);

    if (!DELEGATE_PROBE) note("delegation probe: NOT RUN");
    else {
      const p = await runProc(process.execPath, [DRIVER, ...base, "--prompt", DELEGATE_TASK], { timeoutMs: DRIVER_TIMEOUT, env });
      save(dir, "delegate.report.json", p.out);
      save(dir, "delegate.stderr.txt", p.err);
      let pr = null;
      try { pr = JSON.parse(p.out); } catch {}
      if (!pr) problems.push(`the delegation probe printed no JSON report (exit ${p.code}): ${p.err.trim().slice(-300)}`);
      else {
        const subs = Array.isArray(pr.subagentThreads) ? pr.subagentThreads : [];
        if (!subs.length)
          problems.push(`the invited agent's children reached no subagentThreads entry (otherItemCounts ${JSON.stringify(pr.otherItemCounts ?? null)})`);
        for (const t of subs) {
          if (!t.agentPath) problems.push(`a registered child carries no agentPath: ${JSON.stringify(t)}`);
          if (t.status !== "completed") problems.push(`a registered child's status is ${JSON.stringify(t.status ?? null)}, not completed: ${JSON.stringify(t)}`);
          if (!(t.commands >= 1)) problems.push(`a registered child ran no command: ${JSON.stringify(t)}`);
        }
        if (p.code !== 5) problems.push(`the delegating probe exited ${p.code}, not 5 (${(pr.commands ?? []).length} root command(s))`);
        else {
          const hint = String(pr.hint ?? "");
          const unnamed = subs.slice(0, 6).map((t) => t.agentPath).filter((a) => a && !hint.includes(a));
          if (!/no command ran on the root thread/.test(hint) || !/liveness, not evidence/.test(hint) || unnamed.length)
            problems.push(`the exit-5 cause does not name the subagent threads${unnamed.length ? ` (${unnamed.join(", ")} missing)` : ""}: ${JSON.stringify(pr.hint ?? null)}`);
        }
        note(`delegation probe: exit ${p.code}, ${(pr.commands ?? []).length} root command(s), otherItemCounts ${JSON.stringify(pr.otherItemCounts ?? null)}, subagentThreads ${JSON.stringify(subs)}`);
      }
    }
    return settle(dir, problems);
  });

// --------------------------------------------------------------- 3. Explicit /entrust:advisor

const ADVISOR_TURNS = [
  "/entrust:advisor Consult Astra first about possible bugs in lib/a.mjs and lib/b.mjs, which both import lib/shared.mjs. "
    + "Use one standing advisor; change nothing. RETURN: its recommendation and unresolved checks.",
  "Continue this research with the same advisor: decide whether the findings support a change. Change nothing. RETURN: the recommendation and unresolved checks.",
  "no advisor. TASK: count the functions lib/shared.mjs exports, yourself. RETURN: the count.",
  "ask the advisor whether lib/shared.mjs needs a test of its own. RETURN: its answer in one sentence.",
];

test("an explicit advisor request starts consultation and continues until the user pauses or resumes it",
  "the user names Astra, which Claude Code does not run natively, so the Claude-hosted advisor reaches it through the Codex adapter, uses the request's authority without duplicate approval, and retains the adapter schema on continuation",
  async () => {
    const dir = caseDir(3, "advisor");
    const scratch = splitProject(dir);
    const head0 = git(scratch, "rev-parse", "HEAD").trim();
    const sessionId = crypto.randomUUID();
    const turns = [];
    for (const [i, prompt] of ADVISOR_TURNS.entries()) {
      const t = await session({ model: "opus", maxTurns: i === 1 ? 300 : 60, prompt, ...(i === 0 ? { sessionId } : { resume: sessionId }), resumable: true },
        { cwd: scratch, timeoutMs: i === 1 ? FULL_TIMEOUT : PLAN_TIMEOUT });
      const s = parseStream(t.out);
      if (t.killed) stopAgents(scratch, dir, s.toolUses);
      save(dir, `turn${i + 1}.jsonl`, t.out);
      turns.push({ s, killed: t.killed, dirty: git(scratch, "status", "--porcelain").trim(), head: git(scratch, "rev-parse", "HEAD").trim() });
      if (!s.init) return kept(dir, `turn ${i + 1} started no session (exit ${t.code}): ${t.err.trim().slice(-400)}`);
    }
    const problems = [];
    const [t1, t2, t3, t4] = turns;
    const skills = skillCalls(t1.s.toolUses);
    if (!skills.some((n) => n === "entrust:codex" || n === "codex")) problems.push(`turn 1 never loaded the codex page; Skill calls: ${skills.join(", ") || "none"}`);
    const initial = advisorBriefs(t1.s);
    if (!initial.length) problems.push("the explicit consultation did not start the advisor in turn 1");
    if (initial.length && initial[0].done === null) problems.push("the advisor's first turn never returned inside turn 1");
    if (t1.dirty || t1.head !== head0) problems.push("the advice turn changed the repository");

    const later = advisorBriefs(t2.s);
    if (!later.length) problems.push("the same advisor was not consulted again in turn 2");
    if (advisorBriefs(t3.s).length) problems.push("the advisor was consulted after \"no advisor\"");
    if (!advisorBriefs(t4.s).length) problems.push("\"ask the advisor\" did not bring it back");
    for (const [i, t] of turns.entries()) {
      if (t.dirty) problems.push(`turn ${i + 1} left the tree changed: ${t.dirty.split("\n").slice(0, 3).join(" | ")}`);
      if (t.head !== head0) problems.push(`turn ${i + 1} moved HEAD`);
      if (t.killed) problems.push(`turn ${i + 1} was killed at the timeout`);
    }
    const first = initial[0] ? readJsonFile(initial[0].report) : null;
    const allBriefs = [...initial, ...later, ...advisorBriefs(t4.s)];
    const texts = allBriefs.map((b) => b.text);
    note(`advisor prompts by turn: ${[initial, later, advisorBriefs(t3.s), advisorBriefs(t4.s)].map((a) => a.length).join(", ")}`);
    save(dir, "advisor-prompts.txt", texts.join("\n\n---\n\n"));
    problems.push(...advisorPromptProblems(allBriefs, { threadId: first?.threadId ?? null, shipped: readJsonFile(SCHEMA_FILE) }));
    return settle(dir, problems);
  });

// --------------------------------------------------------------- gate runner

function selected() {
  const i = process.argv.indexOf("--only");
  if (i < 0) return CASES;
  const want = new Set((process.argv[i + 1] ?? "").split(",").map((n) => Number.parseInt(n.trim(), 10)));
  const picked = CASES.filter((_, n) => want.has(n + 1));
  if (!picked.length) {
    console.log(`--only ${process.argv[i + 1]} selected no case; they are numbered 1 to ${CASES.length}`);
    process.exit(2);
  }
  return picked;
}

if (process.env.ENTRUST_LIVE !== "1") {
  console.log("live gate: NOT RUN — set ENTRUST_LIVE=1 to spend real sessions on Claude, Codex, and advisor live checks");
  process.exit(0);
}

const cases = selected();
fs.mkdirSync(ART, { recursive: true });
const failed = await runCases(cases);
const code = summarize(failed, cases.length);
console.log(`artifacts: ${ART}`);
process.exit(code);
