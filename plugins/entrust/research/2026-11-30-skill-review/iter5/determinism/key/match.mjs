#!/usr/bin/env node
// The mechanical steps of the determinism measurement (rule: iter5/design/determinism-rule-b.md, sha256 prefix a937b139).
// Nothing here judges: the judge's marks come in as a file. Review v3's exitsOf, structuralLine, placeOf, HEADING and
// compact are imported, not re-implemented; fileOfStep is not exported by review v3 and is repeated here, three lines.
//
//   extract <review.json> <outdir>                    pass A's units
//   fill <b-dir>                                      step 1
//   coverage <b-dir>                                  step 2
//   items <key-dir> <b-dir> <outfile>                 steps 3-5
//   exits <key-dir> <b-dir>                           step 6
//   count <key-dir> <b-dir> <marks-file>              steps 7-8, writes result.md
//
// <b-dir> holds SKILL.md.json and check.mjs.json (pass B's files). Where this script keeps its own state and writes the
// result is $MATCH_OUT (default: the determinism folder of the run). The file read and the commit default to rnd at
// 9d2c878 in /home/user/agent-skills; MATCH_REPO, MATCH_COMMIT, MATCH_SKILL and MATCH_CHECK override them (the tests do).
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";

const RUN = "/tmp/entrust/agent-skills/run-f9457f71c265";
const V3 = `${RUN}/iter5/v3-plugin/plugins/entrust/plugin/skills/review/scripts`;
const { exitsOf, compact } = await import(`${V3}/review.mjs`);
const { structuralLine } = await import(`${V3}/skill-comparison.mjs`);
const { placeOf } = await import(`${V3}/ground.mjs`);

const REPO = process.env.MATCH_REPO ?? "/home/user/agent-skills";
const COMMIT = process.env.MATCH_COMMIT ?? "9d2c878b6e0a350cb9815a30c8cad26e2922cb44";
const SKILL = process.env.MATCH_SKILL ?? "plugins/entrust/plugin/skills/rnd/SKILL.md";
const CHECK = process.env.MATCH_CHECK ?? "plugins/entrust/plugin/skills/rnd/scripts/check.mjs";
const OUT = process.env.MATCH_OUT ?? `${RUN}/iter5/determinism`;
const WORK = path.join(OUT, "work");

