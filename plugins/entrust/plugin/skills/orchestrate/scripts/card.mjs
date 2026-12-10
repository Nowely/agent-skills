#!/usr/bin/env node
// The run card as a structured file: made, appended to, shown and checked by this script alone.
//
//   node card.mjs init  --card FILE --request FILE [--plan FILE] [--at ISO]
//   node card.mjs add   --card FILE KIND [flags]
//   node card.mjs show  --card FILE [--at ISO]
//   node card.mjs check --card FILE
//   node card.mjs --help
//
// Why a script: a card written as prose lost the user's words, the agents' ids and the list of materials
// at a compaction, and nothing checked that every stage was closed before the answer. Rows in fixed
// sections can be shown in twenty lines and checked by a command, so the behaviour does not rest on a
// sentence. The script is the card's only writer; it never reads ENTRUST_TEMP_CONTEXT (a shell keeps no
// environment between calls, so a card found through it could silently be a second one) and takes the
// file by --card, refusing a path that is not under a run directory.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findRunDir, TEMP_CONTEXT } from "../../../modules/workspace/run.mjs";

const SHOW_LINES = 20;
export const TIERS = ["top", "strong", "cheap", "bulk", "relay"];
const STAGE_STATES = ["todo", "doing", "blocked", "done", "dropped"];
const LAUNCH_STATES = ["running", "idle", "ended", "stopped"];
const LAUNCH_NEEDS = ["id", "role", "tier", "effort", "brief"];
const SECTIONS = ["Request", "Standing words", "Plan", "Stages", "Launches", "Materials", "Decisions"];
const BLOCKS = { Request: "request", Plan: "plan" };
const ROWS = { "Standing words": "standing", Stages: "stages", Launches: "launches", Materials: "materials", Decisions: "decisions" };

const USAGE = `card — the run card: a file of rows, written only by this script.

  node card.mjs init  --card FILE --request FILE [--plan FILE] [--at ISO]
  node card.mjs add   --card FILE KIND [flags]
  node card.mjs show  --card FILE [--at ISO]
  node card.mjs check --card FILE

--card FILE is required and must lie under a run directory (one holding ${TEMP_CONTEXT}); the
environment is never consulted. --at ISO sets the clock (default: now).

init     writes the card: Request (the user's words, verbatim, from --request FILE), the approved Plan
         (--plan FILE) and empty sections. It refuses a card that exists.

add KIND appends or updates one row. A row of the same key (stage name, launch id, material path) is
         updated with the flags given; the others are appended.
  request  (--file F | --text T)        a later addition, verbatim, dated
  plan     (--file F | --text T)        an approved amendment, dated
  standing --text T                     a permission given for the run
  stage    --name N --criterion C [--state S] [--reason R]
           S: ${STAGE_STATES.join(", ")}; a dropped stage needs a reason; the criterion is
           needed when the stage is new
  launch   --id I [--role R] [--tier T] [--effort E] [--model M] [--brief P] [--return P]
           [--state S] [--size N]
           T: ${TIERS.join(", ")}; S: ${LAUNCH_STATES.join(", ")}; N: the size the host last reported.
           An external route's id is the one \`agent-run.mjs --plan\` registered; it is not re-checked
           here. The state idle, ended or stopped stamps the time of the return; stopped is an arm
           stopped without a valid hand-back, and check lists it until a later row of the id settles it.
  material --path P [--note T]          a file the run keeps (a relative path is read from the card's directory)
  decision --text T --reason R          one line, with the reason
  A row is one line: a value holds no newline and no " | ".

show     at most ${SHOW_LINES} lines: STANDING=<n> rows, stages with their state, agents running and idle (AGENTS=<n> running, <m> idle of <total>) with each thread's size and
         minutes idle, open items, where the materials are. The resume read after a compaction.
check    before the answer: the request and the plan are present; each stage is done, or dropped with a reason; each
         launch row has an id, role, tier word, effort and brief; each listed material exists.
           CHECK=<rule>: <detail>   one per problem
           PROBLEMS=<n>             the last line
         Exit 0 with none, 1 with any, 2 on a usage error or an unreadable card (ERROR=<reason>).
         Tiers are compared as words; a model name is never read.
`;

// ---- the file format -------------------------------------------------------------------------------

const quote = (text) => String(text).replace(/\n+$/, "").split("\n").map((l) => (l === "" ? ">" : `> ${l}`));
const unquote = (lines) => lines.map((l) => (l === ">" ? "" : l.replace(/^> ?/, ""))).join("\n");

export function emptyCard() {
  return { request: [], standing: [], plan: [], stages: [], launches: [], materials: [], decisions: [] };
}

