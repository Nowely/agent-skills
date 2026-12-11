#!/usr/bin/env node
// retro.mjs — the private folder of one /entrust:retro run, under the state directory.
//
//   node retro.mjs corpus   --slug <slug> [--plugin entrust|terse] [--version <v>|<v>..<v>|unknown]…
//                           [--since YYYY-MM-DD] [--until YYYY-MM-DD] [--project <cwd>]…
//                           [--session <session-id>]… [--all-sessions]
//   node retro.mjs timeline --run <run>
//   node retro.mjs process  --run <run> [--card <card.md>]
//   node retro.mjs quotes   --run <run> --episodes <jsonl>
//   node retro.mjs measure  [--session <id>] --out <run dir> [--card <card.md>]
//
// A run is <state>/retro/<date>-<slug>/ with corpus/index.json, corpus/turns.jsonl,
// corpus/timeline.jsonl, measures/ and ledger/. The transcripts stay where Claude Code keeps them: the index maps
// each task to its files (T3, its forks T3.f1, its subagents T3.s2, its Codex runs T3.c1), and turns.jsonl holds
// the text of their turns, each addressed by a task and a line of its JSONL (T3:282). The index also holds each
// task's process counts, which process sums without any text. Events are read from parsed records, never from
// raw lines, so a quoted marker is not an event. Nothing in a run is overwritten: a scope narrowed after the plan
// is a new --slug. Summary lines print last, RUN= the very last, so a runner's tail keeps them.
//
// Environment: ENTRUST_STATE_DIR (absolute), else <tmp>/entrust-state; transcripts under
// $CLAUDE_CONFIG_DIR/projects, else ~/.claude/projects; Codex rollouts under $CODEX_HOME/sessions, else
// ~/.codex/sessions. The runs root <state>/retro must be a real directory, never a symbolic link.
// Exit: 0 done; 2 usage, or no usable state directory, or a path that is not what the command needs; 10
// refused — a run or a file that already exists, or a step before the one it needs; 1 a write failed.

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stateDirectory } from "../../../modules/workspace/run.mjs";
import { parse as parseCard } from "../../orchestrate/scripts/card.mjs";

const EXIT = { OK: 0, FAILED: 1, USAGE: 2, REFUSED: 10 };
const PLUGINS = ["entrust", "terse"];
const SELF = new Set(["retro", "prepare-feedback"]);
const NEAR = 0.6, NEAR_WORDS = 300, NEAR_CANDIDATES = 20;
const GAP_MS = 600000, CARRY_MS = 5000, TOP = 10, REPEAT_ADDRESSES = 10;
// The context counts: a size in tokens is its characters over CHARS_PER_TOKEN, an estimate; the context of a call
// is measured. A shell output over BASH_LINES lines and a hand-back over HANDBACK_LINES lines are what the audits flag.
const CHARS_PER_TOKEN = 3.4, BASH_LINES = 20;
// What reaches the coordinator from an agent is its hand-back: the status, the one-sentence result, at most 10 lines
// of findings and the file's path (orchestrate's references/roles.md, "The return's file"). The full return is a file
// and is not measured here.
const HANDBACK_LINES = 1 + 1 + 10 + 1;
// A model's tier by its family name, as the Claude adapter's models page ties them (references/models.md).
const TIER = { fable: "top", opus: "strong", sonnet: "cheap", haiku: "bulk" };
const tierOf = (m) => (typeof m === "string" ? TIER[Object.keys(TIER).find((k) => m.toLowerCase().includes(k))] ?? null : null);
// The corpus format: 2 holds spawns (with the card id and transcript of each), delivered returns, per-write run
// checks and the input-side tokens of a Codex run. An index without it (format 1) has those fields absent, and
// process reads them as unavailable, never as zero.
const FORMAT = 2;
const WRITERS = new Set(["Write", "Edit", "NotebookEdit"]);
// A check is what a command runs: the executable of a segment (after variable assignments), not a word in its
// text. capture-check runs a check; node runs a *.test.mjs file; npm test; pytest, vitest, jest.
const CHECK_TOOLS = new Set(["pytest", "vitest", "jest"]);
const ASSIGN = /^[A-Za-z_][A-Za-z0-9_]*=/;
const READ_TOOLS = new Set(["Read", "Grep", "Glob"]);
const AGENT_TOOLS = new Set(["Agent", "Task", "SendMessage", "TaskOutput"]);
// What the coordinator said to the owner, for the card and approval counts. A message names the card when it links
// card.md or lays out the card's sections; it asks for approval when it says so and asks, or is an AskUserQuestion call.
const CARD_SECTIONS = /^\W*(?:Request|Standing words|Plan|Stages|Launches|Materials|Decisions)\b/gim;
const namesCard = (t) => /card\.md/i.test(t) || (t.match(CARD_SECTIONS) ?? []).length >= 3;
const asksApproval = (t) => /\?/.test(t) && /\b(approv\w*|go-?ahead|permission|confirm)\b|одобр|разреш/i.test(t);
const lineCount = (t) => (t.trim() ? t.replace(/\n+$/, "").split("\n").length : 0);
// Claude Code's own agent types; any other, but the reported plugins' own, is written to process.json as custom.
const BUILT_IN_AGENTS = new Set(["general-purpose", "claude", "claude-code-guide", "Explore", "Plan", "statusline-setup"]);
const NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;
const SEMVER = /^\d+\.\d+\.\d+$/;
const OPTIONS = {
  corpus: { one: ["slug", "plugin", "since", "until"], many: ["version", "project", "session"], flags: ["all-sessions"] },
  quotes: { one: ["run", "episodes"] },
  process: { one: ["run", "card"] },
  measure: { one: ["session", "out", "card"] },
  timeline: { one: ["run"] },
};
const COMMANDS = Object.keys(OPTIONS);

// The records these are read from, as Claude Code and the entrust driver write them: a skill load is a meta
// user record whose text block starts with LOAD and the skill's directory; a refusal is an error tool_result
// that opens with the Skill tool's refusal; a Codex launch is a REPORT= line in the result of a command the
// session ran (LAUNCHERS), or before that epoch a threadId and a receiptPath there, never a quotation of them
// in a file read or an agent's return; a subagent's totals come in the Agent tool's return, or for a
// background agent in the task notification that reports it done.
const LOAD = "Base directory for this skill: ";
const REFUSAL = /^\s*<tool_use_error>Skill (\S+) cannot be used with Skill tool due to disable-model-invocation/;
const LAUNCHERS = new Set(["Bash", "BashOutput", "TaskOutput"]);
// A command whose first word is one of these reads a file, and a threadId it prints is a quotation, not a
// launch; words before it that only set up (cd, sleep, an assignment) are passed over. Reading back a background
// command's own .output file is that command's output, and stays a launch.
const READERS = new Set("cat head tail grep egrep fgrep rg sed awk jq yq less more nl wc cut sort uniq ls find diff cmp xxd od strings file stat tr column zcat zgrep".split(" "));
const PRELUDE = new Set(["cd", "sleep", "export", "set", "true"]);
const CACHED = /\/plugins\/cache\/nowely\/([^/]+)\/([^/]+)\/skills\/([^/]+)\/?$/;
const CHECKOUT = /\/plugins\/([^/]+)\/plugin\/skills\/([^/]+)\/?$/;
const NOT_HUMAN = /^\s*(?:<task-notification>|<local-command-(?:stdout|stderr|caveat)>|\[Request interrupted)/;
const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const HANDBACK = /<agent-message from="([^"]+)">[\s\S]*?The report follows:\n([\s\S]*?)\n<\/agent-message>/;
const REPORT_LINE = /^REPORT=(\/\S+\.json)[ \t\r]*$/gm;
const THREAD = new RegExp(`\\bthreadId["']?\\s*[:=]\\s*["']?(${UUID})`, "g");
const RECEIPT = /\breceiptPath["']?\s*[:=]\s*["']?([^"'\s,]+\.jsonl)/g;
const ROLLOUT = new RegExp(`^rollout-.*-(${UUID})\\.jsonl$`);

const usage = () => `retro.mjs — the private folder of one /entrust:retro run, under the state directory

  corpus   --slug <slug> [--plugin entrust|terse] [--version <v>|<v>..<v>|unknown]... [--since YYYY-MM-DD]
           [--until YYYY-MM-DD] [--project <cwd>]... [--session <session-id>]... [--all-sessions]
                  make <state>/retro/<date>-<slug>/ with corpus/index.json and corpus/turns.jsonl;
                  prints PROJECT= lines, then the counts, then RUN=
  quotes   --run <run> --episodes <jsonl>
                  lines {"quote": ..., "id": ..., "at": ..., "role": ...}, other fields passed through; exact (the same
                  words, whitespace aside), near (at least 60 percent of the quote's words in order, with the closest
                  text), missing, or mismatch (when supplied at or role disagrees with the matched turn; role "owner"
                  requires a main/fork user turn, rejecting subagent briefs T<n>.s<k>); records matched at, role, and
                  transcript_kind (main, fork, subagent) and writes ledger/quotes-<name>.json
  process  --run <run> [--card <card.md>]
                  sum the process counts corpus recorded into measures/process.json: a row per task, a row per
                  agent (T3.s2, or run:T3.c1 for a Codex run) and the totals, counts and addresses only;
                  every token count is summed over API calls, a subagent's from its own transcript; each task row
                  also holds the coordinator's context and contract counts and each agent row its models, tier
                  and return size (below); prints TASKS=, WALL=, ACTIVE= GAP=600s, USER=, GAPS= LARGEST=, COORD=,
                  AGENTS=, CODEX=, TOOLS=, REPEATS=, OUTPUTS=, CONTEXT=, CATEGORIES=, MODELS=, AUDIT_TIERS=,
                  AUDIT_CONTRACT=, AUDIT_RETURNS=, AUDIT_OWNER=, CONTINUATIONS=, then FILE=; share= counts all four token kinds and
                  input_share= the input side only (input, cache read, cache write; output left out), the Codex run's
                  input tokens from its report; a run is measured once, a second
                  process on it is refused: a session still going is measured with measure, not corpus
  measure  [--session <id>] --out <run dir> [--card <card.md>]
                  the counters of one session still going (default: $CLAUDE_CODE_SESSION_ID), without a corpus: reads
                  <id>.jsonl, found by its name under the projects directory, and its subagents/, and no other session or file of the state directory;
                  writes process.json into --out (an existing directory, refused if it holds one) and prints what
                  process prints, then FILE=process.json; --card is as for process, and its directory is taken as the
                  run directory outside writes are compared with
  timeline --run <run>
                  write corpus/timeline.jsonl, one event a line in time order per task, each with t (ISO time), at
                  (T3:282, T3.f1:40, T3.s2:198), kind and source "transcript": owner (text, queued: whether it was
                  sent while the model worked), command (a skill the owner typed: name, args), skill (a Skill call by
                  the model: name, status loaded, refused or unknown), read (a Read or Grep, or a Bash cat, head, tail,
                  grep, egrep, rg or sed that does not edit in place, following the command's variables, ~, cd and
                  for-loops over literal words, of a file inside a plugin: plugin, version from a cache install,
                  path from the plugin's root, tool; a path a variable leaves open has * there and unresolved:
                  true), draft (a Write or Edit: path, tool), reply (the model's visible text), agent (a
                  subagent: id, type, model, prompt, answer, and reads[], the plugin pages it read itself), fork
                  (task, fork, title, at where it left the original); prints OWNER=, COMMAND=, SKILL=, READ=,
                  DRAFT=, REPLY=, AGENT=, FORK=, then FILE=. It holds transcript text and stays under corpus/. A
                  tool result Claude Code moved to <session>/tool-results/ is not opened: a skill's status comes from the error flag the transcript keeps, a subagent's answer from
                  its own transcript.

Scope: corpus takes the sessions that loaded entrust or terse (--plugin: that one), or with --all-sessions every
session with a human message, leaving out standalone runs of this skill (sessions whose first plugin load is retro or
prepare-feedback; a working session that loaded another skill first and later called retro stays in scope); --version
(repeatable; unknown matches a load from a checkout, whose path carries no version), --since and --until (UTC
dates) and --project (that directory and every directory below it) narrow them. --session restricts the scope to
the sessions it names and takes each one past every other option, this skill's standalone runs included. Forks of one
conversation, the same human messages at the same times, are one task. PLUGINS= and HUMAN_SESSIONS= count tasks
before the scope, SELF_RUNS= the standalone tasks of this skill, which index.json lists; checkout= counts the
tasks with a checkout load that every option but --version keeps and no cache load in the --version range keeps
already, the ones a further --version unknown would add. CODEX_RUNS= counts a REPORT= line in a command's output,
or a threadId there when the command does not read a file (cat, grep, sed, head, tail, jq and the like; reading a
background command's .output file back is that command's output).
turns.jsonl holds one line per turn, {"t","line","role","text"}: user (a human message, one sent while the model
worked included, or a subagent's brief),
assistant (its text blocks) and tool_error (a failed tool's result), from every task (T3), fork (T3.f1) and
subagent (T3.s2); thinking, tool calls and successful tool results stay in the transcript. A subagent is a
transcript directly under <session>/subagents/; workflow agents below it are not read. <name> is the input's
basename without its extension.
Process counts, per task (its transcript and forks, a fork's copies once) and per subagent in index.json (a
subagent's also its usage summed from its transcript beside the Agent tool's tokens, which count one call):
apiCalls (distinct API responses), wallMs (first to last record), and each pause between records in one of three:
activeMs (the run working: any pause while a tool call or an agent is in flight, a background one until the
notification that reports it done, however long, and any other pause of 600 s or less), userMs (a pause a
person's own input ended: their message, or the queue operation or attachment that carries it in), gapCount and
gaps[] (any other pause over 600 s, the ten longest: ms, after and before, the kinds of record on either side, and
the address of the one before); tools {name: uses}, repeats[] (Bash commands run twice or more: sha256, chars,
count, up to ten addresses; never the command), outputs[] (the ten largest tool results: tool, bytes, address).
Each Codex run (codex[], T3.c1) adds its report's model, effort (reasoningEffort, else effort), tokens, cached,
wallMs, commandMs, modelMs, exitCode, turnStatus and commandsSucceeded, commandsFailed, commandsDeclined.
--card <card.md> (a card made by orchestrate's card.mjs, read with its parser) adds audits.card and its counts to
AUDIT_OWNER=: the Launches rows against the transcript's launches, a row belonging to the agent whose description holds
its id as a word: launches with no row (missingRows), rows with no launch (rowsWithoutLaunch, as row<n>) and rows whose
tier word differs from the agent's tier (tierMismatches; a relay row is not compared); counts and addresses only.
Context counts, per task (its main transcript; a fork's copy of it is not read again): context {calls, first, max,
final, compactions, series [[context, tokens added before the call, token-calls of those], …], categories, tokensByModel}:
a call's context is measured (input, cache read and cache write tokens); a compaction is one boundary record, or a
summary the harness wrote without one; categories (shell output, fileReads, agentReturns, coordinator, owner, skill,
hook, summary, system, other) are sized in tokens estimated at 3.4 characters, and a token-call is those tokens times
the calls after them up to the next compaction, since a compaction replaces what came before it. A subagent adds
launchedAt, requestedModel (the Agent call's model, null when untagged), servedModel, tier (top, strong, cheap or
bulk by the model's family, as the Claude adapter's models page ties them), fork, returnChars and returnLines (the
hand-back the coordinator received, else the agent's own last text), startContext, writes (the hash of each path
written, never the path) and continuations (each message sent to it after its brief: pauseMs since its last
record, and startContext, cacheWrite, cacheRead and calls of the call that took it up). A task adds spawns (each Agent
call: requestedModel, fork, background), contract (writes outside the run's temporary scope <tmp>/entrust/<project>/
<run>/, shell outputs over 20 lines, whole-file reads, check runs: each a count and up to ten addresses) and writes.
process turns these into audits: tiers (untagged launches, forks, a top-tier agent that ran commands), contract,
returns (hand-backs over 13 lines: the status, the sentence, at most 10 lines of findings and the path), owner (the coordinator's turns that ask the owner for approval: an AskUserQuestion call or
a message that says approve, go-ahead, permission or confirm, or the Russian stems одобр and разреш, and asks: text matches, so other wordings are missed, and the output labels the counts _text_match; and the messages that name or lay out the card
beyond the three moments the orchestrate page lists: the first, one asking for approval, one answering an owner
message that mentions the card), duplicates (a path written by more than one agent: addresses only) and continuations (cold:
cache read 0).
process.json holds counts, addresses, basenames, Claude Code's own tool and agent-type names, the
reported plugins' agent types, model names and two folded names: mcp for every MCP tool, custom for every other
agent type; the full names stay in index.json.

Environment: ENTRUST_STATE_DIR (absolute), else <tmp>/entrust-state; CLAUDE_CONFIG_DIR, else ~/.claude, for the
transcripts; CODEX_HOME, else ~/.codex, for the rollouts. Nothing is overwritten, ever.
Exit: 0 done; 2 usage, no usable state directory, or a wrong kind of path; 10 refused (a run or file that
exists, or a command before the one it needs); 1 a write failed.
`;