const fail = (message) => { console.error(`match.mjs: ${message}`); process.exit(1); };
const readJson = (file) => { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { return fail(`cannot read ${file} as JSON: ${e.message}`); } };
const writeJson = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`); };

// The file at the commit, as an array of lines (a final newline ends the last line, it does not add one).
function linesAt(file) {
  const r = spawnSync("git", ["-C", REPO, "show", `${COMMIT}:${file}`], { encoding: "utf8", maxBuffer: 1 << 26 });
  if (r.status !== 0) fail(`git show ${COMMIT}:${file} failed: ${r.stderr.trim()}`);
  const lines = r.stdout.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines;
}
// A file of the commit as review's exitsOf wants it: every line added.
const wholeFile = (file) => ({ path: file, hunks: [linesAt(file).map((text, i) => ({ kind: "add", text, new: i + 1 }))] });
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, k) => from + k);
const fileOfStep = (step, review) => step?.block !== undefined ? review.blocks?.[step.block - 1]?.path : placeOf(step?.at ?? "")?.path ?? step?.at;

// ---------- extract ----------
function extract(recordPath, outdir) {
  if (!recordPath || !outdir) fail("usage: extract <review.json> <outdir>");
  const bytes = fs.readFileSync(recordPath), review = JSON.parse(bytes.toString("utf8"));
  const sha = createHash("sha256").update(bytes).digest("hex");
  fs.mkdirSync(outdir, { recursive: true });
  const meanings = [];
  (review.blocks ?? []).forEach((b, i) => { if (b?.path === SKILL) (b.meanings ?? []).forEach((m, j) => {
    const at = (m.witnesses ?? []).map((w) => w.at), lines = [...new Set(at.flatMap((a) => { const p = placeOf(a); return p && p.path === SKILL ? range(p.from, p.to) : []; }))].sort((x, y) => x - y);
    meanings.push({ id: `B${i + 1}.${j + 1}`, block: i + 1, n: j + 1, text: m.text, at, lines });
  }); });
  const units = new Set((review.blocks ?? []).filter((b) => b?.path === CHECK && b.unit !== undefined).map((b) => b.unit));
  const jobs = (review.units ?? []).flatMap((u, k) => units.has(u.name) ? (u.jobs ?? []).map((text, j) => ({ id: `U${k + 1}.${j + 1}`, unit: u.name, text })) : []);
  // The exits: each {code, line} of check.mjs at the commit that the record answers, by a link with `exit` from a step at
  // the file, or by a finding or question placed on the exit's line.
  const found = exitsOf(wholeFile(CHECK)).flatMap((e) => e.codes.map((code) => ({ code, line: e.line })));
  const linkCodes = new Set((review.routes ?? []).flatMap((r) => (r?.links ?? []).flatMap((l) => Number.isInteger(l?.exit) && fileOfStep(r.steps?.[l.from - 1], review) === CHECK ? [l.exit] : [])));
  const placed = [...(review.findings ?? []).map((f) => ({ key: `f:${f.id}`, p: placeOf(f.at ?? "") })), ...(review.questions ?? []).map((q, i) => ({ key: `q${i + 1}`, p: placeOf(q.at ?? "") }))].filter((x) => x.p && x.p.path === CHECK);
  const exits = found.flatMap(({ code, line }) => {
    const byLink = linkCodes.has(code), by = placed.filter((x) => line >= x.p.from && line <= x.p.to).map((x) => x.key);
    return byLink || by.length ? [{ code, line, by: [...(byLink ? ["link"] : []), ...by] }] : [];
  });
  // A code a link names with no line the script shows (an implicit exit) is kept, with line null.
  for (const code of [...linkCodes].sort((a, b) => a - b)) if (!found.some((e) => e.code === code)) exits.push({ code, line: null, by: ["link"] });
  writeJson(path.join(outdir, "SKILL.md.A.json"), { source: path.basename(recordPath), sha256: sha, file: SKILL, meanings });
  writeJson(path.join(outdir, "check.mjs.A.json"), { source: path.basename(recordPath), sha256: sha, file: CHECK, jobs, exits });
  console.log(`record sha256 ${sha}\nSKILL.md.A.json: ${meanings.length} meanings of ${SKILL}\ncheck.mjs.A.json: ${jobs.length} jobs of ${units.size} units, ${exits.length} exits answered of ${found.length} {code, line} that exitsOf lists at ${COMMIT.slice(0, 7)}`);
}

// ---------- pass B: loading, fill, coverage ----------
// The address of a witness is valid when it names full lines of SKILL: a repository path, from >= 1, to >= from, to the last line at most.
function loadB(bdir) {
  const file = path.join(bdir, "SKILL.md.json");
  if (!fs.existsSync(file)) fail(`${file} does not exist`);
  const raw = readJson(file), lines = linesAt(SKILL), bad = [], units = [];
  if (!Array.isArray(raw)) fail(`${file} is not a list`);
  raw.forEach((u, i) => {
    const who = `unit ${i + 1}`, problems = [];
    if (typeof u?.text !== "string" || !u.text.trim()) problems.push(`${who}: a unit is {text, witnesses}, its text one fact or duty the lines state`);
    const ws = Array.isArray(u?.witnesses) && u.witnesses.length ? u.witnesses : (problems.push(`${who}: give a nonempty list of witnesses {at}`), []);
    const filled = ws.map((w, k) => {
      const p = typeof w?.at === "string" && placeOf(w.at);
      if (!p || w.at !== w.at.trim() || p.path !== SKILL || p.from < 1 || p.to < p.from || p.to > lines.length) {
        problems.push(`${who} witness ${k + 1}: ${typeof w?.at === "string" ? w.at : JSON.stringify(w)}: the address names no full lines of ${SKILL} (1-${lines.length}); cite ${SKILL}:line or ${SKILL}:first-last`);
        return null;
      }
      return { at: w.at, quote: lines.slice(p.from - 1, p.to).join("\n"), from: p.from, to: p.to };
    });
    if (problems.length) bad.push({ unit: i + 1, text: u?.text, problems });
    else units.push({ id: `b${i + 1}`, index: i + 1, text: u.text, at: filled.map((w) => w.at), witnesses: filled.map(({ at, quote }) => ({ at, quote })),
      lines: [...new Set(filled.flatMap((w) => range(w.from, w.to)))].sort((x, y) => x - y) });
  });
  return { units, bad, total: raw.length, lines };
}
const statePath = () => path.join(WORK, "state.json");
const readState = () => fs.existsSync(statePath()) ? readJson(statePath()) : {};

function fill(bdir) {
  if (!bdir) fail("usage: fill <b-dir>");
  const b = loadB(bdir), state = readState(), round = (state.fill?.round ?? 0) + 1;
  if (round > 2) fail("fill has been run twice: a bad address is returned to pass B once, and what still fails is invalid");
  const exitFaults = checkJson(bdir).exitFaults;
  state.fill = { round, invalid: round === 2 ? b.bad : [], pending: round === 1 ? b.bad : [], total: b.total, exitFaults };
  writeJson(statePath(), state);
  writeJson(path.join(bdir, "SKILL.md.filled.json"), b.units.map(({ text, witnesses }) => ({ text, witnesses })));
  console.log(`fill round ${round}: ${b.units.length} of ${b.total} units valid; quotes filled from ${SKILL} at ${COMMIT.slice(0, 7)} into SKILL.md.filled.json`);
  const faults = [...b.bad.flatMap((x) => x.problems), ...exitFaults];
  if (faults.length && round === 1) console.log(`Return to pass B once, this message only:\n${faults.map((m) => `- ${m}`).join("\n")}`);
  if (faults.length && round === 2) console.log(`Still failing, left out and counted as invalid: ${b.bad.length} units${exitFaults.length ? `, ${exitFaults.length} exits` : ""}\n${faults.map((m) => `- ${m}`).join("\n")}`);
  if (!faults.length) console.log("no bad address");
}
// check.mjs.json: { jobs: [text], exits: [{code, line, meaning}] }; an exit with a non-integer code or a line outside the file is returned too.
function checkJson(bdir) {
  const file = path.join(bdir, "check.mjs.json");
  if (!fs.existsSync(file)) fail(`${file} does not exist`);
  const raw = readJson(file), n = linesAt(CHECK).length, exitFaults = [], jobs = [], exits = [];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) fail(`${file} is not an object {jobs, exits}`);
  (Array.isArray(raw.jobs) ? raw.jobs : []).forEach((j) => { if (typeof j === "string" && j.trim()) jobs.push(j); });
  (Array.isArray(raw.exits) ? raw.exits : []).forEach((e, i) => {
    if (!Number.isInteger(e?.code) || !Number.isInteger(e?.line) || e.line < 1 || e.line > n) exitFaults.push(`exit ${i + 1}: ${JSON.stringify({ code: e?.code, line: e?.line })}: give an integer code and a line of ${CHECK} (1-${n})`);
    else exits.push({ code: e.code, line: e.line, meaning: e.meaning });
  });
  return { jobs, exits, exitFaults };
}

// The lines of SKILL that a meaning must cover: every line but a structural one (the file is whole, so all of it is added).
function mustCover(lines) { return lines.map((_, i) => i).filter((i) => !structuralLine(lines, i)).map((i) => i + 1); }

function coverage(bdir) {
  if (!bdir) fail("usage: coverage <b-dir>");
  const b = loadB(bdir), state = readState();
  if (!state.fill) fail("run fill first");
  const need = mustCover(b.lines), seen = new Set(b.units.flatMap((u) => u.lines)), loose = need.filter((n) => !seen.has(n));
  const round = (state.coverage?.round ?? 0) + 1;
  if (round > 2) fail("coverage has been run twice: uncovered lines are returned to pass B once");
  state.coverage = { round, loose, need: need.length };
  writeJson(statePath(), state);
  console.log(`coverage round ${round}: ${need.length} lines a meaning must cover, ${loose.length} uncovered`);
  const message = `${SKILL}: no meaning covers added ${compact(loose)}`;
  if (loose.length && round === 1) console.log(`Return to pass B once, this message only:\n${message}`);
  else if (loose.length) console.log(`Still uncovered, counted:\n${message}`);
  else console.log("every line is covered");
}

// ---------- candidates, items ----------
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seedOf(keydir) {
  const m = /^seed:\s*(-?\d+)\s*$/m.exec(fs.readFileSync(path.join(keydir, "seed.txt"), "utf8"));
  if (!m) fail("seed.txt has no line 'seed: <integer>'");
  return +m[1];
}
function candidates(keydir, bdir) {
  const a = readJson(path.join(keydir, "SKILL.md.A.json")), aj = readJson(path.join(keydir, "check.mjs.A.json"));
  const b = loadB(bdir), bj = checkJson(bdir), state = readState();
  if (!state.fill || !state.coverage) fail("run fill and coverage first");
  if (state.fill.round === 1 && state.fill.pending.length) fail("a bad address was returned to pass B once; run fill again after its reply");
  if (state.coverage.round === 1 && state.coverage.loose.length) fail("uncovered lines were returned to pass B once; run coverage again after its reply");
  const list = [];
  for (const x of a.meanings) for (const y of b.units) if (x.lines.some((n) => y.lines.includes(n)))
    list.push({ kind: "meaning", a: x.id, b: y.id, aText: x.text, bText: y.text, lines: [...new Set([...x.lines, ...y.lines])].sort((p, q) => p - q) });
  aj.jobs.forEach((x) => bj.jobs.forEach((t, j) => list.push({ kind: "job", a: x.id, b: `j${j + 1}`, aText: x.text, bText: t })));
  return { list, a, aj, b, bj };
}
function render(item, fileLines, titleLines) {
  const out = [`## Item ${item.n}`, `X: ${item.x}`, `Y: ${item.y}`];
  if (item.lines?.length) {
    out.push("Lines:");
    let last = null;
    for (const n of item.lines) { if (last !== null && n > last + 1) out.push("   ..."); out.push(`${String(n).padStart(4)}| ${fileLines[n - 1] ?? ""}`); last = n; }
  }
  return out.join("\n");
}
function items(keydir, bdir, outfile) {
  if (!keydir || !bdir || !outfile) fail("usage: items <key-dir> <b-dir> <outfile>");
  const { list, b } = candidates(keydir, bdir), known = readJson(path.join(keydir, "known.json")), rand = mulberry32(seedOf(keydir));
  // Sides: drawn per candidate by the seeded shuffle; every tenth candidate (1-based, in listed order) is written twice, the second with the sides swapped.
  const entries = [];
  list.forEach((c, i) => {
    const flip = rand() < 0.5;
    entries.push({ source: "candidate", pair: c, index: i + 1, swapped: flip });
    if ((i + 1) % 10 === 0) entries.push({ source: "repeat", pair: c, index: i + 1, swapped: !flip });
  });
  // The repeats and the known pairs go to seeded places of the sequence: each is inserted at a seeded position.
  const base = entries.filter((e) => e.source === "candidate"), extras = [...entries.filter((e) => e.source === "repeat"),
    ...known.pairs.map((k) => ({ source: "known", pair: k, swapped: rand() < 0.5 }))];
  const seq = [...base];
  for (const e of extras) seq.splice(Math.floor(rand() * (seq.length + 1)), 0, e);
  const map = [], text = [];
  seq.forEach((e, i) => {
    const n = i + 1;
    if (e.source === "known") {
      const k = e.pair, [x, y] = e.swapped ? [k.y, k.x] : [k.x, k.y];
      text.push(render({ n, x, y, lines: k.lines.map((l) => l.n) }, Object.assign([], ...k.lines.map((l) => ({ [l.n - 1]: l.text })))));
      map.push({ n, source: "known", id: k.id, mark: k.mark, swapped: e.swapped });
    } else {
      const c = e.pair, [x, y] = e.swapped ? [c.bText, c.aText] : [c.aText, c.bText];
      text.push(render({ n, x, y, lines: c.lines }, b.lines));
      map.push({ n, source: e.source, kind: c.kind, a: c.a, b: c.b, candidate: e.index, swapped: e.swapped });
    }
  });
  fs.mkdirSync(path.dirname(path.resolve(outfile)), { recursive: true });
  fs.writeFileSync(outfile, `${text.join("\n\n")}\n`);
  writeJson(path.join(WORK, "items-map.private.json"), { seed: seedOf(keydir), map });
  const c = (s) => map.filter((m) => m.source === s).length;
  console.log(`${seq.length} items to ${outfile}: ${c("candidate")} candidates (${list.filter((x) => x.kind === "meaning").length} of SKILL.md, ${list.filter((x) => x.kind === "job").length} of jobs), ${c("repeat")} repeated with sides swapped, ${c("known")} known pairs; private map in ${path.join(WORK, "items-map.private.json")}`);
}

