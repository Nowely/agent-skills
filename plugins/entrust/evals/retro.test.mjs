#!/usr/bin/env node
// Does skills/retro/SKILL.md carry the interface its script was agreed to have, and does
// skills/retro/scripts/retro.mjs build the private folder it promises?
//
//   node evals/retro.test.mjs
//
// The page cases pin only what the page and the script share: the frontmatter, the script's command line, the
// five commands, the private folder's form and the page's budget; none of its prose. The
// script cases run it in a synthetic world under one harness temp directory: transcripts under
// CLAUDE_CONFIG_DIR, Codex rollouts under CODEX_HOME, reports beside them, and ENTRUST_STATE_DIR pointing at a
// scratch state, so nothing reaches the machine's own data or transcripts. Every
// record is built here in the shapes Claude Code and Codex write; no line of a real transcript is in it.

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { emptyCard, render } from "../plugin/skills/orchestrate/scripts/card.mjs";
import { ROOT, registry, runCases, skip, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();

const PAGE = "skills/retro/SKILL.md";
const SCRIPT = path.join(ROOT, "skills", "retro", "scripts", "retro.mjs");
const COMMANDS = ["corpus", "quotes", "process", "timeline", "measure"];
let text = "";
try { text = fs.readFileSync(path.join(ROOT, PAGE), "utf8"); } catch {}
const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");

// ------------------------------------------------------------------ the page

test("the page was read (every case below is sound)",
  "a page that shrank to a stub would pass every negative check; the floor says the file is the page",
  () => Buffer.byteLength(body) >= 2000 || `read ${Buffer.byteLength(body)} bytes of body out of ${PAGE}`);

test("the frontmatter names the skill, allows model invocation, carries a version, decouples from orchestrate, gates corpus scans before reading logs, avoids echoing redacted lines, and states the host boundary",
  "agents such as rnd invoke retro for checkpoints and post-run audits, while Corpus multi-session reads agree scope and wait for go before calling corpus",
  () => {
    const problems = [];
    for (const re of [/^name: retro$/m, /^license: MIT$/m, /^metadata:$/m, /^  version: "\d+\.\d+\.\d+"$/m])
      if (!re.test(front)) problems.push(`frontmatter lacks ${re}`);
    if (/^disable-model-invocation:/m.test(front)) problems.push("frontmatter unexpectedly sets disable-model-invocation");
    if (text.includes("../orchestrate/SKILL.md")) problems.push("retro still requires loading orchestrate/SKILL.md");
    if (!/Corpus[\s\S]*only on explicit user request/i.test(text) || !/Run `Corpus` only when the user asks/i.test(text))
      problems.push("Corpus route is not explicitly gated on user request");
    const corpusSection = text.split("## Reading a corpus")[1]?.split("## The report")[0] ?? "";
    const goAt = corpusSection.indexOf('wait for `"go"` before running `corpus`');
    const buildAt = corpusSection.indexOf('node "<skill-dir>/scripts/retro.mjs" <command>');
    if (goAt < 0 || buildAt < 0 || goAt > buildAt)
      problems.push("Reading a corpus does not wait for go before calling corpus");
    if (!text.includes("never echoing the redacted text"))
      problems.push("privacy reporting rule does not forbid echoing redacted text");
    if (!/do not read\s+standalone native Codex sessions/.test(text))
      problems.push("Corpus/Measure host boundary for standalone native Codex sessions is not stated");
    if (!text.includes("If prior plan approval already covers `critic of direction`"))
      problems.push("Checkpoint launch rule does not reconcile prior approval with offer confirmation");
    return problems.length === 0 || problems.join("; ");
  });

test("the page stays inside its budget: a body of 20,000 bytes at most and two heading levels",
  "retro stays within the compaction retention budget of 20,000 bytes and keeps a flat section hierarchy",
  () => {
    const problems = [];
    if (Buffer.byteLength(body) > 20000) problems.push(`the body is ${Buffer.byteLength(body)} bytes`);
    if (/^###/m.test(text)) problems.push("a third heading level");
    return problems.length === 0 || problems.join("; ");
  });

test("the page calls the script in one indented line",
  "the coordinator copies the line as it stands; the script resolves its state directory itself",
  () => /^ {7}node "<skill-dir>\/scripts\/retro\.mjs" <command>/m.test(text)
    || "no line reads `       node \"<skill-dir>/scripts/retro.mjs\" <command> …`");

test("the page names each of the script's commands",
  "a command the page never names is one the coordinator never runs, and the step it serves is done by hand",
  () => {
    const missing = COMMANDS.filter((c) => !new RegExp("`" + c + "[` ]").test(text));
    return missing.length === 0 || `not named in backticks: ${missing.join(", ")}`;
  });

test("the page names the private folder in its agreed form",
  "the script writes it and the report's readers are pointed at it",
  () => text.includes("<state>/retro/<date>-<slug>/") || "the page does not carry <state>/retro/<date>-<slug>/");

// ------------------------------------------------------------------ the synthetic world

const world = tempDir("entrust-retro-");
const state = path.join(world, "state");
const config = path.join(world, "config");
const codexHome = path.join(world, "codex");
const scratch = path.join(world, "scratch");
for (const d of [state, config, codexHome, scratch, path.join(world, "research")]) fs.mkdirSync(d, { recursive: true });
const draft = (name, content) => { const p = path.join(scratch, name); fs.writeFileSync(p, content); return p; };
const write = (file, lines) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, `${lines.join("\n")}\n`); };
const run = (argv, env = {}) => spawnNode([SCRIPT, ...argv], {
  env: { ENTRUST_STATE_DIR: state, CLAUDE_CONFIG_DIR: config, CODEX_HOME: codexHome, ...env },
  cwd: world, killAfterMs: 30000 }).done;
const value = (out, key) => new RegExp(`^${key}=(.*)$`, "m").exec(out)?.[1];
const today = new Date().toISOString().slice(0, 10);
const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p, base) : [path.relative(base, p).split(path.sep).join("/")];
}).sort();

const uuid = (n) => `${String(n).repeat(8)}-${String(n).repeat(4)}-4${String(n).repeat(3)}-8${String(n).repeat(3)}-${String(n).repeat(12)}`;
const S = { main: uuid(1), fork: uuid(2), checkout: uuid(3), self: uuid(4), plain: uuid(5), terse: uuid(6) };
const thread = (n) => `0190${String(n).repeat(4)}-0000-7000-8000-00000000000${n}`;
const TH = { reported: thread(1), receipt: thread(2), a: thread(3), b: thread(4), c: thread(5) };

// One transcript: each entry a timestamp and a record, stamped with the fields every record carries.
let serial = 0;
function transcript(file, session, cwd, entries, extra = {}) {
  write(file, entries.map(([ts, r]) => JSON.stringify({ parentUuid: null, isSidechain: false, userType: "external", cwd,
    sessionId: session, version: "2.1.0", uuid: `u-${++serial}`, timestamp: ts, ...extra, ...r })));
  return entries;
}
const lineOf = (entries, test_) => entries.findIndex(([, r]) => test_(r)) + 1;
const saysText = (text_) => (r) => JSON.stringify(r.message?.content ?? "").includes(text_);

let messageId = 0;
const human = (t) => ({ type: "user", origin: { kind: "human" }, message: { role: "user", content: [{ type: "text", text: t }] } });
const typed = (t) => ({ type: "user", message: { role: "user", content: t } });
const load = (dir) => ({ type: "user", isMeta: true, message: { role: "user", content: [{ type: "text", text: `Base directory for this skill: ${dir}\n\n# The skill's page\n` }] } });
const said = (t) => ({ type: "assistant", message: { id: `msg_${++messageId}`, role: "assistant", content: [{ type: "text", text: t }],
  usage: { input_tokens: 10, cache_creation_input_tokens: 20, cache_read_input_tokens: 100, output_tokens: 5 } } });
// A result answers the call made just before it, as tool_use_id ties them in a transcript.
let lastCall = null;
const call = (name, input = {}) => { lastCall = `toolu_${++messageId}`; return { type: "assistant", message: { id: `msg_${messageId}`, role: "assistant", content: [{ type: "tool_use", id: lastCall, name, input }] } }; };
const result = (content, more = {}) => ({ type: "user", message: { role: "user", content: [{ type: "tool_result", tool_use_id: lastCall, content, ...(more.error ? { is_error: true } : {}) }] },
  ...(more.returned ? { toolUseResult: more.returned } : {}) });
const peer = (t) => ({ type: "user", origin: { kind: "peer" }, message: { role: "user", content: [{ type: "text", text: t }] } });
const notice = (t) => ({ type: "user", origin: { kind: "task-notification" }, message: { role: "user", content: t } });
const refusal = (skill) => result(`<tool_use_error>Skill ${skill} cannot be used with Skill tool due to disable-model-invocation. Ask the user to run /${skill} themselves.</tool_use_error>`, { error: true });
const CACHE = (plugin, version, skill) => `/home/someone/.claude/plugins/cache/nowely/${plugin}/${version}/skills/${skill}`;
const CHECKOUT = (plugin, skill) => `/src/agent-skills/plugins/${plugin}/plugin/skills/${skill}`;
const filler = (n, word) => { let s = "", i = 0; while (s.length < n) s += `${word} ${i++} said "so"\n`; return s.slice(0, n); };

const reportR1 = path.join(world, "reports", "r1", "report.json");
// The keys the entrust driver writes: a nonzero exit, a timing split, three command counts, and the effort the turn
// ran at in reasoningEffort, the requested one null as when the thread inherited its config.
write(reportR1, [JSON.stringify({ ok: false, threadId: TH.reported, model: "codex-test-model", effort: null, reasoningEffort: "high", exitCode: 3, turnStatus: "completed",
  commandsSucceeded: 4, commandsFailed: 1, commandsDeclined: 0, timing: { wallMs: 31000, setupMs: 10, commandMs: 5000, modelMs: 25000 },
  tokenUsage: { total: { totalTokens: 500, inputTokens: 480, cachedInputTokens: 400, outputTokens: 20 } } })]);
const rolloutDir = path.join(codexHome, "sessions", "2026", "09", "20");
const rollout = (th, records) => {
  const f = path.join(rolloutDir, `rollout-2026-09-20T10-00-00-${th}.jsonl`);
  write(f, [{ timestamp: "2026-09-20T10:00:00.000Z", type: "session_meta", payload: { id: th } }, ...records].map((r) => JSON.stringify(r)));
  return f;
};
rollout(TH.reported, []);
const receiptFile = rollout(TH.receipt, []);

// A message streamed as two records under one id, the first a thinking block with a partial output count.
const streamed = (r) => ({ ...r, message: { ...r.message, content: [{ type: "thinking", thinking: "" }], usage: { ...r.message.usage, output_tokens: 1 } } });

// T1: a cache load of entrust 0.20.0, a REPORT= launch, a foreground and a background subagent, then its fork.
const alpha = path.join(config, "projects", "-work-alpha");
const on20 = (hms) => `2026-09-20T${hms}.000Z`;
const MAIN = transcript(path.join(alpha, `${S.main}.jsonl`), S.main, "/work/alpha", [
  [on20("10:00:00"), { type: "queue-operation", operation: "enqueue" }],
  [on20("10:00:01"), human("please review the entrust plugin")],
  ...((r) => [[on20("10:00:02"), streamed(r)], [on20("10:00:02"), r]])(said("Loading the codex skill.")),
  [on20("10:00:03"), load(CACHE("entrust", "0.20.0", "codex"))],
  [on20("10:00:04"), call("Bash")],
  [on20("10:00:05"), result(`status: done\nREPORT=${reportR1}\n`)],
  [on20("10:00:06"), call("Agent")],
  [on20("10:00:07"), result("the review is done", { returned: { status: "completed", agentId: "a1", totalTokens: 1234, totalDurationMs: 5000, totalToolUseCount: 3, resolvedModel: "claude-opus" } })],
  [on20("10:00:08"), call("Agent")],
  [on20("10:00:09"), result("launched in the background", { returned: { status: "async_launched", agentId: "a2", resolvedModel: "claude-sonnet" } })],
  [on20("10:00:10"), call("Bash", { command: "git status --short" })],
  [on20("10:00:11"), result("M notes.txt")],
  [on20("10:00:12"), call("Bash", { command: "git status --short" })],
  [on20("10:00:13"), result("M notes.txt")],
  [on20("10:00:14"), call("Read", { file_path: "notes.txt" })],
  [on20("10:00:15"), result(filler(5000, "note"))],
  [on20("10:00:30"), notice("<task-notification>\n<task-id>a2</task-id>\n<status>completed</status>\n<usage><subagent_tokens>777</subagent_tokens><tool_uses>2</tool_uses><duration_ms>900</duration_ms></usage>\n</task-notification>")],
  [on20("10:00:31"), peer("a note another session sent")],
  [on20("10:05:00"), human("the codex step was slow")],
  [on20("10:05:01"), said("Noted.")],
]);
const FORK = transcript(path.join(alpha, `${S.fork}.jsonl`), S.fork, "/work/alpha", [
  ...MAIN.slice(1),
  [on20("11:00:00"), human("the fork goes on from here")],
  [on20("11:00:01"), said("Continuing in the fork.")],
]);
const subs = path.join(alpha, S.main, "subagents");
const A1 = transcript(path.join(subs, "agent-a1.jsonl"), S.main, "/work/alpha", [
  ["2026-09-20T10:00:06.500Z", { type: "user", agentId: "a1", message: { role: "user", content: "Review the plugin and say what you found." } }],
  ["2026-09-20T10:00:06.600Z", { ...call("Bash"), agentId: "a1" }],
  ["2026-09-20T10:00:06.700Z", { ...result(`codex-delegate: threadId=${TH.receipt} (live rollout)\nreceiptPath: ${receiptFile}\n`), agentId: "a1" }],
  ...((r) => [["2026-09-20T10:00:06.800Z", { ...streamed(r), agentId: "a1" }], ["2026-09-20T10:00:06.800Z", { ...r, agentId: "a1" }]])(said("The plugin reads well.")),
], { isSidechain: true });
write(path.join(subs, "agent-a1.meta.json"), [JSON.stringify({ agentType: "general-purpose", description: "review the plugin" })]);
write(path.join(subs, "agent-a2.meta.json"), [JSON.stringify({ agentType: "acme:reviewer", description: "count the tests" })]);
// A subagent with no API usage and no Agent return: no tokens, and its own wall time as its duration; it runs one
// command twice.
const A3 = transcript(path.join(subs, "agent-a3.jsonl"), S.main, "/work/alpha", [
  ["2026-09-20T10:00:20.000Z", { type: "user", agentId: "a3", message: { role: "user", content: "Look around." } }],
  ["2026-09-20T10:00:21.000Z", { ...call("Bash", { command: "ls tests" }), agentId: "a3" }],
  ["2026-09-20T10:00:22.000Z", { ...call("Bash", { command: "ls tests" }), agentId: "a3" }],
  ["2026-09-20T10:00:25.000Z", { ...call("Glob"), agentId: "a3" }],
], { isSidechain: true });
transcript(path.join(subs, "agent-a2.jsonl"), S.main, "/work/alpha", [
  ["2026-09-20T10:00:09.500Z", { type: "user", agentId: "a2", message: { role: "user", content: "Count the tests." } }],
  ["2026-09-20T10:00:09.600Z", { ...said("There are twelve."), agentId: "a2" }],
  ["2026-09-20T10:00:09.700Z", { ...notice("<task-notification>\n<task-id>a3</task-id>\n<status>completed</status>\n</task-notification>"), agentId: "a2" }],
], { isSidechain: true });

// After them, the process fixtures: a pause of 29 minutes that a tool call ends (a gap), a foreground Agent call of
// 20 minutes (the run working), an MCP tool, a pause of 15 minutes that a notification ends (a gap), one of
// 3 minutes that the person's message ends, carried in by a queue operation (waiting for the person), and a
// background agent in flight for 12 minutes while the person writes (the run working until its notification).
// A load from a checkout, whose version the path does not carry, a refusal of entrust:orchestrate and one of
// another plugin's skill, the refusal's words quoted in a failed command and a threadId in a file read, by the
// Read tool or by cat, none of them an event, a background launch's output read back, which is one, and a
// REPORT= line whose report is gone.
const on22 = (hms) => `2026-09-22T${hms}.000Z`;
const CHECKOUT_S = transcript(path.join(config, "projects", "-work-alpha--claude-worktrees-x", `${S.checkout}.jsonl`), S.checkout, "/work/alpha/.claude/worktrees/x", [
  [on22("09:00:00"), human("try the orchestrate mode")],
  [on22("09:00:01"), load(CHECKOUT("entrust", "codex"))],
  [on22("09:00:02"), call("Skill")],
  [on22("09:00:03"), refusal("entrust:orchestrate")],
  [on22("09:00:04"), call("Skill")],
  [on22("09:00:05"), refusal("other-plugin:grill")],
  [on22("09:00:06"), call("Bash")],
  [on22("09:00:07"), result("grep: fixtures/refusal.txt: Skill entrust:swarm cannot be used with Skill tool due to disable-model-invocation", { error: true })],
  [on22("09:00:08"), call("Read")],
  [on22("09:00:09"), result(`{\n  "threadId": "${thread(6)}"\n}`)],
  [on22("09:00:10"), call("Bash")],
  [on22("09:00:11"), result(`REPORT=${path.join(world, "reports", "gone", "report.json")}\n`)],
  [on22("09:00:12"), said("The orchestrate page is for the user to start.")],
  [on22("09:00:13"), call("Bash", { command: "cd reports && cat r9/report.json | head -5" })],
  [on22("09:00:14"), result(`{\n  "threadId": "${thread(7)}",\n  "ok": true\n}`)],
  [on22("09:00:15"), call("Bash", { command: "sleep 5; cat tasks/b1.output" })],
  [on22("09:00:16"), result(`codex-delegate: threadId=${thread(8)} (live rollout)\n`)],
  [on22("09:30:00"), call("Agent")],
  [on22("09:50:00"), result("the long review is done", { returned: { status: "completed", agentId: "a9", totalTokens: 10, totalDurationMs: 1200000, totalToolUseCount: 1 } })],
  [on22("09:50:01"), said("The review is back.")],
  [on22("09:50:02"), call("mcp__acme_tracker__get_issue")],
  [on22("09:50:03"), result("the issue as the tracker has it")],
  [on22("10:05:03"), notice("<task-notification>\n<task-id>zz9</task-id>\n<status>completed</status>\n</task-notification>")],
  [on22("10:08:02"), { type: "queue-operation", operation: "enqueue" }],
  [on22("10:08:03"), human("go on")],
  [on22("10:08:04"), said("Going on.")],
  [on22("10:08:05"), call("Agent", { run_in_background: true })],
  [on22("10:08:06"), result("launched in the background", { returned: { status: "async_launched", isAsync: true, agentId: "a8" } })],
  [on22("10:18:06"), human("is it done?")],
  [on22("10:20:06"), notice(`<task-notification>\n<task-id>a8</task-id>\n<tool-use-id>${lastCall}</tool-use-id>\n<status>completed</status>\n</task-notification>`)],
  [on22("10:20:07"), said("It is done.")],
]);

