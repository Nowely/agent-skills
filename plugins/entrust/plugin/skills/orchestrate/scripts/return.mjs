#!/usr/bin/env node
// Checks an agent's return file against the five fields and prints a verdict. For native agents.
//
//   node return.mjs --file FILE [--handback FILE]
//   node return.mjs --help
//
// Why a script: a return file is the authority and the hand-back a short pointer to it, so a file that
// misses a field or breaks a cap should be found by its writer before it hands back, not by the coordinator
// after. The labels come from lint-draft.mjs and the caps from schemas/five-fields.schema.json, checked by
// json-schema.mjs: this script owns neither. It writes nothing, never reads ENTRUST_TEMP_CONTEXT (a shell
// keeps no environment between calls) and takes the file by --file, refusing a path that is not under a run
// directory. It prints no hand-back to copy: the hand-back is the agent's own text.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { underRun } from "./card.mjs";
import { FIVE } from "./lint-draft.mjs";
import { validateValue } from "./json-schema.mjs";
import { TEMP_CONTEXT } from "./temp-dir.mjs";

export const MAX_FINDINGS = 10;
const FIELDS = ["status", "result", "evidence", "artifacts", "open"];
const LISTS = new Set(["evidence", "artifacts", "open"]);
const SCHEMA = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "schemas", "five-fields.schema.json");

const USAGE = `return — check an agent's return file against the five fields. For native agents only.

  node return.mjs --file FILE [--handback FILE]

FILE is required and must lie under a run directory (one holding ${TEMP_CONTEXT}); the environment is
never consulted and nothing is written. External routes keep their own contract (the driver checks the
answer against the same schema; the launcher prints ANSWER=): this script is not for them.

FILE holds the five labelled blocks, each label at the start of a line: status:, result:, evidence:,
artifacts:, open:. status is done, partial or blocked; result is text; the others are lists, one "- " item
each (none, or no item, is an empty list). The labels are lint-draft.mjs's and the caps are
schemas/five-fields.schema.json's, checked by json-schema.mjs.

Prints one line per field:
  FIELD=<name>: ok | missing | invalid (<why>)
then, with --handback, one line for it:
  HANDBACK=ok | invalid (<why>)
then, always:
  PROBLEMS=<n>               the last line
Exit 0 with no problem, 1 with any, 2 when nothing was checked (ERROR=<reason>).

--handback FILE  the hand-back text the agent will give: it must name FILE and hold at most ${MAX_FINDINGS} lines of
                 findings besides its status, its one-sentence result and FILE's path. Counts lines; copies none.
`;

class Refusal extends Error {}
const refuse = (why) => { throw new Refusal(why); };

// card.mjs's check: only the file's own location is read, never the environment. Its refusal is its own class.
const underRunFile = (file) => { try { return underRun(file); } catch (e) { return refuse(e.message); } };

// The five blocks of a return file: { blocks: {label: text}, problems: [...] }.
export function parseReturn(text) {
  const blocks = {}, problems = [];
  let label = null;
  for (const line of text.split("\n")) {
    const m = FIVE.exec(line);
    if (m) {
      label = m[1].toLowerCase();
      if (label in blocks) problems.push([label, "invalid", "written twice"]);
      blocks[label] = line.slice(m[0].length).trim();
    } else if (label) blocks[label] += `\n${line}`;
  }
  return { blocks, problems };
}

const clean = (s) => s.replace(/^\s+|\s+$/g, "");
const none = (s) => /^(?:none|-|—|n\/a|нет)\.?$/i.test(s);

function toItems(block) {
  const items = [];
  for (const raw of block.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const b = /^(?:[-*]|\d+[.)])\s+(.*)$/.exec(line);
    if (b) items.push(b[1]);
    else if (items.length) items[items.length - 1] += ` ${line}`;
    else items.push(line);
  }
  return items.filter((i) => !none(i));
}

export function checkReturn(text, schema) {
  const { blocks, problems } = parseReturn(text);
  const value = {};
  for (const f of FIELDS) {
    if (!(f in blocks)) continue;
    const b = blocks[f];
    if (f === "status") value.status = b.split(/\s/)[0].replace(/[`*]/g, "").toLowerCase();
    else if (f === "result") value.result = clean(b);
    else value[f] = toItems(b);
  }
  const bad = new Map(problems.map(([f, , why]) => [f, why]));
  for (const e of validateValue(schema, value)) {
    const f = /^\$\.(\w+)/.exec(e)?.[1];
    if (f && f in blocks && !bad.has(f)) bad.set(f, e.replace(/^\$\.\w+(\[\d+\])?:\s*/, (_, i) => (i ? `item ${Number(i.slice(1, -1)) + 1}: ` : "")));
  }
  if ("result" in value && !value.result && !bad.has("result")) bad.set("result", "empty");
  return FIELDS.map((f) => (f in blocks ? (bad.has(f) ? [f, "invalid", bad.get(f)] : [f, "ok"]) : [f, "missing"]));
}

export function checkHandback(text, file) {
  if (!text.includes(path.resolve(file)) && !text.includes(file)) return "does not name the return file's path";
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const findings = lines.filter((l) => !/^(?:[-*]\s+)?(?:\*\*)?(?:status|result)(?:\*\*)?:/i.test(l) && !l.includes(file) && !l.includes(path.resolve(file)));
  return findings.length > MAX_FINDINGS ? `${findings.length} lines of findings, at most ${MAX_FINDINGS}` : null;
}

function parseArgs(argv) {
  const o = { file: null, handback: null, help: false, error: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") { o.help = true; continue; }
    if (a === "--file" || a === "--handback") {
      const v = argv[++i];
      if (v === undefined) { o.error = `${a} needs a value`; break; }
      o[a.slice(2)] = v;
    } else { o.error = a.startsWith("--") ? `unknown flag ${a}` : `unexpected argument ${a}`; break; }
  }
  return o;
}

function main(o) {
  if (!o.file) refuse("--file FILE is required");
  if (!underRunFile(o.file)) refuse(`${o.file} is not under a run directory (none of its parents holds ${TEMP_CONTEXT})`);
  const read = (f, what) => { try { return fs.readFileSync(f, "utf8"); } catch (e) { return refuse(`cannot read ${what} ${f}: ${e.message}`); } };
  const text = read(o.file, "the return file");
  const schema = JSON.parse(fs.readFileSync(SCHEMA, "utf8"));
  const rows = checkReturn(text, schema);
  const out = rows.map(([f, s, why]) => `FIELD=${f}: ${s}${why ? ` (${why})` : ""}`);
  let n = rows.filter(([, s]) => s !== "ok").length;
  if (o.handback) {
    const why = checkHandback(read(o.handback, "the hand-back"), o.file);
    out.push(`HANDBACK=${why ? `invalid (${why})` : "ok"}`);
    if (why) n++;
  }
  process.exitCode = n ? 1 : 0;
  return [...out, `PROBLEMS=${n}`];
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