// ---------- exits ----------
function exitSets(keydir, bdir) {
  const aj = readJson(path.join(keydir, "check.mjs.A.json")), bj = checkJson(bdir);
  const found = exitsOf(wholeFile(CHECK)).flatMap((e) => e.codes.map((code) => ({ code, line: e.line })));
  const key = (e) => `${e.code}@${e.line}`, A = new Set(aj.exits.map(key)), B = new Set(bj.exits.map(key));
  const all = [...new Map([...found, ...aj.exits, ...bj.exits].map((e) => [key(e), { code: e.code, line: e.line }])).values()].sort((p, q) => p.code - q.code || (p.line ?? 0) - (q.line ?? 0));
  return all.map((e) => ({ ...e, A: A.has(key(e)), B: B.has(key(e)), listed: found.some((f) => key(f) === key(e)), meaning: bj.exits.find((x) => key(x) === key(e))?.meaning }));
}
const where = (r) => r.A && r.B ? "both" : r.A ? "A only" : r.B ? "B only" : "neither";
function exits(keydir, bdir) {
  if (!keydir || !bdir) fail("usage: exits <key-dir> <b-dir>");
  const rows = exitSets(keydir, bdir);
  console.log(`exits of ${CHECK} at ${COMMIT.slice(0, 7)}, as the codes of process.exit / process.exitCode that exitsOf lists, with those A or B names\ncode\tline\tlisted by exitsOf\tin`);
  rows.forEach((r) => console.log(`${r.code}\t${r.line ?? "-"}\t${r.listed ? "yes" : "no"}\t${where(r)}`));
  const n = (w) => rows.filter((r) => where(r) === w).length;
  console.log(`both ${n("both")}, A only ${n("A only")}, B only ${n("B only")}, neither ${n("neither")}`);
}

