#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RUN_MARKER = ".terse-run.json";
export const KNOWN_ARTIFACTS = ["contract.md", "requirements.md", "purpose.md", "context.md", "questions.md", "audit.md", "01-plan.md", "02-plan.md", "01-draft.md", "02-repaired.md"];

const component = (s) => typeof s === "string" && s.length > 0 && !s.includes("\0")
  && !s.includes("/") && !s.includes("\\") && path.basename(s) === s && s !== "." && s !== "..";

function existingDirectory(dir, label = "directory") {
  const resolved = path.resolve(dir);
  let st;
  try { st = fs.lstatSync(resolved); }
  catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
  const why = st.isSymbolicLink() ? "is a symbolic link" : !st.isDirectory() ? "is not a directory"
    : typeof process.getuid === "function" && st.uid !== process.getuid()
      ? `belongs to uid ${st.uid}, not to this user` : null;
  if (why) throw new Error(`${label} ${dir} ${why}`);
  return fs.realpathSync(resolved);
}

function existingRoot(root, label = "temporary root") {
  let real;
  try { real = fs.realpathSync(path.resolve(root)); }
  catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
  const st = fs.lstatSync(real);
  if (!st.isDirectory()) throw new Error(`${label} ${root} is not a directory`);
  return real;
}

function privateDirectory(dir) {
  try { fs.lstatSync(dir); }
  catch (e) {
    if (e.code !== "ENOENT") throw e;
    try { fs.mkdirSync(dir, { mode: 0o700 }); }
    catch (made) { if (made.code !== "EEXIST") throw made; }
  }
  const st = fs.lstatSync(dir);
  const why = st.isSymbolicLink() ? "is a symbolic link" : !st.isDirectory() ? "is not a directory"
    : typeof process.getuid === "function" && st.uid !== process.getuid()
      ? `belongs to uid ${st.uid}, not to this user` : null;
  if (why) throw new Error(`temporary directory ${dir} ${why}`);
}

function directoryChain(base, parts) {
  let dir = base;
  for (const part of parts) {
    if (!component(part)) throw new Error(`invalid path component ${JSON.stringify(part)}`);
    dir = path.join(dir, part);
    privateDirectory(dir);
  }
  return dir;
}

function temporaryRoot(root) {
  if (!path.isAbsolute(root)) throw new Error(`root must be an absolute path, got ${JSON.stringify(root)}`);
  let at = path.resolve(root);
  const tail = [];
  while (!fs.existsSync(at) && path.dirname(at) !== at) { tail.unshift(path.basename(at)); at = path.dirname(at); }
  return directoryChain(fs.realpathSync(at), tail);
}

function resolveProject(cwd = process.cwd()) {
  const realCwd = fs.realpathSync(cwd);
  const git = spawnSync("git", ["-C", realCwd, "rev-parse", "--show-toplevel"], { encoding: "utf8", timeout: 5000 });
  const projectRoot = git.status === 0 ? fs.realpathSync(git.stdout.trim()) : realCwd;
  return { projectRoot, project: path.basename(projectRoot) || "root" };
}

export function initRun({ slug, root = null, cwd = process.cwd(), tmp = os.tmpdir() } = {}) {
  if (!component(slug)) throw new Error(`slug must be a single path component, got ${JSON.stringify(slug)}`);
  const { projectRoot, project } = resolveProject(cwd);
  const hex = crypto.randomBytes(6).toString("hex");
  const run = root
    ? directoryChain(temporaryRoot(root), [`terse-${slug}-${hex}`])
    : directoryChain(temporaryRoot(tmp), ["terse", project, `run-${slug}-${hex}`]);
  const meta = { version: 1, project, projectRoot, slug, createdAt: new Date().toISOString() };
  fs.writeFileSync(path.join(run, RUN_MARKER), JSON.stringify(meta) + "\n", { mode: 0o600, flag: "wx" });
  return run;
}

function scanArtifacts(dir) {
  const artifacts = [];
  let maxMtime = 0;
  for (const name of KNOWN_ARTIFACTS) {
    try {
      const ast = fs.lstatSync(path.join(dir, name));
      if (!ast.isSymbolicLink() && ast.isFile() && (typeof process.getuid !== "function" || ast.uid === process.getuid())) {
        artifacts.push(name);
        if (ast.mtimeMs > maxMtime) maxMtime = ast.mtimeMs;
      }
    } catch { /* absent artifact */ }
  }
  return { artifacts, maxMtime };
}

