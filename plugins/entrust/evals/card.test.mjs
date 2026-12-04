#!/usr/bin/env node
// Does skills/orchestrate/scripts/card.mjs keep the run card well-formed, show it in twenty lines and refuse
// an answer while a stage is open?
//
//   node evals/card.test.mjs
//
// The card is the coordinator's record of facts that a compaction would otherwise take: the user's words,
// the stages and their criteria, each agent's id, tier and size, the materials. Each case is a way the
// record went wrong or the check was skipped: a stage never closed, a launch without an id, a material
// that is not there, a card made outside a run.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ROOT, registry, runCases, skip, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const CARD = path.join(ROOT, "skills", "orchestrate", "scripts", "card.mjs");
const { parse, render, TIERS } = await import(CARD);
const TMP = tempDir("card-test-");
let n = 0;

// A run directory: the marker temp-dir.mjs writes, the request on disk, the card path inside it.
const fresh = () => {
  const dir = path.join(TMP, `run-${n++}`);
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, ".entrust-run.json"), "{}");
  fs.writeFileSync(path.join(dir, "request.txt"), "Do the thing.\n\n## Not a section\n- name=x | y\n");
  return { dir, card: path.join(dir, "card.md") };
};
const run = async (args, opts = {}) => {
  const r = await spawnNode([CARD, ...args], { env: { TMPDIR: TMP, ...(opts.env ?? {}) }, killAfterMs: 30_000 }).done;
  const lines = r.out.replace(/\n$/, "").split("\n");
  return { ...r, lines, last: lines[lines.length - 1] };
};
const start = async () => {
  const w = fresh();
  const r = await run(["init", "--card", w.card, "--request", path.join(w.dir, "request.txt")]);
  return r.code === 0 ? w : null;
};
const add = (w, ...args) => run(["add", "--card", w.card, ...args]);
const all = (...rs) => { const bad = rs.filter((r) => r !== true); return bad.length === 0 || bad.join("; "); };

test("init keeps the request verbatim, even where it looks like the card's own markup, and refuses a second card",
  "the user's words must survive a compaction as written; a request holding `## ` lines or row syntax must not become a section or a row",
  async () => {
    const w = fresh();
    const r = await run(["init", "--card", w.card, "--request", path.join(w.dir, "request.txt")]);
    const card = parse(fs.readFileSync(w.card, "utf8"));
    const again = await run(["init", "--card", w.card, "--request", path.join(w.dir, "request.txt")]);
    return all(
      r.code === 0 || `init exit ${r.code}: ${r.out}`,
      card.request.length === 1 && card.request[0].text === "Do the thing.\n\n## Not a section\n- name=x | y"
        || `request is ${JSON.stringify(card.request)}`,
      card.stages.length === 0 || "a request line became a row",
      render(card) === fs.readFileSync(w.card, "utf8") || "render(parse(file)) is not the file",
      (again.code === 2 && again.last.startsWith("ERROR=")) || `a second init: exit ${again.code}`,
    );
  });