export function render(card) {
  const out = ["# Run card", ""];
  for (const name of SECTIONS) {
    out.push(`## ${name}`);
    if (BLOCKS[name]) for (const b of card[BLOCKS[name]]) out.push(`@ ${b.at}`, ...quote(b.text));
    else for (const row of card[ROWS[name]]) out.push(`- ${Object.entries(row).map(([k, v]) => `${k}=${v}`).join(" | ")}`);
    out.push("");
  }
  return out.join("\n");
}

export function parse(text) {
  const card = emptyCard();
  let section = null, block = null;
  for (const line of String(text).split("\n")) {
    const h = /^## (.+)$/.exec(line);
    if (h) { section = SECTIONS.includes(h[1]) ? h[1] : null; block = null; continue; }
    if (!section) continue;
    if (BLOCKS[section]) {
      const at = /^@ (\S+)$/.exec(line);
      if (at) { block = { at: at[1], lines: [] }; card[BLOCKS[section]].push(block); }
      else if (block && line.startsWith(">")) block.lines.push(line);
    } else if (line.startsWith("- ")) {
      const row = {};
      for (const cell of line.slice(2).split(" | ")) {
        const i = cell.indexOf("=");
        if (i > 0) row[cell.slice(0, i)] = cell.slice(i + 1);
      }
      card[ROWS[section]].push(row);
    }
  }
  for (const name of ["request", "plan"]) card[name] = card[name].map((b) => ({ at: b.at, text: unquote(b.lines) }));
  return card;
}

// ---- guards ---------------------------------------------------------------------------------------

class Refusal extends Error {}
const refuse = (why) => { throw new Refusal(why); };

// The card must lie under a run directory; only the file's own location is read, never the environment.
export function underRun(file) {
  let dir = path.dirname(path.resolve(file));
  try { dir = fs.realpathSync(dir); } catch { refuse(`the directory of ${file} does not exist`); }
  return findRunDir(dir) !== null;
}

function load(file) {
  if (!file) refuse("--card FILE is required");
  if (!underRun(file)) refuse(`${file} is not under a run directory (none of its parents holds ${TEMP_CONTEXT})`);
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch (e) { refuse(`cannot read the card: ${e.message}`); }
  return parse(text);
}

function save(file, card) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, render(card), { mode: 0o600 });
  fs.renameSync(tmp, file);
}

// ---- add ------------------------------------------------------------------------------------------

const cell = (name, v) => {
  if (/\n| \| /.test(v)) refuse(`--${name}: a row holds no newline and no " | "`);
  return v.trim();
};
const oneOf = (name, v, list) => { if (!list.includes(v)) refuse(`--${name} ${v}: one of ${list.join(", ")}`); return v; };

// Merges the flags given into the row of the same key, or appends a new row; returns what happened.
function upsert(rows, keyName, key, fields) {
  const row = rows.find((r) => r[keyName] === key);
  const set = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined));
  if (row) { Object.assign(row, set); return "UPDATED"; }
  rows.push({ [keyName]: key, ...set });
  return "ADDED";
}

const FLAGS = {
  request: ["file", "text"], plan: ["file", "text"], standing: ["text"],
  stage: ["name", "criterion", "state", "reason"],
  launch: ["id", "role", "tier", "effort", "model", "brief", "return", "state", "size"],
  material: ["path", "note"], decision: ["text", "reason"],
};

