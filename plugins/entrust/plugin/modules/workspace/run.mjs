#!/usr/bin/env node
import fs from "node:fs";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const TEMP_KINDS = ["checks", "cleanup", "evals", "agents"];
export const TEMP_OWNER = ".entrust-owner.json";
export const TEMP_CONTEXT = ".entrust-run.json";
export const PATH_KEY = /^[a-zA-Z0-9._-]+-[a-f0-9]{12}$/;
export const KNOWN_ARTIFACTS = ["contract.md", "requirements.md", "state.md", "plan.md", "review.json", "answers.md", "scorecard.md"];
const CONTEXT_ENV = "ENTRUST_TEMP_CONTEXT";
const component = (s) => typeof s === "string" && s.length > 0 && !s.includes("\0")
  && path.basename(s) === s && s !== "." && s !== "..";
const under = (p, base) => p === base || p.startsWith(base + path.sep);
const key = (p, label = path.basename(p)) => `${label.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 24) || "project"}-${crypto.createHash("sha256").update(p).digest("hex").slice(0, 12)}`;

function existingDirectory(dir, label = "temporary directory") {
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
    if (!component(part)) throw new Error("the temporary context contains an invalid path component");
    dir = path.join(dir, part); privateDirectory(dir);
  }
  return dir;
}

function canonicalPath(p) {
  let at = path.resolve(p);
  const tail = [];
  while (!fs.existsSync(at) && path.dirname(at) !== at) { tail.unshift(path.basename(at)); at = path.dirname(at); }
  return path.join(fs.realpathSync(at), ...tail);
}

function temporaryRoot(root) {
  if (!path.isAbsolute(root)) throw new Error("the temporary root must be absolute");
  let at = path.resolve(root);
  const tail = [];
  while (!fs.existsSync(at) && path.dirname(at) !== at) { tail.unshift(path.basename(at)); at = path.dirname(at); }
  return directoryChain(fs.realpathSync(at), tail);
}

function resolveProject(cwd = process.cwd()) {
  const realCwd = fs.realpathSync(cwd);
  const git = spawnSync("git", ["-C", realCwd, "rev-parse", "--show-toplevel"], { encoding: "utf8", timeout: 5000 });
  const projectRoot = git.status === 0 ? fs.realpathSync(git.stdout.trim()) : realCwd;
  const project = path.basename(projectRoot) || "root";
  return { realCwd, projectRoot, project };
}

function inheritedContext(root, { create = true } = {}) {
  if (!process.env[CONTEXT_ENV]) return null;
  let c;
  try { c = JSON.parse(process.env[CONTEXT_ENV]); }
  catch { throw new Error("the temporary run context is not valid JSON"); }
  if (c?.version !== 1 || !path.isAbsolute(c.root ?? "") || !component(c.project)
      || !component(c.run) || !path.isAbsolute(c.scope ?? "") || !path.isAbsolute(c.projectRoot ?? "")
      || c.root !== path.resolve(c.root) || c.scope !== path.resolve(c.scope))
    throw new Error("the temporary run context is invalid");
  const runDir = path.join(c.root, "entrust", c.project, c.run);
  if (!under(c.scope, runDir)) throw new Error("the temporary scope is outside its run");
  // Marked child scratch narrows the scope; an unrelated TMPDIR starts a separate context.
  if (root !== c.root && root !== c.scope) {
    if (!under(root, c.scope)) return null;
    const marker = path.join(root, TEMP_OWNER);
    let owner;
    try {
      const st = fs.lstatSync(marker);
      if (!st.isFile() || (typeof process.getuid === "function" && st.uid !== process.getuid())) return null;
      owner = JSON.parse(fs.readFileSync(marker, "utf8"));
    } catch { return null; }
    if (owner?.version !== 1 || !["evals", "agents"].includes(owner.kind)
        || !Number.isInteger(owner.pid) || owner.pid < 1) return null;
    c = { ...c, scope: root };
  }
  if (create) directoryChain(c.root, path.relative(c.root, c.scope).split(path.sep));
  return c;
}

