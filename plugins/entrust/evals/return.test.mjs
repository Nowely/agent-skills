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
  const r = await spawnNode([RETURN, ...args], { env: { TMPDIR: TMP, ...(opts.env ?? {}) }, killAfterMs: 30_000 }).done;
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

test("a status outside the three words and a result over the schema's cap are refused",
  "the caps have one owner, the shipped schema; the script must apply it, not restate it",
  async () => {
    const d = fresh();
    const cap = JSON.parse(fs.readFileSync(path.join(ROOT, "skills", "orchestrate", "schemas", "five-fields.schema.json"), "utf8")).properties.result.maxLength;
    const over = await run(["--file", put(d, GOOD.replace("The change is in.", "x".repeat(cap + 1)))]);
    const exact = await run(["--file", put(d, GOOD.replace("The change is in.", "x".repeat(cap)), "b.md")]);
    const status = await run(["--file", put(d, GOOD.replace("status: done", "status: finished"), "c.md")]);
    return all(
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
    const h = put(d, `status: done\nresult: ok.\n${f}\n`, "h.txt");
    const list = () => fs.readdirSync(d).sort().map((x) => `${x}:${fs.statSync(path.join(d, x)).mtimeMs}:${fs.readFileSync(path.join(d, x), "utf8").length}`).join("|");
    const before = list();
    await run(["--file", f]);
    await run(["--file", f, "--handback", h]);
    await run(["--file", put(d, "nothing\n", "bad.md")]);
    const after = list().split("|").filter((x) => !x.startsWith("bad.md:")).join("|");
    return before.split("|").every((x) => after.includes(x)) && fs.readdirSync(d).length === 4 || `the directory changed: ${fs.readdirSync(d)}`;
  });

test("a hand-back must name the file and keep to ten lines of findings",
  "the owner chose ten lines of findings besides status, result and the file's path",
  async () => {
    const d = fresh();
    const f = put(d, GOOD);
    const ok = put(d, `status: done\nresult: Done.\n${Array.from({ length: 10 }, (_, i) => `- finding ${i}`).join("\n")}\nreturn: ${f}\n`, "ok.txt");
    const long = put(d, `status: done\nresult: Done.\n${Array.from({ length: 11 }, (_, i) => `- finding ${i}`).join("\n")}\nreturn: ${f}\n`, "long.txt");
    const bare = put(d, "status: done\nresult: Done.\n- a finding\n", "bare.txt");
    const a = await run(["--file", f, "--handback", ok]);
    const b = await run(["--file", f, "--handback", long]);
    const c = await run(["--file", f, "--handback", bare]);
    return all(
      (a.code === 0 && a.lines.includes("HANDBACK=ok")) || `ten lines: ${a.code} ${a.out}`,
      (b.code === 1 && /^HANDBACK=invalid \(11 lines/m.test(b.out)) || `eleven lines: ${b.code} ${b.out}`,
      (c.code === 1 && /^HANDBACK=invalid \(does not name/m.test(c.out)) || `no path: ${c.code} ${c.out}`,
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