function fail(code, msg) { process.stderr.write(`retro: ${msg}\n`); process.exit(code); }
const say = (lines) => process.stdout.write(lines.map((l) => `${l}\n`).join(""));
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; } };
const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const inside = (p, dir) => p === dir || p.startsWith(dir + path.sep);
const addr = (turn) => `${turn.t}:${turn.line}`;

function parse(cmd, argv) {
  const spec = OPTIONS[cmd];
  const out = {};
  for (const k of spec.many ?? []) out[k] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) fail(EXIT.USAGE, `unexpected argument: ${a}`);
    const key = a.slice(2);
    if ((spec.flags ?? []).includes(key)) { out[key] = true; continue; }
    const many = (spec.many ?? []).includes(key);
    if (!many && !spec.one.includes(key)) fail(EXIT.USAGE, `${cmd} has no --${key}; --help lists its options`);
    const v = argv[i + 1];
    if (v === undefined || v.startsWith("--")) fail(EXIT.USAGE, `--${key} needs a value`);
    if (many) out[key].push(v);
    else if (out[key] !== undefined) fail(EXIT.USAGE, `--${key} is given twice`);
    else out[key] = v;
    i++;
  }
  return out;
}

function stateDir() {
  let s;
  try { s = stateDirectory(); } catch (e) { fail(EXIT.USAGE, `no usable state directory: ${e.message}`); }
  let st;
  try { st = fs.statSync(s); } catch { fail(EXIT.USAGE, `ENTRUST_STATE_DIR does not exist: ${s}`); }
  if (!st.isDirectory()) fail(EXIT.USAGE, `ENTRUST_STATE_DIR is not a directory: ${s}`);
  return fs.realpathSync(s);
}

// The runs root is a real directory directly under the state directory; a symbolic link there would let a run
// land anywhere, so it is refused rather than followed.
function root(state) {
  const r = path.join(state, "retro");
  let st = null;
  try { st = fs.lstatSync(r); } catch {}
  if (st && st.isSymbolicLink()) fail(EXIT.USAGE, `the runs root is a symbolic link, which this script never follows: ${r}`);
  if (st && !st.isDirectory()) fail(EXIT.USAGE, `the runs root is not a directory: ${r}`);
  return r;
}

// The run the caller names must be one corpus made: a real directory one level under the runs root, reached
// through no symbolic link.
function runDir(opt, state) {
  if (!opt.run) fail(EXIT.USAGE, "--run <run> is required");
  if (!path.isAbsolute(opt.run)) fail(EXIT.USAGE, `--run is not absolute: ${opt.run}`);
  let real, st;
  try { real = fs.realpathSync(opt.run); st = fs.statSync(real); } catch { fail(EXIT.USAGE, `--run does not exist: ${opt.run}`); }
  if (!st.isDirectory()) fail(EXIT.USAGE, `--run is not a directory: ${opt.run}`);
  const r = root(state);
  if (path.dirname(real) !== r || path.resolve(opt.run) !== real) fail(EXIT.USAGE, `--run is not a run under ${r}: ${opt.run}`);
  return real;
}

function readSource(p, what) {
  if (!p) fail(EXIT.USAGE, `${what} is required`);
  let st;
  try { st = fs.statSync(p); } catch { fail(EXIT.USAGE, `${what} does not exist: ${p}`); }
  if (!st.isFile()) fail(EXIT.USAGE, `${what} is not a regular file: ${p}`);
  try { return fs.readFileSync(p); } catch (e) { fail(EXIT.USAGE, `${what} cannot be read: ${p}: ${e.message}`); }
}

function makeDir(dir) {
  try { fs.mkdirSync(dir, { recursive: true, mode: 0o700 }); } catch (e) { fail(EXIT.FAILED, `cannot make ${dir}: ${e.message}`); }
}

// Every write is create-only: an existing target is a refusal, never a rewrite.
function place(dst, body) {
  try { fs.writeFileSync(dst, body, { mode: 0o600, flag: "wx" }); }
  catch (e) {
    if (e.code === "EEXIST") fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
    fail(EXIT.FAILED, `write failed: ${dst}: ${e.message}`);
  }
}

// The same for a file of lines too large to hold twice: written in slices as the lines are made.
function placeLines(dst, lines) {
  let fd;
  try { fd = fs.openSync(dst, "wx", 0o600); }
  catch (e) {
    if (e.code === "EEXIST") fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
    fail(EXIT.FAILED, `write failed: ${dst}: ${e.message}`);
  }
  try {
    let buf = [], size = 0;
    for (const l of lines) {
      buf.push(`${l}\n`); size += l.length;
      if (size > 1 << 20) { fs.writeSync(fd, buf.join("")); buf = []; size = 0; }
    }
    if (buf.length) fs.writeSync(fd, buf.join(""));
    fs.closeSync(fd);
  } catch (e) { fail(EXIT.FAILED, `write failed: ${dst}: ${e.message}`); }
}

function* records(file) {
  let raw;
  try { raw = fs.readFileSync(file, "utf8"); } catch { return; }
  let line = 0;
  for (const l of raw.split("\n")) {
    line++;
    if (!l) continue;
    let r;
    try { r = JSON.parse(l); } catch { continue; }
    if (r && typeof r === "object" && !Array.isArray(r)) yield [line, r];
  }
}

const textOf = (c) => (typeof c === "string" ? c : Array.isArray(c)
  ? c.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("\n\n") : "");
const resultText = (b) => (typeof b.content === "string" ? b.content : textOf(b.content));
const hasResult = (c) => Array.isArray(c) && c.some((b) => b && b.type === "tool_result");

// A message the owner sent while the model worked: a queued_command attachment of human origin, its prompt a
// string or an array of text blocks. A peer's return and a queued task notification are not the owner's.
function queuedOwnerText(r) {
  const a = r.type === "attachment" ? r.attachment : null;
  if (!a || a.type !== "queued_command" || a.origin?.kind !== "human") return null;
  const text = typeof a.prompt === "string" ? a.prompt : textOf(a.prompt);
  return text.trim() ? text : null;
}

// A person's message in a main transcript: not meta, not a compaction summary, not a tool result, and not
// the harness speaking in the user's place (a task notification, a local command's output, an interruption).
function humanText(r) {
  if (r.type !== "user" || r.isMeta || r.isCompactSummary || r.isSidechain) return null;
  if (r.origin && typeof r.origin === "object" && r.origin.kind !== "human") return null;
  const c = r.message?.content;
  if (hasResult(c)) return null;
  const text = textOf(c);
  return text.trim() && !NOT_HUMAN.test(text) ? text : null;
}

// In a subagent's transcript the user turns are its brief and the messages sent to it.
function briefText(r) {
  if (r.type !== "user" || r.isMeta || hasResult(r.message?.content)) return null;
  const text = textOf(r.message?.content);
  return text.trim() && !NOT_HUMAN.test(text) ? text : null;
}

function loadOf(dir) {
  let m = CACHED.exec(dir);
  if (m) return PLUGINS.includes(m[1]) ? { plugin: m[1], version: m[2], source: "cache", skill: m[3] } : null;
  m = CHECKOUT.exec(dir);
  if (m) return PLUGINS.includes(m[1]) ? { plugin: m[1], version: "unknown", source: "checkout", skill: m[2] } : null;
  return null;
}

