#!/usr/bin/env node
// Behavioral checks for the shared workspace module CLI/API (modules/workspace/run.mjs)
// and structural contracts for analyst and the shared adapter/workspace modules.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as runMod from "../plugin/modules/workspace/run.mjs";
import { ROOT, registry, runCases, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const RUN_CLI = path.join(ROOT, "modules/workspace/run.mjs");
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
    fs.writeFileSync(path.join(runPath, "contract.md"), "# Saved contract\n");
    const rNarrow = await runCliProc(["init"], {
      tmp: agentScope,
      cwd: proj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(ctx) },
    });
    if (rNarrow.code !== 0 || rNarrow.out.trim() !== fs.realpathSync(runPath)) {
      return `init returned narrowed agent scope instead of run dir: out=${rNarrow.out} err=${rNarrow.err}`;
    }
    for (const [label, childCtx] of [["parent-scope", ctx], ["agent-scope", { ...ctx, scope: fs.realpathSync(agentScope) }]]) {
      const rNarrowLatest = await runCliProc(["latest"], {
        tmp: agentScope,
        cwd: proj,
        unsetEnv: [],
        env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(childCtx) },
      });
      if (rNarrowLatest.code !== 0 || rNarrowLatest.out.trim() !== `RUN=${fs.realpathSync(runPath)}\nARTIFACTS=contract.md`) {
        return `latest failed under narrowed TMPDIR (${label}): code=${rNarrowLatest.code} out=${JSON.stringify(rNarrowLatest.out)} err=${rNarrowLatest.err}`;
      }
      const rNarrowList = await runCliProc(["list"], {
        tmp: agentScope,
        cwd: proj,
        unsetEnv: [],
        env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(childCtx) },
      });
      if (rNarrowList.code !== 0 || !rNarrowList.out.includes(` | ${fs.realpathSync(runPath)} | contract.md`)) {
        return `list failed under narrowed TMPDIR (${label}): code=${rNarrowList.code} out=${JSON.stringify(rNarrowList.out)} err=${rNarrowList.err}`;
      }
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
    const rForeignLatest = await runCliProc(["latest"], {
      tmp: agentScope,
      cwd: otherProj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify({ ...ctx, scope: fs.realpathSync(agentScope) }) },
    });
    if (rForeignLatest.code !== 0 || rForeignLatest.out.trim() !== "RUN=none\nARTIFACTS=none") {
      return `latest leaked foreign project under narrowed TMPDIR: out=${JSON.stringify(rForeignLatest.out)}`;
    }

    const deletedRun = (await runCliProc(["init"], { tmp, cwd: proj })).out.trim();
    const deletedCtx = fs.readFileSync(path.join(deletedRun, runMod.TEMP_CONTEXT), "utf8");
    fs.rmSync(deletedRun, { recursive: true, force: true });
    const rStale = await runCliProc(["init"], {
      tmp,
      cwd: proj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: deletedCtx },
    });
    const staleRunPath = rStale.out.trim();
    if (rStale.code !== 0 || staleRunPath === deletedRun
        || !fs.existsSync(path.join(staleRunPath, runMod.TEMP_CONTEXT))) {
      return `init recreated or failed on deleted ENTRUST_TEMP_CONTEXT: code=${rStale.code} out=${rStale.out} err=${rStale.err}`;
    }

    const scratchTmp = path.join(base, "scratch-promote-tmp");
    fs.mkdirSync(scratchTmp);
    const rScratch = await runCliProc(["run"], { tmp: scratchTmp, cwd: proj });
    if (rScratch.code !== 0) return `run failed: ${rScratch.err}`;
    const scratchCtx = JSON.parse(rScratch.out);
    const beforePromote = await runCliProc(["latest"], { tmp: scratchTmp, cwd: proj });
    if (beforePromote.code !== 0 || beforePromote.out.trim() !== "RUN=none\nARTIFACTS=none") {
      return `empty scratch leaked into latest before init: ${beforePromote.out}`;
    }
    const rPromoted = await runCliProc(["init"], {
      tmp: scratchTmp,
      cwd: proj,
      unsetEnv: [],
      env: { ENTRUST_TEMP_CONTEXT: JSON.stringify(scratchCtx) },
    });
    const promotedCtx = JSON.parse(fs.readFileSync(path.join(scratchCtx.scope, runMod.TEMP_CONTEXT), "utf8"));
    const afterPromote = await runCliProc(["latest"], { tmp: scratchTmp, cwd: proj });
    if (rPromoted.code !== 0 || rPromoted.out.trim() !== scratchCtx.scope || promotedCtx.kind !== "workspace"
        || !afterPromote.out.startsWith(`RUN=${scratchCtx.scope}\n`)) {
      return `init did not promote scratch context cleanly: out=${rPromoted.out} kind=${promotedCtx.kind} latest=${afterPromote.out}`;
    }

    const linkPath = path.join(base, "link-run");
    fs.symlinkSync(runPath, linkPath);
    const badVersionDir = path.join(base, "bad-version-run");
    fs.mkdirSync(badVersionDir);
    fs.writeFileSync(path.join(badVersionDir, runMod.TEMP_CONTEXT), JSON.stringify({ version: 2 }) + "\n");
    const foreignCtxDir = path.join(base, "foreign-run");
    fs.mkdirSync(foreignCtxDir);
    fs.writeFileSync(path.join(foreignCtxDir, runMod.TEMP_CONTEXT), JSON.stringify({ ...ctx, run: "run-elsewhere" }) + "\n");
    const wrongProjDir = path.join(ctx.root, "entrust", "wrong-proj", ctx.run);
    fs.mkdirSync(wrongProjDir, { recursive: true });
    fs.writeFileSync(path.join(wrongProjDir, runMod.TEMP_CONTEXT), JSON.stringify(ctx) + "\n");
    const wrongRootDir = path.join(base, "wrong-root-dir");
    fs.mkdirSync(wrongRootDir);
    fs.writeFileSync(path.join(wrongRootDir, runMod.TEMP_CONTEXT), JSON.stringify({ ...ctx, root: base }) + "\n");
    const badRuns = [
      ["init", "--run", "relative/dir"],
      ["init", "--run", path.join(base, "does-not-exist")],
      ["init", "--run", proj],
      ["init", "--run", badVersionDir],
      ["init", "--run", foreignCtxDir],
      ["init", "--run", wrongProjDir],
      ["init", "--run", wrongRootDir],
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
    const ctxA = JSON.parse(fs.readFileSync(path.join(runA, runMod.TEMP_CONTEXT), "utf8"));
    const malformedRun = path.join(path.dirname(runA), "run-malformed999999");
    fs.mkdirSync(malformedRun);
    fs.writeFileSync(path.join(malformedRun, runMod.TEMP_CONTEXT), JSON.stringify({ version: 1, run: "run-malformed999999" }) + "\n");
    const mismatchedRun = path.join(path.dirname(runA), "run-mismatch999999");
    fs.mkdirSync(mismatchedRun);
    fs.writeFileSync(path.join(mismatchedRun, runMod.TEMP_CONTEXT), JSON.stringify({ ...ctxA, run: "run-other999999" }) + "\n");
    const latestA = await runCliProc(["latest"], { tmp: tmpLink, cwd: sameA });
    if (latestA.code !== 0 || latestA.out.trim().split("\n")[0] !== `RUN=${runA}`) {
      return `latest with symlink TMPDIR failed: code=${latestA.code} out=${latestA.out} err=${latestA.err}`;
    }
    const listA = await runCliProc(["list"], { tmp: tmpLink, cwd: sameA });
    if (listA.code !== 0 || !listA.out.includes(` | ${runA} | `) || listA.out.includes("run-malformed999999")
        || listA.out.includes("run-mismatch999999")) {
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
    fs.writeFileSync(path.join(run2, "requirements.md"), "# Task\n");

    const oldTime = new Date("2026-01-01T00:00:00Z");
    const newTime = new Date("2026-01-02T00:00:00Z");
    fs.utimesSync(run1, oldTime, oldTime);
    fs.utimesSync(path.join(run1, runMod.TEMP_CONTEXT), oldTime, oldTime);
    fs.utimesSync(path.join(run1, "contract.md"), oldTime, oldTime);
    fs.utimesSync(run2, newTime, newTime);
    fs.utimesSync(path.join(run2, runMod.TEMP_CONTEXT), newTime, newTime);
    fs.utimesSync(path.join(run2, "contract.md"), newTime, newTime);
    fs.utimesSync(path.join(run2, "requirements.md"), newTime, newTime);
    fs.utimesSync(path.join(run2, "state.md"), newTime, newTime);

    const scratchJson = await runCliProc(["run"], { tmp, cwd: proj });
    const scratchDir = JSON.parse(scratchJson.out).scope;
    const checkLeaf = path.join(scratchDir, "checks", "check-1");
    fs.mkdirSync(checkLeaf, { recursive: true });
    fs.writeFileSync(path.join(checkLeaf, runMod.TEMP_OWNER), JSON.stringify({ version: 1, kind: "checks", pid: process.pid }) + "\n");

    const latest = await runCliProc(["latest"], { tmp, cwd: proj });
    const latestLines = latest.out.trim().split("\n");
    if (latest.code !== 0 || latestLines[0] !== `RUN=${run2}` || latestLines[1] !== "ARTIFACTS=contract.md,requirements.md,state.md") {
      return `unexpected latest (scratch leak?): code=${latest.code} out=${JSON.stringify(latest.out)}`;
    }

    const planRunDir = JSON.parse((await runCliProc(["run"], { tmp, cwd: proj })).out).scope;
    fs.writeFileSync(path.join(planRunDir, "plan.md"), "# plan\n");
    const withPlanLatest = await runCliProc(["latest"], { tmp, cwd: proj });
    if (withPlanLatest.code !== 0 || !withPlanLatest.out.includes(`RUN=${planRunDir}`)) {
      return `artifact-bearing run missing from latest: ${withPlanLatest.out}`;
    }
    fs.rmSync(planRunDir, { recursive: true, force: true });

    const listAll = await runCliProc(["list"], { tmp, cwd: proj });
    const rows = listAll.out.trim().split("\n");
    if (listAll.code !== 0 || rows.length !== 2 || listAll.out.includes(scratchDir) || !rows[0].includes(` | ${run2} | contract.md,requirements.md,state.md`) || !rows[1].includes(` | ${run1} | contract.md`)) {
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

test("analyst SKILL.md fulfills mode, agent, workspace, and contract interface invariants",
  "analyst must remain model-invocable without agents/openai.yaml and link host model tables and shared workspace contracts",
  () => {
    const skillDir = path.join(ROOT, "skills/analyst");
    const text = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
    const delegatedRow = text.split("\n").find((line) => line.startsWith("| `Delegated`")) ?? "";
    const checks = [
      [/^name: analyst$/m.test(text), "name: analyst missing"],
      [text.includes(`version: "${PLUGIN_VERSION}"`), `version "${PLUGIN_VERSION}" missing`],
      [!/^disable-model-invocation:/m.test(text), "analyst must remain model-invocable"],
      [!fs.existsSync(path.join(skillDir, "agents/openai.yaml")), "analyst should not ship agents/openai.yaml"],
      [/^## Modes$/m.test(text) && text.includes("`Interactive`") && text.includes("`Delegated`"), "Interactive/Delegated modes missing"],
      [delegatedRow.includes("whole reply") && delegatedRow.includes("3–4 KB"), "Delegated budget must cover the entire reply"],
      [delegatedRow.includes("both file paths") && delegatedRow.includes("numbered questions")
        && delegatedRow.includes("exact questions in `contract.md`"),
        "Delegated replies must locate both files and keep questions accessible on overflow"],
      [/^## Agents$/m.test(text) && text.includes("../../modules/adapter/README.md#unavailability-tiers-and-effort") && text.includes("../claude/references/models.md") && text.includes("../codex/references/models.md"), "Agents adapter policy or tier links missing"],
      [text.includes("../../modules/workspace/README.md#contractmd-schema") && text.includes('PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"') && text.includes("$PLUGIN_ROOT/modules/workspace/run.mjs"), "workspace module / contract schema link missing"],
      [text.includes("`RUN=none`") && text.includes("workspace/README.md#checkpoints-and-recovery"),
        "analyst must handle missing state on resume using workspace recovery"],
      [text.includes("`<run>/requirements.md`") && text.includes("`Usage / API / UX Contract`") && text.includes("`Checked Sources & Open Unknowns`"),
        "analyst must name the task file, its contract link and the open-decision section"],
      [text.includes("`Status: gaps`") && text.includes("`Status: ready`") && text.includes("`Status: draft`"), "contract status markers missing"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

test("architect SKILL.md fulfills mode, agent, isolation, workspace, and design invariants",
  "architect must remain model-invocable without agents/openai.yaml, isolate experiments outside the repository, and link shared engineering/workspace/adapter contracts",
  () => {
    const skillDir = path.join(ROOT, "skills/architect");
    const text = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
    const delegatedRow = text.split("\n").find((line) => line.startsWith("| `Delegated`")) ?? "";
    const probeRow = text.split("\n").find((line) => line.startsWith("| `probe helper`")) ?? "";
    const checks = [
      [/^name: architect$/m.test(text), "name: architect missing"],
      [text.includes(`version: "${PLUGIN_VERSION}"`), `version "${PLUGIN_VERSION}" missing`],
      [!/^disable-model-invocation:/m.test(text), "architect must remain model-invocable"],
      [!fs.existsSync(path.join(skillDir, "agents/openai.yaml")), "architect should not ship agents/openai.yaml"],
      [/^## Modes$/m.test(text) && text.includes("`Interactive`") && text.includes("`Delegated`"), "Interactive/Delegated modes missing"],
      [delegatedRow.includes("whole reply") && delegatedRow.includes("3–4 KB") && delegatedRow.includes("Edit no contract or repo files"),
        "Delegated mode must bound the whole reply and forbid contract/repo edits"],
      [/^## Agents$/m.test(text) && text.includes("../../modules/adapter/README.md#unavailability-tiers-and-effort")
        && text.includes("../claude/references/models.md") && text.includes("../codex/references/models.md"),
        "Agents adapter policy or tier links missing"],
      [probeRow.includes("| offer |") && probeRow.includes("| `strong` |")
        && /In `Delegated` mode, never launch another `top` agent/i.test(text)
        && /never launch `probe helper`s unless/i.test(text),
        "probe helper must require offer/strong, Delegated must unconditionally ban another top, and probe helpers stay blocked without explicit authorization"],
      [text.includes('PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"')
        && text.includes("$PLUGIN_ROOT/modules/workspace/run.mjs")
        && text.includes("`RUN=none`")
        && text.includes("workspace/README.md#checkpoints-and-recovery")
        && text.includes("not assessed (no analyst pass)")
        && text.includes("at any status"),
        "workspace resolution, recovery, anti-fabrication, and provenance markers missing"],
      [text.includes("Never overwrite `requirements.md`")
        && text.includes("mandatory `architect.md`")
        && text.includes("never leave `Status: ready` over a stale `requirements.md`"),
        "architect must protect requirements.md, avoid mandatory architect.md, and avoid stale Status: ready split-brain"],
      [text.includes("../../modules/engineering/README.md#design") && text.includes("../../modules/workspace/README.md#contractmd-schema"),
        "engineering design or workspace contract schema link missing"],
      [text.includes("Never mutate the active working tree") && text.includes("outside the repository"),
        "architect must keep experiments isolated outside the repository without mutating the active tree"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

test("shared modules own their READMEs, stay indexed in README/DESIGN, and removed skills stay absent",
  "every non-skill module under modules/ must have a README.md linked from plugin/README.md and DESIGN.md (in checkout), without resurrecting removed skill wrappers",
  () => {
    const modulesDir = path.join(ROOT, "modules");
    const moduleNames = fs.readdirSync(modulesDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
    const pluginReadme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
    const designPath = path.resolve(ROOT, "..", "DESIGN.md");
    const designDoc = fs.existsSync(designPath) ? fs.readFileSync(designPath, "utf8") : null;
    const wsReadme = fs.readFileSync(path.join(ROOT, "modules/workspace/README.md"), "utf8");
    const adapterReadme = fs.readFileSync(path.join(ROOT, "modules/adapter/README.md"), "utf8");
    const checks = [
      [moduleNames.includes("adapter") && moduleNames.includes("workspace"), `expected adapter and workspace modules, found: ${moduleNames.join(", ")}`],
      ...moduleNames.flatMap((name) => [
        [fs.existsSync(path.join(modulesDir, name, "README.md")), `modules/${name}/README.md is missing`],
        [pluginReadme.includes(`modules/${name}/README.md`), `plugin/README.md does not link modules/${name}/README.md`],
        ...(designDoc !== null ? [[designDoc.includes(`plugin/modules/${name}/README.md`), `DESIGN.md does not document plugin/modules/${name}/README.md`]] : []),
      ]),
      [!fs.existsSync(path.join(ROOT, "skills/keeper")), "skills/keeper should be removed"],
      [!fs.existsSync(path.join(ROOT, "skills/swarm")), "skills/swarm should be removed"],
      [/^## Contract\.md schema$/im.test(wsReadme) && /^## Checkpoints and recovery$/m.test(wsReadme) && /^## Cleanup and retention$/m.test(wsReadme), "workspace README sections missing"],
      [wsReadme.includes("`Status: draft`") && wsReadme.includes("`VCS: none`") && wsReadme.includes("`RUN=none`") && wsReadme.includes("`RUNS=none`") && wsReadme.includes("not assessed (no analyst pass)") && wsReadme.includes("../../skills/cleanup/SKILL.md"), "workspace README markers, anti-fabrication rule, or cleanup link missing"],
      [/^## Provider and model routing$/m.test(adapterReadme) && /^## Unavailability, tiers, and effort$/m.test(adapterReadme) && /^## Skills per invocation$/m.test(adapterReadme), "adapter README sections missing"],
      [!adapterReadme.includes("](external.md"), "adapter README must not markdown-link external.md (Rule 6)"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

test("contract.md handoff preserves Status and provenance across consumers and rnd/retro research records",
  "consumers must separate owner-confirmed decisions and verified facts from unconfirmed proposals at any status; analyst interactive mode needs a draft pause; rnd and retro records must defer format to repository rules",
  () => {
    const readRel = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
    const wsReadme = readRel("modules/workspace/README.md");
    const contractRow = wsReadme.split("\n").find((line) => line.startsWith("| `contract.md`")) ?? "";
    const extractsRow = wsReadme.split("\n").find((line) => line.startsWith("| `extracts/`")) ?? "";
    const handoffLine = wsReadme.split("\n").find((line) => line.startsWith("**Consumer handoff rule:**")) ?? "";
    const delivery = wsReadme.split("## Task delivery")[1]?.split("\n## ")[0] ?? "";
    const analyst = readRel("skills/analyst/SKILL.md");
    const orchestrate = readRel("skills/orchestrate/SKILL.md");
    const dispatch = readRel("skills/dispatch/SKILL.md");
    const d2c = readRel("skills/design-to-code/SKILL.md");
    const review = readRel("skills/review/SKILL.md");
    const research = readRel("skills/rnd/references/research.md");
    const writing = readRel("skills/rnd/references/writing.md");
    const audit = readRel("skills/retro/references/audit.md");
    const checks = [
      [contractRow.includes("`architect`") && extractsRow.includes("`architect`") && handoffLine.includes("`architect`"),
        "workspace README must list architect in contract.md, extracts/, and Consumer handoff rule"],
      [[wsReadme, analyst, d2c, review].every((text) => text.includes("requirements.md")),
        "workspace and contract consumers must identify the linked task file"],
      [[analyst, orchestrate, dispatch].every((text) => text.includes("modules/workspace/README.md#task-delivery")),
        "direct and delegated replies must share the task delivery rule"],
      [/cannot open `contract\.md`[^.]*decisions and exclusions verbatim[^.]*status and scope/i.test(delivery)
        && /verified facts[^.]*sources/i.test(delivery),
        "task delivery must preserve scoped decisions and source-backed facts when the contract is unavailable"],
      [/proposed methods separate as advice/i.test(dispatch),
        "dispatch must distinguish implementation advice from acceptance criteria"],
      [review.includes("modules/workspace/README.md#copying-a-handoff"),
        "review output in a separate directory needs the workspace handoff procedure"],
      [!/Settled contract\b/i.test(wsReadme) && /at any status[^.]*never binding acceptance criteria/i.test(wsReadme) && /`Status: ready`[^\n]+approval/i.test(wsReadme),
        "workspace README must define consumer provenance handoff and keep implementation approval separate from Status: ready"],
      [[analyst, wsReadme].every(text => /Explicit Non-Goals`[^.]*confirmed or proposed/i.test(text)),
        "analyst and workspace must distinguish confirmed and proposed exclusions"],
      [/Status: draft/i.test(analyst) && /cheapest/i.test(analyst) && /never place unconfirmed proposals/i.test(analyst),
        "analyst SKILL.md missing interactive draft stopping point or proposal separation"],
      [/owner-confirmed decisions/i.test(d2c) && /at any status[^.]*unconfirmed/i.test(d2c),
        "design-to-code SKILL.md must distinguish confirmed decisions from proposals at any status"],
      [/verbatim owner-confirmed decisions in `<run>\/contract\.md`/i.test(review) && /at any status[^.]*`author`\/`assumption`/i.test(review),
        "review SKILL.md must keep verbatim owner-confirmed decisions established while leaving proposals to confirm at any status"],
      [/storage format/i.test(research) && /flat research note/i.test(research) && /saved research record/i.test(writing),
        "rnd research.md and writing.md must defer repository record shape to repository storage rules"],
      [/storage format/i.test(audit) && /flat research note/i.test(audit),
        "retro audit.md ## The scorecard must align with repository storage format"],
    ];
    const failed = checks.find(([ok]) => !ok);
    return failed ? failed[1] : true;
  });

process.exit(summarize(await runCases(CASES), CASES.length));