export function latestRun({ root = null, cwd = process.cwd(), tmp = os.tmpdir(), slug = null } = {}) {
  if (!path.isAbsolute(root ?? tmp)) throw new Error("root must be an absolute path");
  if (slug !== null && !component(slug)) throw new Error(`slug must be a single path component, got ${JSON.stringify(slug)}`);
  const { projectRoot, project } = root ? { projectRoot: null, project: null } : resolveProject(cwd);
  const container = root
    ? existingRoot(root, "run root")
    : (() => {
        const realTmp = existingRoot(tmp, "temporary root");
        const terseDir = realTmp ? existingDirectory(path.join(realTmp, "terse"), "terse root") : null;
        return terseDir ? existingDirectory(path.join(terseDir, project), "project root") : null;
      })();
  if (!container) return { run: null, artifacts: [], rootArtifacts: [] };

  const prefix = `${root ? "terse-" : "run-"}${slug ? `${slug}-` : ""}`;
  let best = null;
  for (const entry of fs.readdirSync(container, { withFileTypes: true })) {
    if (!entry.name.startsWith(prefix)) continue;
    const dirPath = path.join(container, entry.name);
    let dirSt, ctxSt, meta;
    try { dirSt = fs.lstatSync(dirPath); } catch { continue; }
    if (dirSt.isSymbolicLink() || !dirSt.isDirectory()) continue;
    if (typeof process.getuid === "function" && dirSt.uid !== process.getuid()) continue;
    try { ctxSt = fs.lstatSync(path.join(dirPath, RUN_MARKER)); } catch { continue; }
    if (ctxSt.isSymbolicLink() || !ctxSt.isFile()) continue;
    if (typeof process.getuid === "function" && ctxSt.uid !== process.getuid()) continue;
    try { meta = JSON.parse(fs.readFileSync(path.join(dirPath, RUN_MARKER), "utf8")); } catch { continue; }
    if (meta?.version !== 1 || (!root && meta.projectRoot !== projectRoot) || (slug !== null && meta.slug !== slug)) continue;

    const scanned = scanArtifacts(dirPath);
    const mtimeMs = Math.max(dirSt.mtimeMs, ctxSt.mtimeMs, scanned.maxMtime);
    if (!best || mtimeMs > best.mtimeMs || (mtimeMs === best.mtimeMs && dirPath.localeCompare(best.run) > 0)) {
      best = { run: dirPath, mtimeMs, artifacts: scanned.artifacts };
    }
  }
  const rootArtifacts = root ? scanArtifacts(container).artifacts : [];
  if (!best) return { run: null, artifacts: [], rootArtifacts };
  return { run: best.run, artifacts: best.artifacts, rootArtifacts };
}

const USAGE = `usage: node run.mjs <init|latest> [options]

Commands:
  init [--root <dir>] [--cwd <dir>] <slug>             create a private terse run directory; prints absolute path
  latest [--root <dir>] [--cwd <dir>] [--slug <slug>]  print RUN=<path|none>, ARTIFACTS=<csv|none>, and optional ROOT_ARTIFACTS=<csv>
`;

function parseArgs(args) {
  const opts = {};
  const pos = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--root" || a === "--cwd" || a === "--slug") {
      if (Object.hasOwn(opts, a)) throw new Error(`duplicate option ${a}`);
      const val = args[++i];
      if (val === undefined || val === "" || val.startsWith("--")) throw new Error(`missing value for ${a}`);
      opts[a] = val;
    } else if (a.startsWith("-")) {
      throw new Error(`unknown option ${a}`);
    } else {
      pos.push(a);
    }
  }
  return { opts, pos };
}

export function runCli(argv = process.argv.slice(2)) {
  try {
    if (argv.length === 1 && (argv[0] === "--help" || argv[0] === "-h")) {
      process.stdout.write(USAGE);
      return;
    }
    const [cmd, ...rest] = argv;
    if (!cmd) throw new Error("usage: node run.mjs <init|latest>");
    const { opts, pos } = parseArgs(rest);
    if (cmd === "init") {
      if (opts["--slug"] !== undefined || pos.length !== 1) throw new Error("usage: node run.mjs init [--root <dir>] [--cwd <dir>] <slug>");
      console.log(initRun({ slug: pos[0], root: opts["--root"] ?? null, cwd: opts["--cwd"] ?? process.cwd() }));
      return;
    }
    if (cmd === "latest") {
      if (pos.length !== 0) throw new Error("usage: node run.mjs latest [--root <dir>] [--cwd <dir>] [--slug <slug>]");
      const info = latestRun({ root: opts["--root"] ?? null, cwd: opts["--cwd"] ?? process.cwd(), slug: opts["--slug"] ?? null });
      console.log(`RUN=${info.run ?? "none"}`);
      console.log(`ARTIFACTS=${info.artifacts.length ? info.artifacts.join(",") : "none"}`);
      if (info.rootArtifacts.length) console.log(`ROOT_ARTIFACTS=${info.rootArtifacts.join(",")}`);
      return;
    }
    throw new Error(`unknown command ${cmd}; expected init or latest`);
  } catch (e) {
    process.stderr.write(`terse: ${e.message}\n`);
    process.exitCode = 2;
  }
}

const isMain = (() => {
  try { return fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url)); }
  catch { return false; }
})();

if (isMain) runCli(process.argv.slice(2));