function transcripts(home) {
  const out = [];
  for (const d of fs.readdirSync(home, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    let names = [];
    try { names = fs.readdirSync(path.join(home, d.name), { withFileTypes: true }); } catch { continue; }
    for (const f of names) if (f.isFile() && f.name.endsWith(".jsonl")) out.push(path.join(home, d.name, f.name));
  }
  return out.sort();
}

// What selection needs from one main transcript: its dates and directory, its human messages, the plugin
// loads and refusals, and whether it ran this skill.
function survey(file) {
  const s = { file, session: path.basename(file, ".jsonl"), cwd: null, first: null, last: null, humans: [], loads: [], refusals: [], self: false };
  try { s.born = fs.statSync(file).birthtimeMs; } catch { s.born = 0; }
  for (const [line, r] of records(file)) {
    const ts = typeof r.timestamp === "string" ? r.timestamp : null;
    if (ts && (!s.first || ts < s.first)) s.first = ts;
    if (ts && (!s.last || ts > s.last)) s.last = ts;
    if (!s.cwd && typeof r.cwd === "string") s.cwd = r.cwd;
    const queuedText = queuedOwnerText(r);
    if (queuedText !== null) s.humans.push({ line, ts, text: queuedText });
    if (r.type !== "user") continue;
    const c = r.message?.content;
    if (r.isMeta) {
      if (Array.isArray(c)) for (const b of c) {
        if (!b || b.type !== "text" || typeof b.text !== "string" || !b.text.startsWith(LOAD)) continue;
        const l = loadOf(b.text.slice(LOAD.length).split("\n")[0].trim());
        if (!l) continue;
        if (l.plugin === "entrust" && SELF.has(l.skill)) {
          if (s.self || s.loads.length === 0) s.self = true;
          else s.loads.push({ line, ts, ...l });
        } else s.loads.push({ line, ts, ...l });
      }
      continue;
    }
    if (Array.isArray(c)) for (const b of c) {
      if (!b || b.type !== "tool_result" || !b.is_error) continue;
      const skill = REFUSAL.exec(resultText(b))?.[1];
      if (!skill) continue;
      const plugin = skill && skill.includes(":") ? skill.split(":")[0] : null;
      if (PLUGINS.includes(plugin)) s.refusals.push({ line, ts, skill, plugin });
    }
    const h = humanText(r);
    if (h !== null) s.humans.push({ line, ts, text: h });
  }
  return s;
}

function readsFile(command) {
  if (/\.output\b/.test(command)) return false;
  for (const seg of command.split(/\n|&&|\|\||;/)) {
    const words = seg.trim().split(/\s+/).filter(Boolean);
    while (words.length && ASSIGN.test(words[0])) words.shift();
    if (!words.length) continue;
    const w = path.basename(words[0].replace(/^["']|["']$/g, ""));
    if (!PRELUDE.has(w)) return READERS.has(w);
  }
  return false;
}

// What a command segment runs: its words after variable assignments, the executable's basename and, for node, the
// script it was given.
function execOf(words) {
  const w = [...words];
  while (w.length && ASSIGN.test(w[0])) w.shift();
  if (!w.length) return null;
  const exe = path.basename(w[0]), args = w.slice(1);
  const script = exe === "node" ? path.basename(args.find((a) => !a.startsWith("-")) ?? "") : null;
  return { exe, args, script };
}
function isCheckSegment(words) {
  const x = execOf(words);
  if (!x) return false;
  if (x.script !== null) return x.script === "capture-check.mjs" || /\.test\.mjs$/.test(x.script);
  if (x.exe === "npm") return x.args[0] === "test" || (x.args[0] === "run" && x.args[1] === "test");
  return CHECK_TOOLS.has(x.exe);
}
const isCheck = (command) => segments(command).some(isCheckSegment);
// The coordinator's own return check (return.mjs), which a judge runs as its brief says.
const isReturnCall = (command) => segments(command).some((w) => execOf(w)?.script === "return.mjs");

// The files a Bash command writes by a redirect (>, >>, N>, &>) or tee, resolved against the session's directory,
// against the session's directory; a target with a variable in it is kept as written, so it is never inside a run.
function redirectTargets(command, cwd) {
  const out = [];
  const add = (t) => {
    if (!t || t.startsWith("&") || t.startsWith("/dev/")) return;
    out.push(t.includes("$") ? t : path.resolve(cwd ?? "/", t));
  };
  for (const words of segments(command)) {
    words.forEach((w, i) => {
      const m = /^(?:\d+|&)?(>>?\|?)(.*)$/.exec(w);
      if (m) add(m[2] || words[i + 1]);
    });
    const x = execOf(words);
    if (x?.exe === "tee") for (const t of x.args) if (!t.startsWith("-")) add(t);
  }
  return out;
}
// The directories of the cards a command names with --card: the run directories the coordinator used.
function cardDirs(command) {
  const out = [];
  for (const words of segments(command)) words.forEach((w, i) => {
    const v = w === "--card" ? words[i + 1] : w.startsWith("--card=") ? w.slice(7) : null;
    if (v && path.isAbsolute(v)) out.push(path.dirname(v));
  });
  return out;
}

function launchesIn(text) {
  const reports = [...new Set([...text.matchAll(REPORT_LINE)].map((m) => m[1]))];
  const threads = [...new Set([...text.matchAll(THREAD)].map((m) => m[1]))];
  const receipts = [...new Set([...text.matchAll(RECEIPT)].map((m) => m[1]))];
  if (reports.length) return reports.map((report) => ({ report, threadId: reports.length === 1 && threads.length === 1 ? threads[0] : null, receipt: null }));
  if (threads.length) return threads.map((threadId) => ({ report: null, threadId, receipt: receipts.find((p) => p.includes(threadId)) ?? null }));
  return receipts.map((receipt) => ({ report: null, threadId: ROLLOUT.exec(path.basename(receipt))?.[1] ?? null, receipt }));
}

// What one record is, for the process counts: its kind (a gap names the kinds on both sides), whether it is a
// person's own input, and whether it is a queue operation or attachment that only carries the next record in.
function kindOf(r, tools, sub) {
  const c = r.message?.content;
  if (r.type === "assistant") {
    let kind = "assistant";
    if (Array.isArray(c)) for (const b of c) if (b && b.type === "tool_use") kind = `tool_use:${b.name}`;
    return { kind };
  }
  if (r.type === "queue-operation") {
    const typed = r.operation === "enqueue" && typeof r.content === "string" && r.content.trim() && !r.content.trimStart().startsWith("<");
    return { kind: "queue-operation", carrier: true, person: !!typed };
  }
  if (r.type === "attachment") {
    if (queuedOwnerText(r) !== null) return sub ? { kind: "brief" } : { kind: "user", person: true };
    if (r.attachment?.type === "queued_command" && r.attachment.origin?.kind === "peer") return { kind: "peer" };
    return { kind: "attachment", carrier: true };
  }
  if (r.type !== "user") return { kind: r.type };
  const results = Array.isArray(c) ? c.filter((b) => b && b.type === "tool_result") : [];
  if (results.length) return { kind: `tool_result:${tools.get(results.at(-1).tool_use_id)?.name ?? "unknown"}` };
  if (r.origin?.kind === "task-notification" || textOf(c).trimStart().startsWith("<task-notification>")) return { kind: "notification" };
  if (r.origin?.kind === "peer") return { kind: "peer" };
  if (r.isMeta) return { kind: "meta" };
  if (sub) return { kind: "brief" };
  return humanText(r) !== null ? { kind: "user", person: true } : { kind: "system" };
}

// What a tool's result is, for the context categories: the tool's own result, whatever the text says.
const resultCat = (name) => (name === "Bash" || name === "BashOutput" ? "shell" : READ_TOOLS.has(name) ? "fileReads" : AGENT_TOOLS.has(name) ? "agentReturns"
  : name === "Skill" ? "skill" : "other");
// A task notification is one notice whether it was queued, delivered as a record, or both.
const noticeOf = (text) => (text.trimStart().startsWith("<task-notification>")
  ? `notice\u0000${/<task-id>([^<]*)</.exec(text)?.[1] ?? ""}\u0000${/<status>([^<]*)</.exec(text)?.[1] ?? ""}` : null);
// What a user record's text is: a skill's load is a meta record whose first block opens with LOAD, never a string
// a tool returned; a peer's return and a notification are agents' words; a person's message is the owner's.
function textCat(r, c, body, sub) {
  if (r.isMeta && Array.isArray(c) && c.some((b) => b && b.type === "text" && typeof b.text === "string" && b.text.startsWith(LOAD))) return "skill";
  if (r.origin?.kind === "peer" || r.origin?.kind === "task-notification" || noticeOf(body)) return "agentReturns";
  if (r.isMeta) return "system";
  return (sub ? briefText(r) : humanText(r)) !== null ? "owner" : "system";
}

// A task notification's call (tool-use-id), task (task-id) and time, and a background agent's totals. Read from a
// user record, a queued enqueue or the attachment that carries it: the same notice seen twice ends the same call
// at the earliest time and sets the same totals.
function notification(found, text, ms, sub, line) {
  if (!text.trimStart().startsWith("<task-notification>")) return;
  const tag = (name) => new RegExp(`<${name}>([^<]*)</${name}>`).exec(text)?.[1];
  const result = /<result>([\s\S]*?)<\/result>/.exec(text)?.[1];
  if (!sub && tag("task-id") && result !== undefined) found.agents.push({ agentId: tag("task-id"), returnChars: result.length, returnLines: lineCount(result), delivered: { kind: "note", line, key: sha256(result) } });
  found.notes.push({ tool: tag("tool-use-id") ?? null, task: tag("task-id") ?? null, ms });
  if (!sub && tag("task-id") && /^\d+$/.test(tag("subagent_tokens") ?? ""))
    found.agents.push({ agentId: tag("task-id"), tokens: Number(tag("subagent_tokens")), durationMs: Number(tag("duration_ms")) || undefined, toolUses: Number(tag("tool_uses")) || undefined });
}

// Every turn, usage record, Agent return and Codex launch one transcript holds, in line order, and for the
// process counts every timestamp with its record's kind, every tool call's start and end (a background one's
// end is the notification that reports it done), every tool use and every result's size.
function scan(file, sub) {
  const found = { first: null, turns: [], usage: [], agents: [], launches: [], stamps: [], uses: [], outputs: [], calls: [], results: [], notes: [],
    apiCalls: new Map(), items: [], compacts: [], writes: [], spawns: [], coordMsgs: [], lastText: null, handback: null, runDirs: [] };
  const tools = new Map(), seenNotice = new Set();
  let pendingCompact = false;
  // A size that enters the context, by what it is; a task notice seen twice (queued, then delivered) is one.
  const item = (line, cat, chars, key) => {
    if (key) { if (seenNotice.has(key)) return; seenNotice.add(key); }
    found.items.push({ line, cat, chars });
  };
  for (const [line, r] of records(file)) {
    const ts = typeof r.timestamp === "string" ? r.timestamp : "";
    if (ts && (!found.first || ts < found.first)) found.first = ts;
    const ms = ts ? Date.parse(ts) : NaN;
    const c = r.message?.content;
    if (ts) found.stamps.push({ ms, line, ...kindOf(r, tools, sub) });
    // The harness writes a boundary and then the summary it keeps: one compaction, whichever of the two is seen.
    if (r.type === "system" && r.subtype === "compact_boundary") { found.compacts.push({ line }); pendingCompact = true; continue; }
    // A notification that arrives while the assistant is busy is queued: an enqueue, then an attachment that
    // carries it in, and only sometimes a user record. Each is read; metrics keeps the earliest time per call.
    const owner = sub ? null : queuedOwnerText(r);
    if (owner !== null) { found.turns.push({ line, ts, role: "user", text: owner }); item(line, "owner", owner.length); continue; }
    const queued = r.type === "queue-operation" && r.operation === "enqueue" ? r.content
      : r.type === "attachment" && r.attachment?.type === "queued_command" ? r.attachment.prompt : null;
    if (typeof queued === "string") {
      notification(found, queued, ms, sub, line);
      if (r.type === "attachment") item(line, noticeOf(queued) ? "agentReturns" : "system", queued.length, noticeOf(queued));
      continue;
    }
    if (r.type === "attachment") {
      const a = r.attachment;
      if (a?.type !== "prompt_snapshot") item(line, /^hook_/.test(a?.type ?? "") ? "hook" : "system", JSON.stringify(a ?? {}).length);
      continue;
    }
    if (r.type === "assistant") {
      const mid = r.message?.id;
      let api = null;
      if (typeof mid === "string" && r.message.model !== "<synthetic>") {
        api = found.apiCalls.get(mid);
        if (!api) found.apiCalls.set(mid, api = { first: line, ms, model: null, ctx: 0, cacheWrite: 0, cacheRead: 0, output: 0, input: 0, chars: 0, blocks: new Set() });
        const u = r.message.usage;
        if (u) {
          api.input = u.input_tokens ?? 0; api.cacheWrite = u.cache_creation_input_tokens ?? 0; api.cacheRead = u.cache_read_input_tokens ?? 0; api.output = u.output_tokens ?? 0;
          api.ctx = api.input + api.cacheWrite + api.cacheRead;
        }
        if (typeof r.message.model === "string") api.model = r.message.model;
      }
      if (Array.isArray(c)) for (const b of c) {
        if (b && b.type === "text" && typeof b.text === "string" && api) api.chars += b.text.length;
        if (!b || b.type !== "tool_use") continue;
        if (api && !api.blocks.has(b.id)) { api.blocks.add(b.id); api.chars += JSON.stringify(b.input ?? {}).length; }
        tools.set(b.id, { name: b.name, command: typeof b.input?.command === "string" ? b.input.command : "" });
        found.uses.push({ id: b.id, name: b.name, command: tools.get(b.id).command, line, whole: b.name === "Read" && b.input?.offset == null && b.input?.limit == null });
        found.calls.push({ id: b.id, ms });
        // The card id is the second word of the description, "<Model> <id>: <task>", the form the adapter prescribes.
        if (b.name === "Agent" || b.name === "Task") found.spawns.push({ id: b.id, line, model: typeof b.input?.model === "string" ? b.input.model : null,
          type: typeof b.input?.subagent_type === "string" ? b.input.subagent_type : null,
          cardId: /^\S+\s+([^\s:]+):/.exec(typeof b.input?.description === "string" ? b.input.description : "")?.[1] ?? null,
          fork: b.input?.fork === true || b.input?.subagent_type === "fork", background: b.input?.run_in_background === true });
        if (WRITERS.has(b.name)) {
          const p = b.input?.file_path ?? b.input?.notebook_path;
          if (typeof p === "string") found.writes.push({ id: b.id, line, tool: b.name, sha256: sha256(p), path: p });
        }
        if (b.name === "Bash" && typeof b.input?.command === "string") {
          redirectTargets(b.input.command, r.cwd).forEach((p, k) => found.writes.push({ id: `${b.id}#${k}`, line, tool: "Bash", sha256: sha256(p), path: p }));
          for (const d of cardDirs(b.input.command)) if (!found.runDirs.includes(d)) found.runDirs.push(d);
        }
        if (b.name === "SubagentHandback" && typeof b.input?.message === "string") found.handback = b.input.message;
      }
      const text = textOf(c);
      if (text.trim()) { found.turns.push({ line, ts, role: "assistant", text }); found.lastText = text; }
      if (r.message?.usage && typeof r.message.id === "string") found.usage.push([r.message.id, r.message.usage]);
      continue;
    }
    if (r.type !== "user") continue;
    if (r.isCompactSummary) {
      if (pendingCompact) pendingCompact = false; else found.compacts.push({ line });
      item(line, "summary", textOf(c).length);
    }
    if (sub && r.origin?.kind === "coordinator") found.coordMsgs.push({ line, ms });
    // A hand-back through SubagentHandback reaches the coordinator as a peer message, the report after its frame.
    const hand = !sub && r.origin?.kind === "peer" ? HANDBACK.exec(textOf(c)) : null;
    if (hand) found.agents.push({ agentId: hand[1], handChars: hand[2].length, handLines: lineCount(hand[2]), delivered: { kind: "hand", line, key: `${ts}` } });
    const u = r.toolUseResult;
    if (Array.isArray(c)) for (const b of c) {
      if (!b || b.type !== "tool_result") continue;
      const text = resultText(b);
      item(line, resultCat(tools.get(b.tool_use_id)?.name), text.length);
      if (b.is_error && text.trim()) found.turns.push({ line, ts, role: "tool_error", text });
      const tool = tools.get(b.tool_use_id);
      found.outputs.push({ id: b.tool_use_id, tool: tool?.name ?? "unknown", bytes: Buffer.byteLength(text), lines: lineCount(text), line });
      const background = !!u && typeof u === "object" && (u.isAsync === true || u.status === "async_launched" || typeof u.backgroundTaskId === "string");
      found.results.push({ id: b.tool_use_id, ms, background, task: background ? (u.agentId ?? u.backgroundTaskId ?? null) : null });
      if (tool && LAUNCHERS.has(tool.name) && /REPORT=|threadId|receiptPath/.test(text)) {
        const read = readsFile(tool.command);
        for (const l of launchesIn(text)) if (l.report || !read) found.launches.push({ line, ...l });
      }
    }
    if (u && typeof u === "object" && typeof u.agentId === "string") {
      const block = Array.isArray(c) ? c.find((b) => b && b.type === "tool_result") : null;
      const done = u.status !== "async_launched" && u.isAsync !== true && block;
      found.agents.push({ agentId: u.agentId, tool: block?.tool_use_id, tokens: u.totalTokens, durationMs: u.totalDurationMs, toolUses: u.totalToolUseCount, model: u.resolvedModel,
        returnChars: done ? resultText(block).length : undefined, returnLines: done ? lineCount(resultText(block)) : undefined,
        delivered: done ? { kind: "result", line, key: `${ts}` } : undefined });
    }
    notification(found, textOf(c), ms, sub, line);
    if (!hasResult(c) && !r.isCompactSummary) {
      const body = textOf(c);
      if (body.trim()) item(line, textCat(r, c, body, sub), body.length, noticeOf(body));
    }
    const text = sub ? briefText(r) : humanText(r);
    if (text !== null) found.turns.push({ line, ts, role: "user", text });
  }
  return found;
}

// The process counts of one task (its transcript and forks) or one subagent, a fork's copies counted once:
// a timestamp, tool call, result, notification or API call two files share is the same event, and an API call's
// usage is its last record, since the transcript writes one record per content block and the first can carry a
// partial output count. Each pause
// between records is sorted by what was going on and what ended it: while a tool call or an agent was in
// flight the run was working, however long; a pause a person's input ended is time waiting for the person;
// any other pause is working time up to GAP_MS and a gap over it, named by the kinds before and after it. A
// person's input is their message, or a queue operation or attachment that carries one in within CARRY_MS.
// No text is kept: a repeated command is its sha256 and length.
function metrics(parts) {
  const stamps = new Map(), uses = new Map(), outs = new Map(), calls = new Map();
  const starts = new Map(), ends = new Map(), byTool = new Map(), byTask = new Map();
  const usage = { input: 0, cacheWrite: 0, cacheRead: 0, output: 0 };
  const first = (map, key, value) => { if (key != null && !map.has(key)) map.set(key, value); };
  const earliest = (map, key, ms) => { if (key != null && !(map.get(key) <= ms)) map.set(key, ms); };
  for (const { t, found } of parts) {
    for (const s of found.stamps) if (Number.isFinite(s.ms)) first(stamps, s.ms, { ...s, at: `${t}:${s.line}` });
    for (const u of found.uses) first(uses, u.id, { ...u, at: `${t}:${u.line}` });
    for (const o of found.outputs) first(outs, o.id, { tool: o.tool, bytes: o.bytes, at: `${t}:${o.line}` });
    for (const x of found.calls) if (Number.isFinite(x.ms)) first(starts, x.id, x.ms);
    for (const x of found.results) if (Number.isFinite(x.ms)) first(ends, x.id, x);
    for (const n of found.notes) if (Number.isFinite(n.ms)) { earliest(byTool, n.tool, n.ms); earliest(byTask, n.task, n.ms); }
    for (const [mid, u] of found.usage) calls.set(mid, u);
  }
  for (const u of calls.values()) {
    usage.input += u.input_tokens ?? 0; usage.cacheWrite += u.cache_creation_input_tokens ?? 0;
    usage.cacheRead += u.cache_read_input_tokens ?? 0; usage.output += u.output_tokens ?? 0;
  }
  const flights = [];
  for (const [id, start] of starts) {
    const r = ends.get(id);
    if (!r) continue;
    const end = r.background ? (byTool.get(id) ?? byTask.get(r.task) ?? r.ms) : r.ms;
    if (end > start) flights.push([start, end]);
  }
  flights.sort((a, b) => a[0] - b[0]);
  const busy = [];
  for (const f of flights) if (busy.length && f[0] <= busy.at(-1)[1]) busy.at(-1)[1] = Math.max(busy.at(-1)[1], f[1]); else busy.push([...f]);
  const line = [...stamps.values()].sort((a, b) => a.ms - b.ms);
  for (let i = line.length - 1, next = null; i >= 0; i--) {
    const s = line[i];
    if (s.carrier) s.person = s.person || (!!next && next.person && next.ms - s.ms <= CARRY_MS);
    else next = s;
  }
  let activeMs = 0, userMs = 0, p = 0;
  const gaps = [];
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1].ms, b = line[i].ms, d = b - a;
    while (p < busy.length && busy[p][1] < b) p++;
    if (p < busy.length && busy[p][0] <= a) activeMs += d;
    else if (line[i].person) userMs += d;
    else if (d <= GAP_MS) activeMs += d;
    else gaps.push({ ms: d, after: line[i - 1].kind, before: line[i].kind, at: line[i - 1].at });
  }
  const tools = {}, commands = new Map();
  let returnCalls = 0;
  for (const u of uses.values()) {
    tools[u.name] = (tools[u.name] ?? 0) + 1;
    if (u.name === "Bash" && isReturnCall(u.command)) returnCalls++;
    if (u.name !== "Bash" || !u.command.trim()) continue;
    const h = sha256(u.command);
    const x = commands.get(h) ?? { sha256: h, chars: u.command.length, count: 0, at: [] };
    x.count++;
    if (x.at.length < REPEAT_ADDRESSES) x.at.push(u.at);
    commands.set(h, x);
  }
  return {
    apiCalls: calls.size, usage: calls.size ? usage : null, wallMs: line.length ? line.at(-1).ms - line[0].ms : 0, activeMs, userMs,
    gapCount: gaps.length, gaps: gaps.sort((a, b) => b.ms - a.ms).slice(0, TOP),
    tools: Object.fromEntries(Object.entries(tools).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]))), returnCalls,
    repeats: [...commands.values()].filter((x) => x.count > 1).sort((a, b) => b.count - a.count || cmpStr(a.at[0], b.at[0])),
    outputs: [...outs.values()].sort((a, b) => b.bytes - a.bytes || cmpStr(a.at, b.at)).slice(0, TOP),
  };
}