// A run of this skill, which also loaded codex: excluded all the same, counted apart, back only through --session.
transcript(path.join(alpha, `${S.self}.jsonl`), S.self, "/work/alpha", [
  ["2026-09-25T10:00:00.000Z", typed("<command-name>/entrust:retro</command-name>")],
  ["2026-09-25T10:00:01.000Z", load(CACHE("entrust", "0.22.0", "retro"))],
  ["2026-09-25T10:00:02.000Z", said("Preparing the retro.")],
  ["2026-09-25T10:00:03.000Z", load(CACHE("entrust", "0.22.0", "codex"))],
]);

// No load at all: the markers appear only as words a person and the assistant wrote, one of them opening a
// person's message in a text block, the shape a load has but for isMeta.
const beta = path.join(config, "projects", "-work-beta");
transcript(path.join(beta, `${S.plain}.jsonl`), S.plain, "/work/beta", [
  ["2026-09-18T08:00:00.000Z", human(`Base directory for this skill: ${CACHE("entrust", "0.21.0", "codex")}\n\nthat is what my log says, and I do not know why`)],
  ["2026-09-18T08:00:01.000Z", said("A skill prints that line when it loads; a user-only one answers cannot be used with Skill tool due to disable-model-invocation.")],
  ["2026-09-18T08:00:02.000Z", typed(`Base directory for this skill: ${CACHE("terse", "0.3.0", "clarity")}`)],
  ["2026-09-18T08:00:03.000Z", notice("<task-notification>\n<task-id>zz</task-id>\n<status>completed</status>\n</task-notification>")],
]);

// A sibling of /work/alpha whose name starts the same: never inside it.
const S_ALPHABET = uuid(7);
transcript(path.join(config, "projects", "-work-alphabet", `${S_ALPHABET}.jsonl`), S_ALPHABET, "/work/alphabet", [
  ["2026-09-19T09:00:00.000Z", human("sort the list")],
  ["2026-09-19T09:00:01.000Z", said("Sorted.")],
]);

// A third world for the timeline: an owner whose first message is an array of blocks, a draft, a typed skill
// command, the model reading a plugin's pages by Read, Grep and a Bash sed -n and grep through a variable, and
// files outside a plugin; a Skill call that loads and one refused; a subagent that reads a page itself; two
// owner messages queued while the model worked, one as blocks and one as a string, and a subagent's queued
// return, which is not the owner's; then a fork, titled as Claude Code titles one, that goes its own way.
const config3 = path.join(world, "config3");
const delta = path.join(config3, "projects", "-work-delta");
const D = { main: uuid("d"), fork: uuid("e") };
const TERSE_ROOT = "/home/someone/.claude/plugins/cache/nowely/terse/0.5.0";
const queuedMsg = (origin, prompt, extra = {}) => ({ type: "attachment", attachment: { type: "queued_command", prompt, commandMode: "prompt", origin: { kind: origin }, ...extra } });
const at8 = (s_) => `2026-09-26T08:${s_}.000Z`;
const DMAIN = [
  [at8("00:00"), human("please write the ticket")],
  [at8("00:01"), said("Drafting.")],
  [at8("00:02"), call("Write", { file_path: "/work/delta/ticket.md", content: "the ticket" })],
  [at8("00:03"), result("written")],
  [at8("00:10"), typed("<command-message>terse:clarity</command-message>\n<command-name>/terse:clarity</command-name>\n<command-args>check it</command-args>")],
  [at8("00:11"), load(CACHE("terse", "0.5.0", "clarity"))],
  [at8("00:12"), call("Read", { file_path: `${TERSE_ROOT}/references/genres/ticket.md` })],
  [at8("00:13"), result("the ticket genre")],
  [at8("00:14"), call("Grep", { pattern: "reader", path: `${TERSE_ROOT}/references` })],
  [at8("00:15"), result("rules.md:1")],
  [at8("00:16"), call("Bash", { command: `R=${TERSE_ROOT}/references; sed -n 1,40p $R/rules.md; grep -nE 'reader|claim' "$R/truth.md"` })],
  [at8("00:17"), result("the rules")],
  [at8("00:18"), call("Bash", { command: "sed -n 1,5p /work/delta/notes.md" })],
  [at8("00:19"), result("notes")],
  [at8("00:20"), call("Read", { file_path: "/work/delta/src/app.js" })],
  [at8("00:21"), result("code")],
  [at8("00:22"), call("Skill", { skill: "entrust:codex" })],
  [at8("00:23"), result("Launching skill: entrust:codex")],
  [at8("00:24"), call("Skill", { skill: "entrust:orchestrate" })],
  [at8("00:25"), refusal("entrust:orchestrate")],
  [at8("00:26"), call("Agent", { subagent_type: "general-purpose", model: "sonnet", prompt: "check the rules page" })],
];
const agentCall = lastCall;
DMAIN.push(
  [at8("00:40"), result("the rules are fine", { returned: { status: "completed", agentId: "d1", totalTokens: 50, totalDurationMs: 14000, totalToolUseCount: 1, resolvedModel: "claude-sonnet" } })],
  [at8("00:41"), queuedMsg("human", [{ type: "text", text: "no codex, only luna there" }])],
  [at8("00:42"), queuedMsg("human", "fix the second line")],
  [at8("00:43"), queuedMsg("peer", "<agent-return agent=\"d1\">the rules are fine</agent-return>", { isMeta: true })],
  [at8("00:44"), said("Done with the ticket.")],
);
transcript(path.join(delta, `${D.main}.jsonl`), D.main, "/work/delta", DMAIN);
const dsub = path.join(delta, D.main, "subagents");
const DSUB = transcript(path.join(dsub, "agent-d1.jsonl"), D.main, "/work/delta", [
  [at8("00:27"), { type: "user", agentId: "d1", message: { role: "user", content: "check the rules page" } }],
  [at8("00:28"), { ...call("Read", { file_path: `${TERSE_ROOT}/references/rules.md` }), agentId: "d1" }],
  [at8("00:29"), { ...result("the rules"), agentId: "d1" }],
  [at8("00:39"), { ...said("the rules are fine"), agentId: "d1" }],
], { isSidechain: true });
write(path.join(dsub, "agent-d1.meta.json"), [JSON.stringify({ agentType: "general-purpose", description: "check the rules", toolUseId: agentCall })]);
const DFORK = [...DMAIN.slice(0, 10), ["", { type: "custom-title", customTitle: "ticket (fork)" }],
  ["2026-09-26T08:05:00.000Z", human("take the other road")], ["2026-09-26T08:05:01.000Z", said("Other road.")]];
write(path.join(delta, `${D.fork}.jsonl`), DFORK.map(([ts, r]) => JSON.stringify(ts ? { parentUuid: null, isSidechain: false, userType: "external", cwd: "/work/delta", sessionId: D.fork, version: "2.1.0", uuid: `u-${++serial}`, timestamp: ts, ...r } : { ...r, sessionId: D.fork })));

// A fourth world for the shapes a Bash read takes: a cd into a plugin, then pages by relative name and a grep
// pattern that is not a page; a cd outside any plugin; a loop over literal skill names, and one over a command's
// output that nothing can expand; a sed that prints a page, and one that edits another in place.
const config4 = path.join(world, "config4");
const ENTRUST_ROOT = "/home/someone/.claude/plugins/cache/nowely/entrust/0.22.0";
const at9 = (s_) => `2026-09-27T09:${s_}.000Z`;
const BASH4 = [
  [at9("00:00"), human("read the pages")],
  [at9("00:01"), load(CACHE("terse", "0.5.0", "clarity"))],
  [at9("00:02"), call("Bash", { command: `cd ${TERSE_ROOT} && cat references/rules.md && grep -n -A 3 reader references/truth.md` })],
  [at9("00:03"), result("rules and truth")],
  [at9("00:04"), call("Bash", { command: "cd /work/epsilon && cat notes.md" })],
  [at9("00:05"), result("notes")],
  [at9("00:06"), call("Bash", { command: `E=${ENTRUST_ROOT}; for s in codex swarm; do sed -n 1,20p "$E/skills/$s/SKILL.md"; done` })],
  [at9("00:07"), result("two pages")],
  [at9("00:08"), call("Bash", { command: `E=${ENTRUST_ROOT}; for s in $(ls $E/skills); do head -5 $E/skills/$s/SKILL.md; done` })],
  [at9("00:09"), result("every page head")],
  [at9("00:10"), call("Bash", { command: `sed 's/a/b/' ${TERSE_ROOT}/references/genres/ticket.md` })],
  [at9("00:11"), result("the ticket genre")],
  [at9("00:12"), call("Bash", { command: `sed -i '' 's/a/b/' ${TERSE_ROOT}/references/genres/team-message.md` })],
  [at9("00:13"), result("")],
  [at9("00:14"), said("Read them.")],
];
transcript(path.join(config4, "projects", "-work-epsilon", `${uuid("f")}.jsonl`), uuid("f"), "/work/epsilon", BASH4);

// A second world, apart so the counts above stay as they are: one session holding a cache load of 0.20.0 and a
// checkout load, one holding only a checkout load; C11 adds a fork pair to it.
const config2 = path.join(world, "config2");
const gamma = path.join(config2, "projects", "-work-gamma");
const G = { mixed: uuid(8), checkout: uuid(9), original: uuid("b"), fork: uuid("a"), queued: uuid("c") };
transcript(path.join(gamma, `${G.mixed}.jsonl`), G.mixed, "/work/gamma", [
  ["2026-09-23T10:00:00.000Z", human("both kinds of load")],
  ["2026-09-23T10:00:01.000Z", load(CACHE("entrust", "0.20.0", "codex"))],
  ["2026-09-23T10:00:02.000Z", load(CHECKOUT("entrust", "swarm"))],
]);
// A background agent whose only notification came while the assistant was busy: queued as an enqueue, then carried
// in by an attachment, never a user record.
const queuedNotice = (id) => `<task-notification>\n<task-id>q1</task-id>\n<tool-use-id>${id}</tool-use-id>\n<status>completed</status>\n</task-notification>`;
transcript(path.join(gamma, `${G.queued}.jsonl`), G.queued, "/work/gamma", [
  ["2026-09-25T10:00:00.000Z", human("review it in the background")],
  ["2026-09-25T10:00:01.000Z", call("Agent", { run_in_background: true })],
  ["2026-09-25T10:00:02.000Z", result("launched in the background", { returned: { status: "async_launched", isAsync: true, agentId: "q1" } })],
  ["2026-09-25T10:00:03.000Z", said("Waiting for the review.")],
  ["2026-09-25T10:20:03.000Z", { type: "queue-operation", operation: "enqueue", content: queuedNotice(lastCall) }],
  ["2026-09-25T10:20:04.000Z", { type: "attachment", attachment: { type: "queued_command", prompt: queuedNotice(lastCall), commandMode: "task-notification" } }],
  ["2026-09-25T10:20:05.000Z", said("The review is in.")],
]);
transcript(path.join(gamma, `${G.checkout}.jsonl`), G.checkout, "/work/gamma", [
  ["2026-09-23T11:00:00.000Z", human("a checkout load only")],
  ["2026-09-23T11:00:01.000Z", load(CHECKOUT("entrust", "codex"))],
]);

// A terse session long enough to cut: twelve turns of 5,000 characters and one of 25,000.
const on21 = (m) => `2026-09-21T12:${String(m).padStart(2, "0")}:00.000Z`;
transcript(path.join(beta, `${S.terse}.jsonl`), S.terse, "/work/beta", [
  [on21(0), human("rewrite the readme")],
  [on21(1), load(CACHE("terse", "0.3.0", "clarity"))],
  ...Array.from({ length: 12 }, (_, k) => [on21(2 + k), said(filler(5000, `alpha${k}`))]),
  [on21(20), said(filler(25000, "omega"))],
]);

// ------------------------------------------------------------------ the script, in that world

