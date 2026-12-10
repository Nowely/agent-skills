#!/usr/bin/env node
// Behavioral checks for the keeper-owned run workspace CLI/API (skills/keeper/scripts/run.mjs), the orchestrate
// temp-dir compatibility forwarder, and structural contracts for the analyst and keeper skills.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as runMod from "../plugin/skills/keeper/scripts/run.mjs";
import * as tempDirFwd from "../plugin/skills/orchestrate/scripts/temp-dir.mjs";
import { ROOT, registry, runCases, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const RUN_CLI = path.join(ROOT, "skills/keeper/scripts/run.mjs");
const TEMP_DIR_FWD = path.join(ROOT, "skills/orchestrate/scripts/temp-dir.mjs");
const PLUGIN_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin/plugin.json"), "utf8")).version;

const runCliProc = (args, { tmp, cwd, env = {}, unsetEnv = ["ENTRUST_TEMP_CONTEXT"] } = {}) =>
  spawnNode([RUN_CLI, ...args], {
    cwd,
    unsetEnv,
    env: { ...(tmp ? { TMPDIR: tmp } : {}), ...env },
  }).done;

function makeWorkspace(name = "proj") {
  const base = tempDir("run-ws-");
  const tmp = path.join(base, "tmp");
  const proj = path.join(base, name);
  fs.mkdirSync(tmp, { recursive: true });
  fs.mkdirSync(proj, { recursive: true });
  return { base, tmp, proj };
}

test("scripts/run.mjs init creates and reuses run workspace and validates --run",
  "skills depend on deterministic init output, context inheritance, and safe rejection of bad --run paths",
  async () => {
    const { base, tmp, proj } = makeWorkspace();
    const r1 = await runCliProc(["init"], { tmp, cwd: proj });
    if (r1.code !== 0) return `init failed (${r1.code}): ${r1.err}`;
    const runPath = r1.out.trim();
    if (!path.isAbsolute(runPath) || !fs.existsSync(path.join(runPath, runMod.TEMP_CONTEXT))) {
      return `unexpected init output: ${JSON.stringify(r1.out)}`;
    }

    const rSame = await runCliProc(["init", "--run", runPath], { tmp, cwd: proj });
    if (rSame.code !== 0 || rSame.out.trim() !== fs.realpathSync(runPath)) {
      return `init --run existing mismatch: code=${rSame.code} out=${rSame.out} err=${rSame.err}`;
    }

    const ctx = JSON.parse(fs.readFileSync(path.join(runPath, runMod.TEMP_CONTEXT), "utf8"));
    const rInherited = await runCliProc(["init"], {
      tmp,
      cwd: proj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(ctx) },
    });
    if (rInherited.code !== 0 || rInherited.out.trim() !== fs.realpathSync(runPath)) {
      return `init did not inherit ENTRUST_TEMP_CONTEXT: out=${rInherited.out} err=${rInherited.err}`;
    }

    const agentScope = path.join(runPath, "agents", "agent-123");
    fs.mkdirSync(agentScope, { recursive: true });
    fs.writeFileSync(path.join(agentScope, runMod.TEMP_OWNER), JSON.stringify({ version: 1, kind: "agents", pid: process.pid }) + "\n");
    const rNarrow = await runCliProc(["init"], {
      tmp: agentScope,
      cwd: proj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(ctx) },
    });
    if (rNarrow.code !== 0 || rNarrow.out.trim() !== fs.realpathSync(runPath)) {
      return `init returned narrowed agent scope instead of run dir: out=${rNarrow.out} err=${rNarrow.err}`;
    }

    const otherProj = path.join(base, "other-proj");
    fs.mkdirSync(otherProj);
    const rForeignCtx = await runCliProc(["init"], {
      tmp,
      cwd: otherProj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(ctx) },
    });
    if (rForeignCtx.code !== 0 || rForeignCtx.out.trim() === fs.realpathSync(runPath)) {
      return `init reused foreign project context: out=${rForeignCtx.out}`;
    }

    const linkPath = path.join(base, "link-run");
    fs.symlinkSync(runPath, linkPath);
    const badVersionDir = path.join(base, "bad-version-run");
    fs.mkdirSync(badVersionDir);
    fs.writeFileSync(path.join(badVersionDir, runMod.TEMP_CONTEXT), JSON.stringify({ version: 2 }) + "\n");
    const foreignCtxDir = path.join(base, "foreign-run");
    fs.mkdirSync(foreignCtxDir);
    fs.writeFileSync(path.join(foreignCtxDir, runMod.TEMP_CONTEXT), JSON.stringify({ ...ctx, run: "run-elsewhere" }) + "\n");
    const badRuns = [
      ["init", "--run", "relative/dir"],
      ["init", "--run", path.join(base, "does-not-exist")],
      ["init", "--run", proj],
      ["init", "--run", badVersionDir],
      ["init", "--run", foreignCtxDir],
      ["init", "--run", linkPath],
      ["init", "--run", `${linkPath}/`],
      ["init", "--run", runPath, "--run", runPath],
    ];
    for (const args of badRuns) {
      const bad = await runCliProc(args, { tmp, cwd: proj });
      if (bad.code !== 2 || !bad.err.startsWith("entrust: ")) {
        return `expected exit 2 for ${args.join(" ")}, got code=${bad.code} err=${JSON.stringify(bad.err)}`;
      }
    }
    return true;
  });