// Where entrust keeps what outlives one command (reports, mailboxes, locks, the worktree ledger, the isolated
// Codex home): ENTRUST_STATE_DIR when it is set, else <tmp>/entrust-state. A sibling of the scratch tree,
// never inside it: every agent's writable grant lies under <tmp>/entrust, and no grant may cover a mailbox.
// Made like every level here, the user's own and no link, so a directory someone else planted is refused.
export const STATE_DIR_NAME = "entrust-state";
export function stateDirectory(root = os.tmpdir()) {
  const named = process.env.ENTRUST_STATE_DIR;
  if (named) {
    if (!path.isAbsolute(named)) throw new Error(`ENTRUST_STATE_DIR must be an absolute path, got ${JSON.stringify(named)}`);
    return named;
  }
  return directoryChain(temporaryRoot(root), [STATE_DIR_NAME]);
}

// The nearest directory at or above `from` that holds the run record, or null; the directory need not exist yet.
export function findRunDir(from) {
  for (let at = path.resolve(from); ; at = path.dirname(at)) {
    if (fs.existsSync(path.join(at, TEMP_CONTEXT))) return at;
    if (path.dirname(at) === at) return null;
  }
}

export function createTempContext({ root = os.tmpdir(), cwd = process.cwd(), runPath = null, inherit = true, kind = null } = {}) {
  root = temporaryRoot(root);
  const prior = inherit ? inheritedContext(root) : null;
  if (prior) { process.env[CONTEXT_ENV] = JSON.stringify(prior); return prior; }
  const { projectRoot, project } = resolveProject(cwd);
  runPath = runPath ? canonicalPath(runPath) : null;
  const run = runPath ? key(runPath) : `run-${crypto.randomBytes(6).toString("hex")}`;
  const scope = directoryChain(root, ["entrust", project, run]);
  const c = { version: 1, root, project, projectRoot, run, scope, runPath: runPath ? path.resolve(runPath) : null, ...(kind ? { kind } : {}) };
  try { fs.writeFileSync(path.join(scope, TEMP_CONTEXT), JSON.stringify(c) + "\n", { mode: 0o600, flag: "wx" }); }
  catch (e) {
    if (e.code !== "EEXIST") throw e;
    const st = fs.lstatSync(path.join(scope, TEMP_CONTEXT));
    if (!st.isFile() || st.isSymbolicLink()) throw new Error("the temporary run record is not an ordinary file");
    const old = JSON.parse(fs.readFileSync(path.join(scope, TEMP_CONTEXT), "utf8"));
    if (old.version !== 1 || old.root !== root || old.projectRoot !== projectRoot || old.runPath !== c.runPath)
      throw new Error("the temporary run record belongs to another context");
  }
  process.env[CONTEXT_ENV] = JSON.stringify(c);
  return c;
}

function readRunRecord(dir, { strict = false, rawDir = dir } = {}) {
  const ctxPath = path.join(dir, TEMP_CONTEXT);
  let ctxSt, ctx;
  try { ctxSt = fs.lstatSync(ctxPath); }
  catch (e) {
    if (strict) {
      if (e.code === "ENOENT") throw new Error(`run directory ${rawDir} is missing ${TEMP_CONTEXT}`);
      throw e;
    }
    return null;
  }
  const why = ctxSt.isSymbolicLink() ? "is a symbolic link" : !ctxSt.isFile() ? "is not an ordinary file"
    : typeof process.getuid === "function" && ctxSt.uid !== process.getuid()
      ? `belongs to uid ${ctxSt.uid}, not to this user` : null;
  if (why) {
    if (strict) throw new Error(`run record ${ctxPath} ${why}`);
    return null;
  }
  try { ctx = JSON.parse(fs.readFileSync(ctxPath, "utf8")); }
  catch {
    if (strict) throw new Error(`run record ${ctxPath} is not valid JSON`);
    return null;
  }
  if (ctx?.version !== 1 || !path.isAbsolute(ctx.root ?? "") || !component(ctx.project)
      || !component(ctx.run) || !path.isAbsolute(ctx.projectRoot ?? "")
      || path.join(ctx.root, "entrust", ctx.project, ctx.run) !== dir) {
    if (strict) throw new Error(`run record ${ctxPath} does not match ${rawDir}`);
    return null;
  }
  return { ctx, ctxPath, ctxSt };
}