// The coordinator's context, from one transcript (a task's main file: a fork's copy of it is not read again).
// Each call's context is measured (input, cache read and cache write tokens). What entered the context is sized
// by category, in tokens estimated from characters, and counted in token-calls: its tokens times the calls that
// carried it, which are the calls after it up to the next compaction, since a compaction replaces what came
// before it. A compaction is a boundary record, or a summary the harness wrote without one, counted once.
function contextOf(found) {
  const calls = [...found.apiCalls.values()].sort((a, b) => a.first - b.first);
  if (!calls.length) return null;
  const bounds = found.compacts.map((x) => x.line).sort((a, b) => a - b);
  const segOf = (line) => bounds.filter((b) => b < line).length;
  const seg = calls.map((c) => segOf(c.first));
  const segEnd = new Map();
  seg.forEach((g, j) => segEnd.set(g, j + 1));
  const rows = calls.map((c) => [c.ctx, 0, 0]);
  const categories = {};
  const add = (cat, chars, after, g) => {
    const tokens = Math.round(chars / CHARS_PER_TOKEN), carried = Math.max(0, (segEnd.get(g) ?? 0) - after);
    const x = categories[cat] ??= { items: 0, chars: 0, tokens: 0, tokenCalls: 0, largest: 0 };
    x.items++; x.chars += chars; x.tokens += tokens; x.tokenCalls += tokens * carried; x.largest = Math.max(x.largest, tokens);
    if (after < rows.length) { rows[after][1] += tokens; rows[after][2] += tokens * carried; }
  };
  for (const it of found.items) add(it.cat, it.chars, calls.filter((c) => c.first < it.line).length, segOf(it.line));
  calls.forEach((c, k) => add("coordinator", c.chars, k + 1, seg[k]));
  const tokensByModel = {};
  for (const c of calls) if (c.model) tokensByModel[c.model] = (tokensByModel[c.model] ?? 0) + c.input + c.cacheWrite + c.cacheRead + c.output;
  return {
    calls: calls.length, first: calls[0].ctx, max: Math.max(...calls.map((c) => c.ctx)), final: calls.at(-1).ctx, compactions: found.compacts.length,
    charsPerToken: CHARS_PER_TOKEN, series: rows, categories: Object.fromEntries(Object.entries(categories).sort((a, b) => b[1].tokenCalls - a[1].tokenCalls || cmpStr(a[0], b[0]))), tokensByModel,
  };
}

// What the coordinator did that its contract keeps small, over a task's transcript and forks (a copy counted once):
// writes outside the run directories used, shell outputs over BASH_LINES lines, whole-file reads and check runs.
function contractOf(parts, extraRunDirs = []) {
  const uses = new Map(), outs = new Map(), writes = new Map();
  for (const { t, found } of parts) {
    for (const u of found.uses) if (!uses.has(u.id)) uses.set(u.id, { ...u, at: `${t}:${u.line}` });
    for (const o of found.outputs) if (!outs.has(o.id)) outs.set(o.id, { ...o, at: `${t}:${o.line}` });
    for (const w of found.writes) if (!writes.has(w.id)) writes.set(w.id, { ...w, at: `${t}:${w.line}` });
  }
  const list = (xs) => ({ count: xs.length, at: xs.slice(0, TOP).map((x) => x.at) });
  const runDirs = [...new Set([...parts.flatMap(({ found }) => found.runDirs), ...extraRunDirs])];
  const inRun = (p) => runDirs.some((d) => inside(p, d));
  const long = [...outs.values()].filter((o) => (o.tool === "Bash" || o.tool === "BashOutput") && o.lines > BASH_LINES);
  return {
    // Against the run directories the coordinator named with --card; with none named, unavailable, not zero.
    outsideWrites: runDirs.length ? list([...writes.values()].filter((w) => !inRun(w.path))) : { count: null, at: [], unavailable: true },
    longOutputs: { ...list(long), max: long.reduce((n, o) => Math.max(n, o.lines), 0) },
    wholeReads: list([...uses.values()].filter((u) => u.whole)),
    checkRuns: list([...uses.values()].filter((u) => u.name === "Bash" && isCheck(u.command))),
  };
}

// The coordinator's turns to the owner (a task's main transcript): those that ask for an approval, and those that name
// or paste the card outside the three moments the page lists: shown in full once for approval, as changed rows when
// the owner must approve a change, and when asked. The first message that names the card, one that asks for approval
// and one that answers an owner's message naming the card are those moments; any other is counted.
function ownerOf(found, id) {
  const asked = found.uses.filter((u) => u.name === "AskUserQuestion").map((u) => ({ line: u.line }));
  const turns = found.turns.filter((x) => x.role === "user" || x.role === "assistant").sort((a, b) => a.line - b.line);
  const approvals = [...asked], extra = [];
  let shown = false, asking = false;
  turns.forEach((x, k) => {
    if (x.role !== "assistant") { asking = /\bcard\b|карт/i.test(x.text); return; }
    const ask = asksApproval(x.text);
    if (ask) approvals.push({ line: x.line });
    if (namesCard(x.text) && !(shown === false || ask || (asking && turns[k - 1]?.role === "user"))) extra.push({ line: x.line });
    if (namesCard(x.text)) shown = true;
    asking = false;
  });
  const list = (xs) => ({ count: xs.length, at: xs.slice(0, TOP).map((x) => `${id}:${x.line}`) });
  return { approvalAsks: list(approvals.sort((a, b) => a.line - b.line)), cardOutside: list(extra) };
}

// The paths a transcript wrote, as the hash of each (never the path), for the one written by several agents.
function writesOf(parts) {
  const seenWrite = new Set(), out = [];
  for (const { t, found } of parts) for (const w of found.writes) if (!seenWrite.has(w.id)) { seenWrite.add(w.id); out.push({ sha256: w.sha256, at: `${t}:${w.line}`, tool: w.tool }); }
  return out;
}

// Each message sent to a subagent after its brief: the pause since its last record, and what the call that took
// it up started with (its context, what it wrote to the cache, what it read from it), then the calls up to the next.
function continuationsOf(found, t) {
  const calls = [...found.apiCalls.values()].sort((a, b) => a.first - b.first);
  const msgs = [...found.coordMsgs].sort((a, b) => a.line - b.line);
  return msgs.map((m, k) => {
    const before = found.stamps.filter((x) => x.line < m.line && Number.isFinite(x.ms)).at(-1);
    const next = msgs[k + 1]?.line ?? Infinity;
    const mine = calls.filter((c) => c.first > m.line && c.first < next);
    return { at: `${t}:${m.line}`, pauseMs: before && Number.isFinite(m.ms) ? m.ms - before.ms : null,
      startContext: mine[0]?.ctx ?? null, cacheWrite: mine[0]?.cacheWrite ?? null, cacheRead: mine[0]?.cacheRead ?? null, calls: mine.length };
  });
}

// threadId -> rollout files under the Codex sessions directory, walked once and only when a launch needs it.
function rolloutIndex(dir) {
  let index = null;
  return () => {
    if (index) return index;
    index = new Map();
    const walk = (d) => {
      let entries;
      try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
      for (const e of entries) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) { walk(p); continue; }
        const m = ROLLOUT.exec(e.name);
        if (m) { if (!index.has(m[1])) index.set(m[1], []); index.get(m[1]).push(p); }
      }
    };
    walk(dir);
    for (const v of index.values()) v.sort();
    return index;
  };
}

// One launch seen twice (a fork's copy, a status line printed again) is one run; a thread seen before its
// REPORT= line is the reported run. Each run is numbered in its task (T3.c1) and carries its report's model,
// effort, tokens, timing, exit and command counts, as the entrust driver writes them, null where there is none.
function resolveRuns(launches, rollouts, task) {
  const runs = new Map();
  for (const l of launches) {
    const key = l.report ? `report\u0000${l.report}` : l.threadId ? `thread\u0000${l.threadId}` : `receipt\u0000${l.receipt}`;
    const r = runs.get(key);
    if (!r) runs.set(key, { at: l.at, report: l.report, threadId: l.threadId, receipt: l.receipt, reportFound: false });
    else { r.threadId ??= l.threadId; r.receipt ??= l.receipt; }
  }
  const all = [...runs.values()];
  for (const r of all) {
    if (!r.report) continue;
    const rep = readJson(r.report);
    r.reportFound = rep !== null;
    r.rep = rep ?? {};
    if (rep && typeof rep.threadId === "string") r.threadId = rep.threadId;
  }
  const reported = new Set(all.filter((r) => r.report && r.threadId).map((r) => r.threadId));
  const num = (v) => (typeof v === "number" ? v : null), str = (v) => (typeof v === "string" ? v : null);
  return all.filter((r) => r.report || !reported.has(r.threadId)).map((r, k) => {
    const rep = r.rep ?? {};
    return {
      id: `${task}.c${k + 1}`, at: r.at, report: r.report, reportFound: r.reportFound, threadId: r.threadId, receipt: r.receipt,
      rollout: (r.threadId && rollouts().get(r.threadId)?.[0]) || (r.receipt && isFile(r.receipt) ? r.receipt : null),
      // The effort the turn ran at: the driver's reasoningEffort, since the requested effort is null when the
      // thread inherited its config (driver.mjs, where the report is written).
      model: str(rep.model), effort: str(rep.reasoningEffort) ?? str(rep.effort),
      tokens: num(rep.tokenUsage?.total?.totalTokens), inputTokens: num(rep.tokenUsage?.total?.inputTokens), cached: num(rep.tokenUsage?.total?.cachedInputTokens),
      wallMs: num(rep.timing?.wallMs), commandMs: num(rep.timing?.commandMs), modelMs: num(rep.timing?.modelMs),
      exitCode: num(rep.exitCode), turnStatus: str(rep.turnStatus),
      commandsSucceeded: num(rep.commandsSucceeded), commandsFailed: num(rep.commandsFailed), commandsDeclined: num(rep.commandsDeclined),
    };
  });
}