test("a card outside a run directory is refused, and the environment's run context is not consulted",
  "X1 objection 1: a shell keeps no environment between calls, so a card found through ENTRUST_TEMP_CONTEXT could silently be a second one",
  async () => {
    // This suite's own scratch may sit inside a real run; the stray directory must not.
    const outside = [os.tmpdir(), "/tmp"].find((d) => {
      for (let at = path.resolve(d); ; at = path.dirname(at)) {
        if (fs.existsSync(path.join(at, ".entrust-run.json"))) return false;
        if (path.dirname(at) === at) return true;
      }
    });
    if (!outside) return skip("every temporary directory here lies inside a run");
    const dir = fs.mkdtempSync(path.join(outside, "card-stray-"));
    try {
    fs.writeFileSync(path.join(dir, "r.txt"), "words\n");
    const context = JSON.stringify({ version: 1, root: TMP, project: "p", run: "run-1", scope: dir, projectRoot: dir });
    const a = await run(["init", "--card", path.join(dir, "card.md"), "--request", path.join(dir, "r.txt")], { env: { ENTRUST_TEMP_CONTEXT: context } });
    const b = await run(["show"]);
    const c = await run(["show", "--card", path.join(dir, "missing", "card.md")]);
    return all(
      (a.code === 2 && /not under a run directory/.test(a.out) && !fs.existsSync(path.join(dir, "card.md"))) || `stray init: ${a.code} ${a.out}`,
      (b.code === 2 && /--card FILE is required/.test(b.out)) || `no --card: ${b.code} ${b.out}`,
      c.code === 2 || `a missing directory: exit ${c.code}`,
    );
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });

test("add keeps one row per key: a stage, a launch and a material are updated, a decision is appended",
  "the card is rows, not a log: a state change must not add a second line for the same stage or agent",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    const out = [];
    for (const a of [
      ["stage", "--name", "S1", "--criterion", "suite green"],
      ["stage", "--name", "S1", "--state", "doing"],
      ["launch", "--id", "W1", "--role", "worker", "--tier", "strong", "--effort", "high", "--model", "Some Model", "--brief", "b.md"],
      ["launch", "--id", "W1", "--state", "idle", "--size", "41000", "--at", "2026-12-04T10:00:00Z"],
      ["material", "--path", "b.md", "--note", "brief"],
      ["material", "--path", "b.md", "--note", "the brief"],
      ["decision", "--text", "use rows", "--reason", "a log cannot be checked"],
      ["decision", "--text", "keep tiers", "--reason", "model names live on adapter pages"],
      ["standing", "--text", "the scout may run"],
      ["request", "--text", "Also: add a test."],
      ["plan", "--text", "Amended: one more stage."],
    ]) out.push(await add(w, ...a));
    const bad = out.filter((r) => r.code !== 0).map((r) => r.out.trim());
    const c = parse(fs.readFileSync(w.card, "utf8"));
    const l = c.launches[0];
    return all(
      bad.length === 0 || bad.join("; "),
      (c.stages.length === 1 && c.stages[0].state === "doing" && c.stages[0].criterion === "suite green") || `stages ${JSON.stringify(c.stages)}`,
      (c.launches.length === 1 && l.state === "idle" && l.size === "41000" && l.returned === "2026-12-04T10:00:00Z" && l.tier === "strong" && l.model === "Some Model") || `launch ${JSON.stringify(c.launches)}`,
      (c.materials.length === 1 && c.materials[0].note === "the brief") || `materials ${JSON.stringify(c.materials)}`,
      c.decisions.length === 2 && c.decisions.every((d) => d.reason) || `decisions ${JSON.stringify(c.decisions)}`,
      (c.standing.length === 1 && c.request.length === 2 && c.plan.length === 1 && c.request[1].text === "Also: add a test.") || "standing, request or plan additions",
    );
  });

test("add refuses what would make the card unreadable or unchecked",
  "a row holding a newline or ' | ' breaks the format; a dropped stage with no reason, a new stage with no criterion and an unknown tier are what check would refuse later",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    const cases = [
      [["stage", "--name", "S1", "--criterion", "a | b"], /no newline/],
      [["stage", "--name", "S1"], /needs --criterion/],
      [["stage", "--name", "S1", "--criterion", "c", "--state", "dropped"], /needs --reason/],
      [["stage", "--name", "S1", "--criterion", "c", "--state", "finished"], /one of/],
      [["launch", "--role", "worker"], /needs --id/],
      [["launch", "--id", "W1", "--tier", "Sonnet"], /one of top, strong/],
      [["launch", "--id", "W1", "--size", "big"], /whole number/],
      [["decision", "--text", "x"], /needs --reason/],
      [["standing", "--bogus", "x"], /unknown flag/],
      [["nothing"], /one of/],
      [["request"], /one of --file, --text/],
    ];
    const bad = [];
    for (const [args, want] of cases) {
      const r = await add(w, ...args);
      if (r.code !== 2 || !want.test(r.out)) bad.push(`${args.join(" ")}: exit ${r.code} ${r.out.trim()}`);
    }
    const text = fs.readFileSync(w.card, "utf8");
    return all(bad.length === 0 || bad.join("; "), !/S1|W1/.test(text.split("## Stages")[1] ?? "") || "a refused row was written");
  });

