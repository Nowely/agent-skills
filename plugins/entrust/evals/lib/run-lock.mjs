// The lock run-all.mjs holds for the length of a full run: a file holding the pid of the run. Two full runs
// at once share locks and ports and report reds the code does not have, so a second one is refused.
// A lock whose pid is not alive is stale and is taken over.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const LOCK_EXIT = 75;
export const lockPath = () => process.env.RUN_ALL_LOCK || path.join(os.tmpdir(), "entrust-run-all.lock");

const alive = (pid) => {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
};

// { ok: true, release } when taken; { ok: false, pid } when a live run holds it.
export function acquire(file = lockPath(), pid = process.pid) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      fs.writeFileSync(file, `${pid}\n`, { flag: "wx" });
      return { ok: true, release: () => { try { if (fs.readFileSync(file, "utf8").trim() === String(pid)) fs.unlinkSync(file); } catch { /* gone */ } } };
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
    let held = NaN;
    try { held = Number.parseInt(fs.readFileSync(file, "utf8"), 10); } catch { continue; }
    if (Number.isInteger(held) && held > 0 && alive(held)) return { ok: false, pid: held };
    try { fs.unlinkSync(file); } catch { /* another run took it over first; try again */ }
  }
  return { ok: false, pid: NaN };
}