// One task: its main transcript, its forks and every subagent under them, as an index entry and turns.
function gather(files, id, rollouts, extraRunDirs = []) {
  const [main, ...forks] = files;
  const entry = {
    id, session: main.session, path: main.file, cwd: main.cwd,
    first: main.first, last: files.map((s) => s.last).filter(Boolean).sort().at(-1) ?? null,
    self: files.some((s) => s.self),
    forks: forks.map((s, k) => ({ id: `${id}.f${k + 1}`, session: s.session, path: s.file })),
    humanMessages: 0, turns: 0, chars: 0,
    tokens: { input: 0, cacheWrite: 0, cacheRead: 0, output: 0 },
    loads: [], refusals: [], subagents: [], codex: [],
  };
  const turns = [], seen = new Set(), agents = new Map(), launches = [], coordinator = [], spawns = new Map(), returns = new Map();
  const once = (key) => {
    const k = sha256(key);
    return seen.has(k) ? false : (seen.add(k), true);
  };
  const turn = (t, x) => {
    if (!once(`turn\u0000${x.role}\u0000${x.ts}\u0000${x.text}`)) return;
    turns.push({ t, line: x.line, role: x.role, text: x.text });
    entry.turns++; entry.chars += x.text.length;
    if (x.role === "user" && !t.includes(".s")) entry.humanMessages++;
  };
  files.forEach((s, k) => {
    const t = k === 0 ? id : entry.forks[k - 1].id;
    for (const l of s.loads) if (once(`load\u0000${l.ts}\u0000${l.plugin}\u0000${l.version}\u0000${l.skill}`))
      entry.loads.push({ at: `${t}:${l.line}`, plugin: l.plugin, version: l.version, source: l.source, skill: l.skill });
    for (const x of s.refusals) if (once(`refusal\u0000${x.ts}\u0000${x.skill}`))
      entry.refusals.push({ at: `${t}:${x.line}`, skill: x.skill, plugin: x.plugin });
    const found = scan(s.file, false);
    coordinator.push({ t, found });
    for (const x of found.spawns) if (!spawns.has(x.id)) spawns.set(x.id, { ...x, at: `${t}:${x.line}` });
    for (const x of found.turns) turn(t, x);
    for (const { delivered, ...a } of found.agents) {
      const known = agents.get(a.agentId) ?? {};
      for (const [k, v] of Object.entries(a)) if (v !== undefined && v !== null) known[k] = v;
      agents.set(a.agentId, known);
      // Each delivered hand-back once, at its own event; a fork's copy of it, or a notice seen twice, is the same one.
      if (!delivered || !once(`return\u0000${a.agentId}\u0000${delivered.kind}\u0000${delivered.key}`)) continue;
      const chars = a.handChars ?? a.returnChars, lines = a.handLines ?? a.returnLines;
      if (!returns.has(a.agentId)) returns.set(a.agentId, []);
      returns.get(a.agentId).push({ at: `${t}:${delivered.line}`, chars, lines });
    }
    for (const l of found.launches) launches.push({ ...l, at: `${t}:${l.line}` });
  });
  const { usage, ...counts } = metrics(coordinator);
  Object.assign(entry, counts);
  if (usage) entry.tokens = usage;
  entry.context = contextOf(coordinator[0].found);
  entry.contract = contractOf(coordinator, extraRunDirs);
  entry.writes = writesOf(coordinator);
  entry.owner = ownerOf(coordinator[0].found, id);
  coordinator.length = 0;
  const subs = [], agentIds = new Set();
  for (const s of files) {
    const d = path.join(path.dirname(s.file), s.session, "subagents");
    let names = [];
    try { names = fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isFile() && /^agent-.+\.jsonl$/.test(e.name)).map((e) => e.name).sort(); } catch {}
    for (const n of names) {
      const agentId = n.slice("agent-".length, -".jsonl".length);
      if (agentIds.has(agentId)) continue;
      agentIds.add(agentId);
      subs.push({ file: path.join(d, n), agentId, found: scan(path.join(d, n), true) });
    }
  }
  subs.sort((a, b) => cmpStr(a.found.first ?? "", b.found.first ?? "") || cmpStr(a.file, b.file));
  subs.forEach((x, k) => {
    const t = `${id}.s${k + 1}`;
    const meta = readJson(x.file.replace(/\.jsonl$/, ".meta.json")) ?? {};
    const ret = agents.get(x.agentId);
    const spawn = spawns.get(meta.toolUseId) ?? spawns.get(ret?.tool) ?? null;
    const calls = [...x.found.apiCalls.values()].sort((a, b) => a.first - b.first);
    const served = calls.filter((c) => c.model).at(-1)?.model ?? ret?.model ?? null;
    const own = x.found.handback ?? x.found.lastText;
    if (spawn) spawn.transcript = t;
    const delivered = returns.get(x.agentId) ?? [];
    entry.subagents.push({
      id: t, path: x.file, agentId: x.agentId, type: meta.agentType ?? null, description: meta.description ?? null,
      tokens: ret?.tokens ?? null, durationMs: ret?.durationMs ?? null, toolUses: ret?.toolUses ?? null, model: ret?.model ?? null,
      launchedAt: spawn?.at ?? null, requestedModel: spawn?.model ?? null, servedModel: served, tier: tierOf(served ?? spawn?.model),
      fork: !!spawn?.fork || meta.agentType === "fork",
      returns: delivered,
      returnChars: delivered.at(-1)?.chars ?? ret?.handChars ?? ret?.returnChars ?? (own ? own.length : null),
      returnLines: delivered.at(-1)?.lines ?? ret?.handLines ?? ret?.returnLines ?? (own ? lineCount(own) : null),
      startContext: calls[0]?.ctx ?? null, continuations: continuationsOf(x.found, t), writes: writesOf([{ t, found: x.found }]),
      ...metrics([{ t, found: x.found }]),
    });
    for (const y of x.found.turns) turn(t, y);
    for (const l of x.found.launches) launches.push({ ...l, at: `${t}:${l.line}` });
  });
  entry.spawns = [...spawns.values()].map(({ at, model, type, cardId, fork, background, transcript }) =>
    ({ at, requestedModel: model, type, cardId, fork, background, transcript: transcript ?? null }));
  entry.codex = resolveRuns(launches, rollouts, id);
  return { entry, turns };
}

// Every --version value as one test of a load's version: X.Y.Z, X.Y.Z..X.Y.Z, or unknown for a load whose
// path carries none (a checkout); a load matches when any of them does.
function versionTest(values) {
  if (!values.length) return null;
  const tests = values.map((v) => {
    if (v === "unknown") return (x) => x === "unknown";
    const [a, b = a, ...rest] = v.split("..");
    if (rest.length || !SEMVER.test(a) || !SEMVER.test(b)) fail(EXIT.USAGE, `--version is <v>, <v>..<v> or unknown, each <v> X.Y.Z: ${v}`);
    const lo = a.split(".").map(Number), hi = b.split(".").map(Number);
    if (cmpVersion(lo, hi) > 0) fail(EXIT.USAGE, `--version runs backwards: ${v}`);
    return (x) => SEMVER.test(x) && cmpVersion(x.split(".").map(Number), lo) >= 0 && cmpVersion(x.split(".").map(Number), hi) <= 0;
  });
  return (x) => tests.some((t) => t(x));
}
const cmpVersion = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const isDay = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;

function corpus(opt, state) {
  if (!opt.slug || !NAME.test(opt.slug)) fail(EXIT.USAGE, "--slug <slug> is required: lower-case letters, digits and hyphens");
  if (opt.plugin !== undefined && !PLUGINS.includes(opt.plugin)) fail(EXIT.USAGE, `--plugin is one of ${PLUGINS.join(", ")}: ${opt.plugin}`);
  const versions = versionTest(opt.version);
  for (const k of ["since", "until"]) if (opt[k] !== undefined && !isDay(opt[k])) fail(EXIT.USAGE, `--${k} is not a YYYY-MM-DD date: ${opt[k]}`);
  if (opt.since && opt.until && opt.since > opt.until) fail(EXIT.USAGE, `--since ${opt.since} is after --until ${opt.until}`);
  const projects = opt.project.map((p) => path.resolve(p));
  const r = root(state);
  const dir = path.join(r, `${new Date().toISOString().slice(0, 10)}-${opt.slug}`);
  if (fs.existsSync(dir)) fail(EXIT.REFUSED, `the run already exists; a narrower scope is a new --slug: ${dir}`);
  const home = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude"), "projects");
  let st;
  try { st = fs.statSync(home); } catch { fail(EXIT.USAGE, `no transcripts directory: ${home}`); }
  if (!st.isDirectory()) fail(EXIT.USAGE, `the transcripts directory is not a directory: ${home}`);

  const all = transcripts(home).map((file, index) => ({ index, ...survey(file) }));
  const named = new Set(opt.session);
  const unknown = [...named].filter((id) => !all.some((s) => s.session === id));
  if (unknown.length) fail(EXIT.USAGE, `--session names no transcript under ${home}: ${unknown.join(", ")}`);

  // Forks: two transcripts holding the same human message at the same time are one conversation.
  const up = all.map((s) => s.index);
  const find = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  const firstSeen = new Map();
  for (const s of all) for (const h of s.humans) {
    const k = sha256(`${h.ts}\u0000${h.text}`);
    if (firstSeen.has(k)) up[find(s.index)] = find(firstSeen.get(k)); else firstSeen.set(k, s.index);
  }
  const tasksWhere = (pred) => new Set(all.filter(pred).map((s) => find(s.index))).size;
  const plugins = Object.fromEntries(PLUGINS.map((p) => [p, tasksWhere((s) => !s.self && s.loads.some((l) => l.plugin === p))]));
  const humanSessions = tasksWhere((s) => !s.self && s.humans.length > 0);
  const selfRuns = tasksWhere((s) => s.self);
  const oldest = all.map((s) => s.first).filter(Boolean).sort()[0]?.slice(0, 10) ?? "none";

  // --session is the whole scope: a named session is taken as named, past every other option. Without it, the
  // sessions that loaded the plugin (or, with --all-sessions, any with a human message), this skill's runs
  // left out, narrowed by each option given. checkout= counts the checkout-loaded tasks every option but
  // --version keeps, less those a cache load in the --version range keeps already.
  const ofPlugin = (l) => !opt.plugin || l.plugin === opt.plugin;
  const inScope = (s, byVersion) => {
    if (named.size) return named.has(s.session);
    if (s.self) return false;
    if (opt["all-sessions"] ? !s.humans.length : !s.loads.some(ofPlugin)) return false;
    if (byVersion && versions && !s.loads.some((l) => ofPlugin(l) && versions(l.version))) return false;
    if (opt.since && !(s.last && s.last.slice(0, 10) >= opt.since)) return false;
    if (opt.until && !(s.first && s.first.slice(0, 10) <= opt.until)) return false;
    return !projects.length || projects.some((p) => s.cwd === p || (s.cwd ?? "").startsWith(p + path.sep));
  };
  const picked = all.filter((s) => inScope(s, true));
  const cacheKept = new Set(picked.filter((s) => versions && s.loads.some((l) => ofPlugin(l) && l.source === "cache" && versions(l.version))).map((s) => find(s.index)));
  const checkout = new Set(all.filter((s) => inScope(s, false) && s.loads.some((l) => ofPlugin(l) && l.source === "checkout"))
    .map((s) => find(s.index)).filter((k) => !cacheKept.has(k))).size;
  const groups = new Map();
  for (const s of picked) { const k = find(s.index); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(s); }
  // A fork copies its original's first turns with their times; when the first times tie, the older file leads.
  const order = (a, b) => cmpStr(a.first ?? "", b.first ?? "") || a.born - b.born || cmpStr(a.file, b.file);
  const tasks = [...groups.values()].map((g) => g.sort(order)).sort((a, b) => order(a[0], b[0]));

  const rollouts = rolloutIndex(path.join(process.env.CODEX_HOME || path.join(os.homedir(), ".codex"), "sessions"));
  const sessions = [], turns = [];
  tasks.forEach((files, k) => {
    const g = gather(files, `T${k + 1}`, rollouts);
    sessions.push(g.entry);
    for (const t of g.turns) turns.push(t);
  });

  const loaded = tasks.filter((f) => f.some((s) => s.loads.some(ofPlugin))).length;
  const bySource = (src) => tasks.filter((f) => f.some((s) => s.loads.some((l) => ofPlugin(l) && l.source === src))).length;
  const refusals = sessions.reduce((n, e) => n + e.refusals.filter(ofPlugin).length, 0);
  const runs = sessions.flatMap((e) => e.codex);
  const projectCounts = new Map();
  for (const e of sessions) projectCounts.set(e.cwd ?? "unknown", (projectCounts.get(e.cwd ?? "unknown") ?? 0) + 1);
  const firsts = sessions.map((e) => e.first).filter(Boolean).sort(), lasts = sessions.map((e) => e.last).filter(Boolean).sort();
  const chars = turns.reduce((n, t) => n + t.text.length, 0);

  const index = {
    format: FORMAT,
    created: new Date().toISOString(),
    transcripts: home,
    scope: { plugin: opt.plugin ?? null, versions: opt.version, since: opt.since ?? null, until: opt.until ?? null,
             projects, sessions: [...named], allSessions: !!opt["all-sessions"] },
    beforeScope: { plugins, humanSessions, selfRuns, oldest },
    selfRuns: all.filter((s) => s.self).map((s) => ({ session: s.session, path: s.file, cwd: s.cwd, first: s.first, last: s.last })),
    sessions,
  };
  makeDir(r);
  try { fs.mkdirSync(dir, { mode: 0o700 }); }
  catch (e) { fail(e.code === "EEXIST" ? EXIT.REFUSED : EXIT.FAILED, `cannot make the run: ${dir}: ${e.message}`); }
  makeDir(path.join(dir, "corpus"));
  place(path.join(dir, "corpus", "index.json"), `${JSON.stringify(index, null, 2)}\n`);
  placeLines(path.join(dir, "corpus", "turns.jsonl"), (function* () { for (const t of turns) yield JSON.stringify(t); })());

  // The per-project lines first and RUN= last: a runner's tail keeps the end.
  say([
    ...[...projectCounts].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])).map(([cwd, n]) => `PROJECT=${cwd} sessions=${n}`),
    `PLUGINS=${PLUGINS.map((p) => `${p}:${plugins[p]}`).join(" ")}`,
    `HUMAN_SESSIONS=${humanSessions}`,
    `PROJECTS=${projectCounts.size}`,
    `SESSIONS=${tasks.length} loaded=${loaded} cache=${bySource("cache")} checkout=${checkout} refusals=${refusals}`,
    `RANGE=${firsts.length ? `${firsts[0].slice(0, 10)}..${lasts.at(-1).slice(0, 10)}` : "none"}`,
    `OLDEST=${oldest}`,
    `SELF_RUNS=${selfRuns}`,
    `SUBAGENTS=${sessions.reduce((n, e) => n + e.subagents.length, 0)}`,
    `CODEX_RUNS=${runs.length} reports=${runs.filter((x) => x.reportFound).length} rollouts=${runs.filter((x) => x.rollout).length}`,
    `CHARS=${chars} MESSAGES=${turns.length}`,
    `RUN=${dir}`,
  ]);
}