export function initRun({ cwd = process.cwd(), root = os.tmpdir(), run = null } = {}) {
  if (run !== null && run !== undefined) {
    if (typeof run !== "string" || !run || !path.isAbsolute(run)) {
      throw new Error(`--run must be an existing absolute directory, got ${JSON.stringify(run)}`);
    }
    const existing = existingDirectory(run, "run directory");
    if (!existing) throw new Error(`run directory ${run} does not exist`);
    readRunRecord(existing, { strict: true, rawDir: run });
    return existing;
  }
  const realRoot = temporaryRoot(root);
  const { projectRoot } = resolveProject(cwd);
  const prior = inheritedContext(realRoot, { create: false });
  if (prior && prior.projectRoot === projectRoot) {
    const runDir = path.join(prior.root, "entrust", prior.project, prior.run);
    const existing = existingDirectory(runDir, "run directory");
    const rec = existing ? readRunRecord(existing) : null;
    if (rec && rec.ctx.projectRoot === projectRoot) {
      if (rec.ctx.kind !== "workspace") {
        const promoted = { ...rec.ctx, kind: "workspace" };
        const tmpFile = path.join(existing, `.entrust-run.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`);
        fs.writeFileSync(tmpFile, JSON.stringify(promoted) + "\n", { mode: 0o600, flag: "wx" });
        fs.renameSync(tmpFile, rec.ctxPath);
      }
      process.env[CONTEXT_ENV] = JSON.stringify({ ...prior, kind: "workspace" });
      return existing;
    }
  }
  return createTempContext({ root: realRoot, cwd, inherit: false, kind: "workspace" }).scope;
}

export function listRuns({ cwd = process.cwd(), root = os.tmpdir(), limit = 10 } = {}) {
  if (!path.isAbsolute(root)) throw new Error("the temporary root must be absolute");
  if (!Number.isInteger(limit) || limit < 1) throw new Error(`limit must be a positive integer, got ${JSON.stringify(limit)}`);
  const realRoot = existingRoot(root);
  if (!realRoot) return [];
  const { projectRoot, project } = resolveProject(cwd);
  const prior = inheritedContext(realRoot, { create: false });
  const scanRoot = prior && prior.projectRoot === projectRoot ? existingRoot(prior.root) : realRoot;
  if (!scanRoot) return [];
  const entrustDir = existingDirectory(path.join(scanRoot, "entrust"));
  if (!entrustDir) return [];
  const projectDir = existingDirectory(path.join(entrustDir, project));
  if (!projectDir) return [];

  const runs = [];
  for (const entry of fs.readdirSync(projectDir, { withFileTypes: true })) {
    const dirPath = path.join(projectDir, entry.name);
    let dirSt;
    try { dirSt = fs.lstatSync(dirPath); } catch { continue; }
    if (dirSt.isSymbolicLink() || !dirSt.isDirectory()) continue;
    if (typeof process.getuid === "function" && dirSt.uid !== process.getuid()) continue;

    const rec = readRunRecord(dirPath);
    if (!rec || rec.ctx.projectRoot !== projectRoot) continue;
    const { ctx, ctxSt } = rec;

    let maxMtime = Math.max(dirSt.mtimeMs, ctxSt.mtimeMs);
    const artifacts = [];
    for (const name of KNOWN_ARTIFACTS) {
      try {
        const ast = fs.lstatSync(path.join(dirPath, name));
        if (!ast.isSymbolicLink() && ast.isFile() && (typeof process.getuid !== "function" || ast.uid === process.getuid())) {
          artifacts.push(name);
          if (ast.mtimeMs > maxMtime) maxMtime = ast.mtimeMs;
        }
      } catch { /* absent artifact */ }
    }
    if (ctx.kind !== "workspace" && artifacts.length === 0) continue;
    runs.push({ run: dirPath, mtimeMs: maxMtime, updatedAt: new Date(maxMtime).toISOString(), artifacts });
  }
  runs.sort((a, b) => (b.mtimeMs - a.mtimeMs) || b.run.localeCompare(a.run));
  return runs.slice(0, limit);
}

export function latestRun({ cwd = process.cwd(), root = os.tmpdir() } = {}) {
  return listRuns({ cwd, root, limit: 1 })[0] ?? { run: null, mtimeMs: 0, updatedAt: null, artifacts: [] };
}