test("show is at most twenty lines for a card of 12 stages, 9 agents and 30 materials, and names size and idle minutes",
  "the resume read after a compaction must fit the budget the page gives a check's output, however long the run",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    const cards = parse(fs.readFileSync(w.card, "utf8"));
    for (let i = 0; i < 12; i++) cards.stages.push({ name: `S${i}`, criterion: "criterion ".repeat(30), state: i < 4 ? "done" : "doing" });
    for (let i = 0; i < 9; i++) cards.launches.push({ id: `A${i}`, role: "worker", tier: "cheap", effort: "low", brief: "b.md", state: "idle", size: String(1000 * i), started: "2026-12-04T09:00:00Z", returned: "2026-12-04T09:30:00Z" });
    for (let i = 0; i < 30; i++) cards.materials.push({ path: `d${i % 5}/m${i}.md` });
    fs.writeFileSync(w.card, render(cards));
    const r = await run(["show", "--card", w.card, "--at", "2026-12-04T10:00:00Z"]);
    const small = await start();
    const s = await run(["show", "--card", small.card]);
    return all(
      r.code === 0 || `exit ${r.code}`,
      r.lines.length <= 20 || `${r.lines.length} lines`,
      /^STAGES=4\/12/.test(r.lines[0]) || `first line ${r.lines[0]}`,
      r.lines.some((l) => /A0 worker cheap low size=0 idle 30m/.test(l)) || "an agent line with size and idle minutes is missing",
      r.lines.includes("STANDING=0") || "no STANDING= line",
      r.lines.includes("AGENTS=0 running, 9 idle of 9") || `agents line: ${r.lines.find((l) => /^AGENTS=/.test(l))}`,
      r.lines.some((l) => /more/.test(l)) || "no overflow line",
      (s.code === 0 && s.lines.length <= 20 && /^STAGES=0\/0/.test(s.lines[0])) || `an empty card: ${s.out}`,
    );
  });

test("check reports a card with no plan, and show counts the standing rows",
  "E231: after a compaction the saved plan and permissions are what the coordinator rereads; their absence must surface",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    const before = await run(["check", "--card", w.card]);
    await add(w, "standing", "--text", "May commit.");
    const shown = await run(["show", "--card", w.card]);
    await add(w, "plan", "--text", "Scope and ceiling.");
    const after = await run(["check", "--card", w.card]);
    return all(
      (before.code === 1 && before.lines.some((l) => /^CHECK=plan: /.test(l))) || `no plan: ${before.out}`,
      (shown.lines.includes("STANDING=1") && shown.lines.length <= 20) || `show: ${shown.out}`,
      !after.lines.some((l) => /^CHECK=plan: /.test(l)) || `plan present: ${after.out}`,
    );
  });

test("a stopped launch is a problem for check until a later row of its id settles it, and show says what to read next",
  "PR 1 field report 5: an arm stopped without a valid hand-back must be named by the answer, and a resume must know which page to open",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    await add(w, "plan", "--text", "The approved plan.");
    fs.writeFileSync(path.join(w.dir, "b.md"), "brief\n");
    await add(w, "launch", "--id", "W9", "--role", "worker", "--tier", "cheap", "--effort", "low", "--brief", "b.md", "--state", "stopped");
    const open = await run(["check", "--card", w.card]);
    const shown = await run(["show", "--card", w.card]);
    await add(w, "launch", "--id", "W9", "--state", "ended");
    const settled = await run(["check", "--card", w.card]);
    return all(
      (open.code === 1 && open.lines.some((l) => /^CHECK=launch: W9: stopped without a valid hand-back$/.test(l))) || `stopped: ${open.out}`,
      (shown.lines.some((l) => /^NEXT=.*plan\.md.*launch\.md.*results\.md.*answer\.md/.test(l)) && shown.lines.length <= 20) || `show: ${shown.out}`,
      !settled.lines.some((l) => /stopped/.test(l)) || `settled: ${settled.out}`,
    );
  });