// ---------- count ----------
function readMarks(file) {
  const marks = new Map();
  const text = fs.readFileSync(file, "utf8");
  let parsed = null;
  try { parsed = JSON.parse(text); } catch { /* lines */ }
  if (Array.isArray(parsed)) parsed.forEach((m) => marks.set(+(m.n ?? m.item), String(m.mark ?? m.word)));
  else if (parsed && typeof parsed === "object") Object.entries(parsed).forEach(([k, v]) => marks.set(+k, String(v)));
  else for (const line of text.split("\n")) { const m = /^\W*(?:item\s*)?(\d+)\W+(same|part|different)\b/i.exec(line.trim()); if (m) marks.set(+m[1], m[2].toLowerCase()); }
  return marks;
}
const WORDS = new Set(["same", "part", "different"]);
const pct = (x, y) => y ? (x / y).toFixed(3) : "n/a";
const THRESHOLDS = { lenient: 0.9, strict: 0.7 };
function count(keydir, bdir, marksFile) {
  if (!keydir || !bdir || !marksFile) fail("usage: count <key-dir> <b-dir> <marks-file>");
  const { map } = readJson(path.join(WORK, "items-map.private.json")), marks = readMarks(marksFile), state = readState();
  const { list, a, aj, b, bj } = candidates(keydir, bdir);
  const markOf = (n) => { const w = marks.get(n); return WORDS.has(w) ? w : "different"; };
  const unmarked = map.filter((m) => !WORDS.has(marks.get(m.n))).map((m) => m.n);
  // A candidate's mark is its first item's; a repeat is read only for disagreement.
  const first = new Map(map.filter((m) => m.source === "candidate").map((m) => [m.candidate, markOf(m.n)]));
  const disagree = map.filter((m) => m.source === "repeat").filter((m) => markOf(m.n) !== first.get(m.candidate));
  const repeats = map.filter((m) => m.source === "repeat").length;
  const knownMissed = map.filter((m) => m.source === "known").filter((m) => markOf(m.n) !== m.mark);
  const pairs = list.map((c, i) => ({ ...c, mark: first.get(i + 1) }));
  const match = (units, side, kind, level) => units.filter((u) => pairs.some((p) => p.kind === kind && p[side] === u.id && (p.mark === "same" || (level === "lenient" && p.mark === "part"))));
  const bUnits = b.units, bJobs = bj.jobs.map((t, j) => ({ id: `j${j + 1}`, text: t }));
  const aMeanings = a.meanings, aJobs = aj.jobs;
  const stat = (A, B, kind) => { const r = {}; for (const level of ["strict", "lenient"]) {
    const ma = match(A, "a", kind, level), mb = match(B, "b", kind, level);
    r[level] = { aToB: ma.length / (A.length || 1), bToA: mb.length / (B.length || 1), ma, mb, nA: ma.length, nB: mb.length }; } return r; };
  const S = stat(aMeanings, bUnits, "meaning"), J = stat(aJobs, bJobs, "job");
  // Judge-free: of the lines a meaning must cover, the share where A and B have the same number of units.
  const need = mustCover(b.lines), cnt = (units, n) => units.filter((u) => u.lines.includes(n)).length;
  const same = need.filter((n) => cnt(aMeanings, n) === cnt(bUnits, n)).length;
  // The row.
  const invalidN = (state.fill.invalid ?? []).length, bTotal = state.fill.total;
  const stopReasons = [];
  if (invalidN * 5 > bTotal) stopReasons.push(`more than a fifth of B's units are invalid (${invalidN} of ${bTotal})`);
  if (repeats && disagree.length * 5 > repeats) stopReasons.push(`the repeated pairs got two different marks in more than one case in five (${disagree.length} of ${repeats})`);
  if (knownMissed.length >= 3) stopReasons.push(`the judge missed ${knownMissed.length} of the ten known pairs`);
  const nums = [["lenient A→B", S.lenient.aToB, THRESHOLDS.lenient], ["lenient B→A", S.lenient.bToA, THRESHOLDS.lenient], ["strict A→B", S.strict.aToB, THRESHOLDS.strict], ["strict B→A", S.strict.bToA, THRESHOLDS.strict]];
  const near = nums.filter(([, v, t]) => Math.abs(v - t) <= 0.03);
  // A number within 0.03 of its threshold is read as below it: of the rows it could fall in, the one that claims less agreement applies.
  const eff = nums.map(([name, v, t]) => [name, Math.abs(v - t) <= 0.03 ? Math.min(v, t - 1e-9) : v, t]);
  const below = (prefix, t) => eff.filter(([name, , th]) => name.startsWith(prefix) && th === t).some(([, v, th]) => v < th);
  let row, rowText;
  if (stopReasons.length) { row = "none"; rowText = `No row applies, and row 3's action is taken: ${stopReasons.join("; ")}.`; }
  else if (below("lenient", 0.9)) { row = 3; rowText = "Row 3: the lists differ; reader, model, context and help are not told apart."; }
  else if (below("strict", 0.7)) { row = 2; rowText = "Row 2: the same meanings, cut differently."; }
  else { row = 1; rowText = "Row 1: readers find the same meanings and mostly cut them alike."; }
  const row3 = (row === 3 || row === "none") ? "\n\nRow 3's action, in its words: meanings are not a base yet: iteration 6 does not build fates on them; the review text takes a second reader of the inventory before a record may be a base, as `secondRead` is for a comparison." : "";
  const list_ = (units, who) => units.length ? units.map((u) => `- ${u.id}${u.at ? ` (${(u.at.join ? u.at.join(", ") : u.at)})` : ""}: ${u.text}`).join("\n") : "- none";
  const unmatchedA = aMeanings.filter((u) => !S.lenient.ma.includes(u)), unmatchedB = bUnits.filter((u) => !S.lenient.mb.includes(u));
  const strictOnlyA = aMeanings.filter((u) => !S.strict.ma.includes(u) && S.lenient.ma.includes(u));
  const strictOnlyB = bUnits.filter((u) => !S.strict.mb.includes(u) && S.lenient.mb.includes(u));
  const rows = exitSets(keydir, bdir), nrow = (w) => rows.filter((r) => where(r) === w).length;
  const exposureFile = path.join(OUT, "exposure.md");
  const f3 = (x) => x.toFixed(3);
  const md = `# Result of the determinism measurement (review v3's meanings of rnd at ${COMMIT.slice(0, 7)})

Made by \`match.mjs count\`; the judge's marks are in ${marksFile}. One pair of readers, two files, n = 1 a file.

## Outcome

${rowText}${row3}

${near.length ? `Within 0.03 of a threshold: ${near.map(([name, v, t]) => `${name} = ${f3(v)} (threshold ${t})`).join("; ")}. The stricter row applies: such a number is read as below its threshold.` : "No number falls within 0.03 of a threshold."}

## SKILL.md

| | strict (>= one \`same\`) | lenient (>= one \`same\` or \`part\`) |
|---|---|---|
| A→B (matched units of A / ${aMeanings.length}) | ${S.strict.nA} / ${aMeanings.length} = ${pct(S.strict.nA, aMeanings.length)} | ${S.lenient.nA} / ${aMeanings.length} = ${pct(S.lenient.nA, aMeanings.length)} |
| B→A (matched units of B / ${bUnits.length}) | ${S.strict.nB} / ${bUnits.length} = ${pct(S.strict.nB, bUnits.length)} | ${S.lenient.nB} / ${bUnits.length} = ${pct(S.lenient.nB, bUnits.length)} |

|A| = ${aMeanings.length}, |B| = ${bUnits.length}, |A|/|B| = ${pct(aMeanings.length, bUnits.length)} (a pass that sums a paragraph up in one unit meets lenient agreement and shows in this ratio).

Judge-free: of the ${need.length} lines a meaning must cover, A and B have the same number of units on ${same} (${pct(same, need.length)}). It has no threshold and decides nothing.

B's units invalid after one return: ${invalidN} of ${bTotal}${invalidN ? `\n${state.fill.invalid.map((x) => `- unit ${x.unit}: ${x.text}`).join("\n")}` : ""}
Lines B still leaves uncovered after one return: ${state.coverage.loose.length}${state.coverage.loose.length ? ` (${compact(state.coverage.loose)})` : ""}

### Unmatched units of A (no \`same\` or \`part\` pair)
${list_(unmatchedA)}

### Unmatched units of B (what the record's reader did not list), published whatever the row
${list_(unmatchedB)}

### Matched leniently only (a \`part\` pair, no \`same\`)
A:
${list_(strictOnlyA)}
B:
${list_(strictOnlyB)}

## Jobs of check.mjs (reported, not thresholded)

| | strict | lenient |
|---|---|---|
| A→B | ${J.strict.nA} / ${aJobs.length} = ${pct(J.strict.nA, aJobs.length)} | ${J.lenient.nA} / ${aJobs.length} = ${pct(J.lenient.nA, aJobs.length)} |
| B→A | ${J.strict.nB} / ${bJobs.length} = ${pct(J.strict.nB, bJobs.length)} | ${J.lenient.nB} / ${bJobs.length} = ${pct(J.lenient.nB, bJobs.length)} |

Jobs of A with no \`same\` or \`part\` pair:
${list_(aJobs.filter((u) => !J.lenient.ma.includes(u)))}
Jobs of B with no \`same\` or \`part\` pair:
${list_(bJobs.filter((u) => !J.lenient.mb.includes(u)))}

## Exits of check.mjs (no judge, decide no row)

| code | line | in |
|---|---|---|
${rows.map((r) => `| ${r.code} | ${r.line ?? "-"} | ${where(r)} |`).join("\n")}

both ${nrow("both")}, A only ${nrow("A only")}, B only ${nrow("B only")}, neither ${nrow("neither")}. "neither" lists the {code, line} that \`exitsOf\` finds and neither pass names. An exit one pass has and the other lacks goes to the owner.${state.fill.exitFaults?.length ? `\nB's exits left unreadable: ${state.fill.exitFaults.length}.` : ""}

## The judge

- Items marked: ${map.length - unmarked.length} of ${map.length}; unmarked or marked otherwise, counted as \`different\`: ${unmarked.length}${unmarked.length ? ` (items ${unmarked.join(", ")})` : ""}
- Repeated pairs: ${repeats}; got two different marks: ${disagree.length}${disagree.length ? ` (items ${disagree.map((m) => m.n).join(", ")})` : ""}. A candidate's mark in the counts is its first item's.
- Known pairs missed: ${knownMissed.length} of ${map.filter((m) => m.source === "known").length}${knownMissed.length ? ` (${knownMissed.map((m) => `${m.id}: key ${m.mark}, judge ${markOf(m.n)}`).join("; ")})` : ""}

## Exposure (reads under plugins/entrust/research/ by the reviewer, helpers, critic, verifier)

${fs.existsSync(exposureFile) ? fs.readFileSync(exposureFile, "utf8") : "exposure.md not found beside this file."}

## Not measured

Whether either list is right; whether a third reader would agree; any file but the two; the same reader twice; pass A without its critic and verifier. Whether pass B's reader knows rnd from elsewhere is unknown. Pass A and B differ in model, context and help, so a low number cannot tell the text from these.
`;
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "result.md"), md);
  console.log(`${path.join(OUT, "result.md")} written\nrow: ${row}\nSKILL.md: strict A→B ${f3(S.strict.aToB)} B→A ${f3(S.strict.bToA)}; lenient A→B ${f3(S.lenient.aToB)} B→A ${f3(S.lenient.bToA)}; |A| ${aMeanings.length} |B| ${bUnits.length}; judge-free ${pct(same, need.length)}\nunmatched A ${unmatchedA.length}, unmatched B ${unmatchedB.length}; repeats disagreeing ${disagree.length}/${repeats}; known missed ${knownMissed.length}; unmarked ${unmarked.length}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { extract, fill, coverage, items, exits, count };
if (!commands[command]) fail("usage: match.mjs extract|fill|coverage|items|exits|count ... (see the head of this file)");
commands[command](...args);