function writeOwner(dir, kind, extra = {}) {
  fs.writeFileSync(path.join(dir, TEMP_OWNER), JSON.stringify({
    version: 1, kind, pid: process.pid, ...extra,
  }) + "\n", { mode: 0o600, flag: "wx" });
}

export function createAgentTemp({ cwd, reportPath, runPath } = {}) {
  const c = createTempContext({ cwd, runPath });
  const base = directoryChain(c.scope, ["agents"]);
  const name = reportPath ? key(canonicalPath(reportPath), path.basename(path.dirname(reportPath))) : "agent";
  const dir = fs.mkdtempSync(path.join(base, `${name}-`));
  writeOwner(dir, "agents", { reportPath: reportPath ? path.resolve(reportPath) : null });
  process.env[CONTEXT_ENV] = JSON.stringify({ ...c, scope: dir });
  return { dir, bases: [base, path.join(fs.realpathSync(os.tmpdir()), "entrust")], namespace: path.join(c.root, "entrust") };
}

// Mailboxes may share evaluator storage, but no enclosing agent grant may cover a decision.
export function agentTempAncestor(candidate, namespace) {
  let possibleAgent = null;
  const known = new Set();
  for (let at = candidate; ; at = path.dirname(at)) {
    if (path.basename(path.dirname(at)) === "agents") possibleAgent = at;
    if (possibleAgent && path.basename(path.dirname(at)) === "entrust")
      return possibleAgent;
    try {
      const owner = path.join(at, TEMP_OWNER);
      if (fs.lstatSync(owner).isFile() && JSON.parse(fs.readFileSync(owner, "utf8"))?.kind === "agents") return at;
    } catch { /* absent or opaque records are handled by the layout below */ }
    try {
      const record = path.join(at, TEMP_CONTEXT);
      if (fs.lstatSync(record).isFile()) {
        const c = JSON.parse(fs.readFileSync(record, "utf8"));
        if (c?.version === 1 && path.isAbsolute(c.root ?? "") && component(c.project)
            && component(c.run) && path.join(c.root, "entrust", c.project, c.run) === at) {
          if (possibleAgent) return possibleAgent;
          known.add(path.join(c.root, "entrust"));
        }
      }
    } catch { /* unknown ancestry retains the legacy exclusion */ }
    if (at === namespace && !known.has(at)) return at;
    if (path.dirname(at) === at) return null;
  }
}

export function createTempDir(kind, prefix, root = os.tmpdir()) {
  if (!TEMP_KINDS.includes(kind) || kind === "agents") throw new Error(`unknown temporary artifact kind ${kind}`);
  if (!prefix || path.basename(prefix) !== prefix || prefix === "." || prefix === "..")
    throw new Error("the temporary prefix must be one path component");
  root = temporaryRoot(root);
  const category = kind === "cleanup"
    ? directoryChain(root, ["entrust", ".cleanup"])
    : directoryChain(createTempContext({ root }).scope, [kind]);
  const dir = fs.mkdtempSync(path.join(category, prefix));
  writeOwner(dir, kind);
  return dir;
}

function handoff(opts) {
  if (!opts["--run"]) throw new Error("handoff requires --run <dir>");
  const run = initRun({ run: path.resolve(opts["--run"]) });
  const read = (file) => {
    if (!fs.lstatSync(file).isFile()) throw new Error(`expected an ordinary file: ${file}`);
    const text = fs.readFileSync(file, "utf8").trim();
    if (!text) throw new Error(`empty file: ${file}`);
    return text;
  };
  const contract = read(path.join(run, "contract.md"));
  const task = contract.split(/^## Usage \/ API \/ UX Contract\s*$/m)[1]?.split(/^## /m)[0];
  if (!task || !/\]\((?:\.\/)?requirements\.md\)/.test(task))
    throw new Error("expected a linked requirements.md in Usage / API / UX Contract");
  read(path.join(run, "requirements.md"));

  const lines = [
    "# Assignment", "",
    "Read the [current decisions and their scope](contract.md) with the [task](requirements.md).",
    "Honor confirmed exclusions and active caller contracts. Check cited sources and open choices.",
    "Proposals remain optional at any status. Current behavior alone creates no obligation.",
  ];
  if (opts["--notes"]) {
    const notes = read(opts["--notes"]);
    lines.push("", "## Lead advice (optional)", "", ...notes.split(/\r\n?|\n/).map(line => "    " + line));
  }
  const file = path.join(run, `brief-${crypto.randomBytes(6).toString("hex")}.md`);
  fs.writeFileSync(file, lines.join("\n") + "\n", { mode: 0o600, flag: "wx" });
  return file;
}