test("scripts/run.mjs handles symlinked TMPDIR, os.tmpdir(), and isolates same-basename projects",
  "macOS /tmp symlinks, uid-0 os.tmpdir(), and distinct checkouts sharing a folder name must not break or collide in latest/list",
  async () => {
    const { base, tmp } = makeWorkspace();
    const tmpLink = path.join(base, "tmp-link");
    fs.symlinkSync(tmp, tmpLink);
    const sameA = path.join(base, "a", "same");
    const sameB = path.join(base, "b", "same");
    fs.mkdirSync(sameA, { recursive: true });
    fs.mkdirSync(sameB, { recursive: true });

    const rA = await runCliProc(["init"], { tmp: tmpLink, cwd: sameA });
    if (rA.code !== 0) return `init with symlink TMPDIR failed: ${rA.err}`;
    const runA = rA.out.trim();
    const malformedRun = path.join(path.dirname(runA), "run-malformed999999");
    fs.mkdirSync(malformedRun);
    fs.writeFileSync(path.join(malformedRun, runMod.TEMP_CONTEXT), JSON.stringify({ version: 1, run: "run-malformed999999" }) + "\n");
    const latestA = await runCliProc(["latest"], { tmp: tmpLink, cwd: sameA });
    if (latestA.code !== 0 || latestA.out.trim().split("\n")[0] !== `RUN=${runA}`) {
      return `latest with symlink TMPDIR failed: code=${latestA.code} out=${latestA.out} err=${latestA.err}`;
    }
    const listA = await runCliProc(["list"], { tmp: tmpLink, cwd: sameA });
    if (listA.code !== 0 || !listA.out.includes(` | ${runA} | `) || listA.out.includes("run-malformed999999")) {
      return `list with symlink TMPDIR failed: code=${listA.code} out=${listA.out} err=${listA.err}`;
    }

    const latestB = await runCliProc(["latest"], { tmp: tmpLink, cwd: sameB });
    const listB = await runCliProc(["list"], { tmp: tmpLink, cwd: sameB });
    if (latestB.code !== 0 || latestB.out.trim() !== "RUN=none\nARTIFACTS=none") {
      return `same-basename A leaked into B latest: ${latestB.out}`;
    }
    if (listB.code !== 0 || listB.out.trim() !== "RUNS=none") {
      return `same-basename A leaked into B list: ${listB.out}`;
    }

    const osTmp = os.tmpdir();
    const realLatest = await runCliProc(["latest"], { tmp: osTmp, cwd: sameB });
    const realList = await runCliProc(["list"], { tmp: osTmp, cwd: sameB });
    if (realLatest.code !== 0 || realLatest.out.trim() !== "RUN=none\nARTIFACTS=none") {
      return `os.tmpdir() latest failed: code=${realLatest.code} out=${realLatest.out} err=${realLatest.err}`;
    }
    if (realList.code !== 0 || realList.out.trim() !== "RUNS=none") {
      return `os.tmpdir() list failed: code=${realList.code} out=${realList.out} err=${realList.err}`;
    }
    return true;
  });