function readTurns(dir) {
  const file = path.join(dir, "corpus", "turns.jsonl");
  let raw;
  try { raw = fs.readFileSync(file, "utf8"); } catch { fail(EXIT.USAGE, `the run has no corpus/turns.jsonl: ${dir}`); }
  return raw.split("\n").filter(Boolean).map((l, i) => {
    try { return JSON.parse(l); } catch { fail(EXIT.USAGE, `corpus/turns.jsonl line ${i + 1} does not parse`); }
  });
}

function tokenize(s) {
  const text = s.normalize("NFKC");
  return { text, words: [...text.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => ({ w: m[0].toLowerCase(), s: m.index, e: m.index + m[0].length })) };
}

function lcs(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  let i = 0, j = 0, first = -1, last = -1;
  while (i < m && j < n) {
    if (a[i] === b[j]) { if (first < 0) first = j; last = j; i++; j++; }
    else if (d[i + 1][j] >= d[i][j + 1]) i++;
    else j++;
  }
  return { n: d[0][0], first, last };
}

// The window of a turn, a quarter longer than the quote, that holds most of the quote's words.
function bestWindow(q, tw) {
  const w = Math.min(tw.length, Math.ceil(q.length * 1.25));
  const want = new Map();
  for (const x of q) want.set(x, (want.get(x) ?? 0) + 1);
  const have = new Map();
  let o = 0, best = -1, at = 0;
  for (let i = 0; i < tw.length; i++) {
    const x = tw[i].w, h = (have.get(x) ?? 0) + 1;
    have.set(x, h); if (h <= (want.get(x) ?? 0)) o++;
    if (i >= w) { const y = tw[i - w].w, hy = have.get(y); have.set(y, hy - 1); if (hy <= (want.get(y) ?? 0)) o--; }
    if (i >= w - 1 && o > best) { best = o; at = i - w + 1; }
  }
  return tw.slice(at, at + w);
}

// Near: the turn whose best window holds, in order, the largest share of the quote's words, when that share
// is at least NEAR; the words are compared after Unicode normalisation and lower-casing, punctuation aside.
function nearFinder(turns) {
  let index = null;
  const tokens = new Map();
  const tokensOf = (i) => { if (!tokens.has(i)) tokens.set(i, tokenize(turns[i].text)); return tokens.get(i); };
  return (quote, allow = null) => {
    const q = tokenize(quote).words.slice(0, NEAR_WORDS).map((x) => x.w);
    if (!q.length) return null;
    if (!index) {
      index = new Map();
      turns.forEach((t, i) => {
        for (const x of new Set(tokenize(t.text).words.map((y) => y.w))) { let l = index.get(x); if (!l) index.set(x, l = []); l.push(i); }
      });
    }
    const distinct = [...new Set(q)];
    const hits = new Map();
    for (const x of distinct) for (const i of index.get(x) ?? []) if (!allow || allow(turns[i], i)) hits.set(i, (hits.get(i) ?? 0) + 1);
    const need = Math.max(Math.min(2, distinct.length), Math.ceil(distinct.length * NEAR));
    const candidates = [...hits].filter(([, n]) => n >= need).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, NEAR_CANDIDATES);
    let best = null;
    for (const [i] of candidates) {
      const tk = tokensOf(i);
      const win = bestWindow(q, tk.words);
      const m = lcs(q, win.map((x) => x.w));
      const score = m.n / q.length;
      if (m.n && (!best || score > best.score)) best = { turn: i, score, match: tk.text.slice(win[m.first].s, win[m.last].e) };
    }
    return best && best.score >= NEAR ? { ...best, score: Math.round(best.score * 100) / 100 } : null;
  };
}

const transcriptKind = (t) => /\.s\d+$/.test(t) ? "subagent" : /\.f\d+$/.test(t) ? "fork" : "main";
const roleMatches = (want, turn) => want === "owner"
  ? turn.role === "user" && transcriptKind(turn.t) !== "subagent"
  : turn.role === want;

function quotes(opt, state) {
  const dir = runDir(opt, state);
  const episodes = [];
  readSource(opt.episodes, "--episodes <jsonl>").toString("utf8").split("\n").forEach((l, i) => {
    if (!l.trim()) return;
    let e;
    try { e = JSON.parse(l); } catch { fail(EXIT.USAGE, `--episodes line ${i + 1} is not JSON`); }
    if (!e || typeof e !== "object" || Array.isArray(e) || typeof e.quote !== "string" || !e.quote.trim()) fail(EXIT.USAGE, `--episodes line ${i + 1} has no "quote" string`);
    if (e.id !== undefined && typeof e.id !== "string" && typeof e.id !== "number") fail(EXIT.USAGE, `--episodes line ${i + 1}: "id" is a string or a number`);
    if (e.at !== undefined && (typeof e.at !== "string" || !e.at.trim())) fail(EXIT.USAGE, `--episodes line ${i + 1}: "at" must be a non-empty string`);
    if (e.role !== undefined && (typeof e.role !== "string" || !e.role.trim())) fail(EXIT.USAGE, `--episodes line ${i + 1}: "role" must be a non-empty string`);
    episodes.push(e);
  });
  if (!episodes.length) fail(EXIT.USAGE, "--episodes holds no episode");
  const dst = path.join(dir, "ledger", `quotes-${path.parse(opt.episodes).name}.json`);
  if (fs.existsSync(dst)) fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
  const turns = readTurns(dir);
  const collapse = (s) => s.replace(/\s+/g, " ").trim();
  const flat = turns.map((t) => collapse(t.text));
  const near = nearFinder(turns);
  const counts = { exact: 0, near: 0, missing: 0, mismatch: 0 };
  const results = episodes.map((e) => {
    const q = collapse(e.quote);
    const findIn = (allow) => {
      const i = flat.findIndex((t, idx) => (!allow || allow(turns[idx], idx)) && t.includes(q));
      if (i >= 0) return { text_verdict: "exact", turn: turns[i] };
      const n = near(e.quote, allow);
      return n ? { text_verdict: "near", turn: turns[n.turn], match: n.match, score: n.score } : null;
    };
    const wantAt = e.at?.trim() || null;
    const wantRole = e.role?.trim() || null;
    let hit = null;
    if (wantAt) {
      hit = findIn((t) => addr(t) === wantAt)
        ?? (wantRole ? findIn((t) => roleMatches(wantRole, t)) : null)
        ?? findIn(null);
    } else if (wantRole) {
      hit = findIn((t) => roleMatches(wantRole, t)) ?? findIn(null);
    } else {
      hit = findIn(null);
    }
    let v;
    if (!hit) {
      v = { verdict: "missing" };
    } else {
      const turn = hit.turn, at = addr(turn), kind = transcriptKind(turn.t);
      const mismatch = [];
      if (wantAt && at !== wantAt) mismatch.push("at");
      if (wantRole && !roleMatches(wantRole, turn)) mismatch.push("role");
      const extra = hit.match !== undefined ? { match: hit.match, score: hit.score } : {};
      if (mismatch.length) {
        v = {
          verdict: "mismatch",
          text_verdict: hit.text_verdict,
          mismatch,
          ...(wantAt && at !== wantAt ? { expected_at: wantAt } : {}),
          ...(wantRole && !roleMatches(wantRole, turn) ? { expected_role: wantRole } : {}),
          at,
          role: turn.role,
          transcript_kind: kind,
          ...extra,
        };
      } else {
        v = { verdict: hit.text_verdict, at, role: turn.role, transcript_kind: kind, ...extra };
      }
    }
    counts[v.verdict]++;
    return { ...e, ...v };
  });
  makeDir(path.dirname(dst));
  place(dst, `${JSON.stringify({ episodes: path.basename(opt.episodes), results }, null, 2)}\n`);
  say([`QUOTES=${results.length} EXACT=${counts.exact} NEAR=${counts.near} MISSING=${counts.missing}${counts.mismatch ? ` MISMATCH=${counts.mismatch}` : ""}`]);
}

// Where a run's time and tokens went, from the counts corpus recorded: no transcript text, no path and no
// thread id, since a report may cite measures/. Every token count is summed over API calls: the coordinator's
// from its tasks' usage, a subagent's from its own transcript's usage (the Agent tool's totalTokens counts only
// its last call's context), a Codex run's from its report.
function processRun(opt, state) {
  const dir = runDir(opt, state);
  const indexFile = path.join(dir, "corpus", "index.json");
  if (!isFile(indexFile)) fail(EXIT.REFUSED, `the run has no corpus yet: run corpus first: ${dir}`);
  const idx = readJson(indexFile);
  if (!idx || !Array.isArray(idx.sessions)) fail(EXIT.USAGE, `corpus/index.json does not parse: ${indexFile}`);
  const dst = path.join(dir, "measures", "process.json");
  if (fs.existsSync(dst)) fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
  const { out, lines } = processIndex(idx, opt);
  makeDir(path.dirname(dst));
  place(dst, `${JSON.stringify(out, null, 2)}\n`);
  say([...lines, "FILE=measures/process.json"]);
}