const runs = {};
const corpus = async (slug, extra = []) => {
  const r = await run(["corpus", "--slug", slug, ...extra]);
  if (r.code === 0) runs[slug] = value(r.out, "RUN");
  return r;
};
const indexOf = (slug) => JSON.parse(fs.readFileSync(path.join(runs[slug], "corpus", "index.json"), "utf8"));
const turnsOf = (slug) => fs.readFileSync(path.join(runs[slug], "corpus", "turns.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
const expect = (out, want) => Object.entries(want).filter(([k, v]) => value(out, k) !== v).map(([k, v]) => `${k}=${value(out, k)}, expected ${v}`);

test("S1 --help exits 0 and names every command, the environment and the refusal code; an unknown command exits 2 even with --help",
  "the page's one line hands the coordinator to --help for everything else",
  async () => {
    const r = await run(["--help"]);
    const problems = [];
    if (r.code !== 0) problems.push(`exit ${r.code}`);
    for (const w of [...COMMANDS, "ENTRUST_STATE_DIR", "entrust-state", "CLAUDE_CONFIG_DIR", "CODEX_HOME", "10 refused", "turns.jsonl"])
      if (!r.out.includes(w)) problems.push(`--help does not mention ${w}`);
    const bogus = await run(["bogus", "--help"]);
    if (bogus.code !== 2) problems.push(`bogus --help exit ${bogus.code}`);
    return problems.length === 0 || problems.join("; ");
  });

test("S2 the script parses under this engine (node --check)",
  "CI parses every shipped script before any suite, and a syntax error is the one failure that must not look like a broken test",
  async () => {
    const r = await spawnNode(["--check", SCRIPT], { killAfterMs: 20000 }).done;
    return r.code === 0 || `exit ${r.code}: ${r.err.slice(0, 200)}`;
  });

test("S3 without ENTRUST_STATE_DIR the private folder is under <tmp>/entrust-state, and a relative one runs nothing",
  "the private folder lives where the driver's state does, in the temporary directory, so cleanup and the owner find both in one place; a relative value would resolve against whatever cwd the caller had",
  async () => {
    const tmp = fs.realpathSync(fs.mkdtempSync(path.join(world, "tmp-")));
    const r = await run(["corpus", "--slug", "nostate"], { ENTRUST_STATE_DIR: undefined, TMPDIR: tmp });
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 160)}`;
    const at = value(r.out, "RUN");
    if (!at || !at.startsWith(path.join(tmp, "entrust-state", "retro") + path.sep)) return `RUN= is not under <tmp>/entrust-state: ${at}`;
    const rel = await run(["corpus", "--slug", "relative"], { ENTRUST_STATE_DIR: "state" });
    if (rel.code !== 2) return `a relative ENTRUST_STATE_DIR: exit ${rel.code}`;
    return !fs.readdirSync(state).some((n) => n.includes("relative")) || "a relative value wrote under the scratch state";
  });

test("C1 corpus makes <state>/retro/<date>-<slug>/ at mode 0700 and prints the plan's numbers, the PROJECT= lines first and RUN= last",
  "the plan shows where the corpus came from and how many sessions and launches it holds; the page sends the command through the runner, whose tail keeps the last fifteen lines, and every later command needs RUN=",
  async () => {
    const r = await corpus("default");
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const problems = [];
    const want = path.join(fs.realpathSync(state), "retro", `${today}-default`);
    if (runs.default !== want) problems.push(`RUN=${runs.default}, expected ${want}`);
    else if (process.platform !== "win32" && (fs.statSync(want).mode & 0o777) !== 0o700) problems.push(`run mode ${(fs.statSync(want).mode & 0o777).toString(8)}`);
    problems.push(...expect(r.out, {
      PLUGINS: "entrust:2 terse:1", HUMAN_SESSIONS: "5", PROJECTS: "3",
      SESSIONS: "3 loaded=3 cache=2 checkout=1 refusals=1", RANGE: "2026-09-20..2026-09-22", OLDEST: "2026-09-18",
      SELF_RUNS: "1", SUBAGENTS: "3", CODEX_RUNS: "4 reports=1 rollouts=2",
    }));
    const lines = r.out.trim().split("\n");
    const keys = lines.map((l) => l.split("=")[0]);
    const tail = ["PLUGINS", "HUMAN_SESSIONS", "PROJECTS", "SESSIONS", "RANGE", "OLDEST", "SELF_RUNS", "SUBAGENTS", "CODEX_RUNS", "CHARS", "RUN"];
    if (JSON.stringify(keys) !== JSON.stringify(["PROJECT", "PROJECT", "PROJECT", ...tail])) problems.push(`lines in the order ${keys.join(",")}`);
    if (!/^CHARS=\d+ MESSAGES=\d+$/m.test(r.out)) problems.push("no CHARS=/MESSAGES= line");
    for (const p of ["/work/alpha sessions=1", "/work/beta sessions=1", "/work/alpha/.claude/worktrees/x sessions=1"])
      if (!lines.includes(`PROJECT=${p}`)) problems.push(`no PROJECT=${p}`);
    return problems.length === 0 || problems.join("; ");
  });

test("C2 a load is a meta record's first text block: a person quoting the marker, even at the start of a message, is no load",
  "O1's recount found raw grep three files too many for terse, every one a quotation; a quoted load would pull a session into the corpus that never ran the plugin",
  () => {
    if (!runs.default) return "C1 made no run";
    const idx = indexOf("default");
    const problems = [];
    if (idx.sessions.some((e) => e.session === S.plain)) problems.push("the session that only quotes the marker is in the corpus");
    const t1 = idx.sessions.find((e) => e.session === S.main);
    if (JSON.stringify(t1?.loads) !== JSON.stringify([{ at: `T1:${lineOf(MAIN, (r) => r.isMeta)}`, plugin: "entrust", version: "0.20.0", source: "cache", skill: "codex" }]))
      problems.push(`T1's loads: ${JSON.stringify(t1?.loads)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("C3 a load from a checkout has version unknown, a refusal of another plugin's skill is not the plugin's, and the refusal's words in a failed command are no refusal",
  "a checkout path carries no version, so the plan asks the user rather than guessing; a refusal counts against entrust only when the Skill tool refused an entrust skill, not when a command printed the phrase",
  () => {
    if (!runs.default) return "C1 made no run";
    const e = indexOf("default").sessions.find((x) => x.session === S.checkout);
    const problems = [];
    if (!e) return "the checkout session is not in the corpus";
    if (JSON.stringify(e.loads.map((l) => [l.version, l.source])) !== JSON.stringify([["unknown", "checkout"]])) problems.push(`loads ${JSON.stringify(e.loads)}`);
    if (JSON.stringify(e.refusals) !== JSON.stringify([{ at: `${e.id}:${lineOf(CHECKOUT_S, saysText("Skill entrust:orchestrate cannot"))}`, skill: "entrust:orchestrate", plugin: "entrust" }]))
      problems.push(`refusals ${JSON.stringify(e.refusals)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("C4 PLUGINS= and HUMAN_SESSIONS= count before the scope: --plugin terse narrows SESSIONS alone",
  "the plan's first lines say what exists before the user narrows it; counted after the filter they would say only what was already chosen",
  async () => {
    const r = await corpus("terse-only", ["--plugin", "terse"]);
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const problems = expect(r.out, { PLUGINS: "entrust:2 terse:1", HUMAN_SESSIONS: "5", SESSIONS: "1 loaded=1 cache=1 checkout=0 refusals=0" });
    if (indexOf("terse-only").sessions.map((e) => e.session).join() !== S.terse) problems.push("the corpus is not the terse session alone");
    return problems.length === 0 || problems.join("; ");
  });

test("C5 a fork is one task: T1 names both files, its copied turns are written once, and its own turns are T1.f1",
  "a resumed or forked session repeats every earlier turn with the same time; read as two tasks it doubles the evidence and a reader counts one incident twice",
  () => {
    if (!runs.default) return "C1 made no run";
    const idx = indexOf("default");
    const turns = turnsOf("default");
    const problems = [];
    const t1 = idx.sessions.find((e) => e.id === "T1");
    if (t1?.session !== S.main || JSON.stringify(t1?.forks) !== JSON.stringify([{ id: "T1.f1", session: S.fork, path: path.join(alpha, `${S.fork}.jsonl`) }]))
      problems.push(`T1 is ${t1?.session} with forks ${JSON.stringify(t1?.forks)}`);
    if (idx.sessions.some((e) => e.session === S.fork)) problems.push("the fork has a T-id of its own");
    const forkTurns = turns.filter((t) => t.t === "T1.f1").map((t) => t.text);
    if (JSON.stringify(forkTurns) !== JSON.stringify(["the fork goes on from here", "Continuing in the fork."])) problems.push(`T1.f1 turns: ${JSON.stringify(forkTurns)}`);
    if (turns.filter((t) => t.text === "the codex step was slow").length !== 1) problems.push("a copied turn is written twice");
    if (t1 && (t1.codex.length !== 2 || t1.loads.length !== 1)) problems.push(`the fork's copies counted again: ${t1.codex.length} launches, ${t1.loads.length} loads`);
    return problems.length === 0 || problems.join("; ");
  });

test("C6 the skill's own session is excluded and listed, comes back through --session past every other option, and an unknown --session is exit 2",
  "a run of this skill reads the user's sessions and would quote itself; the owner decides to include one by naming it, and a session the user named is taken whatever the other options say",
  async () => {
    if (!runs.default) return "C1 made no run";
    const idx = indexOf("default");
    const problems = [];
    if (idx.sessions.some((e) => e.session === S.self)) problems.push("the skill's session is in the default corpus");
    if (JSON.stringify(idx.selfRuns.map((s) => s.session)) !== JSON.stringify([S.self])) problems.push(`selfRuns ${JSON.stringify(idx.selfRuns)}`);
    const r = await corpus("self", ["--session", S.self, "--version", "9.9.9", "--since", "2026-09-26", "--project", "/elsewhere"]);
    if (r.code !== 0) problems.push(`--session exit ${r.code}: ${r.err.slice(0, 160)}`);
    else {
      problems.push(...expect(r.out, { SESSIONS: "1 loaded=1 cache=1 checkout=0 refusals=0", SELF_RUNS: "1" }));
      const s = indexOf("self").sessions;
      if (s.length !== 1 || s[0].session !== S.self || s[0].self !== true) problems.push(`the corpus is ${JSON.stringify(s.map((e) => e.session))}`);
    }
    const bad = await run(["corpus", "--slug", "nobody", "--session", "no-such-session"]);
    if (bad.code !== 2) problems.push(`unknown --session exit ${bad.code}`);
    if (fs.existsSync(path.join(state, "retro", `${today}-nobody`))) problems.push("an unknown --session made a run");
    return problems.length === 0 || problems.join("; ");
  });

test("C6b historical prepare-feedback runs are also excluded from default corpora and counted in SELF_RUNS",
  "after renaming prepare-feedback to retro, prior sessions that loaded prepare-feedback must still be treated as self runs",
  async () => {
    const legacyCfg = path.join(world, "config-legacy-self");
    const legacyProj = path.join(legacyCfg, "projects", "-work-legacy");
    const sLegacy = uuid(9);
    const sUser = uuid("a");
    transcript(path.join(legacyProj, `${sLegacy}.jsonl`), sLegacy, "/work/legacy", [
      ["2026-09-25T10:00:00.000Z", typed("<command-name>/entrust:prepare-feedback</command-name>")],
      ["2026-09-25T10:00:01.000Z", load(CACHE("entrust", "0.58.5", "prepare-feedback"))],
    ]);
    transcript(path.join(legacyProj, `${sUser}.jsonl`), sUser, "/work/legacy", [
      ["2026-09-25T11:00:00.000Z", human("review")],
      ["2026-09-25T11:00:01.000Z", load(CACHE("entrust", "0.58.5", "codex"))],
    ]);
    const r = await run(["corpus", "--slug", "legacy-self"], { CLAUDE_CONFIG_DIR: legacyCfg });
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const runAt = value(r.out, "RUN");
    const idx = JSON.parse(fs.readFileSync(path.join(runAt, "corpus", "index.json"), "utf8"));
    const problems = [];
    if (idx.sessions.map((s) => s.session).join(",") !== sUser) problems.push(`sessions ${JSON.stringify(idx.sessions.map((s) => s.session))}`);
    if (idx.selfRuns.map((s) => s.session).join(",") !== sLegacy) problems.push(`selfRuns ${JSON.stringify(idx.selfRuns.map((s) => s.session))}`);
    problems.push(...expect(r.out, { SESSIONS: "1 loaded=1 cache=1 checkout=0 refusals=0", SELF_RUNS: "1" }));
    return problems.length === 0 || problems.join("; ");
  });

test("C6c working sessions that invoke retro after another skill stay in default and --all-sessions corpora while standalone retro stays SELF_RUNS",
  "mandatory step-8 or checkpoint retro calls inside rnd must not hide working sessions from future retrospectives",
  async () => {
    const mixCfg = path.join(world, "config-mixed-self");
    const mixProj = path.join(mixCfg, "projects", "-work-mixed");
    const sRndOnly = uuid("b");
    const sRndRetro = uuid("c");
    const sStandalone = uuid("d");
    transcript(path.join(mixProj, `${sRndOnly}.jsonl`), sRndOnly, "/work/mixed", [
      ["2026-09-25T09:00:00.000Z", human("create a skill")],
      ["2026-09-25T09:00:01.000Z", load(CACHE("entrust", "0.58.5", "rnd"))],
    ]);
    transcript(path.join(mixProj, `${sRndRetro}.jsonl`), sRndRetro, "/work/mixed", [
      ["2026-09-25T10:00:00.000Z", human("change this skill")],
      ["2026-09-25T10:00:01.000Z", load(CACHE("entrust", "0.58.5", "rnd"))],
      ["2026-09-25T10:05:00.000Z", load(CACHE("entrust", "0.58.5", "retro"))],
    ]);
    transcript(path.join(mixProj, `${sStandalone}.jsonl`), sStandalone, "/work/mixed", [
      ["2026-09-25T11:00:00.000Z", typed("<command-name>/entrust:retro</command-name>")],
      ["2026-09-25T11:00:01.000Z", load(CACHE("entrust", "0.58.5", "retro"))],
      ["2026-09-25T11:00:02.000Z", load(CACHE("entrust", "0.58.5", "codex"))],
    ]);

    const problems = [];
    for (const [slug, args] of [["mixed-default", []], ["mixed-all", ["--all-sessions"]]]) {
      const r = await run(["corpus", "--slug", slug, ...args], { CLAUDE_CONFIG_DIR: mixCfg });
      if (r.code !== 0) { problems.push(`${slug} exit ${r.code}: ${r.err.slice(0, 200)}`); continue; }
      const idx = JSON.parse(fs.readFileSync(path.join(value(r.out, "RUN"), "corpus", "index.json"), "utf8"));
      const gotSessions = idx.sessions.map((s) => s.session).sort();
      const wantSessions = [sRndOnly, sRndRetro].sort();
      if (JSON.stringify(gotSessions) !== JSON.stringify(wantSessions))
        problems.push(`${slug} sessions ${JSON.stringify(gotSessions)}, expected ${JSON.stringify(wantSessions)}`);
      if (JSON.stringify(idx.selfRuns.map((s) => s.session)) !== JSON.stringify([sStandalone]))
        problems.push(`${slug} selfRuns ${JSON.stringify(idx.selfRuns.map((s) => s.session))}`);
      const mixedEntry = idx.sessions.find((s) => s.session === sRndRetro);
      if (!mixedEntry || !mixedEntry.loads.some((l) => l.skill === "retro"))
        problems.push(`${slug} dropped retro load from mixed working session`);
      problems.push(...expect(r.out, { SESSIONS: "2 loaded=2 cache=2 checkout=0 refusals=0", SELF_RUNS: "1" }));
    }

    const byId = await run(["corpus", "--slug", "mixed-standalone", "--session", sStandalone], { CLAUDE_CONFIG_DIR: mixCfg });
    if (byId.code !== 0) problems.push(`--session standalone exit ${byId.code}: ${byId.err.slice(0, 200)}`);
    else {
      const idx = JSON.parse(fs.readFileSync(path.join(value(byId.out, "RUN"), "corpus", "index.json"), "utf8"));
      if (idx.sessions.length !== 1 || idx.sessions[0].session !== sStandalone || idx.sessions[0].self !== true)
        problems.push(`--session standalone corpus ${JSON.stringify(idx.sessions)}`);
    }
    return problems.length === 0 || problems.join("; ");
  });

test("C7 --all-sessions, --project, --version, --since and --until each set the scope the plan names, and --project takes subdirectories but no sibling",
  "the user narrows the corpus in words after the plan, and each word becomes one option; an option that selects the wrong sessions puts someone else's work in the report",
  async () => {
    const problems = [];
    for (const [slug, args, want] of [
      ["all", ["--all-sessions"], [S.main, S.plain, S.terse, S.checkout, S_ALPHABET]],
      ["alpha", ["--project", "/work/alpha"], [S.main, S.checkout]],
      ["alpha-all", ["--all-sessions", "--project", "/work/alpha"], [S.main, S.checkout]],
      ["v020", ["--version", "0.20.0..0.20.9"], [S.main]],
      ["since", ["--since", "2026-09-21"], [S.terse, S.checkout]],
      ["until", ["--until", "2026-09-21"], [S.main, S.terse]],
    ]) {
      const r = await corpus(slug, args);
      if (r.code !== 0) { problems.push(`${args.join(" ")}: exit ${r.code}: ${r.err.slice(0, 120)}`); continue; }
      const got = indexOf(slug).sessions.map((e) => e.session);
      if (JSON.stringify([...got].sort()) !== JSON.stringify([...want].sort())) problems.push(`${args.join(" ")}: ${got.length} sessions, expected ${want.length}`);
    }
    return problems.length === 0 || problems.join("; ");
  });

test("C10 under --version, checkout= still counts the checkout sessions every other option keeps, less those a cache load in range keeps already, and a repeated --version unknown adds them",
  "the plan asks whether sessions loaded from a checkout, whose version is unknown, belong in a version report; the question needs the number an answer would add under --version, and the answer is one more --version, not a new option",
  async () => {
    const problems = [];
    let r = await corpus("v020-only", ["--version", "0.20.0"]);
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 160)}`;
    problems.push(...expect(r.out, { SESSIONS: "1 loaded=1 cache=1 checkout=1 refusals=0" }));
    r = await corpus("v020-unknown", ["--version", "0.20.0", "--version", "unknown"]);
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 160)}`;
    problems.push(...expect(r.out, { SESSIONS: "2 loaded=2 cache=1 checkout=1 refusals=1" }));
    const got = indexOf("v020-unknown").sessions.map((e) => e.session);
    if (JSON.stringify(got) !== JSON.stringify([S.main, S.checkout])) problems.push(`--version 0.20.0 --version unknown took ${got.length} sessions`);
    r = await corpus("v-alpha", ["--version", "unknown", "--project", "/work/beta"]);
    if (r.code !== 0 || value(r.out, "SESSIONS") !== "0 loaded=0 cache=0 checkout=0 refusals=0") problems.push(`checkout= counted a session --project drops: ${value(r.out, "SESSIONS")}`);
    const bad = await run(["corpus", "--slug", "v-bad", "--version", "latest"]);
    if (bad.code !== 2) problems.push(`--version latest exit ${bad.code}`);
    for (const [slug, args, sessions, want] of [
      ["g-v020", ["--version", "0.20.0"], [G.mixed], "1 loaded=1 cache=1 checkout=1 refusals=0"],
      ["g-v020-unknown", ["--version", "0.20.0", "--version", "unknown"], [G.mixed, G.checkout], "2 loaded=2 cache=1 checkout=1 refusals=0"],
    ]) {
      r = await run(["corpus", "--slug", slug, ...args], { CLAUDE_CONFIG_DIR: config2 });
      if (r.code !== 0) { problems.push(`${slug}: exit ${r.code}: ${r.err.slice(0, 120)}`); continue; }
      if (value(r.out, "SESSIONS") !== want) problems.push(`${slug}: SESSIONS=${value(r.out, "SESSIONS")}, expected ${want}`);
      const idx = JSON.parse(fs.readFileSync(path.join(value(r.out, "RUN"), "corpus", "index.json"), "utf8"));
      if (JSON.stringify(idx.sessions.map((e) => e.session)) !== JSON.stringify(sessions)) problems.push(`${slug}: took ${idx.sessions.length} sessions`);
    }
    return problems.length === 0 || problems.join("; ");
  });

test("C11 when a fork and its original start at the same time, the file made first is the task's main transcript, whatever the names",
  "a fork can copy its original from the very first record, so the first times tie; the main transcript is where a reader starts and what a T3:282 address points into",
  async () => {
    const original = path.join(gamma, `${G.original}.jsonl`), fork = path.join(gamma, `${G.fork}.jsonl`);
    const start = [["2026-09-24T09:00:00.000Z", human("the same first message")], ["2026-09-24T09:00:01.000Z", said("The same first answer.")]];
    transcript(original, G.original, "/work/gamma", [...start, ["2026-09-24T09:10:00.000Z", human("the original goes on")]]);
    const made = Date.now();
    while (Date.now() - made < 20) { /* a birth time the fork cannot share */ }
    transcript(fork, G.fork, "/work/gamma", [...start, ["2026-09-24T09:20:00.000Z", human("the fork goes its own way")]]);
    if (!(fs.statSync(original).birthtimeMs < fs.statSync(fork).birthtimeMs))
      return skip("this filesystem records no birth time, so the tie falls to the file name");
    const r = await run(["corpus", "--slug", "tie", "--session", G.original, "--session", G.fork], { CLAUDE_CONFIG_DIR: config2 });
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 160)}`;
    const s = JSON.parse(fs.readFileSync(path.join(value(r.out, "RUN"), "corpus", "index.json"), "utf8")).sessions;
    return (s.length === 1 && s[0].session === G.original && JSON.stringify(s[0].forks.map((f) => f.session)) === JSON.stringify([G.fork]))
      || `the task is ${JSON.stringify(s.map((e) => [e.session, e.forks.map((f) => f.session)]))}`;
  });

test("C12 a background call whose notification arrived queued, as an enqueue and an attachment, is in flight until the earlier of them, and the wait is working time, not a gap",
  "while the assistant is busy a notification is queued rather than written as a user record; read from user records alone, 629 of 868 background calls on one machine never ended, and their runs showed as gaps",
  async () => {
    const r = await run(["corpus", "--slug", "queued", "--session", G.queued], { CLAUDE_CONFIG_DIR: config2 });
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 160)}`;
    const e = JSON.parse(fs.readFileSync(path.join(value(r.out, "RUN"), "corpus", "index.json"), "utf8")).sessions[0];
    const got = [e?.wallMs, e?.activeMs, e?.userMs, e?.gapCount];
    return JSON.stringify(got) === JSON.stringify([1205000, 1205000, 0, 0]) || `wall, active, user, gaps: ${JSON.stringify(got)}`;
  });