test("scripts/run.mjs latest reports none then ordered artifacts and list honors order and --limit",
  "keeper and coordinate rely on latest/list to find the newest run and known artifacts without guesswork",
  async () => {
    const { tmp, proj } = makeWorkspace();
    const emptyLatest = await runCliProc(["latest"], { tmp, cwd: proj });
    if (emptyLatest.code !== 0 || emptyLatest.out.trim() !== "RUN=none\nARTIFACTS=none") {
      return `unexpected empty latest: code=${emptyLatest.code} out=${JSON.stringify(emptyLatest.out)}`;
    }
    const emptyList = await runCliProc(["list"], { tmp, cwd: proj });
    if (emptyList.code !== 0 || emptyList.out.trim() !== "RUNS=none") {
      return `unexpected empty list: code=${emptyList.code} out=${JSON.stringify(emptyList.out)}`;
    }

    const run1 = (await runCliProc(["init"], { tmp, cwd: proj })).out.trim();
    const run2 = (await runCliProc(["init"], { tmp, cwd: proj })).out.trim();
    fs.writeFileSync(path.join(run1, "contract.md"), "# older contract\n");
    fs.writeFileSync(path.join(run2, "state.md"), "# state\n");
    fs.writeFileSync(path.join(run2, "contract.md"), "# newer contract\n");

    const oldTime = new Date("2026-01-01T00:00:00Z");
    const newTime = new Date("2026-01-02T00:00:00Z");
    fs.utimesSync(run1, oldTime, oldTime);
    fs.utimesSync(path.join(run1, runMod.TEMP_CONTEXT), oldTime, oldTime);
    fs.utimesSync(path.join(run1, "contract.md"), oldTime, oldTime);
    fs.utimesSync(run2, newTime, newTime);
    fs.utimesSync(path.join(run2, runMod.TEMP_CONTEXT), newTime, newTime);
    fs.utimesSync(path.join(run2, "contract.md"), newTime, newTime);
    fs.utimesSync(path.join(run2, "state.md"), newTime, newTime);

    const scratchJson = await runCliProc(["run"], { tmp, cwd: proj });
    const scratchDir = JSON.parse(scratchJson.out).scope;
    const checkLeaf = path.join(scratchDir, "checks", "check-1");
    fs.mkdirSync(checkLeaf, { recursive: true });
    fs.writeFileSync(path.join(checkLeaf, runMod.TEMP_OWNER), JSON.stringify({ version: 1, kind: "checks", pid: process.pid }) + "\n");

    const latest = await runCliProc(["latest"], { tmp, cwd: proj });
    const latestLines = latest.out.trim().split("\n");
    if (latest.code !== 0 || latestLines[0] !== `RUN=${run2}` || latestLines[1] !== "ARTIFACTS=contract.md,state.md") {
      return `unexpected latest (scratch leak?): code=${latest.code} out=${JSON.stringify(latest.out)}`;
    }

    const cardRunDir = JSON.parse((await runCliProc(["run"], { tmp, cwd: proj })).out).scope;
    fs.writeFileSync(path.join(cardRunDir, "card.md"), "# card\n");
    const withCardLatest = await runCliProc(["latest"], { tmp, cwd: proj });
    if (withCardLatest.code !== 0 || !withCardLatest.out.includes(`RUN=${cardRunDir}`)) {
      return `artifact-bearing run missing from latest: ${withCardLatest.out}`;
    }
    fs.rmSync(cardRunDir, { recursive: true, force: true });

    const listAll = await runCliProc(["list"], { tmp, cwd: proj });
    const rows = listAll.out.trim().split("\n");
    if (listAll.code !== 0 || rows.length !== 2 || listAll.out.includes(scratchDir) || !rows[0].includes(` | ${run2} | contract.md,state.md`) || !rows[1].includes(` | ${run1} | contract.md`)) {
      return `unexpected list output: ${JSON.stringify(listAll.out)}`;
    }

    const listLimited = await runCliProc(["list", "--limit", "1"], { tmp, cwd: proj });
    const limitedRows = listLimited.out.trim().split("\n");
    if (listLimited.code !== 0 || limitedRows.length !== 1 || !limitedRows[0].includes(` | ${run2} | `)) {
      return `unexpected --limit 1 output: ${JSON.stringify(listLimited.out)}`;
    }

    for (const badArgs of [["list", "--limit", "0"], ["list", "--limit", "1", "--limit", "2"]]) {
      const bad = await runCliProc(badArgs, { tmp, cwd: proj });
      if (bad.code !== 2 || !bad.err.startsWith("entrust: ")) {
        return `expected exit 2 for ${badArgs.join(" ")}, got code=${bad.code} err=${JSON.stringify(bad.err)}`;
      }
    }
    return true;
  });