// The counters of an index (a corpus's, or the one task measure builds in memory): the json written and the summary
// lines. A field the index lacks (an older corpus) is unavailable, never zero.
function processIndex(idx, opt) {
  const format = Number.isInteger(idx.format) ? idx.format : 1, old = format < FORMAT;
  const lacks = (k) => idx.sessions.some((e) => e[k] === undefined);
  const sum = (xs) => xs.reduce((n, x) => n + (typeof x === "number" ? x : 0), 0);
  // Names from the user's environment stay in index.json: an MCP tool is written as mcp, an agent type that is
  // neither Claude Code's nor a reported plugin's as custom.
  const tool = (n) => (typeof n === "string" && n.startsWith("mcp__") ? "mcp" : n);
  const kind = (k) => (typeof k === "string" ? k.replace(/:mcp__.*$/, ":mcp") : k);
  const type = (t) => (t == null || BUILT_IN_AGENTS.has(t) || PLUGINS.some((p) => t.startsWith(`${p}:`)) ? t ?? null : "custom");
  const folded = (tools) => {
    const out = {};
    for (const [k, v] of Object.entries(tools ?? {})) out[tool(k)] = (out[tool(k)] ?? 0) + v;
    return Object.fromEntries(Object.entries(out).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])));
  };
  const tasks = idx.sessions.map((e) => ({
    id: e.id, wallMs: e.wallMs ?? 0, activeMs: e.activeMs ?? 0, userMs: e.userMs ?? 0, apiCalls: e.apiCalls ?? 0,
    tokens: { input: e.tokens?.input ?? 0, cacheWrite: e.tokens?.cacheWrite ?? 0, cacheRead: e.tokens?.cacheRead ?? 0, output: e.tokens?.output ?? 0 },
    tools: folded(e.tools), gapCount: e.gapCount ?? 0,
    gaps: (e.gaps ?? []).map((g) => ({ ms: g.ms, after: kind(g.after), before: kind(g.before), at: g.at })),
    repeats: (e.repeats ?? []).map(({ sha256: _hash, ...r }) => r), outputs: (e.outputs ?? []).map((o) => ({ tool: tool(o.tool), bytes: o.bytes, at: o.at })),
    agentTokens: sum((e.subagents ?? []).map((s) => (s.usage ? sum(Object.values(s.usage)) : 0))), codexTokens: sum((e.codex ?? []).map((c) => c.tokens)),
    context: e.context ?? null, contract: e.contract ?? null, owner: e.owner ?? null,
  }));
  const agents = idx.sessions.flatMap((e) => [
    ...(e.subagents ?? []).map((s) => ({ id: s.id, task: e.id, model: s.model ?? null, type: type(s.type),
      tokens: s.usage ? sum(Object.values(s.usage)) : null, inputTokens: s.usage ? sum([s.usage.input, s.usage.cacheRead, s.usage.cacheWrite]) : null, durationMs: s.durationMs ?? s.wallMs ?? null, toolUses: s.toolUses ?? null, exit: null,
      repeats: (s.repeats ?? []).map(({ sha256: _hash, ...r }) => r),
      launchedAt: s.launchedAt ?? null, requestedModel: s.requestedModel ?? null, servedModel: s.servedModel ?? s.model ?? null, tier: s.tier ?? null,
      fork: s.fork ?? false, commands: s.tools?.Bash ?? 0, returnCalls: s.returnCalls ?? 0, returnChars: s.returnChars ?? null, returnLines: s.returnLines ?? null,
      returns: s.returns ?? null,
      startContext: s.startContext ?? null, continuations: s.continuations ?? [] })),
    ...(e.codex ?? []).map((c) => ({ id: `run:${c.id}`, task: e.id, model: c.model ?? null, type: "codex", tokens: c.tokens ?? null, inputTokens: c.inputTokens ?? null,
      durationMs: c.wallMs ?? null, toolUses: c.commandsSucceeded ?? null, exit: c.exitCode ?? null, repeats: null })),
  ]);
  const subs = idx.sessions.flatMap((e) => (e.subagents ?? []).map((s) => ({ ...s, task: e.id })));
  const claude = agents.filter((a) => a.type !== "codex"), codex = agents.filter((a) => a.type === "codex");
  const coord = sum(tasks.map((t) => sum(Object.values(t.tokens)))), cacheRead = sum(tasks.map((t) => t.tokens.cacheRead));
  const agentTokens = sum(claude.map((a) => a.tokens)), codexTokens = sum(codex.map((a) => a.tokens));
  const all = coord + agentTokens + codexTokens;
  // The input-side share counts input, cache read and cache write tokens, never output: the coordinator's, each
  // Claude agent's from its own transcript, a Codex run's input tokens from its report.
  const coordIn = sum(tasks.map((t) => t.tokens.input + t.tokens.cacheRead + t.tokens.cacheWrite));
  const agentIn = sum(claude.map((a) => a.inputTokens)), codexIn = sum(codex.map((a) => a.inputTokens));
  const allIn = coordIn + agentIn + codexIn;
  const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
  const gaps = tasks.flatMap((t) => t.gaps).sort((a, b) => b.ms - a.ms);
  const tools = {};
  for (const t of tasks) for (const [k, v] of Object.entries(t.tools)) tools[k] = (tools[k] ?? 0) + v;
  const toolsRanked = Object.entries(tools).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]));
  const repeats = [...tasks, ...agents].flatMap((x) => x.repeats ?? []).sort((a, b) => b.count - a.count || cmpStr(a.at[0], b.at[0]));
  const outputsRanked = tasks.flatMap((t) => t.outputs).sort((a, b) => b.bytes - a.bytes || cmpStr(a.at, b.at));
  const nonzero = codex.filter((a) => typeof a.exit === "number" && a.exit !== 0).length;
  // Tokens by model only, no dollars: the coordinator's calls by the model that served them, each agent's by its served
  // model, a Codex run's by the model its report names.
  const byModel = {};
  const tally = (m, n) => { if (n) byModel[m ?? "unknown"] = (byModel[m ?? "unknown"] ?? 0) + n; };
  for (const t of tasks) for (const [m, n] of Object.entries(t.context?.tokensByModel ?? {})) tally(m, n);
  for (const a of claude) tally(a.servedModel, a.tokens);
  for (const a of codex) tally(a.model, a.tokens);
  const where = (xs) => xs.slice(0, TOP).map((x) => x.at);
  const spawns = idx.sessions.flatMap((e) => (e.spawns ?? []).map((x) => ({ ...x, task: e.id })));
  // An untagged launch inherits the coordinator's model; the pinned relay is launched with no model on purpose.
  const untagged = spawns.filter((x) => x.requestedModel == null && x.type !== "entrust:relay");
  const withBash = claude.filter((a) => a.tier === "top" && a.commands - a.returnCalls > 0);
  // Each delivered hand-back is one return, at its event; an agent with none recorded counts its last text once.
  const sized = claude.flatMap((a) => (a.returns?.length ? a.returns.map((r) => ({ id: a.id, at: r.at, returnChars: r.chars, returnLines: r.lines }))
    : typeof a.returnLines === "number" ? [{ id: a.id, at: null, returnChars: a.returnChars, returnLines: a.returnLines }] : []));
  const over = sized.filter((a) => a.returnLines > HANDBACK_LINES);
  const writers = new Map();
  for (const [writer, ws] of [...idx.sessions.map((e) => [e.id, e.writes ?? []]), ...subs.map((x) => [x.id, x.writes ?? []])])
    for (const w of ws) { const m = writers.get(w.sha256) ?? new Map(); if (!m.has(writer)) m.set(writer, w.at); writers.set(w.sha256, m); }
  const shared = [...writers.values()].filter((m) => m.size > 1).map((m) => [...m.values()].sort(cmpStr)).sort((a, b) => cmpStr(a[0], b[0]));
  const contracts = tasks.map((t) => t.contract).filter(Boolean);
  const csum = (k) => ({ count: sum(contracts.map((c) => c[k].count)), at: contracts.flatMap((c) => c[k].at).slice(0, TOP) });
  // Outside writes are known only for tasks whose run directory the transcript names (a --card); the rest are unavailable.
  const known = contracts.filter((c) => !c.outsideWrites.unavailable);
  const csumOutside = { count: known.length ? sum(known.map((c) => c.outsideWrites.count)) : null,
    at: known.flatMap((c) => c.outsideWrites.at).slice(0, TOP), unavailable: !known.length };
  const continued = claude.flatMap((a) => a.continuations.map((c) => ({ ...c, agent: a.id })));
  const ctx = tasks.map((t) => t.context).filter(Boolean);
  const categories = {};
  for (const c of ctx) for (const [k, v] of Object.entries(c.categories)) {
    const x = categories[k] ??= { items: 0, tokens: 0, tokenCalls: 0, largest: 0 };
    x.items += v.items; x.tokens += v.tokens; x.tokenCalls += v.tokenCalls; x.largest = Math.max(x.largest, v.largest);
  }
  const callsTotal = sum(Object.values(categories).map((x) => x.tokenCalls)), addedTotal = sum(Object.values(categories).map((x) => x.tokens));
  const categoryRows = Object.entries(categories).map(([k, v]) => ({ category: k, ...v, shareAdded: pct(v.tokens, addedTotal), shareTokenCalls: pct(v.tokenCalls, callsTotal) }))
    .sort((a, b) => b.tokenCalls - a.tokenCalls || cmpStr(a.category, b.category));
  const audits = {
    tiers: { ...(lacks("spawns") ? { unavailable: true, launches: null, untagged: null, forks: null }
      : { launches: spawns.length, untagged: { count: untagged.length, at: where(untagged) },
        forks: { count: spawns.filter((x) => x.fork).length, at: where(spawns.filter((x) => x.fork)) } }),
      topTierCommands: { count: withBash.length, at: withBash.slice(0, TOP).map((a) => a.id) } },
    contract: lacks("contract") ? { unavailable: true }
      : { outsideWrites: csumOutside, longOutputs: { ...csum("longOutputs"), lines: BASH_LINES, max: Math.max(0, ...contracts.map((c) => c.longOutputs.max)) },
        wholeReads: csum("wholeReads"), checkRuns: csum("checkRuns") },
    returns: { count: sized.length, chars: sum(sized.map((a) => a.returnChars)), handbackLines: HANDBACK_LINES, over: { count: over.length, at: over.slice(0, TOP).map((a) => a.at ?? a.id) },
      largest: sized.reduce((m, a) => (a.returnChars > (m?.chars ?? -1) ? { id: a.id, at: a.at, chars: a.returnChars, lines: a.returnLines } : m), null) },
    duplicates: { paths: shared.length, at: shared.slice(0, TOP) },
    continuations: { count: continued.length, cold: continued.filter((c) => c.cacheRead === 0 && c.startContext > 0).length,
      pausesOver300s: continued.filter((c) => c.pauseMs > 300000).length, at: continued.slice(0, TOP).map((c) => c.at) },
  };
  // The card's Launches rows against the launch events (the Agent calls) of the transcript, one to one: a launch
  // carries the id its description names, "<Model> <id>: <task>", and takes the first row of that id not taken. A
  // launch with no saved transcript has no served model to compare, and a row no Agent call matches in a run that
  // also launched external agents may be one of those: both are reported unavailable. Counts and addresses only.
  if (opt.card) {
    if (!isFile(opt.card)) fail(EXIT.USAGE, `--card is not a file: ${opt.card}`);
    const rows = parseCard(fs.readFileSync(opt.card, "utf8")).launches;
    const taken = new Map();
    const missing = [], noTranscript = [], mismatch = [];
    for (const x of spawns) {
      const k = x.cardId ? rows.findIndex((r, j) => r.id === x.cardId && !taken.has(j)) : -1;
      if (k < 0) { missing.push(x); continue; }
      taken.set(k, x);
      const a = x.transcript ? claude.find((y) => y.id === x.transcript) : null;
      if (!a) noTranscript.push(x);
      else if (a.tier && rows[k].tier && rows[k].tier !== "relay" && rows[k].tier !== a.tier) mismatch.push([a.id, k]);
    }
    const external = idx.sessions.some((e) => (e.codex ?? []).length);
    const unmatched = rows.map((r, k) => k).filter((k) => !taken.has(k));
    audits.card = lacks("spawns") ? { unavailable: true, rows: rows.length }
      : { rows: rows.length, launches: spawns.length,
        missingRows: { count: missing.length, at: missing.slice(0, TOP).map((x) => x.at) },
        rowsWithoutLaunch: { count: external ? 0 : unmatched.length, at: external ? [] : unmatched.slice(0, TOP).map((k) => `row${k + 1}`) },
        notJoined: { launchesWithoutTranscript: { count: noTranscript.length, at: noTranscript.slice(0, TOP).map((x) => x.at) },
          rowsPossiblyExternal: { count: external ? unmatched.length : 0, at: external ? unmatched.slice(0, TOP).map((k) => `row${k + 1}`) : [] } },
        tierMismatches: { count: mismatch.length, at: mismatch.slice(0, TOP).map(([id, k]) => `${id}~row${k + 1}`) } };
  }
  const asks = tasks.map((t) => t.owner).filter(Boolean);
  // Text matches, not structure: an AskUserQuestion call is counted by its call, every other count by words.
  audits.owner = lacks("owner") ? { unavailable: true }
    : { approvalAsks: { count: sum(asks.map((o) => o.approvalAsks.count)), at: asks.flatMap((o) => o.approvalAsks.at).slice(0, TOP) },
      cardOutsideMoments: { count: sum(asks.map((o) => o.cardOutside.count)), at: asks.flatMap((o) => o.cardOutside.at).slice(0, TOP) } };
  const totals = {
    tasks: tasks.length, wallMs: sum(tasks.map((t) => t.wallMs)), activeMs: sum(tasks.map((t) => t.activeMs)), userMs: sum(tasks.map((t) => t.userMs)),
    gaps: sum(tasks.map((t) => t.gapCount)), largestGap: gaps[0] ?? null, apiCalls: sum(tasks.map((t) => t.apiCalls)),
    corpusFormat: { found: format, current: FORMAT, rebuild: old },
    coordinatorTokens: coord, coordinatorShare: pct(coord, all), cacheReadShare: pct(cacheRead, coord),
    coordinatorInputTokens: coordIn, coordinatorInputShare: pct(coordIn, allIn),
    agents: claude.length, agentTokens, agentShare: pct(agentTokens, all), agentInputTokens: agentIn, agentInputShare: pct(agentIn, allIn),
    codex: codex.length, codexTokens, codexShare: pct(codexTokens, all), codexInputTokens: codexIn, codexInputShare: pct(codexIn, allIn), nonzeroExit: nonzero,
    tools: Object.fromEntries(toolsRanked), repeats: repeats.length,
    mostRepeated: repeats[0] ? { count: repeats[0].count, at: repeats[0].at[0] } : null, largestOutput: outputsRanked[0] ?? null,
    context: ctx.length ? { calls: sum(ctx.map((c) => c.calls)), first: ctx[0].first, max: Math.max(...ctx.map((c) => c.max)), final: ctx.at(-1).final, compactions: sum(ctx.map((c) => c.compactions)) } : null,
    categories: categoryRows, tokensByModel: Object.fromEntries(Object.entries(byModel).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]))),
    coordinatorModelsUnavailable: tasks.filter((t) => !t.context).length, audits,
  };
  const out = { gap: GAP_MS / 1000, tasks, agents, totals };
  const s = (ms) => Math.round(ms / 1000);
  const lines = [
    `TASKS=${tasks.length} corpus_format=${format}${old ? ` REBUILD=yes: corpus format ${format} lacks fields of format ${FORMAT}; run corpus again under a new --slug before comparing runs` : ""}`,
    `WALL=${s(totals.wallMs)}`,
    `ACTIVE=${s(totals.activeMs)} GAP=${GAP_MS / 1000}s`,
    `USER=${s(totals.userMs)}`,
    `GAPS=${totals.gaps} LARGEST=${gaps[0] ? s(gaps[0].ms) : 0} at ${gaps[0]?.at ?? "none"}`,
    `COORD=${coord} share=${totals.coordinatorShare}% input_share=${totals.coordinatorInputShare}% cache_read=${totals.cacheReadShare}% api_calls=${totals.apiCalls}`,
    `AGENTS=${claude.length} tokens=${agentTokens} share=${totals.agentShare}% input_share=${totals.agentInputShare}%`,
    `CODEX=${codex.length} tokens=${codexTokens} share=${totals.codexShare}% input_share=${totals.codexInputShare}% nonzero_exit=${nonzero}`,
    `TOOLS=${toolsRanked.slice(0, 5).map(([k, v]) => `${k}:${v}`).join(" ") || "none"}`,
    `REPEATS=${repeats.length} MOST=${repeats[0]?.count ?? 0}x at ${repeats[0]?.at[0] ?? "none"}`,
    `OUTPUTS=${outputsRanked[0]?.bytes ?? 0} at ${outputsRanked[0]?.at ?? "none"}`,
    `CONTEXT=${totals.context ? `calls=${totals.context.calls} first=${totals.context.first} max=${totals.context.max} final=${totals.context.final} compactions=${totals.context.compactions}` : "none"}`,
    `CATEGORIES=${categoryRows.slice(0, 5).map((c) => `${c.category}:${c.shareTokenCalls}%`).join(" ") || "none"} of token-calls`,
    `MODELS=${Object.entries(totals.tokensByModel).slice(0, 4).map(([m, n]) => `${m}:${n}`).join(" ") || "none"}${totals.coordinatorModelsUnavailable ? ` coordinator_unavailable=${totals.coordinatorModelsUnavailable}` : ""}`,
    audits.tiers.unavailable ? `AUDIT_TIERS=unavailable top_tier_commands=${withBash.length}`
      : `AUDIT_TIERS=launches=${audits.tiers.launches} untagged=${audits.tiers.untagged.count} forks=${audits.tiers.forks.count} top_tier_commands=${withBash.length}`,
    audits.contract.unavailable ? "AUDIT_CONTRACT=unavailable"
      : `AUDIT_CONTRACT=outside_writes=${audits.contract.outsideWrites.count ?? "unavailable"} long_outputs=${audits.contract.longOutputs.count} whole_reads=${audits.contract.wholeReads.count} checks=${audits.contract.checkRuns.count} shared_paths=${shared.length}`,
    `AUDIT_RETURNS=${sized.length} over_${HANDBACK_LINES}_lines=${over.length} largest=${audits.returns.largest ? `${audits.returns.largest.chars}c/${audits.returns.largest.lines}l at ${audits.returns.largest.at ?? audits.returns.largest.id}` : "none"}`,
    `AUDIT_OWNER=${audits.owner.unavailable ? "unavailable" : `approval_asks_text_match=${audits.owner.approvalAsks.count} card_outside_moments_text_match=${audits.owner.cardOutsideMoments.count}`}${audits.card
      ? (audits.card.unavailable ? " card=unavailable"
        : ` card_missing_rows=${audits.card.missingRows.count} card_rows_without_launch=${audits.card.rowsWithoutLaunch.count} card_tier_mismatches=${audits.card.tierMismatches.count}`
        + ` card_unavailable=${audits.card.notJoined.launchesWithoutTranscript.count + audits.card.notJoined.rowsPossiblyExternal.count}`) : ""}`,
    `CONTINUATIONS=${continued.length} cold=${audits.continuations.cold} pause_over_300s=${audits.continuations.pausesOver300s}`,
  ];
  return { out, lines };
}

