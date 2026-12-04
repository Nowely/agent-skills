#!/usr/bin/env node
// Does run-all.mjs refuse a second full run while one is live, and take over a lock nobody holds?
//
//   node evals/run-lock.test.mjs
//
// Two full runs at once share locks and report reds the code does not have (E222). The lock is a file holding
// the pid of the run. The refusal is exercised on the real run-all.mjs with a live pid in the lock, which
// returns before any suite starts; the takeover and release are exercised on the lock module.

import fs from "node:fs";
import path from "node:path";
import { EVALS, registry, runCases, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const { LOCK_EXIT, acquire } = await import(path.join(EVALS, "lib", "run-lock.mjs"));
const RUN_ALL = path.join(EVALS, "run-all.mjs");
const TMP = tempDir("run-lock-test-");
let n = 0;
const lockFile = () => path.join(TMP, `lock-${n++}`);
const all = (...rs) => { const bad = rs.filter((r) => r !== true); return bad.length === 0 || bad.join("; "); };

// A pid that is certainly not alive: a child that has exited.
const deadPid = async () => { const r = spawnNode(["-e", "0"]); await r.done; return r.child.pid; };

test("a second full run is refused with one line and a distinct exit code, and the live run's lock is untouched",
  "E222: concurrent full runs shared a lock and reported false reds",
  async () => {
    const f = lockFile();
    fs.writeFileSync(f, `${process.pid}\n`);
    const r = await spawnNode([RUN_ALL], { env: { RUN_ALL_LOCK: f }, killAfterMs: 30_000 }).done;
    const lines = r.out.trim().split("\n");
    return all(
      r.code === LOCK_EXIT && LOCK_EXIT === 75 || `exit ${r.code}`,
      (lines.length === 1 && /^run-all: another full run is live \(pid \d+/.test(lines[0])) || `output: ${r.out}`,
      fs.readFileSync(f, "utf8").trim() === String(process.pid) || "the lock was changed",
    );
  });

test("a stale lock is taken over, and release removes only the holder's own lock",
  "a crashed run must not block every later run",
  async () => {
    const f = lockFile();
    fs.writeFileSync(f, `${await deadPid()}\n`);
    const a = acquire(f, process.pid);
    const held = fs.readFileSync(f, "utf8").trim();
    const second = acquire(f, process.pid + 1);
    a.release();
    const gone = !fs.existsSync(f);
    fs.writeFileSync(f, "999999999\n");
    const garbage = acquire(f, process.pid);
    fs.writeFileSync(f, "not a pid\n");
    const junk = acquire(f, process.pid);
    return all(
      a.ok || "the stale lock was not taken over",
      held === String(process.pid) || `lock holds ${held}`,
      (!second.ok && second.pid === process.pid) || "a live holder was not refused",
      gone || "release left the lock",
      garbage.ok || "a lock of a dead pid was refused",
      junk.ok || "a lock with no pid was refused",
    );
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