test("C8 corpus on an existing run is refused with exit 10, and the run is untouched",
  "nothing in a run is rewritten; a narrower scope after the plan is a new --slug, so the first corpus stays what the plan was shown",
  async () => {
    if (!runs.default) return "C1 made no run";
    const before = fs.readFileSync(path.join(runs.default, "corpus", "index.json"), "utf8");
    const r = await run(["corpus", "--slug", "default"]);
    if (r.code !== 10) return `exit ${r.code}`;
    return fs.readFileSync(path.join(runs.default, "corpus", "index.json"), "utf8") === before || "index.json was rewritten";
  });

test("C9 turns.jsonl carries t, line, role and text, each line the line of its source JSONL, subagents as T1.s<n>, no harness or peer message as a human one, and a launch only from a command's result",
  "the report's addresses (T3:282, T3.s2:198) are read back from these lines, and a reader opens the transcript at that line; a threadId read out of a file is a quotation, not a Codex run",
  () => {
    if (!runs.default) return "C1 made no run";
    const turns = turnsOf("default");
    const problems = [];
    const shapes = turns.filter((t) => JSON.stringify(Object.keys(t)) !== JSON.stringify(["t", "line", "role", "text"]));
    if (shapes.length) problems.push(`${shapes.length} lines with other keys: ${JSON.stringify(Object.keys(shapes[0]))}`);
    const slow = turns.find((t) => t.text === "the codex step was slow");
    if (!slow || slow.t !== "T1" || slow.role !== "user" || slow.line !== lineOf(MAIN, saysText("the codex step was slow"))) problems.push(`the human turn is ${JSON.stringify(slow)}`);
    const sub = turns.find((t) => t.text === "The plugin reads well.");
    if (!sub || sub.t !== "T1.s1" || sub.line !== lineOf(A1, saysText("The plugin reads well."))) problems.push(`the subagent turn is ${JSON.stringify(sub)}`);
    const brief = turns.find((t) => t.text === "Count the tests.");
    if (brief?.t !== "T1.s2" || brief?.role !== "user") problems.push(`the background agent's brief is ${JSON.stringify(brief)}`);
    const refused = turns.find((t) => t.role === "tool_error");
    if (!refused?.text.includes("entrust:orchestrate")) problems.push("the refusal is not a tool_error turn");
    if (turns.some((t) => t.text.startsWith("<task-notification>"))) problems.push("a task notification is a turn");
    if (turns.some((t) => t.text === "a note another session sent")) problems.push("a peer session's message is a human turn");
    const idx = indexOf("default");
    const t3 = idx.sessions.find((e) => e.session === S.checkout);
    const t3threads = (t3?.codex ?? []).map((c) => c.threadId);
    if (!t3 || t3threads.includes(thread(6)) || t3threads.includes(thread(7))) problems.push("a threadId read out of a file, by Read or by cat, counted as a launch");
    if (!t3threads.includes(thread(8))) problems.push("a background launch's .output read back is not a launch");
    const t1 = idx.sessions.find((e) => e.id === "T1");
    const agents = t1?.subagents.map((a) => [a.id, a.agentId, a.tokens, a.type]);
    if (JSON.stringify(agents) !== JSON.stringify([["T1.s1", "a1", 1234, "general-purpose"], ["T1.s2", "a2", 777, "acme:reviewer"], ["T1.s3", "a3", null, null]])) problems.push(`subagents ${JSON.stringify(agents)}`);
    const launched = t1?.codex.map((c) => [c.at, !!c.reportFound, c.threadId, !!c.rollout]);
    const wantLaunches = [[`T1:${lineOf(MAIN, saysText("REPORT="))}`, true, TH.reported, true], [`T1.s1:${lineOf(A1, saysText("receiptPath"))}`, false, TH.receipt, true]];
    if (JSON.stringify(launched) !== JSON.stringify(wantLaunches)) problems.push(`T1 launches ${JSON.stringify(launched)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("Q1 quotes finds an exact quote, a near one with the closest text and its address, and a missing one, passing other fields through",
  "a merged episode whose quote is not in the corpus is a claim with no evidence; a near one is a paraphrase the draft must not print as a quotation",
  async () => {
    if (!runs.default) return "C1 made no run";
    const episodes = draft("episodes-1.jsonl", [
      { id: "e1", quote: "the codex step was slow", label: "friction" },
      { id: "e2", quote: "The Codex step was really slow!", label: "friction" },
      { quote: "bananas ripen on tuesdays in the orchard" },
      { id: 4, quote: "the fork goes on from here" },
    ].map((e) => JSON.stringify(e)).join("\n"));
    const r = await run(["quotes", "--run", runs.default, "--episodes", episodes]);
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const problems = [];
    if (r.out.trim() !== "QUOTES=4 EXACT=2 NEAR=1 MISSING=1") problems.push(`printed ${r.out.trim()}`);
    const saved = path.join(runs.default, "ledger", "quotes-episodes-1.json");
    const res = fs.existsSync(saved) ? JSON.parse(fs.readFileSync(saved, "utf8")).results : [];
    const slow = `T1:${lineOf(MAIN, saysText("the codex step was slow"))}`;
    const fork = `T1.f1:${lineOf(FORK, saysText("the fork goes on from here"))}`;
    const got = res.map((x) => [x.id, x.verdict, x.at, x.match, x.label]);
    const want = [["e1", "exact", slow, undefined, "friction"], ["e2", "near", slow, "the codex step was slow", "friction"],
      [undefined, "missing", undefined, undefined, undefined], [4, "exact", fork, undefined, undefined]];
    if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`results ${JSON.stringify(got)}`);
    const bad = await run(["quotes", "--run", runs.default, "--episodes", draft("episodes-2.jsonl", '{"id":"x"}\n')]);
    if (bad.code !== 2) problems.push(`an episode without a quote exit ${bad.code}`);
    const again = await run(["quotes", "--run", runs.default, "--episodes", episodes]);
    if (again.code !== 10) problems.push(`a second quotes-episodes-1 exit ${again.code}`);
    return problems.length === 0 || problems.join("; ");
  });

test("Q2 quotes checks supplied at and role, rejects subagent briefs as owner quotes, and targets cited turns past earlier duplicates",
  "E248: attributing assistant text or a T1.s2 subagent brief to the owner must not pass as verified, and an earlier duplicate turn must not shadow a later cited turn",
  async () => {
    if (!runs.default) return "C1 made no run";
    const problems = [];
    const turns = fs.readFileSync(path.join(runs.default, "corpus", "turns.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
    const slowAt = `T1:${lineOf(MAIN, saysText("the codex step was slow"))}`;
    const forkAt = `T1.f1:${lineOf(FORK, saysText("the fork goes on from here"))}`;
    const briefTurn = turns.find((t) => t.text === "Count the tests.");
    const briefAt = `${briefTurn.t}:${briefTurn.line}`;
    const asstAt = `T1.s1:${lineOf(A1, saysText("The plugin reads well."))}`;
    const ep1 = draft("episodes-q2.jsonl", [
      { id: "owner-main", quote: "the codex step was slow", at: slowAt, role: "owner" },
      { id: "owner-fork", quote: "the fork goes on from here", at: forkAt, role: "owner" },
      { id: "brief-as-owner", quote: "Count the tests.", at: briefAt, role: "owner" },
      { id: "brief-as-user", quote: "Count the tests.", at: briefAt, role: "user" },
      { id: "wrong-role-at", quote: "The plugin reads well.", at: slowAt, role: "user" },
    ].map((e) => JSON.stringify(e)).join("\n"));
    const r1 = await run(["quotes", "--run", runs.default, "--episodes", ep1]);
    if (r1.code !== 0) return `exit ${r1.code}: ${r1.err.slice(0, 200)}`;
    if (r1.out.trim() !== "QUOTES=5 EXACT=3 NEAR=0 MISSING=0 MISMATCH=2") problems.push(`printed ${r1.out.trim()}`);
    const saved = JSON.parse(fs.readFileSync(path.join(runs.default, "ledger", "quotes-episodes-q2.json"), "utf8")).results;
    const byId = Object.fromEntries(saved.map((x) => [x.id, x]));
    if (byId["owner-main"].verdict !== "exact" || byId["owner-main"].transcript_kind !== "main" || byId["owner-main"].role !== "user")
      problems.push(`owner-main: ${JSON.stringify(byId["owner-main"])}`);
    if (byId["owner-fork"].verdict !== "exact" || byId["owner-fork"].transcript_kind !== "fork")
      problems.push(`owner-fork: ${JSON.stringify(byId["owner-fork"])}`);
    if (byId["brief-as-owner"].verdict !== "mismatch" || JSON.stringify(byId["brief-as-owner"].mismatch) !== '["role"]'
      || byId["brief-as-owner"].expected_role !== "owner" || byId["brief-as-owner"].role !== "user" || byId["brief-as-owner"].transcript_kind !== "subagent")
      problems.push(`brief-as-owner: ${JSON.stringify(byId["brief-as-owner"])}`);
    if (byId["brief-as-user"].verdict !== "exact" || byId["brief-as-user"].transcript_kind !== "subagent")
      problems.push(`brief-as-user: ${JSON.stringify(byId["brief-as-user"])}`);
    if (byId["wrong-role-at"].verdict !== "mismatch" || JSON.stringify(byId["wrong-role-at"].mismatch) !== '["at","role"]'
      || byId["wrong-role-at"].expected_at !== slowAt || byId["wrong-role-at"].at !== asstAt
      || byId["wrong-role-at"].expected_role !== "user" || byId["wrong-role-at"].role !== "assistant")
      problems.push(`wrong-role-at: ${JSON.stringify(byId["wrong-role-at"])}`);
    // Duplicate phrase in an earlier assistant turn must not shadow a later cited owner turn.
    const dupRun = path.join(fs.realpathSync(state), "retro", "2026-12-11-dup-quotes");
    write(path.join(dupRun, "corpus", "turns.jsonl"), [
      JSON.stringify({ t: "T1", line: 2, role: "assistant", text: "ship the fix today" }),
      JSON.stringify({ t: "T2", line: 5, role: "user", text: "ship the fix today" }),
    ]);
    const epDup = draft("episodes-q2-dup.jsonl", [
      { id: "later-owner", quote: "ship the fix today", at: "T2:5", role: "owner" },
      { id: "role-only-owner", quote: "ship the fix today", role: "owner" },
      { id: "role-mismatch-only", quote: "ship the fix today", role: "tool_error" },
    ].map((e) => JSON.stringify(e)).join("\n"));
    const rDup = await run(["quotes", "--run", dupRun, "--episodes", epDup]);
    if (rDup.code !== 0) return `dup exit ${rDup.code}: ${rDup.err.slice(0, 200)}`;
    if (rDup.out.trim() !== "QUOTES=3 EXACT=2 NEAR=0 MISSING=0 MISMATCH=1") problems.push(`dup printed ${rDup.out.trim()}`);
    const dupRes = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(dupRun, "ledger", "quotes-episodes-q2-dup.json"), "utf8")).results.map((x) => [x.id, x]));
    if (dupRes["later-owner"].verdict !== "exact" || dupRes["later-owner"].at !== "T2:5" || dupRes["later-owner"].role !== "user")
      problems.push(`later-owner: ${JSON.stringify(dupRes["later-owner"])}`);
    if (dupRes["role-only-owner"].verdict !== "exact" || dupRes["role-only-owner"].at !== "T2:5")
      problems.push(`role-only-owner: ${JSON.stringify(dupRes["role-only-owner"])}`);
    if (dupRes["role-mismatch-only"].verdict !== "mismatch" || JSON.stringify(dupRes["role-mismatch-only"].mismatch) !== '["role"]' || dupRes["role-mismatch-only"].role !== "assistant")
      problems.push(`role-mismatch-only: ${JSON.stringify(dupRes["role-mismatch-only"])}`);
    return problems.length === 0 || problems.join("; ");
  });

const lineIn = (entries, predicate) => `T1:${lineOf(entries, predicate)}`;
const isCall = (command) => (r) => r.message?.content?.[0]?.input?.command === command;
const inT3 = (predicate) => `T3:${lineOf(CHECKOUT_S, predicate)}`;
const PRIVATE = ["acme", "mcp__"];
const TEXTS = ["git status --short", "review the plugin", "Review the plugin and say what you found.", "the codex step was slow", "please review the entrust plugin"];
const strings = (v) => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);

test("M1 corpus records each task's process counts: API calls, wall time split into the run working, waiting for the person and gaps by what ends each pause, tools, a repeated command by hash, the largest outputs, and each Codex run's report fields",
  "the process focus asks where a run's time and tokens went and where it waited; a person reading and typing is not the run working (34% of active time on real data before the split), a 20-minute foreground Agent call is the run working and not a gap, a fork's copies count once, a repeated command is kept as a hash in the private index and never as its text, and a message streamed as several records counts its last usage, since the first held a partial output count that undercounted two Haiku subagents by 2,165 tokens in the first live process run (2026-09-29)",
  () => {
    if (!runs.default) return "C1 made no run";
    const t1 = indexOf("default").sessions.find((e) => e.id === "T1");
    if (!t1) return "no T1";
    const problems = [];
    const pick = (e) => ({ apiCalls: e?.apiCalls, wallMs: e?.wallMs, activeMs: e?.activeMs, userMs: e?.userMs, gapCount: e?.gapCount, gaps: e?.gaps, tools: e?.tools });
    const want = { apiCalls: 3, wallMs: 3601000, activeMs: 32000, userMs: 3569000, gapCount: 0, gaps: [], tools: { Bash: 3, Agent: 2, Read: 1 } };
    if (JSON.stringify(pick(t1)) !== JSON.stringify(want)) problems.push(`T1 counts ${JSON.stringify(pick(t1))}`);
    const t3 = indexOf("default").sessions.find((e) => e.session === S.checkout);
    const want3 = { apiCalls: 4, wallMs: 4807000, activeMs: 1943000, userMs: 180000, gapCount: 2,
      gaps: [{ ms: 1784000, after: "tool_result:Bash", before: "tool_use:Agent", at: inT3(saysText(thread(8))) },
        { ms: 900000, after: "tool_result:mcp__acme_tracker__get_issue", before: "notification", at: inT3(saysText("the issue as the tracker has it")) }],
      tools: { Bash: 4, Agent: 2, Skill: 2, Read: 1, mcp__acme_tracker__get_issue: 1 } };
    if (JSON.stringify(pick(t3)) !== JSON.stringify(want3)) problems.push(`T3 counts ${JSON.stringify(pick(t3))}`);
    const git = lineOf(MAIN, isCall("git status --short"));
    const second = MAIN.findIndex(([, r], i) => i + 1 > git && isCall("git status --short")(r)) + 1;
    const wantRepeat = [{ sha256: crypto.createHash("sha256").update("git status --short").digest("hex"), chars: 18, count: 2, at: [`T1:${git}`, `T1:${second}`] }];
    if (JSON.stringify(t1.repeats) !== JSON.stringify(wantRepeat)) problems.push(`repeats ${JSON.stringify(t1.repeats)}`);
    const big = lineIn(MAIN, (r) => r.message?.content?.[0]?.content?.length === 5000);
    if (JSON.stringify(t1.outputs?.[0]) !== JSON.stringify({ tool: "Read", bytes: 5000, at: big })) problems.push(`largest output ${JSON.stringify(t1.outputs?.[0])}`);
    if (strings({ repeats: t1.repeats, outputs: t1.outputs, gaps: t1.gaps }).some((s) => TEXTS.some((x) => s.includes(x)))) problems.push("a count carries transcript text");
    const s1 = t1.subagents.find((a) => a.id === "T1.s1");
    if (JSON.stringify([s1?.apiCalls, s1?.tools, s1?.usage]) !== JSON.stringify([1, { Bash: 1 }, { input: 10, cacheWrite: 20, cacheRead: 100, output: 5 }])) problems.push(`T1.s1 counts ${JSON.stringify([s1?.apiCalls, s1?.tools, s1?.usage])}`);
    const s3 = t1.subagents.find((a) => a.id === "T1.s3");
    if (JSON.stringify([s3?.apiCalls, s3?.usage, s3?.wallMs, s3?.durationMs]) !== JSON.stringify([0, null, 5000, null])) problems.push(`T1.s3 counts ${JSON.stringify([s3?.apiCalls, s3?.usage, s3?.wallMs, s3?.durationMs])}`);
    const c1 = t1.codex[0];
    const fields = ["id", "model", "effort", "tokens", "cached", "wallMs", "commandMs", "modelMs", "exitCode", "turnStatus", "commandsSucceeded", "commandsFailed", "commandsDeclined"];
    const wantRun = ["T1.c1", "codex-test-model", "high", 500, 400, 31000, 5000, 25000, 3, "completed", 4, 1, 0];
    if (JSON.stringify(fields.map((k) => c1?.[k])) !== JSON.stringify(wantRun)) problems.push(`T1.c1 ${JSON.stringify(fields.map((k) => c1?.[k]))}`);
    if (t1.codex[1]?.id !== "T1.c2" || t1.codex[1]?.tokens !== null) problems.push(`a run without a report: ${JSON.stringify([t1.codex[1]?.id, t1.codex[1]?.tokens])}`);
    return problems.length === 0 || problems.join("; ");
  });

test("R1 process writes measures/process.json with a row per task, a row per agent and the totals, prints its summary with USER= and FILE= last, carries no text, path, thread id or name from the user's environment, and refuses a second run and a run with no corpus",
  "a reader's brief names process.json and a report may cite it, so it holds counts, addresses and built-in or folded names only, never a command's hash, which a guess confirms: an MCP tool is mcp and an agent type of the user's own is custom; its lines go through the runner, whose tail keeps the end; a subagent's repeated command is on its row and in the totals, since the first live process run showed a subagent's repeat as none",
  async () => {
    if (!runs.default) return "C1 made no run";
    const r = await run(["process", "--run", runs.default]);
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const problems = [];
    const want = [
      "TASKS=3 corpus_format=2", "WALL=9608", "ACTIVE=3175 GAP=600s", "USER=3749", `GAPS=2 LARGEST=1784 at ${inT3(saysText(thread(8)))}`,
      "COORD=2700 share=78% input_share=78% cache_read=74% api_calls=20", "AGENTS=3 tokens=270 share=8% input_share=8%", "CODEX=4 tokens=500 share=14% input_share=14% nonzero_exit=1",
      "TOOLS=Bash:7 Agent:4 Read:2 Skill:2 mcp:1", `REPEATS=2 MOST=2x at T1.s3:${lineOf(A3, isCall("ls tests"))}`,
      `OUTPUTS=5000 at ${lineIn(MAIN, (x) => x.message?.content?.[0]?.content?.length === 5000)}`,
    ];
    const printed = r.out.trim().split("\n");
    // The first eleven lines are the time and token sums; the next eight the context and the audits, whose values the
    // R2 case pins on a world built for them; the last is FILE=.
    if (JSON.stringify(printed.slice(0, want.length)) !== JSON.stringify(want)) problems.push(`printed ${JSON.stringify(printed.slice(0, want.length))}`);
    const tail = ["CONTEXT=", "CATEGORIES=", "MODELS=", "AUDIT_TIERS=", "AUDIT_CONTRACT=", "AUDIT_RETURNS=", "AUDIT_OWNER=", "CONTINUATIONS="];
    if (!tail.every((k, i) => printed[want.length + i]?.startsWith(k)) || printed.at(-1) !== "FILE=measures/process.json" || printed.length > 20)
      problems.push(`the summary after the sums is ${JSON.stringify(printed.slice(want.length))}, not ${tail.join(" ")} FILE= in at most 20 lines`);
    const file = path.join(runs.default, "measures", "process.json");
    const p = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
    if (JSON.stringify(Object.keys(p)) !== JSON.stringify(["gap", "tasks", "agents", "totals"]) || p.gap !== 600) problems.push(`process.json keys ${JSON.stringify(Object.keys(p))}`);
    const taskKeys = ["id", "wallMs", "activeMs", "userMs", "apiCalls", "tokens", "tools", "gapCount", "gaps", "repeats", "outputs", "agentTokens", "codexTokens", "context", "contract", "owner"];
    if (JSON.stringify(Object.keys(p.tasks?.[0] ?? {})) !== JSON.stringify(taskKeys)) problems.push(`task row keys ${JSON.stringify(Object.keys(p.tasks?.[0] ?? {}))}`);
    // The first ten keys of an agent row are the sums; the rest are the models, tier and returns R2 pins.
    const oldKeys = ["id", "task", "model", "type", "tokens", "durationMs", "toolUses", "exit", "repeats"];
    const rows = (p.agents ?? []).map((a) => JSON.stringify(Object.fromEntries(oldKeys.map((k) => [k, a[k]]))));
    const ls = (k) => `T1.s3:${A3.findIndex(([, r], i) => isCall("ls tests")(r) && --k === 0) + 1}`;
    for (const row of [{ id: "T1.s1", task: "T1", model: "claude-opus", type: "general-purpose", tokens: 135, durationMs: 5000, toolUses: 3, exit: null, repeats: [] },
      { id: "T1.s2", task: "T1", model: "claude-sonnet", type: "custom", tokens: 135, durationMs: 900, toolUses: 2, exit: null, repeats: [] },
      { id: "T1.s3", task: "T1", model: null, type: null, tokens: null, durationMs: 5000, toolUses: null, exit: null, repeats: [{ chars: 8, count: 2, at: [ls(1), ls(2)] }] },
      { id: "run:T1.c1", task: "T1", model: "codex-test-model", type: "codex", tokens: 500, durationMs: 31000, toolUses: 4, exit: 3, repeats: null }])
      if (!rows.includes(JSON.stringify(row))) problems.push(`no agent row ${row.id}`);
    if ((p.agents ?? []).length !== 7) problems.push(`${(p.agents ?? []).length} agent rows`);
    const t3row = (p.tasks ?? []).find((t) => t.id === "T3");
    if (JSON.stringify([t3row?.tools, t3row?.gaps?.[1]?.after]) !== JSON.stringify([{ Bash: 4, Agent: 2, Skill: 2, Read: 1, mcp: 1 }, "tool_result:mcp"]))
      problems.push(`T3 row folds to ${JSON.stringify([t3row?.tools, t3row?.gaps?.[1]?.after])}`);
    const raw = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
    if (PRIVATE.some((x) => raw.includes(x))) problems.push("process.json names an MCP server or a custom agent type");
    if (raw.includes("sha256")) problems.push("process.json carries a command's hash, which a guess of the command confirms");
    const leaks = strings(p).filter((s) => TEXTS.some((x) => s.includes(x)) || Object.values(TH).some((x) => s.includes(x)) || s.includes("/"));
    if (leaks.length) problems.push(`process.json carries text, a path or a thread id: ${JSON.stringify(leaks.slice(0, 3))}`);
    const again = await run(["process", "--run", runs.default]);
    if (again.code !== 10) problems.push(`a second process exit ${again.code}`);
    const hollow = path.join(fs.realpathSync(state), "retro", `${today}-hollow`);
    fs.mkdirSync(hollow);
    const early = await run(["process", "--run", hollow]);
    if (early.code !== 10 || fs.readdirSync(hollow).length !== 0) problems.push(`process before corpus: exit ${early.code}`);
    return problems.length === 0 || problems.join("; ");
  });

const tl = { run: null, events: [] };
test("TL1 timeline writes one event a line in time order, the owner's messages typed and queued, as blocks or a string, apart from a peer's return, a typed skill apart from the model's Skill calls, plugin reads by Read, Grep and Bash with the path from the plugin's root, drafts, replies, a subagent with the pages it read itself, and a fork where it left its original",
  "what the model read before each draft and what the owner said while it worked changed the conclusions of the 2026-09-29 clarity review, and a reader of the transcript missed two queued owner messages and took a subagent's return for the owner's; the facts come from the script, not from a model's memory",
  async () => {
    let r = await run(["corpus", "--slug", "timeline"], { CLAUDE_CONFIG_DIR: config3 });
    if (r.code !== 0) return `corpus exit ${r.code}: ${r.err.slice(0, 160)}`;
    tl.run = value(r.out, "RUN");
    r = await run(["timeline", "--run", tl.run], { CLAUDE_CONFIG_DIR: config3 });
    if (r.code !== 0) return `exit ${r.code}: ${r.err.slice(0, 200)}`;
    const problems = [];
    const want = ["OWNER=4 queued=2", "COMMAND=1", "SKILL=2 loaded=1 refused=1", "READ=4", "DRAFT=1", "REPLY=3", "AGENT=1 reads=1", "FORK=1", "FILE=corpus/timeline.jsonl"];
    if (r.out.trim() !== want.join("\n")) problems.push(`printed ${JSON.stringify(r.out.trim().split("\n"))}`);
    tl.events = fs.readFileSync(path.join(tl.run, "corpus", "timeline.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
    const ev = tl.events;
    const main = (pred) => `T1:${lineOf(DMAIN, pred)}`;
    if (ev.some((e) => e.source !== "transcript" || !e.t || !e.at)) problems.push("an event without source, t or at");
    const sorted = [...ev].sort((a, b) => (a.t < b.t ? -1 : a.t > b.t ? 1 : 0));
    if (JSON.stringify(sorted.map((e) => e.t)) !== JSON.stringify(ev.map((e) => e.t))) problems.push("events out of time order");
    const owners = ev.filter((e) => e.kind === "owner").map((e) => [e.text, e.queued, e.at]);
    const wantOwners = [["please write the ticket", false, "T1:1"], ["no codex, only luna there", true, main((x) => x.attachment?.prompt?.[0]?.text)],
      ["fix the second line", true, main((x) => x.attachment?.prompt === "fix the second line")], ["take the other road", false, `T1.f1:${DFORK.findIndex(([, x]) => JSON.stringify(x).includes("take the other road")) + 1}`]];
    if (JSON.stringify(owners) !== JSON.stringify(wantOwners)) problems.push(`owner events ${JSON.stringify(owners)}`);
    if (ev.some((e) => JSON.stringify(e).includes("agent-return"))) problems.push("the subagent's queued return became an event");
    const cmd = ev.find((e) => e.kind === "command");
    if (JSON.stringify([cmd?.name, cmd?.args]) !== JSON.stringify(["terse:clarity", "check it"])) problems.push(`command ${JSON.stringify(cmd)}`);
    const skills = ev.filter((e) => e.kind === "skill").map((e) => [e.name, e.status]);
    if (JSON.stringify(skills) !== JSON.stringify([["entrust:codex", "loaded"], ["entrust:orchestrate", "refused"]])) problems.push(`skills ${JSON.stringify(skills)}`);
    const reads = ev.filter((e) => e.kind === "read").map((e) => [e.plugin, e.version, e.path, e.tool]);
    const wantReads = [["terse", "0.5.0", "references/genres/ticket.md", "Read"], ["terse", "0.5.0", "references", "Grep"],
      ["terse", "0.5.0", "references/rules.md", "Bash"], ["terse", "0.5.0", "references/truth.md", "Bash"]];
    if (JSON.stringify(reads) !== JSON.stringify(wantReads)) problems.push(`reads ${JSON.stringify(reads)}`);
    const draft = ev.find((e) => e.kind === "draft");
    if (JSON.stringify([draft?.path, draft?.tool, draft?.at]) !== JSON.stringify(["/work/delta/ticket.md", "Write", main((x) => x.message?.content?.[0]?.name === "Write")])) problems.push(`draft ${JSON.stringify(draft)}`);
    if (JSON.stringify(ev.filter((e) => e.kind === "reply").map((e) => e.text)) !== JSON.stringify(["Drafting.", "Done with the ticket.", "Other road."])) problems.push("replies differ");
    const agent = ev.find((e) => e.kind === "agent");
    const wantAgent = { id: "T1.s1", type: "general-purpose", model: "claude-sonnet", prompt: "check the rules page", answer: "the rules are fine", at: main((x) => x.message?.content?.[0]?.name === "Agent"),
      reads: [{ t: at8("00:28"), at: `T1.s1:${lineOf(DSUB, (x) => x.message?.content?.[0]?.name === "Read")}`, plugin: "terse", version: "0.5.0", path: "references/rules.md", tool: "Read" }] };
    const gotAgent = agent && { id: agent.id, type: agent.type, model: agent.model, prompt: agent.prompt, answer: agent.answer, at: agent.at, reads: agent.reads };
    if (JSON.stringify(gotAgent) !== JSON.stringify(wantAgent)) problems.push(`agent ${JSON.stringify(gotAgent)}`);
    const fork = ev.find((e) => e.kind === "fork");
    if (JSON.stringify([fork?.task, fork?.fork, fork?.title, fork?.at, fork?.t]) !== JSON.stringify(["T1", "T1.f1", "ticket (fork)", wantOwners[3][2], "2026-09-26T08:05:00.000Z"])) problems.push(`fork ${JSON.stringify(fork)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("TL2 an owner message queued while the model worked is a user turn and the person's input in the time split, a peer's queued return is neither, and the first message as blocks is the owner's",
  "turns.jsonl feeds extraction and quotes, and the time split's USER= is the owner's time; a queued message dropped there is a reply nobody reads, a peer counted there is a subagent taken for the owner",
  () => {
    if (!tl.run) return "TL1 made no run";
    const turns = fs.readFileSync(path.join(tl.run, "corpus", "turns.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
    const problems = [];
    for (const text of ["please write the ticket", "no codex, only luna there", "fix the second line"])
      if (!turns.some((t) => t.t === "T1" && t.role === "user" && t.text === text)) problems.push(`no user turn for "${text}"`);
    if (turns.some((t) => t.text.includes("agent-return"))) problems.push("the peer's return is a turn");
    const t1 = JSON.parse(fs.readFileSync(path.join(tl.run, "corpus", "index.json"), "utf8")).sessions[0];
    if (t1?.userMs !== 265000) problems.push(`userMs ${t1?.userMs}, expected 265000 (7 s before the typed command, 1 s before each queued message, 256 s before the fork's)`);
    return problems.length === 0 || problems.join("; ");
  });

test("TL3 timeline refuses a second run and a run with no corpus with exit 10",
  "the timeline holds transcript text and stays in the private folder; nothing in a run is rewritten",
  async () => {
    if (!tl.run || !runs.default) return "TL1 or C1 made no run";
    const problems = [];
    const again = await run(["timeline", "--run", tl.run], { CLAUDE_CONFIG_DIR: config3 });
    if (again.code !== 10) problems.push(`a second timeline exit ${again.code}`);
    const hollow = path.join(fs.realpathSync(state), "retro", `${today}-hollow`);
    if (!fs.existsSync(hollow)) fs.mkdirSync(hollow);
    const early = await run(["timeline", "--run", hollow]);
    if (early.code !== 10 || fs.readdirSync(hollow).length !== 0) problems.push(`timeline before corpus: exit ${early.code}`);
    const own = await run(["timeline", "--run", runs.default]);
    if (own.code !== 0 || !fs.existsSync(path.join(runs.default, "corpus", "timeline.jsonl"))) problems.push(`timeline on the default run: exit ${own.code}`);
    return problems.length === 0 || problems.join("; ");
  });

const tl4 = { reads: null };
const bashRead = async () => {
  if (tl4.reads) return tl4.reads;
  let r = await run(["corpus", "--slug", "bash-reads"], { CLAUDE_CONFIG_DIR: config4 });
  if (r.code !== 0) return null;
  const runDir4 = value(r.out, "RUN");
  r = await run(["timeline", "--run", runDir4], { CLAUDE_CONFIG_DIR: config4 });
  if (r.code !== 0) return null;
  tl4.reads = fs.readFileSync(path.join(runDir4, "corpus", "timeline.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l))
    .filter((e) => e.kind === "read").map((e) => [e.at.split(":")[1], e.plugin, e.path, e.unresolved ?? false]);
  return tl4.reads;
};
const lineIn4 = (hms) => String(BASH4.findIndex(([ts]) => ts === at9(hms)) + 1);

test("TL4 a Bash read after cd into a plugin names the page by its relative path, a grep pattern and a count are not pages, and a cd outside a plugin reads none",
  "23 of 50 commands on one machine cd into a plugin and then read a page by a relative name; none reached the timeline, and one missed read before a draft turns 'opened' into 'not opened'",
  async () => {
    const reads = await bashRead();
    if (!reads) return "corpus or timeline failed";
    const got = reads.filter(([line]) => line === lineIn4("00:02") || line === lineIn4("00:04"));
    const want = [[lineIn4("00:02"), "terse", "references/rules.md", false], [lineIn4("00:02"), "terse", "references/truth.md", false]];
    return JSON.stringify(got) === JSON.stringify(want) || `reads ${JSON.stringify(got)}`;
  });

test("TL5 a for-loop over literal words reads each page it names, and a loop nothing can expand is one read with * and unresolved: true, never a literal $",
  "a loop variable left as $s named a page that does not exist (skills/$s/SKILL.md) in the field session's fork; a page the script cannot name is still a read, marked as such",
  async () => {
    const reads = await bashRead();
    if (!reads) return "corpus or timeline failed";
    const got = reads.filter(([line]) => line === lineIn4("00:06") || line === lineIn4("00:08"));
    const want = [[lineIn4("00:06"), "entrust", "skills/codex/SKILL.md", false], [lineIn4("00:06"), "entrust", "skills/swarm/SKILL.md", false],
      [lineIn4("00:08"), "entrust", "skills/*/SKILL.md", true]];
    if (reads.some(([, , p]) => p.includes("$"))) return `a path holds a literal $: ${JSON.stringify(reads)}`;
    return JSON.stringify(got) === JSON.stringify(want) || `reads ${JSON.stringify(got)}`;
  });

test("TL6 sed reads a page when it prints it, with or without -n, and not when it edits the file in place",
  "sed without -n prints the whole file, the same read as cat; sed -i writes the file and prints nothing",
  async () => {
    const reads = await bashRead();
    if (!reads) return "corpus or timeline failed";
    const got = reads.filter(([line]) => line === lineIn4("00:10") || line === lineIn4("00:12"));
    const want = [[lineIn4("00:10"), "terse", "references/genres/ticket.md", false]];
    return JSON.stringify(got) === JSON.stringify(want) || `reads ${JSON.stringify(got)}`;
  });

// ------------------------------------------------------------------ the context and the audits

// A fifth world, built so each number below can be worked out by hand. One coordinator transcript, seven API calls,
// a compaction between the third and the fourth, one record of each size class in it, and four launches.
//   a size in tokens is its characters over 3.4, rounded: 340 characters are 100 tokens, 680 are 200.
//   a call's context is input + cache write + cache read.
const config5 = path.join(world, "config5");
const ctxDir = path.join(config5, "projects", "-work-ctx");
const X = { main: uuid("1"), summaryOnly: uuid("2"), boundaryOnly: uuid("3") };
const at10 = (m, s_ = "00") => `2026-10-01T10:${String(m).padStart(2, "0")}:${s_}.000Z`;
const at11 = (m, s_ = "00") => `2026-10-01T11:${String(m).padStart(2, "0")}:${s_}.000Z`;
const ctxUsage = (ctx) => ({ input_tokens: 100, cache_creation_input_tokens: 100, cache_read_input_tokens: ctx - 200, output_tokens: 10 });
let apiSerial = 0;
// An assistant record with its own model, usage and tool_use blocks; the result after it answers the last of them.
const api = (model, ctx, blocks, mid = `msg_x${++apiSerial}`, usage = ctxUsage(ctx)) => {
  const content = blocks.map((b) => (b.tool ? (lastCall = `toolu_x${++apiSerial}`, { type: "tool_use", id: lastCall, name: b.tool, input: b.input ?? {} }) : { type: "text", text: b.text }));
  return { type: "assistant", message: { id: mid, role: "assistant", model, content, usage } };
};
const OPUS = "claude-opus-5-5", SONNET = "claude-sonnet-5-5", FABLE = "claude-fable-5-2";
const pad = (n) => "t".repeat(n);
const lines = (n, width) => Array.from({ length: n }, (_, k) => String(k).padStart(width, "0")).join("\n");
// A hand-back as the harness frames it for a subagent that returned through its hand-back tool.
const handBack = (id, body) => ({ type: "user", origin: { kind: "peer" }, isMeta: true, message: { role: "user",
  content: `Another Claude session sent a message:\n<agent-message from="${id}">\n[Subagent hand-back] The text below is the final report of a subagent. The report follows:\n${body}\n</agent-message>\n\nThat agent is yours.` } });
const REPORT_BODY = Array.from({ length: 40 }, (_, k) => `  line ${k}`).join("\n");
// A hand-back of the size the page allows: the status, the sentence, ten lines of findings and the path, 13 lines.
const FULL_BODY = Array.from({ length: 13 }, (_, k) => `  line ${k}`).join("\n");
const LOAD_QUOTE = `Base directory for this skill: ${CACHE("entrust", "0.1.0", "codex")}`;

const CMD = "node evals/x.test.mjs";
const SHELL_OUT = `${"a".repeat(136)}\n${Array(24).fill("a".repeat(135)).join("\n")}`;
const QUOTED_READ = LOAD_QUOTE + pad(340 - LOAD_QUOTE.length);
const CTX_MAIN = [
  [at10(0), human(pad(340))],
  [at10(1), api(OPUS, 1000, [{ tool: "Bash", input: { command: CMD } }])],
  [at10(2), result(SHELL_OUT)],
  [at10(3), api(OPUS, 1100, [{ tool: "Read", input: { file_path: "a.txt" } }])],
  [at10(4), result(QUOTED_READ)],
  [at10(5), api(OPUS, 1200, [{ text: pad(340) }, { tool: "Write", input: { file_path: "/work/outside.txt", content: "x" } }])],
  [at10(6), result("ok")],
  [at10(7), { type: "system", subtype: "compact_boundary", content: "Conversation compacted" }],
  [at10(7, "01"), { type: "user", isCompactSummary: true, message: { role: "user", content: pad(680) } }],
  [at10(8), load(CACHE("entrust", "0.1.0", "codex"))],
  [at10(9), api(OPUS, 300, [{ tool: "Agent", input: { model: "sonnet", subagent_type: "general-purpose", prompt: "p" } }])],
  [at10(10), result("a\nb\nc", { returned: { status: "completed", agentId: "x1", totalTokens: 1, resolvedModel: SONNET } })],
  [at10(11), api(OPUS, 400, [{ tool: "Agent", input: { prompt: "p", run_in_background: true } }])],
  [at10(12), result("launched", { returned: { status: "async_launched", isAsync: true, agentId: "x2", resolvedModel: SONNET } })],
  [at10(13), api(OPUS, 500, [{ tool: "Agent", input: { model: "opus", subagent_type: "fork", prompt: "p" } }])],
  [at10(14), result("launched", { returned: { status: "async_launched", isAsync: true, agentId: "x3", resolvedModel: OPUS } })],
  [at10(15), api(OPUS, 600, [{ tool: "Agent", input: { model: "fable", prompt: "p" } }])],
  [at10(16), result("launched", { returned: { status: "async_launched", isAsync: true, agentId: "x4", resolvedModel: FABLE } })],
  [at10(40), handBack("x2", `${REPORT_BODY}\n  and ${LOAD_QUOTE}`)],
  [at10(41), handBack("x3", FULL_BODY)],
];
const agentToolOf = (k) => CTX_MAIN.flatMap(([, r]) => r.message?.content ?? []).filter((b) => b.name === "Agent")[k].id;
transcript(path.join(ctxDir, `${X.main}.jsonl`), X.main, "/work/ctx", CTX_MAIN);
const xsubs = path.join(ctxDir, X.main, "subagents");
const sub = (id, k, entries) => {
  transcript(path.join(xsubs, `agent-${id}.jsonl`), X.main, "/work/ctx", entries.map(([ts, r]) => [ts, { ...r, agentId: id }]), { isSidechain: true });
  write(path.join(xsubs, `agent-${id}.meta.json`), [JSON.stringify({ agentType: "general-purpose", description: id, toolUseId: agentToolOf(k) })]);
};
const brief = (t) => ({ type: "user", message: { role: "user", content: t } });
const coordMsg = (t) => ({ type: "user", isMeta: true, origin: { kind: "coordinator" }, message: { role: "user", content: t } });
// x1 is continued two minutes after its last record, with its cache warm; x2 90 minutes after, with it cold, and
// both x2 and x3 write one path; x4 is a top-tier agent that runs a command.
sub("x1", 0, [
  [at10(9, "10"), brief("do it")], [at10(9, "20"), api(SONNET, 2000, [{ text: "done" }])],
  [at10(11, "20"), coordMsg("go on")], [at10(11, "30"), api(SONNET, 2400, [{ text: "more" }])],
]);
sub("x2", 1, [
  [at10(12, "10"), brief("do it")], [at10(12, "20"), api(SONNET, 2000, [{ tool: "Write", input: { file_path: "/work/shared.txt", content: "a" } }])],
  [at10(12, "30"), result("ok")], [at10(12, "40"), api(SONNET, 2100, [{ text: "done" }])],
  [at11(42, "40"), coordMsg("again")], [at11(42, "50"), api(SONNET, 9000, [{ text: "back" }], undefined, { input_tokens: 100, cache_creation_input_tokens: 8900, cache_read_input_tokens: 0, output_tokens: 5 })],
]);
sub("x3", 2, [
  [at10(14, "10"), brief("do it")], [at10(14, "20"), api(OPUS, 3000, [{ tool: "Write", input: { file_path: "/work/shared.txt", content: "b" } }])], [at10(14, "30"), result("ok")],
]);
sub("x4", 3, [
  [at10(16, "10"), brief("do it")], [at10(16, "20"), api(FABLE, 4000, [{ tool: "Bash", input: { command: "ls" } }])], [at10(16, "30"), result("a")],
]);
// Two more sessions, each with one compaction: only its summary, and only its boundary.
transcript(path.join(ctxDir, `${X.summaryOnly}.jsonl`), X.summaryOnly, "/work/ctx", [
  [at10(0), human("go")], [at10(1), api(OPUS, 1000, [{ text: "a" }])],
  [at10(2), { type: "user", isCompactSummary: true, message: { role: "user", content: pad(340) } }], [at10(3), api(OPUS, 300, [{ text: "b" }])],
]);
transcript(path.join(ctxDir, `${X.boundaryOnly}.jsonl`), X.boundaryOnly, "/work/ctx", [
  [at11(0), human("go again")], [at11(1), api(OPUS, 1000, [{ text: "a" }])],
  [at11(2), { type: "system", subtype: "compact_boundary", content: "Conversation compacted" }], [at11(3), api(OPUS, 300, [{ text: "b" }])],
]);

const ctxRun = { main: null, process: null };
const tok = (chars) => Math.round(chars / 3.4);
const ctxProcess = async () => {
  if (ctxRun.process) return ctxRun.process;
  const c = await run(["corpus", "--slug", "ctx", "--all-sessions"], { CLAUDE_CONFIG_DIR: config5 });
  if (c.code !== 0) return { error: `corpus exit ${c.code}: ${c.err.slice(0, 200)}` };
  ctxRun.main = value(c.out, "RUN");
  const r = await run(["process", "--run", ctxRun.main]);
  if (r.code !== 0) return { error: `process exit ${r.code}: ${r.err.slice(0, 200)}` };
  ctxRun.process = { out: r.out, json: JSON.parse(fs.readFileSync(path.join(ctxRun.main, "measures", "process.json"), "utf8")) };
  return ctxRun.process;
};
const taskOf = (p, session) => {
  const idx = JSON.parse(fs.readFileSync(path.join(ctxRun.main, "corpus", "index.json"), "utf8"));
  return p.json.tasks.find((t) => t.id === idx.sessions.find((e) => e.session === session)?.id);
};

test("R2 the context series is measured per call and each size counts the calls that carry it up to the next compaction: not to the session's end, not one call short, and a boundary with its summary is one compaction",
  "this run's measurers found, in a private counter, token-calls summed to the session end instead of the next compaction, a segment cut one call early and compactions counted twice; the coordinator's context is what its next call re-reads, so an item added early and kept across five calls costs five times its size, and one a compaction drops costs nothing after it",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const t = taskOf(p, X.main), c = t?.context;
    if (!c) return "no context on the task row";
    const problems = [];
    const shellTokens = tok(SHELL_OUT.length), coordOfCall1 = tok(JSON.stringify({ command: CMD }).length);
    // The owner's 100 tokens come before call 1 and ride calls 1 to 3 (300), not 7 (700, the session's end) nor 2 (200, cut early).
    // The shell output comes after call 1 and rides calls 2 and 3 (2 x its size), with call 1's own text and input.
    const want = [[1000, 100, 300], [1100, shellTokens + coordOfCall1, (shellTokens + coordOfCall1) * 2]];
    if (JSON.stringify(c.series.slice(0, 2)) !== JSON.stringify(want)) problems.push(`series ${JSON.stringify(c.series.slice(0, 2))}, expected ${JSON.stringify(want)}`);
    if (JSON.stringify(c.series.map((r) => r[0])) !== JSON.stringify([1000, 1100, 1200, 300, 400, 500, 600])) problems.push(`context per call ${JSON.stringify(c.series.map((r) => r[0]))}`);
    // The summary comes after call 3 and rides calls 4 to 7 (4 x 200); the carried items of the first segment end at call 3.
    const summary = c.categories.summary;
    if (JSON.stringify([summary?.items, summary?.tokens, summary?.tokenCalls]) !== JSON.stringify([1, 200, 800])) problems.push(`summary ${JSON.stringify(summary)}`);
    if (JSON.stringify([c.calls, c.first, c.max, c.final, c.compactions]) !== JSON.stringify([7, 1000, 1200, 600, 1])) problems.push(`summary counts ${JSON.stringify([c.calls, c.first, c.max, c.final, c.compactions])}`);
    // Every token-call is on a row of the series, and the rows add up to the categories.
    const sum = (k) => c.series.reduce((n, r) => n + r[k], 0);
    const byCat = Object.values(c.categories).reduce((n, x) => n + x.tokenCalls, 0);
    if (sum(2) !== byCat) problems.push(`the series carries ${sum(2)} token-calls, the categories ${byCat}`);
    return problems.length === 0 || problems.join("; ");
  });

test("R3 a compaction is counted once whichever of its two records is there: a boundary with its summary, the summary alone, the boundary alone",
  "the harness writes a boundary and then the summary it keeps; a counter that takes both counted this session's one compaction twice, and one that needs both counts none when a version writes only one",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const got = [X.main, X.summaryOnly, X.boundaryOnly].map((s) => taskOf(p, s)?.context?.compactions);
    return JSON.stringify(got) === JSON.stringify([1, 1, 1]) || `compactions ${JSON.stringify(got)}`;
  });

test("R4 a skill's load is a meta record, never a string a tool or a hand-back returned: the quoted marker is a file read and an agent's return, and the one load is the skill's",
  "the same counter took a 'skill loaded' string in a hand-back for a load and put a report's tokens in the skill's category",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const cats = taskOf(p, X.main)?.context?.categories ?? {};
    const got = { skill: cats.skill?.items, fileReads: cats.fileReads?.items, fileChars: cats.fileReads?.chars, shell: cats.shell?.items, owner: cats.owner?.items, agentReturns: cats.agentReturns?.items };
    // One skill (the load), one read (which quotes the marker), one shell result, the owner's one message, and the agents'
    // returns: the foreground result of x1, the three launch results and the hand-backs of x2 (which quotes the marker) and x3.
    const want = { skill: 1, fileReads: 1, fileChars: QUOTED_READ.length, shell: 1, owner: 1, agentReturns: 6 };
    return JSON.stringify(got) === JSON.stringify(want) || `categories ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`;
  });

test("R5 an agent's row holds the model asked for and the model served, its tier, whether it was a fork, and its return in characters and lines, and the tiers audit counts an untagged launch, a fork and a top-tier agent that ran commands",
  "a launch with no model or a fork runs on the coordinator's model and did executor work in 8 launches of one measured session; the audit finds them in the transcript, where the card's rule cannot",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const byId = (n) => p.json.agents.find((a) => a.id === `${taskOf(p, X.main).id}.s${n}`);
    // Sub-agents are numbered in the order of their first record: x1, x2, x3, x4.
    const got = [1, 2, 3, 4].map((n) => { const a = byId(n); return [a?.requestedModel, a?.servedModel, a?.tier, a?.fork, a?.returnLines, a?.returnChars]; });
    const body = `${REPORT_BODY}\n  and ${LOAD_QUOTE}`;
    const want = [["sonnet", SONNET, "cheap", false, 3, 5], [null, SONNET, "cheap", false, 41, body.length], ["opus", OPUS, "strong", true, 13, FULL_BODY.length], ["fable", FABLE, "top", false, null, null]];
    const problems = [];
    if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`agent rows ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
    const tiers = p.json.totals.audits.tiers;
    if (JSON.stringify([tiers.launches, tiers.untagged.count, tiers.forks.count, tiers.topTierCommands.count]) !== JSON.stringify([4, 1, 1, 1])) problems.push(`tiers audit ${JSON.stringify(tiers)}`);
    const rets = p.json.totals.audits.returns;
    // The cap is the hand-back's 13 lines: the 13-line one is within it, the 41-line one is over, and the audit says which cap.
    if (rets.over.count !== 1 || rets.largest?.lines !== 41 || rets.handbackLines !== 13 || !p.out.includes("over_13_lines=1")) problems.push(`returns audit ${JSON.stringify(rets)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("R6 a continuation is recorded with its pause and what its first call started with: warm after two minutes, cold after ninety with the cache read at 0",
  "a thread resumed after a long pause pays its whole context again as a cache write; the pause and the cache figures decide continue-or-fresh, and the transcript has them",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const id = taskOf(p, X.main).id;
    const cont = (n) => p.json.agents.find((a) => a.id === `${id}.s${n}`)?.continuations?.map(({ at: _at, ...rest }) => rest);
    const problems = [];
    if (JSON.stringify(cont(1)) !== JSON.stringify([{ pauseMs: 120000, startContext: 2400, cacheWrite: 100, cacheRead: 2200, calls: 1 }])) problems.push(`x1 ${JSON.stringify(cont(1))}`);
    if (JSON.stringify(cont(2)) !== JSON.stringify([{ pauseMs: 5400000, startContext: 9000, cacheWrite: 8900, cacheRead: 0, calls: 1 }])) problems.push(`x2 ${JSON.stringify(cont(2))}`);
    const k = p.json.totals.audits.continuations;
    if (JSON.stringify([k.count, k.cold, k.pausesOver300s]) !== JSON.stringify([2, 1, 1])) problems.push(`continuations audit ${JSON.stringify(k)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("R7 the contract audit counts the coordinator's writes outside its run directory, shell outputs over 20 lines, whole-file reads and check runs, and the duplicates audit a path written by two agents, as counts and addresses with no path",
  "the coordinator's contract keeps it small and its own writes inside its run; a path two agents wrote is double work or a race; the counts are what the answer's check reads, and a report may cite measures/, so no path enters them",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const a = p.json.totals.audits, id = taskOf(p, X.main).id;
    const got = [a.contract.outsideWrites.count, a.contract.longOutputs.count, a.contract.longOutputs.max, a.contract.wholeReads.count, a.contract.checkRuns.count, a.duplicates.paths, a.duplicates.at[0]?.length];
    const problems = [];
    // No card was named in this transcript, so the run directory is unknown and the outside writes are unavailable, not 0.
    if (JSON.stringify(got) !== JSON.stringify([null, 1, 25, 1, 1, 1, 2])) problems.push(`audits ${JSON.stringify(got)}`);
    if (!a.contract.outsideWrites.unavailable || !p.out.includes("outside_writes=unavailable")) problems.push("outside writes are not reported unavailable without a run directory");
    if (JSON.stringify(a.duplicates.at[0]?.map((x) => x.split(":")[0])) !== JSON.stringify([`${id}.s2`, `${id}.s3`])) problems.push(`duplicate writers ${JSON.stringify(a.duplicates.at)}`);
    const leaks = strings(p.json).filter((s) => s.includes("/work") || s.includes("shared.txt") || s.includes("outside.txt") || /^[0-9a-f]{64}$/.test(s));
    if (leaks.length) problems.push(`process.json carries a path or a hash: ${JSON.stringify(leaks.slice(0, 3))}`);
    const printed = p.out.trim().split("\n");
    if (printed.length > 20 || printed.at(-1) !== "FILE=measures/process.json") problems.push(`summary of ${printed.length} lines ending ${printed.at(-1)}`);
    return problems.length === 0 || problems.join("; ");
  });

test("R8 the model-to-tier map the script applies is the Claude adapter's models page",
  "the tier of a launch is read from its served model; a map that drifts from the page would call a strong-tier agent cheap and the audit would pass it",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const page = fs.readFileSync(path.join(ROOT, "skills", "claude", "references", "models.md"), "utf8");
    const rows = [...page.matchAll(/^\| (top|strong|cheap|bulk) \| (\w+) \|/gm)].map((m) => [m[2].toLowerCase(), m[1]]);
    if (rows.length !== 4) return `the models page has ${rows.length} tier rows, expected 4`;
    const id = taskOf(p, X.main).id;
    const served = { sonnet: 1, opus: 3, fable: 4 };
    const problems = [];
    for (const [family, tier] of rows) {
      if (!served[family]) continue;
      const got = p.json.agents.find((a) => a.id === `${id}.s${served[family]}`)?.tier;
      if (got !== tier) problems.push(`${family} is ${got} in the script and ${tier} on the page`);
    }
    return problems.length === 0 || problems.join("; ");
  });


// A sixth world for the owner and card audits: one session with a card, two launches, an approval asked twice and
// the card named five times, three of them outside the three moments the orchestrate page lists.
const config6 = path.join(world, "config6");
const O = { main: uuid("4") };
const at12 = (m, s_ = "00") => `2026-10-02T12:${String(m).padStart(2, "0")}:${s_}.000Z`;
const ODIR = path.join(config6, "projects", "-work-owner");
const OMAIN = [
  [at12(0), human("plan it")],
  [at12(1), said("Here is the plan; the card is in card.md. Do you approve?")],
  [at12(2), human("yes, go")],
  [at12(3), call("Agent", { model: "sonnet", description: "Sonnet WA: rules" })],
];
const oa = lastCall;
OMAIN.push(
  [at12(4), result("done", { returned: { status: "completed", agentId: "o1", totalTokens: 1, resolvedModel: SONNET } })],
  [at12(5), call("Agent", { model: "sonnet", description: "Sonnet Q9: extra" })],
);
const ob = lastCall;
OMAIN.push(
  [at12(6), result("done", { returned: { status: "completed", agentId: "o2", totalTokens: 1, resolvedModel: SONNET } })],
  [at12(7), said("Working: card.md now has the first launch.")],
  [at12(8), human("show me the card")],
  [at12(9), said("The card, in card.md: two launches.")],
  [at12(10), said("Phase 1 is done; card.md has it.")],
  [at12(11), call("AskUserQuestion", { question: "May I go on?" })],
  [at12(12), result("yes")],
  [at12(13), said("Request\nPlan\nStages\nLaunches\nall rows pasted.")],
);
transcript(path.join(ODIR, `${O.main}.jsonl`), O.main, "/work/owner", OMAIN);
const osubs = path.join(ODIR, O.main, "subagents");
for (const [id, tool, desc] of [["o1", oa, "Sonnet WA: rules"], ["o2", ob, "Sonnet Q9: extra"]]) {
  transcript(path.join(osubs, `agent-${id}.jsonl`), O.main, "/work/owner", [[at12(4), { ...brief("go"), agentId: id }]], { isSidechain: true });
  write(path.join(osubs, `agent-${id}.meta.json`), [JSON.stringify({ agentType: "general-purpose", description: desc, toolUseId: tool })]);
}
const cardFile = (() => {
  const dir = path.join(world, "ownerrun");
  fs.mkdirSync(dir, { recursive: true });
  const c = emptyCard();
  c.launches.push({ id: "WA", role: "worker", tier: "strong", effort: "medium", brief: "b.md", state: "ended" },
    { id: "WB", role: "worker", tier: "cheap", effort: "medium", brief: "b.md", state: "ended" });
  const f = path.join(dir, "card.md");
  fs.writeFileSync(f, render(c));
  return f;
})();

test("R9 the owner audit counts the coordinator's approval turns and its mentions of the card outside the three moments, and --card compares the card's Launches rows with the launches: a launch with no row, a row with no launch, a tier word that differs; the output holds no card text",
  "the card was shown in every message, and the owner was asked for approvals the standing rows should have covered; both are in the transcript, as are the launches the card was meant to list, so the comparison needs no model's memory",
  async () => {
    const c = await run(["corpus", "--slug", "owner", "--all-sessions"], { CLAUDE_CONFIG_DIR: config6 });
    if (c.code !== 0) return `corpus exit ${c.code}: ${c.err.slice(0, 200)}`;
    const dir = value(c.out, "RUN");
    const r = await run(["process", "--run", dir, "--card", cardFile]);
    if (r.code !== 0) return `process exit ${r.code}: ${r.err.slice(0, 200)}`;
    const p = JSON.parse(fs.readFileSync(path.join(dir, "measures", "process.json"), "utf8"));
    const a = p.totals.audits, k = a.card;
    const problems = [];
    const owner = [a.owner.approvalAsks.count, a.owner.cardOutsideMoments.count];
    if (JSON.stringify(owner) !== JSON.stringify([2, 3])) problems.push(`owner audit ${JSON.stringify(a.owner)}`);
    const got = [k?.rows, k?.launches, k?.missingRows.count, k?.rowsWithoutLaunch.count, k?.rowsWithoutLaunch.at[0], k?.tierMismatches.count];
    if (JSON.stringify(got) !== JSON.stringify([2, 2, 1, 1, "row2", 1])) problems.push(`card audit ${JSON.stringify(k)}`);
    if (!r.out.includes("card_missing_rows=1 card_rows_without_launch=1 card_tier_mismatches=1")) problems.push(`summary ${r.out.split("\n").find((l) => l.startsWith("AUDIT_OWNER"))}`);
    if (strings(p).some((x) => x.includes("WA") || x.includes("worker") || x.includes("b.md"))) problems.push("process.json carries card text");
    const bare = await run(["corpus", "--slug", "owner-bare", "--all-sessions"], { CLAUDE_CONFIG_DIR: config6 });
    const plain = await run(["process", "--run", value(bare.out, "RUN")]);
    const bareJson = JSON.parse(fs.readFileSync(path.join(value(bare.out, "RUN"), "measures", "process.json"), "utf8"));
    if (plain.code !== 0 || bareJson.totals.audits.card !== undefined) problems.push("without --card the card audit is still there or process failed");
    const missing = await run(["process", "--run", value(c.out, "RUN"), "--card", path.join(world, "nope.md")]);
    if (missing.code !== 2 && missing.code !== 10) problems.push(`a missing card file exit ${missing.code}`);
    return problems.length === 0 || problems.join("; ");
  });


// ------------------------------------------------------------------ the 0.56.1 audits and counters

const pad2 = (m) => String(m).padStart(2, "0");
const atH = (h) => (m, s_ = "00") => `2026-10-03T${pad2(h)}:${pad2(m)}:${s_}.000Z`;
// A world is one config directory holding one session's transcript (and subagents); corpus then process on it.
const processWorld = async (config, slug, extra = []) => {
  const c = await run(["corpus", "--slug", slug, "--all-sessions"], { CLAUDE_CONFIG_DIR: config });
  if (c.code !== 0) return { error: `corpus exit ${c.code}: ${c.err.slice(0, 200)}` };
  const dir = value(c.out, "RUN");
  const r = await run(["process", "--run", dir, ...extra]);
  if (r.code !== 0) return { error: `process exit ${r.code}: ${r.err.slice(0, 200)}` };
  return { dir, out: r.out, json: JSON.parse(fs.readFileSync(path.join(dir, "measures", "process.json"), "utf8")) };
};

// E225 and E238: the run directory the coordinator named with --card, a Write to the plugin's own source, redirects
// and tee, and commands that mention a check without running one.
const RUN7 = "/tmp/entrust/proj/run-aaaaaaaaaaaa";
const config7 = path.join(world, "config7"), Q7 = uuid("7"), at13 = atH(13);
const Q7MAIN = [[at13(0), human("go")]];
const step7 = (blocks, res = "ok") => { Q7MAIN.push([at13(Q7MAIN.length), api(OPUS, 1000, blocks)], [at13(Q7MAIN.length + 1), result(res)]); return Q7MAIN.length - 1; };
const BASH7 = {
  card: `node /p/card.mjs show --card ${RUN7}/card.md`,
  inWrite: null, // a Write inside the run
  redirectIn: `echo a > ${RUN7}/a.txt`,
  redirectOut: "echo b >> /home/u/notes.txt",
  tee: "ls 2>&1 | tee /project/out.log",
  devNull: "ls > /dev/null",
  cat: "cat evals/x.test.mjs",
  cardAdd: `node /p/card.mjs add --card ${RUN7}/card.md decision --text "ran node x.test.mjs" --reason r`,
  cdTest: "cd /p && node evals/y.test.mjs",
  capture: `node /p/capture-check.mjs --label q --ledger ${RUN7}/ledgers/W1.jsonl -- 'ls'`,
  npm: "FOO=1 npm test",
  grep: "grep -n capture-check README.md",
};
const L7 = {};
L7.card = step7([{ tool: "Bash", input: { command: BASH7.card } }]);
step7([{ tool: "Write", input: { file_path: `${RUN7}/briefs/W1.md`, content: "x" } }]);
L7.plugin = step7([{ tool: "Write", input: { file_path: "/project/agent-skills/plugins/entrust/plugin/skills/test.md", content: "x" } }]);
step7([{ tool: "Bash", input: { command: BASH7.redirectIn } }]);
L7.redirectOut = step7([{ tool: "Bash", input: { command: BASH7.redirectOut } }]);
L7.tee = step7([{ tool: "Bash", input: { command: BASH7.tee } }]);
for (const k of ["devNull", "cat", "cardAdd", "cdTest", "capture", "npm", "grep"]) L7[k] = step7([{ tool: "Bash", input: { command: BASH7[k] } }]);
transcript(path.join(config7, "projects", "-work-q", `${Q7}.jsonl`), Q7, "/work/q", Q7MAIN);

test("E225 the outside writes are compared with the run directory the coordinator used: a Write to the plugin's source, a redirect and a tee are outside, a write or redirect inside the run is not, and a run that names none is unavailable",
  "a path pattern called /project/agent-skills/plugins/entrust/plugin/skills/test.md a run-directory write, and a shell redirect was not seen at all, so the contract audit read 0 for a worker that wrote the plugin through the shell",
  async () => {
    const p = await processWorld(config7, "contract7");
    if (p.error) return p.error;
    const o = p.json.totals.audits.contract.outsideWrites, id = p.json.tasks[0].id;
    const want = [L7.plugin, L7.redirectOut, L7.tee].map((l) => `${id}:${l}`);
    const problems = [];
    // A step is an API call record then its result; the address is the call's line.
    if (o.count !== 3) problems.push(`outside writes ${JSON.stringify(o)}`);
    if (JSON.stringify([...(o.at ?? [])].sort()) !== JSON.stringify([...want].sort())) problems.push(`addresses ${JSON.stringify(o.at)}, expected ${JSON.stringify(want)}`);
    if (!p.out.includes("outside_writes=3")) problems.push(`summary ${p.out.split("\n").find((l) => l.startsWith("AUDIT_CONTRACT"))}`);
    return problems.length === 0 || problems.join("; ");
  });

test("E238 a check is a command that runs one: capture-check, a *.test.mjs run by node (after cd or an env prefix), npm test; a cat of a test file, a card.mjs add whose text names one and a grep for capture-check are not",
  "the audit counted every Bash call whose text mentioned a test file, so a coordinator's card writes read as project checks",
  async () => {
    const p = await processWorld(config7, "checks7");
    if (p.error) return p.error;
    const c = p.json.totals.audits.contract.checkRuns, id = p.json.tasks[0].id;
    const want = [L7.cdTest, L7.capture, L7.npm].map((l) => `${id}:${l}`);
    const problems = [];
    if (c.count !== 3 || JSON.stringify([...c.at].sort()) !== JSON.stringify([...want].sort())) problems.push(`checks ${JSON.stringify(c)}, expected ${JSON.stringify(want)}`);
    return problems.length === 0 || problems.join("; ");
  });

// E234: one agent hands back 25 lines, is continued, and hands back 3.
const config8 = path.join(world, "config8"), Q8 = uuid("8"), at14 = atH(14);
const Q8MAIN = [
  [at14(0), human("go")],
  [at14(1), call("Agent", { model: "sonnet", description: "Sonnet R1: x" })],
];
const q8call = lastCall;
Q8MAIN.push([at14(2), result("launched", { returned: { status: "async_launched", isAsync: true, agentId: "r1", resolvedModel: SONNET } })],
  [at14(3), handBack("r1", lines(25, 2))], [at14(4), handBack("r1", lines(3, 2))]);
transcript(path.join(config8, "projects", "-work-r", `${Q8}.jsonl`), Q8, "/work/r", Q8MAIN);
transcript(path.join(config8, "projects", "-work-r", Q8, "subagents", "agent-r1.jsonl"), Q8, "/work/r", [[at14(2, "10"), { ...brief("go"), agentId: "r1" }]], { isSidechain: true });
write(path.join(config8, "projects", "-work-r", Q8, "subagents", "agent-r1.meta.json"), [JSON.stringify({ agentType: "general-purpose", description: "Sonnet R1: x", toolUseId: q8call })]);

test("E234 each delivered hand-back is counted once at its own event: 25 lines then 3 after a continuation are two returns, one over the allowance, at the address of the long one",
  "the merge kept the latest hand-back of an agent, so a 25-line return followed by a 3-line one read as one return of 3 lines and none over 13",
  async () => {
    const p = await processWorld(config8, "returns8");
    if (p.error) return p.error;
    const r = p.json.totals.audits.returns, id = p.json.tasks[0].id;
    const problems = [];
    if (r.count !== 2 || r.over.count !== 1 || r.largest?.lines !== 25) problems.push(`returns ${JSON.stringify(r)}`);
    if (r.over.at?.[0] !== `${id}:${lineOf(Q8MAIN, (r) => r.origin?.kind === "peer")}`) problems.push(`over at ${JSON.stringify(r.over.at)}`);
    if (!p.out.includes("AUDIT_RETURNS=2 over_13_lines=1")) problems.push(`summary ${p.out.split("\n").find((l) => l.startsWith("AUDIT_RETURNS"))}`);
    return problems.length === 0 || problems.join("; ");
  });

// E235: the review's case. Description "Fable X: inspect the old Y output" names rows X and Y; a second call has no saved
// transcript; a third has no row.
const config9 = path.join(world, "config9"), Q9 = uuid("9"), at15 = atH(15);
const Q9MAIN = [[at15(0), human("go")], [at15(1), call("Agent", { model: "fable", description: "Fable X: inspect the old Y output" })]];
const q9a = lastCall;
Q9MAIN.push([at15(2), result("done", { returned: { status: "completed", agentId: "c1", totalTokens: 1, resolvedModel: FABLE } })],
  [at15(3), call("Agent", { model: "sonnet", description: "Sonnet Y: other work" })]);
const q9b = Q9MAIN.length;
Q9MAIN.push([at15(4), result("done", { returned: { status: "completed", agentId: "c2", totalTokens: 1, resolvedModel: SONNET } })],
  [at15(5), call("Agent", { model: "sonnet", description: "Sonnet Z: not on the card" })],
  [at15(6), result("done", { returned: { status: "completed", agentId: "c3", totalTokens: 1, resolvedModel: SONNET } })]);
transcript(path.join(config9, "projects", "-work-c", `${Q9}.jsonl`), Q9, "/work/c", Q9MAIN);
for (const [id, tool] of [["c1", q9a]]) {
  transcript(path.join(config9, "projects", "-work-c", Q9, "subagents", `agent-${id}.jsonl`), Q9, "/work/c", [[at15(2, "10"), { ...brief("go"), agentId: id }], [at15(2, "20"), { ...api(FABLE, 100, [{ text: "ok" }]), agentId: id }]], { isSidechain: true });
  write(path.join(config9, "projects", "-work-c", Q9, "subagents", `agent-${id}.meta.json`), [JSON.stringify({ agentType: "general-purpose", description: "Fable X: inspect the old Y output", toolUseId: tool })]);
}
const card9 = (() => {
  const dir = path.join(world, "run9");
  fs.mkdirSync(dir, { recursive: true });
  const c = emptyCard();
  c.launches.push({ id: "X", role: "worker", tier: "top", effort: "medium", brief: "b.md", state: "ended" },
    { id: "Y", role: "worker", tier: "cheap", effort: "medium", brief: "b.md", state: "ended" },
    { id: "W", role: "worker", tier: "cheap", effort: "medium", brief: "b.md", state: "ended" });
  const f = path.join(dir, "card.md");
  fs.writeFileSync(f, render(c));
  return f;
})();

test("E235 a card row joins one launch by the id its description names, not by a word anywhere in it: X and Y are two launches, a launch with no transcript is unavailable, a launch with no row is missing, and a row nothing launched is without a launch",
  "a description 'Fable X: inspect the old Y output' matched rows X and Y to one agent, and a second call with no transcript dropped out, so two calls, one transcript and two rows reported no discrepancy",
  async () => {
    const p = await processWorld(config9, "card9", ["--card", card9]);
    if (p.error) return p.error;
    const k = p.json.totals.audits.card, id = p.json.tasks[0].id;
    const problems = [];
    const got = [k?.rows, k?.launches, k?.missingRows.count, k?.missingRows.at[0], k?.rowsWithoutLaunch.count, k?.rowsWithoutLaunch.at[0],
      k?.notJoined.launchesWithoutTranscript.count, k?.notJoined.launchesWithoutTranscript.at[0], k?.tierMismatches.count];
    const want = [3, 3, 1, `${id}:${lineOf(Q9MAIN, saysText("Sonnet Z"))}`, 1, "row3", 1, `${id}:${q9b}`, 0];
    if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`card audit ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
    if (!p.out.includes("card_missing_rows=1 card_rows_without_launch=1 card_tier_mismatches=0 card_unavailable=1")) problems.push(`summary ${p.out.split("\n").find((l) => l.startsWith("AUDIT_OWNER"))}`);
    return problems.length === 0 || problems.join("; ");
  });

test("E236 a corpus made before the format version is read as unavailable, not zero, and the output says to rebuild it",
  "a corpus of an earlier revision lacks spawns, contract, owner and context; process read them as zero launches, zero writes and no coordinator tokens by model, and the runs were compared as if equal",
  async () => {
    const c = await run(["corpus", "--slug", "old9", "--all-sessions"], { CLAUDE_CONFIG_DIR: config9 });
    if (c.code !== 0) return `corpus exit ${c.code}`;
    const dir = value(c.out, "RUN"), file = path.join(dir, "corpus", "index.json");
    const idx = JSON.parse(fs.readFileSync(file, "utf8"));
    if (idx.format !== 2) return `a new corpus has format ${idx.format}`;
    delete idx.format;
    for (const e of idx.sessions) { delete e.spawns; delete e.contract; delete e.owner; delete e.context; }
    fs.writeFileSync(file, JSON.stringify(idx));
    const r = await run(["process", "--run", dir, "--card", card9]);
    if (r.code !== 0) return `process exit ${r.code}: ${r.err.slice(0, 200)}`;
    const t = JSON.parse(fs.readFileSync(path.join(dir, "measures", "process.json"), "utf8")).totals;
    const a = t.audits, problems = [];
    if (!(a.tiers.unavailable && a.tiers.launches === null && a.contract.unavailable && a.owner.unavailable && a.card.unavailable)) problems.push(`audits ${JSON.stringify(a).slice(0, 300)}`);
    if (!t.corpusFormat.rebuild || t.corpusFormat.found !== 1 || t.coordinatorModelsUnavailable !== 1) problems.push(`format ${JSON.stringify(t.corpusFormat)} models ${t.coordinatorModelsUnavailable}`);
    if (!/^TASKS=1 corpus_format=1 REBUILD=yes/m.test(r.out) || !r.out.includes("AUDIT_TIERS=unavailable") || !r.out.includes("AUDIT_CONTRACT=unavailable")) problems.push(`output ${r.out.slice(0, 300)}`);
    return problems.length === 0 || problems.join("; ");
  });

// E237 and E223: the input-side share, a judge's return check, the pinned relay, and the text-match labels. The
// coordinator's one call carries 100 input tokens and 9000 of output; the agent's carries 1000 of input and no output,
// so the share of all tokens is 90% and the share of the input side 9%.
const config10 = path.join(world, "config10"), Q10 = uuid("a"), at16 = atH(16);
const Q10MAIN = [[at16(0), human("go")]];
const q10 = (blocks, usage, mid) => { Q10MAIN.push([at16(Q10MAIN.length), api(OPUS, 0, blocks, mid, usage)]); return lastCall; };
const q10a = q10([{ tool: "Agent", input: { model: "fable", description: "Fable J: judge" } }], { input_tokens: 100, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 9000 });
Q10MAIN.push([at16(Q10MAIN.length), result("done", { returned: { status: "completed", agentId: "j1", totalTokens: 1, resolvedModel: FABLE } })]);
const q10b = q10([{ tool: "Agent", input: { subagent_type: "entrust:relay", description: "Haiku R: relay" } }], { input_tokens: 0, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 });
Q10MAIN.push([at16(Q10MAIN.length), result("done", { returned: { status: "completed", agentId: "j2", totalTokens: 1, resolvedModel: "claude-haiku-5-5" } })]);
q10([{ tool: "Agent", input: { description: "Worker W: no model" } }], { input_tokens: 0, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 });
Q10MAIN.push([at16(Q10MAIN.length), result("done", { returned: { status: "completed", agentId: "j3", totalTokens: 1, resolvedModel: OPUS } })]);
transcript(path.join(config10, "projects", "-work-j", `${Q10}.jsonl`), Q10, "/work/j", Q10MAIN);
const jsub = (id, tool, entries) => {
  transcript(path.join(config10, "projects", "-work-j", Q10, "subagents", `agent-${id}.jsonl`), Q10, "/work/j", entries.map(([ts, r]) => [ts, { ...r, agentId: id }]), { isSidechain: true });
  write(path.join(config10, "projects", "-work-j", Q10, "subagents", `agent-${id}.meta.json`), [JSON.stringify({ agentType: "general-purpose", description: id, toolUseId: tool })]);
};
jsub("j1", q10a, [[at16(1, "10"), brief("go")], [at16(1, "20"), api(FABLE, 0, [{ tool: "Bash", input: { command: "node /p/return.mjs --file /tmp/r.md" } }], undefined, { input_tokens: 1000, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 })],
  [at16(1, "30"), result("ok")]]);
jsub("j2", q10b, [[at16(2, "10"), brief("go")], [at16(2, "20"), api("claude-haiku-5-5", 0, [{ text: "ok" }])]]);

test("E237 process prints an input-side share beside the share of all tokens, a judge's return.mjs call is not a top-tier command, and the pinned relay is not an untagged launch",
  "a coordinator at 77% of all tokens was 25% of the input side, on the other side of the stage 3 threshold; the judge's one required return check and the relay, launched with no model by design, read as breaches",
  async () => {
    const p = await processWorld(config10, "counters10");
    if (p.error) return p.error;
    const t = p.json.totals, tiers = t.audits.tiers;
    const problems = [];
    if (t.coordinatorShare !== 90 || t.coordinatorInputShare !== 9) problems.push(`shares ${t.coordinatorShare} all, ${t.coordinatorInputShare} input`);
    if (!p.out.includes("COORD=9100 share=90% input_share=9%")) problems.push(`summary ${p.out.split("\n").find((l) => l.startsWith("COORD"))}`);
    if (tiers.topTierCommands.count !== 0) problems.push(`top-tier commands ${JSON.stringify(tiers.topTierCommands)}`);
    if (tiers.untagged.count !== 1 || tiers.launches !== 3) problems.push(`untagged ${JSON.stringify(tiers.untagged)} of ${tiers.launches}`);
    return problems.length === 0 || problems.join("; ");
  });

test("E223 the approval-ask and card-mention counts are labelled as text matches in the summary, and --help states the limit",
  "the counts are of English words and two Russian stems; a reader of the line must not take them for a count of asks",
  async () => {
    const p = await ctxProcess();
    if (p.error) return p.error;
    const line = p.out.split("\n").find((l) => l.startsWith("AUDIT_OWNER")) ?? "";
    const problems = [];
    if (!/approval_asks_text_match=\d+ card_outside_moments_text_match=\d+/.test(line)) problems.push(`summary ${line}`);
    if (!/text matches/.test((await run(["--help"])).out)) problems.push("--help does not say so");
    return problems.length === 0 || problems.join("; ");
  });

// measure: two sessions in two projects; the state directory is empty and never written, the other session never opened.
const config11 = path.join(world, "config11"), MA = uuid("b"), MB = uuid("c"), at17 = atH(17);
const state11 = path.join(world, "state11"), out11 = path.join(world, "out11"), run11 = path.join(world, "run11");
fs.mkdirSync(state11); fs.mkdirSync(out11); fs.mkdirSync(path.join(run11, "x"), { recursive: true });
const MAMAIN = [[at17(0), human("measure me")]];
const m11 = (blocks, res) => { MAMAIN.push([at17(MAMAIN.length), api(OPUS, 1000, blocks)]); if (res) MAMAIN.push([at17(MAMAIN.length), result(res)]); return lastCall; };
const ma1 = m11([{ tool: "Agent", input: { model: "sonnet", description: "Sonnet WA: part" } }], "done");
MAMAIN.push([at17(MAMAIN.length), handBack("m1", lines(20, 2))]);
m11([{ tool: "Write", input: { file_path: path.join(path.dirname(cardFile), "inside.md"), content: "x" } }], "ok");
m11([{ tool: "Write", input: { file_path: "/work/elsewhere.md", content: "x" } }], "ok");
transcript(path.join(config11, "projects", "-work-a", `${MA}.jsonl`), MA, "/work/a", MAMAIN);
transcript(path.join(config11, "projects", "-work-a", MA, "subagents", "agent-m1.jsonl"), MA, "/work/a", [[at17(1, "10"), { ...brief("go"), agentId: "m1" }], [at17(1, "20"), { ...api(SONNET, 500, [{ text: "ok" }]), agentId: "m1" }]], { isSidechain: true });
write(path.join(config11, "projects", "-work-a", MA, "subagents", "agent-m1.meta.json"), [JSON.stringify({ agentType: "general-purpose", description: "Sonnet WA: part", toolUseId: ma1 })]);
transcript(path.join(config11, "projects", "-work-b-secret", `${MB}.jsonl`), MB, "/work/b-secret", [[at17(0), human("the other session secretword")], [at17(1), api(OPUS, 5000, [{ text: "secretword" }])]]);

test("measure reads one session by its id and its subagents, writes process.json into --out only, and with the other session's project directory and the state directory closed to it still prints what process prints; --card is accepted",
  "routine measurement at step 7 surveyed every session, wrote the selected transcript's text to the state directory and named the others; the run's own counters need none of that",
  async () => {
    const perm = ["--experimental-permission", "--permission"].find((f) => process.allowedNodeEnvironmentFlags.has(f));
    const P = path.join(config11, "projects");
    // Node's permission model, when this node has it: only skills/, the projects directory, A's project and --out and the card's directory are readable, only --out writable.
    const flags = perm ? [perm, `--allow-fs-read=${path.join(ROOT, "skills")}/*`, `--allow-fs-read=${path.join(ROOT, "modules")}/*`, `--allow-fs-read=${P}`, `--allow-fs-read=${path.join(P, "-work-a")}`, `--allow-fs-read=${path.join(P, "-work-a")}/*`,
      `--allow-fs-read=${out11}`, `--allow-fs-read=${out11}/*`, `--allow-fs-write=${out11}`, `--allow-fs-write=${out11}/*`,
      `--allow-fs-read=${path.dirname(cardFile)}`, `--allow-fs-read=${path.dirname(cardFile)}/*`] : [];
    const r = await spawnNode([...flags, SCRIPT, "measure", "--session", MA, "--out", out11, "--card", cardFile],
      { env: { ENTRUST_STATE_DIR: state11, CLAUDE_CONFIG_DIR: config11, CODEX_HOME: codexHome }, cwd: world, killAfterMs: 30000 }).done;
    if (r.code !== 0) return `measure exit ${r.code}: ${r.err.slice(0, 300)}`;
    const problems = [];
    const file = path.join(out11, "process.json");
    const j = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
    if (!j) return "no process.json in --out";
    if (fs.readdirSync(state11).length) problems.push(`the state directory holds ${fs.readdirSync(state11).join(",")}`);
    if (JSON.stringify(fs.readdirSync(out11)) !== JSON.stringify(["process.json"])) problems.push(`--out holds ${fs.readdirSync(out11).join(",")}`);
    if (j.totals.tasks !== 1 || j.agents.length !== 1 || j.totals.apiCalls !== 3) problems.push(`one session expected: tasks ${j.totals.tasks}, agents ${j.agents.length}, api calls ${j.totals.apiCalls}`);
    if (strings(j).some((x) => /secret|work-b|elsewhere|\/work/.test(x) || x.includes(MB))) problems.push("process.json names the other session or a path");
    const k = j.totals.audits.card;
    if (!k || k.rows !== 2 || k.launches !== 1 || k.rowsWithoutLaunch.count !== 1) problems.push(`card audit ${JSON.stringify(k)}`);
    if (j.totals.audits.contract.outsideWrites.count !== 1) problems.push(`outside writes ${JSON.stringify(j.totals.audits.contract.outsideWrites)}`);
    if (j.totals.audits.returns.over.count !== 1) problems.push(`returns ${JSON.stringify(j.totals.audits.returns)}`);
    const printed = r.out.trim().split("\n");
    if (!printed[0].startsWith("TASKS=1") || printed.at(-1) !== "FILE=process.json" || !r.out.includes("input_share=")) problems.push(`printed ${printed.slice(0, 2).join(" | ")} ... ${printed.at(-1)}`);
    if (r.out.includes(MB) || r.out.includes("secret")) problems.push("the output names the other session");
    // A second measure into the same --out is refused, a missing session and an id that is a path are usage errors.
    const again = await run(["measure", "--session", MA, "--out", out11], { CLAUDE_CONFIG_DIR: config11 });
    if (again.code !== 10) problems.push(`a second measure exit ${again.code}`);
    const none = await run(["measure", "--session", uuid("d"), "--out", out11], { CLAUDE_CONFIG_DIR: config11 });
    const dots = await run(["measure", "--session", "../x", "--out", out11], { CLAUDE_CONFIG_DIR: config11 });
    if (none.code !== 2 || dots.code !== 2) problems.push(`usage exits ${none.code}, ${dots.code}`);
    return problems.length === 0 || problems.join("; ");
  });

test("measure takes the session from CLAUDE_CODE_SESSION_ID when --session is absent, lets the flag win, and with neither is a usage error",
  "a prefix allow list refused the adapter's command for the variable in it, so the run went unmeasured",
  async () => {
    const problems = [];
    const dir = (n) => { const d = path.join(world, `out11${n}`); fs.mkdirSync(d); return d; };
    const [a, b, c] = [dir("a"), dir("b"), dir("c")];
    const env = { CLAUDE_CONFIG_DIR: config11 };
    const viaVar = await run(["measure", "--out", a], { ...env, CLAUDE_CODE_SESSION_ID: MA });
    if (viaVar.code !== 0 || !fs.existsSync(path.join(a, "process.json"))) problems.push(`the variable alone: exit ${viaVar.code} ${viaVar.err.slice(0, 200)}`);
    const flagWins = await run(["measure", "--session", MA, "--out", b], { ...env, CLAUDE_CODE_SESSION_ID: uuid("d") });
    if (flagWins.code !== 0 || !fs.existsSync(path.join(b, "process.json"))) problems.push(`the flag over another session's variable: exit ${flagWins.code} ${flagWins.err.slice(0, 200)}`);
    const neither = await run(["measure", "--out", c], { ...env, CLAUDE_CODE_SESSION_ID: "" });
    if (neither.code !== 2 || !/--session/.test(neither.err) || !/CLAUDE_CODE_SESSION_ID/.test(neither.err)) problems.push(`neither: exit ${neither.code} ${neither.err.slice(0, 200)}`);
    return problems.length === 0 || problems.join("; ");
  });


// E235, the external branch: a card row for an external agent has no Agent call to join, and the session ran a Codex
// run. One row (E1) is launched by Agent, one (E2) is the external run's; the second is unavailable, not a missing launch.
const config12 = path.join(world, "config12"), Q12 = uuid("e"), at18 = atH(18);
const Q12MAIN = [[at18(0), human("go")], [at18(1), call("Agent", { model: "sonnet", description: "Sonnet E1: native" })]];
const q12a = lastCall;
Q12MAIN.push([at18(2), result("done", { returned: { status: "completed", agentId: "e1", totalTokens: 1, resolvedModel: SONNET } })],
  [at18(3), call("Bash", { command: "node /p/agent-run.mjs --run E2" })], [at18(4), result(`REPORT=${reportR1}\n`)]);
transcript(path.join(config12, "projects", "-work-e", `${Q12}.jsonl`), Q12, "/work/e", Q12MAIN);
transcript(path.join(config12, "projects", "-work-e", Q12, "subagents", "agent-e1.jsonl"), Q12, "/work/e", [[at18(2, "10"), { ...brief("go"), agentId: "e1" }], [at18(2, "20"), { ...api(SONNET, 100, [{ text: "ok" }]), agentId: "e1" }]], { isSidechain: true });
write(path.join(config12, "projects", "-work-e", Q12, "subagents", "agent-e1.meta.json"), [JSON.stringify({ agentType: "general-purpose", description: "Sonnet E1: native", toolUseId: q12a })]);
const card12 = (() => {
  const dir = path.join(world, "run12");
  fs.mkdirSync(dir, { recursive: true });
  const c = emptyCard();
  c.launches.push({ id: "E1", role: "worker", tier: "cheap", effort: "medium", brief: "b.md", state: "ended" },
    { id: "E2", role: "worker", tier: "strong", effort: "medium", brief: "b.md", state: "ended" });
  const f = path.join(dir, "card.md");
  fs.writeFileSync(f, render(c));
  return f;
})();

test("E235 a card row that no Agent call joins, in a session that also ran an external agent, is reported unavailable, not as a row without a launch",
  "an external launch is a command, not an Agent call, so no description carries its id; counting its row as a missing launch would call a delivered external run a card error",
  async () => {
    const p = await processWorld(config12, "external12", ["--card", card12]);
    if (p.error) return p.error;
    const k = p.json.totals.audits.card;
    const got = [p.json.agents.filter((a) => a.type === "codex").length, k?.rows, k?.launches, k?.missingRows.count, k?.rowsWithoutLaunch.count,
      k?.notJoined.rowsPossiblyExternal.count, k?.notJoined.rowsPossiblyExternal.at[0], k?.notJoined.launchesWithoutTranscript.count, k?.tierMismatches.count];
    const problems = [];
    if (JSON.stringify(got) !== JSON.stringify([1, 2, 1, 0, 0, 1, "row2", 0, 0])) problems.push(`card audit ${JSON.stringify(got)}`);
    if (!p.out.includes("card_missing_rows=0 card_rows_without_launch=0 card_tier_mismatches=0 card_unavailable=1")) problems.push(`summary ${p.out.split("\n").find((l) => l.startsWith("AUDIT_OWNER"))}`);
    return problems.length === 0 || problems.join("; ");
  });

process.exit(summarize(await runCases(CASES), CASES.length));