test("scripts/run.mjs run, cleanup, --help, and bad CLI invocation behavior",
  "CLI wrappers and skills rely on run JSON, cleanup snapshot paths, --help exit 0, and exit 2 errors",
  async () => {
    const { tmp, proj } = makeWorkspace();
    const runOut = await runCliProc(["run"], { tmp, cwd: proj });
    if (runOut.code !== 0) return `run failed: ${runOut.err}`;
    const parsed = JSON.parse(runOut.out);
    if (parsed.version !== 1 || !fs.existsSync(parsed.scope)) {
      return `invalid run JSON: ${runOut.out}`;
    }

    const cln = await runCliProc(["cleanup"], { tmp, cwd: proj });
    if (cln.code !== 0 || !cln.out.trim().endsWith("/listing.json") || !cln.out.includes(`${path.sep}entrust${path.sep}.cleanup${path.sep}snapshot-`)) {
      return `unexpected cleanup output: code=${cln.code} out=${JSON.stringify(cln.out)} err=${cln.err}`;
    }

    const help = await runCliProc(["--help"], { tmp, cwd: proj });
    if (help.code !== 0 || !help.out.includes("usage: node run.mjs") || !help.out.includes("latest")) {
      return `unexpected --help output: code=${help.code} out=${JSON.stringify(help.out)}`;
    }

    for (const args of [[], ["bogus"], ["init", "--bogus", "x"]]) {
      const bad = await runCliProc(args, { tmp, cwd: proj });
      if (bad.code !== 2 || !bad.err.startsWith("entrust: ")) {
        return `expected exit 2 for [${args.join(", ")}], got code=${bad.code} err=${JSON.stringify(bad.err)}`;
      }
    }
    return true;
  });

test("scripts/run.mjs JS API preserves context, findRunDir, and stateDirectory isolation",
  "in-process scripts use findRunDir, initRun, latestRun, and stateDirectory without cross-polluting $TMPDIR",
  () => {
    const prevCtx = process.env.ENTRUST_TEMP_CONTEXT;
    const prevState = process.env.ENTRUST_STATE_DIR;
    try {
      delete process.env.ENTRUST_TEMP_CONTEXT;
      delete process.env.ENTRUST_STATE_DIR;
      const { tmp, proj } = makeWorkspace();
      const runDir = runMod.initRun({ cwd: proj, root: tmp });
      const nested = path.join(runDir, "extracts", "nested");
      fs.mkdirSync(nested, { recursive: true });
      if (runMod.findRunDir(nested) !== runDir) {
        return `findRunDir failed for ${nested}`;
      }
      if (runMod.latestRun({ cwd: proj, root: tmp }).run !== runDir) {
        return "latestRun did not find initRun dir";
      }
      const defaultState = runMod.stateDirectory(tmp);
      if (defaultState !== path.join(fs.realpathSync(tmp), runMod.STATE_DIR_NAME)) {
        return `unexpected stateDirectory: ${defaultState}`;
      }
      const customState = path.join(tmp, "custom-state");
      process.env.ENTRUST_STATE_DIR = customState;
      if (runMod.stateDirectory(tmp) !== customState) {
        return `stateDirectory ignored ENTRUST_STATE_DIR: ${runMod.stateDirectory(tmp)}`;
      }
      return true;
    } finally {
      if (prevCtx === undefined) delete process.env.ENTRUST_TEMP_CONTEXT;
      else process.env.ENTRUST_TEMP_CONTEXT = prevCtx;
      if (prevState === undefined) delete process.env.ENTRUST_STATE_DIR;
      else process.env.ENTRUST_STATE_DIR = prevState;
    }
  });

