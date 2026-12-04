#!/usr/bin/env node
// Does skills/orchestrate/scripts/return.mjs accept a well-formed return file, name what is missing or over
// its cap, refuse a file outside a run, and write nothing?
//
//   node evals/return.test.mjs
//
// A return file is the agent's authority and its hand-back a pointer, so a bad file should be found by its
// writer. Each case is a way the file went wrong or the check was skipped.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ROOT, registry, runCases, skip, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const RETURN = path.join(ROOT, "skills", "orchestrate", "scripts", "return.mjs");
const TMP = tempDir("return-test-");
let n = 0;

const GOOD = `status: done
result: The change is in.
evidence:
- node a.test.mjs exit 0, 3 cases
artifacts:
- plugins/x/a.mjs
open: none
`;
const fresh = () => {
  const dir = path.join(TMP, `run-${n++}`);
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, ".entrust-run.json"), "{}");
  return dir;
};
const put = (dir, text, name = "r.md") => { const f = path.join(dir, name); fs.writeFileSync(f, text); return f; };
const run = async (args, opts = {}) => {
  const r = await spawnNode([...(opts.nodeArgs ?? []), RETURN, ...args], { env: { TMPDIR: TMP, ...(opts.env ?? {}) }, killAfterMs: 30_000 }).done;
  const lines = r.out.replace(/\n$/, "").split("\n");
  return { ...r, lines, last: lines[lines.length - 1] };
};
const all = (...rs) => { const bad = rs.filter((r) => r !== true); return bad.length === 0 || bad.join("; "); };

test("a valid return file is accepted",
  "a well-formed file must not be refused, or the writer learns to ignore the check",
  async () => {
    const d = fresh();
    const r = await run(["--file", put(d, GOOD)]);
    return all(
      r.code === 0 || `exit ${r.code}: ${r.out}`,
      r.last === "PROBLEMS=0" || `last line ${r.last}`,
      r.lines.filter((l) => l.startsWith("FIELD=") && l.endsWith(": ok")).length === 5 || `fields: ${r.out}`,
    );
  });

test("a file missing a field is refused and the field is named",
  "the writer must be told which field to add, not only that the file is wrong",
  async () => {
    const d = fresh();
    const r = await run(["--file", put(d, GOOD.replace(/^evidence:\n- .*\n/m, ""))]);
    return all(
      r.code === 1 || `exit ${r.code}`,
      r.lines.includes("FIELD=evidence: missing") || `evidence not named: ${r.out}`,
      r.last === "PROBLEMS=1" || `last line ${r.last}`,
    );
  });

test("a list item or indented line that begins with a label word is content, not a second block",
  "an evidence item such as `- status: 200` must not be refused as a repeated label",
  async () => {
    const d = fresh();
    const r = await run(["--file", put(d, GOOD.replace("- node a.test.mjs exit 0, 3 cases", "- status: 200 from the probe\n  result: kept as a continuation\n- open: none of these"))]);
    return (r.code === 0 && r.last === "PROBLEMS=0") || `exit ${r.code}: ${r.out}`;
  });

test("a status outside the three words and a result over the schema's cap are refused",
  "the caps have one owner, the shipped schema; the script must apply it, not restate it",
  async () => {
    const d = fresh();
    const cap = JSON.parse(fs.readFileSync(path.join(ROOT, "skills", "orchestrate", "schemas", "five-fields.schema.json"), "utf8")).properties.result.maxLength;
    const over = await run(["--file", put(d, GOOD.replace("The change is in.", "x".repeat(cap + 1)))]);
    const exact = await run(["--file", put(d, GOOD.replace("The change is in.", "x".repeat(cap)), "b.md")]);
    const status = await run(["--file", put(d, GOOD.replace("status: done", "status: finished"), "c.md")]);
    const tmpl = await run(["--file", put(d, GOOD.replace("status: done", "status: done | partial | blocked"), "d.md")]);
    const ticks = await run(["--file", put(d, GOOD.replace("status: done", "status: `Done`"), "e.md")]);
    return all(
      (tmpl.code === 1 && /^FIELD=status: invalid/m.test(tmpl.out)) || `template status: ${tmpl.code} ${tmpl.out}`,
      ticks.code === 0 || `a backticked status: ${ticks.out}`,
      (over.code === 1 && /^FIELD=result: invalid \(longer than \d+ characters\)$/m.test(over.out)) || `over cap: ${over.code} ${over.out}`,
      exact.code === 0 || `a result at the cap: ${exact.out}`,
      (status.code === 1 && /^FIELD=status: invalid/m.test(status.out)) || `status: ${status.code} ${status.out}`,
    );
  });