// The counters of one session, for the run that is still going: the transcript <session>.jsonl, found by its name under
// the Claude projects directory without opening any other, and the agents under its subagents/. It makes no corpus and
// touches no state directory; it writes process.json into --out, an existing directory the caller owns, and prints
// what process prints. A fork is not followed, and Codex rollouts are not walked.
function measure(opt) {
  const session = opt.session || process.env.CLAUDE_CODE_SESSION_ID;
  if (!session) fail(EXIT.USAGE, "--session <id> or CLAUDE_CODE_SESSION_ID is required: the session's id, as its transcript is named");
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(session)) fail(EXIT.USAGE, "the session id is not a transcript name");
  if (!opt.out || !path.isAbsolute(opt.out)) fail(EXIT.USAGE, "--out <run dir> is required and absolute");
  let st;
  try { st = fs.statSync(opt.out); } catch { fail(EXIT.USAGE, `--out does not exist: ${opt.out}`); }
  if (!st.isDirectory()) fail(EXIT.USAGE, `--out is not a directory: ${opt.out}`);
  const home = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude"), "projects");
  let projects = [];
  try { projects = fs.readdirSync(home, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort(); } catch { fail(EXIT.USAGE, `no transcripts directory: ${home}`); }
  const file = projects.map((d) => path.join(home, d, `${session}.jsonl`)).find(isFile);
  if (!file) fail(EXIT.USAGE, `no transcript named ${session}.jsonl under ${home}`);
  const dst = path.join(opt.out, "process.json");
  if (fs.existsSync(dst)) fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
  const card = opt.card ? path.resolve(opt.card) : null;
  const g = gather([survey(file)], "T1", () => new Map(), card ? [path.dirname(card)] : []);
  const { out, lines } = processIndex({ format: FORMAT, sessions: [g.entry] }, { card });
  place(dst, `${JSON.stringify(out, null, 2)}\n`);
  say([...lines, "FILE=process.json"]);
}

// A file inside a plugin, from the path a tool was given: a cache install (…/plugins/cache/<marketplace>/<plugin>/
// <version>/…) or a checkout or marketplace clone (…/plugins/<plugin>/plugin/…), the path relative to its root.
const IN_CACHE = /\/plugins\/cache\/[^/]+\/([^/]+)\/([^/]+)(?:\/(.*))?$/;
const IN_CHECKOUT = /\/plugins\/([^/]+)\/plugin(?:\/(.*))?$/;
function inPlugin(p, cwd) {
  if (typeof p !== "string" || !p.trim()) return null;
  const abs = path.resolve(cwd ?? "/", p.trim());
  let m = IN_CACHE.exec(abs);
  if (m) return { plugin: m[1], version: m[2], path: m[3] || "." };
  m = IN_CHECKOUT.exec(abs);
  return m ? { plugin: m[1], version: null, path: m[2] || "." } : null;
}

// The files a Bash command reads with cat, head, tail, grep, egrep, rg or sed (sed unless it edits in place, since
// without -n it prints the whole file): the reader's file words, not its pattern, script or counts. The command's
// own variables (R=<dir>; cat $R/x.md), a leading ~ and a for-loop over literal words are expanded; a cd sets the
// directory later relative words resolve against, and a bare word counts when that directory is inside a plugin.
// A variable nothing expands (a loop over $(…), a variable from outside) becomes * and the read is unresolved.
const BASH_READERS = new Set(["cat", "head", "tail", "grep", "egrep", "rg", "sed"]);
const PATTERNED = new Set(["grep", "egrep", "rg", "sed"]);
const VAR = /\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?/g;
// A command's segments (split at ; && || | and new lines) as words, quotes honoured and removed, so a quoted
// pattern like 'a|b' stays one word.
function segments(command) {
  const segs = [];
  let words = [], word = "", quote = null, has = false;
  const endWord = () => { if (has) words.push(word); word = ""; has = false; };
  const endSeg = () => { endWord(); if (words.length) segs.push(words); words = []; };
  const s = String(command ?? "");
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) { if (ch === quote) quote = null; else word += ch; continue; }
    if (ch === "'" || ch === '"') { quote = ch; has = true; continue; }
    if (ch === ";" || ch === "\n" || ch === "|" || (ch === "&" && s[i + 1] === "&")) { if (ch === "&" || (ch === "|" && s[i + 1] === "|")) i++; endSeg(); continue; }
    if (/\s/.test(ch)) { endWord(); continue; }
    word += ch; has = true;
  }
  endSeg();
  return segs;
}
// A reader's file words: flags, the counts some flags take, and the pattern or script a patterned reader takes
// first (unless -e or -f gave it) are left out; an in-place sed reads nothing.
function fileWords(words) {
  const cmd = path.basename(words[0]), args = words.slice(1), files = [];
  let pattern = PATTERNED.has(cmd), inPlace = false;
  for (let i = 0; i < args.length; i++) {
    const w = args[i];
    if (w.startsWith("-") && w.length > 1) {
      if (cmd === "sed" && (/^-i/.test(w) || w === "--in-place")) inPlace = true;
      if (["-e", "-f", "--regexp", "--file", "--expression"].includes(w)) { i++; pattern = false; }
      else if (cmd !== "sed" && /^\d+$/.test(args[i + 1] ?? "")) i++;
      continue;
    }
    if (pattern) { pattern = false; continue; }
    if (!/^\d+$/.test(w)) files.push(w);
  }
  return inPlace ? [] : files;
}

function bashReads(command, cwd) {
  const out = [], vars = {}, loops = {};
  let dir = null;
  const plain = (w) => w.replace(VAR, (m, k) => vars[k] ?? m).replace(/^~(?=\/|$)/, os.homedir());
  // One word as every word it stands for: a loop variable over literal words gives one per word.
  const expand = (w) => {
    let forms = [plain(w)];
    for (const [k, list] of Object.entries(loops)) {
      if (!list) continue;
      const re = new RegExp(`\\$\\{?${k}\\}?(?![A-Za-z0-9_])`, "g");
      forms = forms.flatMap((x) => (re.test(x) ? list.map((v) => x.replace(new RegExp(re.source, "g"), v)) : [x]));
    }
    return forms;
  };
  for (let words of segments(command)) {
    if (words[0] === "do") words = words.slice(1);
    if (words[0] === "done") { for (const k of Object.keys(loops)) delete loops[k]; continue; }
    if (words[0] === "for" && words[2] === "in") {
      const list = words.slice(3).map(plain);
      loops[words[1]] = list.every((v) => !/[$*?`(]/.test(v)) ? list : null;
      continue;
    }
    for (;;) {
      const a = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(words[0] ?? "");
      if (a) { vars[a[1]] = plain(a[2]); words = words.slice(1); } else if (PRELUDE.has(words[0]) && words[0] !== "cd") words = words.slice(1); else break;
    }
    if (!words.length) continue;
    if (words[0] === "cd") { dir = path.resolve(dir ?? cwd ?? "/", plain(words[1] ?? "~")); continue; }
    if (!BASH_READERS.has(path.basename(words[0]))) continue;
    const bare = dir !== null && inPlugin(dir) !== null;
    for (const w of fileWords(words)) for (const x of expand(w)) {
      if (!x.includes("/") && !bare) continue;
      const unresolved = /\$\{?[A-Za-z_]|\$\(|`/.test(x);
      out.push({ path: path.resolve(dir ?? cwd ?? "/", x.replace(VAR, "*")), ...(unresolved ? { unresolved: true } : {}) });
    }
  }
  return out;
}

// The events of one transcript, in line order: what the owner wrote or typed, the model's skill calls, plugin
// reads, drafts and visible replies. A fork's copies of its original (records with the original's times) are
// skipped. calls maps each Agent call's id to its address, time and input, for the subagent it started.
function timelineOf(file, label, sub, copied) {
  const out = [], skills = new Map(), calls = new Map();
  for (const [line, r] of records(file)) {
    if (typeof r.timestamp !== "string") continue;
    if (copied && copied.has(Date.parse(r.timestamp))) continue;
    const t = r.timestamp, at = `${label}:${line}`, c = r.message?.content;
    const ev = (kind, fields) => { const e = { t, at, kind, source: "transcript", ...fields }; out.push(e); return e; };
    if (r.type === "assistant") {
      const text = textOf(c);
      if (text.trim()) ev("reply", { text });
      if (Array.isArray(c)) for (const b of c) {
        if (!b || b.type !== "tool_use") continue;
        const input = b.input ?? {};
        if (b.name === "Skill") skills.set(b.id, ev("skill", { name: input.skill ?? null, status: "unknown" }));
        else if (b.name === "Read" || b.name === "Grep") {
          const p = inPlugin(input.file_path ?? input.path, r.cwd);
          if (p) ev("read", { ...p, tool: b.name });
        } else if (b.name === "Bash") for (const w of bashReads(input.command, r.cwd)) {
          const p = inPlugin(w.path);
          if (p) ev("read", { ...p, tool: "Bash", ...(w.unresolved ? { unresolved: true } : {}) });
        } else if (["Write", "Edit", "MultiEdit", "NotebookEdit"].includes(b.name)) ev("draft", { path: input.file_path ?? input.notebook_path ?? null, tool: b.name });
        else if (b.name === "Agent" || b.name === "Task") calls.set(b.id, { t, at, input });
      }
      continue;
    }
    if (sub) continue;
    const queued = queuedOwnerText(r);
    if (queued !== null) { ev("owner", { text: queued, queued: true }); continue; }
    if (r.type !== "user") continue;
    if (Array.isArray(c)) for (const b of c) {
      const e = b && b.type === "tool_result" ? skills.get(b.tool_use_id) : null;
      if (e) e.status = b.is_error ? "refused" : "loaded";
    }
    const text = humanText(r);
    if (text === null) continue;
    if (/^\s*<command-(?:message|name)>/.test(text)) {
      const name = (/<command-name>\/?([^<]+)<\/command-name>/.exec(text) ?? /<command-message>([^<]+)<\/command-message>/.exec(text))?.[1]?.trim() ?? null;
      const args = /<command-args>([\s\S]*?)<\/command-args>/.exec(text)?.[1]?.trim();
      ev("command", { name, ...(args ? { args } : {}) });
    } else ev("owner", { text, queued: false });
  }
  return { out, calls };
}

// One timeline of the corpus: per task, its transcript's and forks' events, each subagent as one event with its
// type, model, prompt, answer and the plugin pages it read itself, and each fork where it left its original.
// It holds transcript text, so it lives under corpus/.
function timeline(opt, state) {
  const dir = runDir(opt, state);
  const indexFile = path.join(dir, "corpus", "index.json");
  if (!isFile(indexFile)) fail(EXIT.REFUSED, `the run has no corpus yet: run corpus first: ${dir}`);
  const idx = readJson(indexFile);
  if (!idx || !Array.isArray(idx.sessions)) fail(EXIT.USAGE, `corpus/index.json does not parse: ${indexFile}`);
  const dst = path.join(dir, "corpus", "timeline.jsonl");
  if (fs.existsSync(dst)) fail(EXIT.REFUSED, `already there, not rewritten: ${dst}`);
  const all = [];
  for (const e of idx.sessions) {
    const own = [], calls = new Map();
    const main = timelineOf(e.path, e.id, false, null);
    own.push(...main.out);
    for (const [k, v] of main.calls) calls.set(k, v);
    const mainTimes = new Set();
    for (const [, r] of records(e.path)) if (typeof r.timestamp === "string") mainTimes.add(Date.parse(r.timestamp));
    for (const f of e.forks ?? []) {
      const fork = timelineOf(f.path, f.id, false, mainTimes);
      own.push(...fork.out);
      for (const [k, v] of fork.calls) if (!calls.has(k)) calls.set(k, v);
      let split = null, title = null;
      for (const [line, r] of records(f.path)) {
        if (r.type === "custom-title" && typeof r.customTitle === "string") title = r.customTitle;
        if (!split && typeof r.timestamp === "string" && !mainTimes.has(Date.parse(r.timestamp))) split = { t: r.timestamp, at: `${f.id}:${line}` };
      }
      if (split) own.push({ ...split, kind: "fork", source: "transcript", task: e.id, fork: f.id, title });
    }
    for (const s of e.subagents ?? []) {
      const meta = readJson(s.path.replace(/\.jsonl$/, ".meta.json")) ?? {};
      const call = calls.get(meta.toolUseId) ?? null;
      let first = null, prompt = null, answer = null;
      for (const [, r] of records(s.path)) {
        if (!first && typeof r.timestamp === "string") first = r.timestamp;
        if (prompt === null && r.type === "user") prompt = briefText(r);
        if (r.type === "assistant") { const text = textOf(r.message?.content); if (text.trim()) answer = text; }
      }
      const reads = timelineOf(s.path, s.id, true, null).out.filter((x) => x.kind === "read")
        .map(({ t, at, plugin, version, path: p, tool }) => ({ t, at, plugin, version, path: p, tool }));
      own.push({
        t: call?.t ?? first, at: call?.at ?? `${s.id}:1`, kind: "agent", source: "transcript", id: s.id,
        type: meta.agentType ?? call?.input?.subagent_type ?? null, model: s.model ?? call?.input?.model ?? null,
        prompt: call?.input?.prompt ?? prompt, answer, reads,
      });
    }
    own.sort((a, b) => cmpStr(a.t ?? "", b.t ?? "") || cmpStr(a.at, b.at));
    for (const x of own) all.push(x);
  }
  placeLines(dst, (function* () { for (const x of all) yield JSON.stringify(x); })());
  const n = (kind, test = () => true) => all.filter((x) => x.kind === kind && test(x)).length;
  say([
    `OWNER=${n("owner")} queued=${n("owner", (x) => x.queued)}`,
    `COMMAND=${n("command")}`,
    `SKILL=${n("skill")} loaded=${n("skill", (x) => x.status === "loaded")} refused=${n("skill", (x) => x.status === "refused")}`,
    `READ=${n("read")}`,
    `DRAFT=${n("draft")}`,
    `REPLY=${n("reply")}`,
    `AGENT=${n("agent")} reads=${all.filter((x) => x.kind === "agent").reduce((k, x) => k + x.reads.length, 0)}`,
    `FORK=${n("fork")}`,
    "FILE=corpus/timeline.jsonl",
  ]);
}

const argv = process.argv.slice(2);
const cmd = argv[0] !== undefined && !argv[0].startsWith("--") ? argv[0] : undefined;
if (cmd !== undefined && !COMMANDS.includes(cmd)) fail(EXIT.USAGE, `unknown command: ${cmd}; one of ${COMMANDS.join(", ")}`);
if (argv.includes("--help") || !cmd) { process.stdout.write(usage()); process.exit(argv.includes("--help") ? EXIT.OK : EXIT.USAGE); }
const opt = parse(cmd, argv.slice(1));
if (cmd === "measure") measure(opt);
else ({ corpus, quotes, process: processRun, timeline })[cmd](opt, stateDir());