test("orchestrate/scripts/temp-dir.mjs forwards all exports and CLI subcommands",
  "retiring orchestrate scripts keep working through temp-dir.mjs until orchestrate is removed",
  async () => {
    const required = [
      "TEMP_KINDS", "TEMP_OWNER", "TEMP_CONTEXT", "PATH_KEY", "KNOWN_ARTIFACTS", "STATE_DIR_NAME",
      "stateDirectory", "findRunDir", "createTempContext", "initRun", "listRuns", "latestRun",
      "createAgentTemp", "agentTempAncestor", "createTempDir", "runCli",
    ];
    for (const k of required) {
      if (tempDirFwd[k] !== runMod[k]) return `temp-dir.mjs did not re-export exact ${k}`;
    }
    const { tmp, proj } = makeWorkspace();
    const rRun = await spawnNode([TEMP_DIR_FWD, "run"], { cwd: proj, unsetEnv: ["ENTRUST_TEMP_CONTEXT"], env: { TMPDIR: tmp } }).done;
    const rCln = await spawnNode([TEMP_DIR_FWD, "cleanup"], { cwd: proj, unsetEnv: ["ENTRUST_TEMP_CONTEXT"], env: { TMPDIR: tmp } }).done;
    if (rRun.code !== 0 || JSON.parse(rRun.out).version !== 1) return `temp-dir.mjs run failed: ${rRun.err}`;
    if (rCln.code !== 0 || !rCln.out.trim().endsWith("/listing.json")) return `temp-dir.mjs cleanup failed: ${rCln.err}`;
    return true;
  });

test("analyst SKILL.md fulfills mode, agent, workspace, and contract interface invariants",
  "analyst must remain model-invocable without agents/openai.yaml and link host model tables and keeper workspace contracts",
  () => {
    const skillDir = path.join(ROOT, "skills/analyst");
    const text = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
    const checks = [
      [/^name: analyst$/m.test(text), "name: analyst missing"],
      [text.includes(`version: "${PLUGIN_VERSION}"`), `version "${PLUGIN_VERSION}" missing`],
      [!/^disable-model-invocation:/m.test(text), "analyst must remain model-invocable"],
      [!fs.existsSync(path.join(skillDir, "agents/openai.yaml")), "analyst should not ship agents/openai.yaml"],
      [/^## Modes$/m.test(text) && text.includes("`Interactive`") && text.includes("`Delegated`"), "Interactive/Delegated modes missing"],
      [/^## Agents$/m.test(text) && text.includes("../claude/references/models.md") && text.includes("../codex/references/models.md"), "Agents tier links missing"],
      [text.includes("../keeper/references/run.md#contractmd-schema") && text.includes("../keeper/scripts/run.mjs"), "keeper run workspace / contract schema link missing"],
      [text.includes("`Status: gaps`") && text.includes("`Status: ready`") && text.includes("`Status: draft`"), "contract status markers missing"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

test("keeper SKILL.md fulfills zero-subagent, workspace, and boundary interface invariants",
  "keeper must remain model-invocable without agents/openai.yaml, define Save/Restore/List, and link cleanup and run schema",
  () => {
    const skillDir = path.join(ROOT, "skills/keeper");
    const text = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
    const checks = [
      [/^name: keeper$/m.test(text), "name: keeper missing"],
      [text.includes(`version: "${PLUGIN_VERSION}"`), `version "${PLUGIN_VERSION}" missing`],
      [!/^disable-model-invocation:/m.test(text), "keeper must remain model-invocable"],
      [!fs.existsSync(path.join(skillDir, "agents/openai.yaml")), "keeper should not ship agents/openai.yaml"],
      [/^## Routes$/m.test(text) && /^## Save$/m.test(text) && /^## Restore$/m.test(text) && /^## List$/m.test(text), "Save/Restore/List sections missing"],
      [text.includes("](references/run.md)") && text.includes("references/run.md#contractmd-schema") && text.includes("references/run.md#cleanup-and-retention"), "keeper run.md anchor links missing"],
      [text.includes('"<skill-dir>/scripts/run.mjs"') && text.includes("../cleanup/SKILL.md"), "run.mjs CLI or cleanup link missing"],
      [text.includes("state.md") && text.includes("contract.md") && text.includes("`Status: draft`") && text.includes("`VCS: none`") && text.includes("`RUNS=none`"), "state.md/contract.md/VCS/RUNS markers missing"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

process.exit(summarize(await runCases(CASES), CASES.length));
