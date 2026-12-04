// The lock run-all.mjs holds for the length of a full run: a file holding the pid of the run. Two full runs
// at once share locks and ports and report reds the code does not have, so a second one is refused.
// A lock whose pid is not alive is stale and is taken over.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const LOCK_EXIT = 75;
export const lockPath = () => process.env.RUN_ALL_LOCK || path.join(os.tmpdir(), "entrust-run-all.lock");

const alive = (pid) => {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
};

const identity = (file) => {
  try {
    const st = fs.statSync(file, { bigint: true });
    return { dev: st.dev, ino: st.ino, body: fs.readFileSync(file, "utf8").trim() };
  } catch { return null; }
};
const same = (a, b) => !!a && !!b && a.dev === b.dev && a.ino === b.ino && a.body === b.body;
const livePid = (body) => { const n = Number.parseInt(body, 10); return Number.isInteger(n) && n > 0 && alive(n) ? n : 0; };

// { ok: true, release } when taken; { ok: false, pid } when a live run holds it.
// The lock is published whole: a unique file is written, then `link`ed into place, which fails when the lock exists,
// so no reader sees an empty lock. A stale lock is renamed to a name of this run's own, which one contender wins
// (the others get ENOENT); the moved file is compared by dev:ino and body with what was judged stale, and when it is
// another lock (a faster contender installed its own between the read and the rename) it is linked back and this
// contender is refused. Remaining window: between that rename and the link-back a third contender can find the lock
// absent and take it, and the link-back then fails. `hooks` are test seams for forcing an interleaving.
export function acquire(file = lockPath(), pid = process.pid, hooks = {}) {
  const unique = (tag) => `${file}.${crypto.randomBytes(8).toString("hex")}.${tag}`;
  const tmp = unique("tmp"), moved = unique("old");
  const mine = { ok: true, release: () => { try { if (fs.readFileSync(file, "utf8").trim() === String(pid)) fs.unlinkSync(file); } catch { /* gone */ } } };
  const publish = () => {
    try { fs.linkSync(tmp, file); return true; } catch (e) { if (e.code !== "EEXIST") throw e; return false; }
  };
  try {
    fs.writeFileSync(tmp, `${pid}\n`);
    for (let attempt = 0; attempt < 3; attempt++) {
      if (publish()) return mine;
      const seen = identity(file);
      if (!seen) continue;
      const held = livePid(seen.body);
      if (held) return { ok: false, pid: held };
      hooks.afterStaleRead?.();
      try { fs.renameSync(file, moved); } catch { continue; }
      hooks.afterMove?.();
      if (!same(identity(moved), seen)) {
        // Not the lock judged stale: put it back; a live holder is then refused.
        try { fs.linkSync(moved, file); } catch { /* a third contender holds it now */ }
        const now = livePid(identity(file)?.body ?? "");
        return { ok: false, pid: now || NaN };
      }
      if (publish()) return mine;
    }
    return { ok: false, pid: livePid(identity(file)?.body ?? "") || NaN };
  } finally {
    fs.rmSync(tmp, { force: true });
    fs.rmSync(moved, { force: true });
  }
}