function addRow(card, kind, f, at) {
  const need = (...names) => { for (const n of names) if (!f[n]) refuse(`add ${kind} needs --${n}`); };
  const body = () => {
    if ((f.file === undefined) === (f.text === undefined)) refuse(`add ${kind} needs one of --file, --text`);
    const text = f.file !== undefined ? fs.readFileSync(f.file, "utf8") : f.text;
    if (!text.trim()) refuse(`add ${kind}: the text is empty`);
    return text.replace(/\n+$/, "");
  };
  switch (kind) {
    case "request": case "plan":
      card[kind].push({ at, text: body() });
      return `ADDED=${kind} ${at}`;
    case "standing":
      need("text");
      card.standing.push({ at, text: cell("text", f.text) });
      return `ADDED=standing ${at}`;
    case "stage": {
      need("name");
      const old = card.stages.find((r) => r.name === f.name);
      if (!old) need("criterion");
      const state = f.state === undefined ? undefined : oneOf("state", f.state, STAGE_STATES);
      const reason = f.reason === undefined ? undefined : cell("reason", f.reason);
      if (state === "dropped" && !(reason || old?.reason)) refuse("a dropped stage needs --reason");
      const r = upsert(card.stages, "name", cell("name", f.name), {
        criterion: f.criterion === undefined ? undefined : cell("criterion", f.criterion),
        state: state ?? (old ? undefined : "todo"), reason,
      });
      return `${r}=stage ${f.name}`;
    }
    case "launch": {
      need("id");
      const old = card.launches.find((r) => r.id === f.id);
      const state = f.state === undefined ? undefined : oneOf("state", f.state, LAUNCH_STATES);
      if (f.tier !== undefined) oneOf("tier", f.tier, TIERS);
      if (f.size !== undefined && !/^\d+$/.test(f.size)) refuse(`--size ${f.size}: a whole number`);
      const fields = {};
      for (const k of ["role", "tier", "effort", "model", "brief", "return", "size"]) if (f[k] !== undefined) fields[k] = cell(k, f[k]);
      if (state) {
        fields.state = state;
        if (state !== "running") fields.returned = at;
      } else if (!old) fields.state = "running";
      if (!old) fields.started = at;
      return `${upsert(card.launches, "id", cell("id", f.id), fields)}=launch ${f.id}`;
    }
    case "material": {
      need("path");
      return `${upsert(card.materials, "path", cell("path", f.path), { note: f.note === undefined ? undefined : cell("note", f.note) })}=material ${f.path}`;
    }
    case "decision":
      need("text", "reason");
      card.decisions.push({ at, text: cell("text", f.text), reason: cell("reason", f.reason) });
      return `ADDED=decision ${at}`;
    default:
      return refuse(`add ${kind}: one of ${Object.keys(FLAGS).join(", ")}`);
  }
}

// ---- show and check ---------------------------------------------------------------------------------

const closed = (s) => s.state === "done" || s.state === "dropped";
const alive = (l) => l.state === "running" || l.state === "idle";
const minutes = (from, now) => Math.max(0, Math.round((Date.parse(now) - Date.parse(from)) / 60000));
const clip = (s, n = 80) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const materialPath = (cardFile, p) => path.resolve(path.dirname(path.resolve(cardFile)), p);

// At most `max` lines of a list: when it does not fit, the last line counts the rest.
const fit = (items, max, line) => {
  if (items.length <= max) return items.map(line);
  return [...items.slice(0, max - 1).map(line), `  …+${items.length - max + 1} more`];
};

function show(card, cardFile, now) {
  const open = card.stages.filter((s) => !closed(s));
  const live = card.launches.filter(alive);
  const missing = card.materials.filter((m) => !fs.existsSync(materialPath(cardFile, m.path)));
  const dirs = [...new Set(card.materials.map((m) => path.dirname(m.path)))];
  const stageLines = fit([...open, ...card.stages.filter(closed)], 7, (s) => `  ${s.state} ${s.name}: ${clip(s.criterion ?? "")}${s.reason ? ` (${clip(s.reason, 40)})` : ""}`);
  const agentLines = fit(live, 5, (l) => {
    const idle = l.state === "idle" && l.returned ? `idle ${minutes(l.returned, now)}m` : "working";
    return `  ${l.id} ${l.role ?? "?"} ${l.tier ?? "?"} ${l.effort ?? "?"} size=${l.size ?? "unknown"} ${idle}`;
  });
  const out = [
    `STAGES=${card.stages.length - open.length}/${card.stages.length} done or dropped; request=${card.request.length} plan=${card.plan.length} decisions=${card.decisions.length}`,
    `STANDING=${card.standing.length}`,
    "NEXT=re-read the contract, the card's Plan and Standing, then the page of the open step: 2-3 plan.md, 4-5 launch.md, 6 results.md, 7 answer.md",
    ...stageLines,
    `AGENTS=${live.filter((l) => l.state === "running").length} running, ${live.filter((l) => l.state === "idle").length} idle of ${card.launches.length}`,
    ...agentLines,
    `OPEN=${open.length} stages, ${live.filter((l) => l.state === "running").length} agents working, ${missing.length} materials missing`,
    `MATERIALS=${card.materials.length} in ${dirs.length} director${dirs.length === 1 ? "y" : "ies"}`,
    ...fit(dirs, 2, (d) => `  ${clip(d, 100)}`),
  ];
  return out.slice(0, SHOW_LINES);
}