test("a path outside a run directory is refused, and the environment's run context is not consulted",
  "X1 objection 1: a shell keeps no environment between calls, so a file found through ENTRUST_TEMP_CONTEXT could be a stray one",
  async () => {
    const outside = [os.tmpdir(), "/tmp"].find((d) => {
      for (let at = path.resolve(d); ; at = path.dirname(at)) {
        if (fs.existsSync(path.join(at, ".entrust-run.json"))) return false;
        if (path.dirname(at) === at) return true;
      }
    });
    if (!outside) return skip("every temporary directory here lies inside a run");
    const dir = fs.mkdtempSync(path.join(outside, "return-stray-"));
    try {
      const f = put(dir, GOOD);
      const context = JSON.stringify({ version: 1, root: TMP, project: "p", run: "run-1", scope: dir, projectRoot: dir });
      const a = await run(["--file", f], { env: { ENTRUST_TEMP_CONTEXT: context } });
      const b = await run([]);
      return all(
        (a.code === 2 && /^ERROR=.*not under a run directory/.test(a.out)) || `stray file: ${a.code} ${a.out}`,
        (b.code === 2 && /^ERROR=--file FILE is required/.test(b.out)) || `no file: ${b.code} ${b.out}`,
      );
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });

test("the script writes nothing",
  "the card has one writer and the return file is the agent's; a validator that writes could make a second card or edit the file",
  async () => {
    const d = fresh();
    const f = put(d, GOOD);
    const list = () => fs.readdirSync(d).sort().map((x) => `${x}:${fs.statSync(path.join(d, x)).mtimeMs}:${fs.readFileSync(path.join(d, x), "utf8").length}`).join("|");
    const before = list();
    await run(["--file", f]);
    await run(["--file", put(d, "nothing\n", "bad.md")]);
    const after = list().split("|").filter((x) => !x.startsWith("bad.md:")).join("|");
    return before.split("|").every((x) => after.includes(x)) && fs.readdirSync(d).length === 3 || `the directory changed: ${fs.readdirSync(d)}`;
  });

// A preload that records every file the script reads, and can make the schema unreadable.
const preload = path.join(TMP, "preload.mjs");
fs.writeFileSync(preload, `import fs from "node:fs";
const real = fs.readFileSync;
const log = process.env.READ_LOG;
fs.readFileSync = function (f, ...a) {
  if (log && typeof f === "string") fs.appendFileSync(log, f + "\\n");
  if (process.env.BREAK_SCHEMA && String(f).endsWith("five-fields.schema.json")) throw new Error("schema unreadable");
  return real.call(this, f, ...a);
};
`);

test("loading the script reads no adapter.json, and a crash has an exit code of its own",
  "E226: the label pattern came through lint-draft.mjs, whose load reads every adapter declaration, and a crash ended with 1, the code for 'problems found'",
  async () => {
    const d = fresh();
    const f = put(d, GOOD);
    const log = path.join(TMP, `reads-${n++}.log`);
    const a = await run(["--file", f], { nodeArgs: ["--import", preload], env: { READ_LOG: log } });
    const reads = fs.existsSync(log) ? fs.readFileSync(log, "utf8").split("\n").filter(Boolean) : [];
    const b = await run(["--file", f], { nodeArgs: ["--import", preload], env: { BREAK_SCHEMA: "1" } });
    return all(
      a.code === 0 || `exit ${a.code}: ${a.out}`,
      !reads.some((x) => x.endsWith("adapter.json")) || `read ${reads.filter((x) => x.endsWith("adapter.json")).length} adapter.json`,
      reads.some((x) => x.endsWith("five-fields.schema.json")) || "the preload recorded no read (the check proves nothing)",
      (b.code === 3 && /^ERROR=crash: /m.test(b.out)) || `crash: ${b.code} ${b.out}`,
    );
  });

test("--help exits 0, says the script is for native agents, and a bad flag is refused",
  "the page names this script by its help; a bad call must not run a check",
  async () => {
    const h = await run(["--help"]);
    const a = await run(["--nope"]);
    return all(
      (h.code === 0 && /^return — /.test(h.out) && /native agents only/.test(h.out)) || `help: ${h.code}`,
      (a.code === 2 && /^ERROR=unknown flag --nope/.test(a.out)) || `bad flag: ${a.code} ${a.out}`,
    );
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