const USAGE = `usage: node run.mjs <command> [options]

Commands:
  init [--run <dir>] [--cwd <dir>]    create or validate a run directory; prints its absolute path
  handoff --run <dir> [--notes <file>]  write a linked assignment and print its path
  latest [--cwd <dir>]                print RUN=<path|none> and ARTIFACTS=<csv|none> for this project
  list [--cwd <dir>] [--limit <n>]    list up to n recent runs for this project
  run                                 create a fresh context and print ENTRUST_TEMP_CONTEXT JSON
  cleanup                             create a cleanup snapshot path and print its listing.json path
`;

function parseFlags(args, allowed) {
  const opts = {};
  for (let i = 0; i < args.length; i++) {
    const flag = args[i];
    if (!allowed.includes(flag)) throw new Error(`unknown option ${flag}`);
    if (Object.hasOwn(opts, flag)) throw new Error(`duplicate option ${flag}`);
    const val = args[++i];
    if (val === undefined || val === "" || val.startsWith("--")) throw new Error(`missing value for ${flag}`);
    opts[flag] = val;
  }
  return opts;
}

export function runCli(argv = process.argv.slice(2)) {
  try {
    if (argv.length === 1 && (argv[0] === "--help" || argv[0] === "-h")) {
      process.stdout.write(USAGE);
      return;
    }
    const [cmd, ...rest] = argv;
    if (!cmd) throw new Error("usage: node run.mjs <init|handoff|latest|list|run|cleanup>");
    if (cmd === "init") {
      const opts = parseFlags(rest, ["--run", "--cwd"]);
      console.log(initRun({ cwd: opts["--cwd"] ?? process.cwd(), run: opts["--run"] ?? null }));
      return;
    }
    if (cmd === "handoff") {
      console.log(handoff(parseFlags(rest, ["--run", "--notes"])));
      return;
    }
    if (cmd === "latest") {
      const opts = parseFlags(rest, ["--cwd"]);
      const info = latestRun({ cwd: opts["--cwd"] ?? process.cwd() });
      console.log(`RUN=${info.run ?? "none"}`);
      console.log(`ARTIFACTS=${info.artifacts.length ? info.artifacts.join(",") : "none"}`);
      return;
    }
    if (cmd === "list") {
      const opts = parseFlags(rest, ["--cwd", "--limit"]);
      let limit = 10;
      if (opts["--limit"] !== undefined) {
        if (!/^\d+$/.test(opts["--limit"])) throw new Error(`invalid --limit ${opts["--limit"]}`);
        limit = Number(opts["--limit"]);
      }
      const rows = listRuns({ cwd: opts["--cwd"] ?? process.cwd(), limit });
      if (rows.length === 0) { console.log("RUNS=none"); return; }
      for (const r of rows) console.log(`${r.updatedAt} | ${r.run} | ${r.artifacts.length ? r.artifacts.join(",") : "none"}`);
      return;
    }
    if (cmd === "cleanup") {
      if (rest.length !== 0) throw new Error("usage: node run.mjs cleanup");
      console.log(path.join(createTempDir("cleanup", "snapshot-"), "listing.json"));
      return;
    }
    if (cmd === "run") {
      if (rest.length !== 0) throw new Error("usage: node run.mjs run");
      createTempContext({ inherit: false });
      console.log(process.env[CONTEXT_ENV]);
      return;
    }
    throw new Error(`unknown command ${cmd}; expected init, handoff, latest, list, run, or cleanup`);
  } catch (e) {
    process.stderr.write(`entrust: ${e.message}\n`);
    process.exitCode = 2;
  }
}

const isMain = (() => {
  try { return fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url)); }
  catch { return false; }
})();

if (isMain) runCli(process.argv.slice(2));