function check(card, cardFile) {
  const problems = [];
  const bad = (rule, detail) => problems.push(`CHECK=${rule}: ${detail}`);
  if (!card.request.some((b) => b.text.trim())) bad("request", "the Request section holds no words");
  if (!card.plan.some((b) => b.text.trim())) bad("plan", "the Plan section holds no words");
  if (card.stages.length === 0) bad("stage", "no stage is listed");
  for (const s of card.stages) {
    if (!STAGE_STATES.includes(s.state)) bad("stage", `${s.name}: state ${s.state ?? "missing"}`);
    else if (s.state === "dropped" && !s.reason) bad("stage", `${s.name}: dropped without a reason`);
    else if (!closed(s)) bad("stage", `${s.name}: ${s.state}, not done or dropped`);
    if (!s.criterion) bad("stage", `${s.name}: no completion criterion`);
  }
  card.launches.forEach((l, i) => {
    const lacks = LAUNCH_NEEDS.filter((k) => !l[k]);
    if (lacks.length) bad("launch", `${l.id || `row ${i + 1}`}: no ${lacks.join(", ")}`);
    if (l.state === "stopped") bad("launch", `${l.id || `row ${i + 1}`}: stopped without a valid hand-back`);
    if (l.tier && !TIERS.includes(l.tier)) bad("launch", `${l.id || `row ${i + 1}`}: tier ${l.tier} is not one of ${TIERS.join(", ")}`);
  });
  for (const m of card.materials) {
    if (!m.path) bad("material", "a row without a path");
    else if (!fs.existsSync(materialPath(cardFile, m.path))) bad("material", `${m.path} does not exist`);
  }
  return problems;
}

// ---- command line -----------------------------------------------------------------------------------

function parseArgs(argv) {
  const o = { command: null, kind: null, flags: {}, card: null, request: null, plan: null, at: null, help: false, error: null };
  const args = [...argv];
  const known = (name) => name === "card" || name === "at" || (o.command === "init" && (name === "request" || name === "plan"))
    || (o.command === "add" && (FLAGS[o.kind] ?? []).includes(name));
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--help" || a === "-h") { o.help = true; continue; }
    if (a.startsWith("--")) {
      const name = a.slice(2);
      if (!known(name)) { o.error = `unknown flag ${a}${o.command === "add" && !o.kind ? " (name the kind first)" : ""}`; break; }
      const v = args[++i];
      if (v === undefined) { o.error = `${a} needs a value`; break; }
      if (name === "card" || name === "at" || name === "request" || name === "plan") o[name] = v;
      else o.flags[name] = v;
    } else if (o.command === null) o.command = a;
    else if (o.command === "add" && o.kind === null) o.kind = a;
    else { o.error = `unexpected argument ${a}`; break; }
  }
  return o;
}

function main(o) {
  const at = o.at ?? new Date().toISOString();
  if (Number.isNaN(Date.parse(at))) refuse(`--at ${at}: not a date`);
  if (!["init", "add", "show", "check"].includes(o.command)) refuse(`no command: one of init, add, show, check${o.command ? ` (not ${o.command})` : ""}`);
  if (o.command === "init") {
    if (!o.card) refuse("--card FILE is required");
    if (!o.request) refuse("init needs --request FILE: the user's words, verbatim");
    if (!underRun(o.card)) refuse(`${o.card} is not under a run directory (none of its parents holds ${TEMP_CONTEXT})`);
    if (fs.existsSync(o.card)) refuse(`${o.card} exists: a card is made once; add rows to it`);
    const read = (f, what) => { try { return fs.readFileSync(f, "utf8"); } catch (e) { return refuse(`cannot read ${what} ${f}: ${e.message}`); } };
    const card = emptyCard();
    const request = read(o.request, "the request");
    if (!request.trim()) refuse("the request is empty");
    card.request.push({ at, text: request.replace(/\n+$/, "") });
    if (o.plan) card.plan.push({ at, text: read(o.plan, "the plan").replace(/\n+$/, "") });
    save(o.card, card);
    return [`CARD=${path.resolve(o.card)}`];
  }
  const card = load(o.card);
  if (o.command === "add") {
    if (!o.kind) refuse(`add needs a kind: ${Object.keys(FLAGS).join(", ")}`);
    const line = addRow(card, o.kind, o.flags, at);
    save(o.card, card);
    return [line];
  }
  if (o.command === "show") return show(card, o.card, at);
  const problems = check(card, o.card);
  process.exitCode = problems.length ? 1 : 0;
  return [...problems, `PROBLEMS=${problems.length}`];
}

const isMain = (() => {
  try { return fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
})();

if (isMain) {
  const o = parseArgs(process.argv.slice(2));
  if (o.help) { process.stdout.write(USAGE); process.exit(0); }
  try {
    if (o.error) refuse(o.error);
    process.stdout.write(`${main(o).join("\n")}\n`);
  } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    process.stdout.write(`ERROR=${e.message}\n`);
    process.exitCode = 2;
  }
}