test("check passes a closed card and fails, naming the row, on each of the ways to skip the record",
  "the point of the command: an open stage, a launch row without an id, role, tier, effort or brief, a material that is not there, a dropped stage with no reason, and an empty request each stop the answer",
  async () => {
    const w = await start();
    if (!w) return "init failed";
    fs.writeFileSync(path.join(w.dir, "b.md"), "brief\n");
    for (const a of [
      ["plan", "--text", "The approved plan."],
      ["stage", "--name", "S1", "--criterion", "suite green", "--state", "done"],
      ["stage", "--name", "S2", "--criterion", "not needed", "--state", "dropped", "--reason", "the owner dropped it"],
      ["launch", "--id", "W1", "--role", "worker", "--tier", "strong", "--effort", "medium", "--brief", "b.md", "--state", "ended"],
      ["material", "--path", "b.md"],
    ]) await add(w, ...a);
    const ok = await run(["check", "--card", w.card]);
    // Each failure edits the card the way a hand or a skipped add would leave it.
    const original = fs.readFileSync(w.card, "utf8");
    const broken = async (edit) => { fs.writeFileSync(w.card, edit(original)); return run(["check", "--card", w.card]); };
    const open = await broken((t) => t.replace("state=done", "state=doing"));
    const noId = await broken((t) => t.replace("- id=W1 | ", "- "));
    const noBrief = await broken((t) => t.replace(" | brief=b.md", ""));
    const model = await broken((t) => t.replace("tier=strong", "tier=Sonnet"));
    const gone = await broken((t) => t.replace("path=b.md", "path=gone.md"));
    const noReason = await broken((t) => t.replace(" | reason=the owner dropped it", ""));
    const noRequest = await broken((t) => t.replace(/> Do the thing[\s\S]*?\n\n## Standing/, "\n## Standing"));
    const hit = (r, re) => (r.code === 1 && re.test(r.out) && r.last === `PROBLEMS=${r.lines.length - 1}`) || `${re}: exit ${r.code}\n${r.out}`;
    return all(
      (ok.code === 0 && ok.out === "PROBLEMS=0\n") || `a closed card: ${ok.code} ${ok.out}`,
      hit(open, /CHECK=stage: S1: doing, not done or dropped/),
      hit(noId, /CHECK=launch: row 1: no id/),
      hit(noBrief, /CHECK=launch: W1: no brief/),
      hit(model, /CHECK=launch: W1: tier Sonnet is not one of/),
      hit(gone, /CHECK=material: gone.md does not exist/),
      hit(noReason, /CHECK=stage: S2: dropped without a reason/),
      hit(noRequest, /CHECK=request:/),
      TIERS.join() === "top,strong,cheap,bulk,relay" || `tiers ${TIERS}`,
    );
  });

test("--help prints the usage and exits 0; an unknown command or flag is exit 2 with ERROR=",
  "the script's conventions are those of capture-check and lint-draft: help, one ERROR= line, exit 2",
  async () => {
    const h = await run(["--help"]);
    const a = await run(["frobnicate"]);
    const b = await run(["show", "--card", "x", "--nope"]);
    const c = await run([]);
    return all(
      (h.code === 0 && /^card — /.test(h.out) && /--card FILE is required/.test(h.out)) || `help: ${h.code}`,
      (a.code === 2 && /^ERROR=/.test(a.out)) || `unknown command: ${a.code} ${a.out}`,
      (b.code === 2 && /^ERROR=unknown flag --nope/.test(b.out)) || `unknown flag: ${b.code} ${b.out}`,
      (c.code === 2 && /^ERROR=/.test(c.out)) || `no command: ${c.code} ${c.out}`,
    );
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
