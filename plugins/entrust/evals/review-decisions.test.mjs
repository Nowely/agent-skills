// The owner's answers as plugins/entrust/plugin/skills/review/scripts/decisions.mjs keeps them: one answer per item,
// a deferral only with a reason, conditional questions retired and restored by their parent's answer, progress over
// every item, comments on lines and paragraphs, and the schema-8 export of them all. Run it after an edit to
// decisions.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { decisionRuntime } from "../plugin/skills/review/scripts/decisions.mjs";

const D = decisionRuntime();
// Q1 a decision; Q2 its child under "keep"; Q3 a grandchild under Q2's "yes"; Q4 a fact; Q5 evidence; F1 a finding; I1 an idea.
const ITEMS = D.itemsOf({
  questions: [
    { id: 1, kind: "decision", variants: [{ id: "keep" }, { id: "revert" }] },
    { id: 2, kind: "decision", variants: [{ id: "yes" }, { id: "no" }], parent: { question: 1, variants: ["keep"] } },
    { id: 3, kind: "decision", variants: [{ id: "a" }, { id: "b" }], parent: { question: 2, variants: ["yes"] } },
    { id: 4, kind: "fact" },
    { id: 5, kind: "evidence" },
  ],
  findings: [{ id: "F1" }],
  ideas: [{ title: "An idea" }],
});
const status = (state, key) => D.status(ITEMS, state, key);

test("every item has a key and the owner's options: variants, fix it or leave it, take it or skip it, or none", () => {
  assert.deepEqual(ITEMS.map((i) => [i.key, i.kind, i.options.join(), i.parent?.key ?? null]), [
    ["q1", "decision", "keep,revert", null], ["q2", "decision", "yes,no", "q1"], ["q3", "decision", "a,b", "q2"],
    ["q4", "fact", "", null], ["q5", "evidence", "", null], ["fF1", "finding", "fix,leave", null], ["i1", "idea", "take,skip", null]]);
  assert.throws(() => D.choose(ITEMS, D.empty(), "fF1", "take"), /no option/);
  assert.throws(() => D.choose(ITEMS, D.empty(), "q9", "keep"), /no item/);
});

test("one answer per item: a variant clears the own answer and the own answer clears the variant", () => {
  let s = D.write(ITEMS, D.empty(), "q1", "keep it, but log it");
  assert.deepEqual(status(s, "q1"), { state: "decided", text: "keep it, but log it", draft: null });
  s = D.choose(ITEMS, s, "q1", "revert");
  assert.deepEqual(s.answers.q1, { choice: "revert" });
  assert.equal(D.write(ITEMS, s, "q1", " "), s, "an empty alternative does not replace a choice");
  s = D.write(ITEMS, s, "q1", "neither");
  assert.deepEqual(s.answers.q1, { text: "neither" });
  // An emptied own answer leaves the item open, with nothing stored.
  s = D.write(ITEMS, s, "q1", "  ");
  assert.equal(status(s, "q1").state, "open");
  assert.equal(s.answers.q1, undefined);
  // Every change returns a new state and leaves the old one as it was: Undo restores it.
  const before = D.choose(ITEMS, D.empty(), "fF1", "fix"), after = D.choose(ITEMS, before, "fF1", "leave");
  assert.deepEqual(before.answers.fF1, { choice: "fix" });
  assert.deepEqual(after.answers.fF1, { choice: "leave" });
});

test("a deferral needs a reason, keeps the answer it replaces as a draft, and the draft returns only when applied", () => {
  const answered = D.choose(ITEMS, D.empty(), "fF1", "fix");
  assert.equal(D.defer(ITEMS, answered, "fF1", " "), answered, "a deferral without a reason is refused");
  const deferred = D.defer(ITEMS, answered, "fF1", "after the release");
  assert.deepEqual(status(deferred, "fF1"), { state: "deferred", reason: "after the release", draft: { choice: "fix" } });
  assert.equal(D.write(ITEMS, deferred, "fF1", " "), deferred, "an empty field preserves the reason and draft");
  const undone = D.undefer(ITEMS, deferred, "fF1");
  assert.deepEqual(status(undone, "fF1"), { state: "open", draft: { choice: "fix" } });
  assert.deepEqual(status(D.applyDraft(ITEMS, undone, "fF1"), "fF1"), { state: "decided", choice: "fix", draft: null });
  // An own answer deferred is kept as an own-answer draft.
  const own = D.defer(ITEMS, D.write(ITEMS, D.empty(), "i1", "later, maybe"), "i1", "no time");
  assert.deepEqual(status(own, "i1").draft, { text: "later, maybe" });
});

test("a conditional question applies while its parent applies and has no variant in effect, or one it lists", () => {
  const empty = D.empty();
  for (const [why, s, applies] of [
    ["the parent is open", empty, true],
    ["the parent answered in its own words", D.write(ITEMS, empty, "q1", "something else"), true],
    ["the parent is deferred", D.defer(ITEMS, D.choose(ITEMS, empty, "q1", "revert"), "q1", "later"), true],
    ["the parent's variant is listed", D.choose(ITEMS, empty, "q1", "keep"), true],
    ["the parent's variant is not listed", D.choose(ITEMS, empty, "q1", "revert"), false],
  ]) assert.equal(D.applicable(ITEMS, s, "q2"), applies, why);
  // A parent that does not apply takes its children with it, down the chain.
  const retired = D.choose(ITEMS, D.choose(ITEMS, empty, "q2", "yes"), "q1", "revert");
  assert.equal(status(retired, "q3").state, "not-applicable");
});

test("a retired question keeps its answer as a draft, and the answer never returns silently", () => {
  let s = D.choose(ITEMS, D.empty(), "q1", "keep");
  s = D.choose(ITEMS, s, "q2", "yes");
  s = D.write(ITEMS, s, "q3", "only on Mondays");
  s = D.choose(ITEMS, s, "q1", "revert");
  assert.deepEqual(status(s, "q2"), { state: "not-applicable", draft: { choice: "yes" } });
  assert.deepEqual(status(s, "q3"), { state: "not-applicable", draft: { text: "only on Mondays" } });
  // A question that does not apply takes no answer.
  assert.equal(D.choose(ITEMS, s, "q2", "no"), s);
  s = D.choose(ITEMS, s, "q1", "keep");
  assert.deepEqual(status(s, "q2"), { state: "open", draft: { choice: "yes" } });
  // Q3 applies again only once Q2's answer is back in effect, and its own draft stays a draft until applied.
  s = D.applyDraft(ITEMS, s, "q2");
  assert.deepEqual(status(s, "q3"), { state: "open", draft: { text: "only on Mondays" } });
  assert.deepEqual(status(D.applyDraft(ITEMS, s, "q3"), "q3"), { state: "decided", text: "only on Mondays", draft: null });
});

test("an answer to a fact or evidence request is answered, never decided, and a zone mark answers nothing", () => {
  let s = D.write(ITEMS, D.empty(), "q4", "the contract says so");
  assert.equal(status(s, "q4").state, "answered");
  s = D.markZone(ITEMS, s, "q5", "0", true);
  assert.equal(status(s, "q5").state, "open");
  assert.deepEqual(s.answers.q5, { zones: { 0: true } });
  // The marks stay with the answer as it changes, and a cleared mark leaves nothing behind.
  s = D.write(ITEMS, s, "q5", "seen on a phone");
  assert.deepEqual(s.answers.q5, { zones: { 0: true }, text: "seen on a phone" });
  assert.deepEqual(D.markZone(ITEMS, D.markZone(ITEMS, D.empty(), "q5", "0", true), "q5", "0", false).answers, {});
});

test("progress counts every applicable item: decided and answered are done, deferred is not, not applicable leaves the total; choices and requests apart", () => {
  // The choices are Q1–Q3, F1 and I1; the requests are the fact Q4 and the evidence Q5.
  assert.deepEqual(D.progress(ITEMS, D.empty()), { total: 7, done: 0, open: 7, deferred: 0, choices: 5, decided: 0, requests: 2, answered: 0 });
  let s = D.choose(ITEMS, D.empty(), "q1", "revert");
  assert.deepEqual(D.progress(ITEMS, s), { total: 5, done: 1, open: 4, deferred: 0, choices: 3, decided: 1, requests: 2, answered: 0 });
  s = D.write(ITEMS, s, "q4", "yes");
  s = D.defer(ITEMS, D.choose(ITEMS, s, "i1", "take"), "i1", "next quarter");
  s = D.choose(ITEMS, s, "fF1", "leave");
  // The answered request is done but never decided: it counts among the requests, since it is no verified result; done
  // is one rule for counting and listing.
  assert.deepEqual(D.progress(ITEMS, s), { total: 5, done: 3, open: 1, deferred: 1, choices: 3, decided: 2, requests: 2, answered: 1 });
  assert.deepEqual(ITEMS.filter((i) => D.done(ITEMS, s, i.key)).map((i) => i.key), ["q1", "q4", "fF1"]);
});

test("a decision whose variants combine takes one or several: a choice toggles, none left is no answer, a child applies while any chosen variant is listed, and the export names them all", () => {
  const items = D.itemsOf({ questions: [
    { id: 1, kind: "decision", multiple: true, variants: [{ id: "a", text: "Alpha" }, { id: "b", text: "Beta" }, { id: "c", text: "Gamma" }] },
    { id: 2, kind: "decision", variants: [{ id: "x" }, { id: "y" }], parent: { question: 1, variants: ["b"] } }] });
  let s = D.choose(items, D.choose(items, D.empty(), "q1", "c"), "q1", "a");
  // kept in the variants' order, whatever the order they were chosen in
  assert.deepEqual(s.answers.q1, { choice: ["a", "c"] });
  assert.equal(D.status(items, s, "q1").state, "decided");
  assert.equal(D.status(items, s, "q2").state, "not-applicable");
  s = D.choose(items, s, "q1", "b");
  assert.equal(D.status(items, s, "q2").state, "open");
  const meta = { recordSha: "r".repeat(64), diffSha: "d".repeat(64), key: "k", title: "T", range: "R" };
  assert.deepEqual(D.exportOf(items, s, meta).items[0], { item: "q1", kind: "decision", status: "decided",
    variants: [{ id: "a", text: "Alpha" }, { id: "b", text: "Beta" }, { id: "c", text: "Gamma" }] });
  // a deferral keeps the several as its draft, and applying the draft brings them all back
  const deferred = D.defer(items, s, "q1", "after the release");
  assert.deepEqual(deferred.answers.q1.draft, { choice: ["a", "b", "c"] });
  assert.deepEqual(D.applyDraft(items, D.undefer(items, deferred, "q1"), "q1").answers.q1, { choice: ["a", "b", "c"] });
  // the last variant taken back leaves no answer
  s = ["a", "b", "c"].reduce((st, id) => D.choose(items, st, "q1", id), s);
  assert.equal(s.answers.q1, undefined);
  assert.equal(D.status(items, s, "q1").state, "open");
  // own words still replace the variants, as in any decision
  assert.deepEqual(D.write(items, D.choose(items, D.empty(), "q1", "a"), "q1", "neither, a third way").answers.q1, { text: "neither, a third way" });
});

test("undo takes back one action and what followed from it, and leaves a later answer to another item as it is", () => {
  // The owner keys F1, then answers I1, then undoes F1: I1 stays.
  const before = D.empty(), afterF1 = D.choose(ITEMS, before, "fF1", "fix"), later = D.choose(ITEMS, afterF1, "i1", "take");
  const undone = D.undo(ITEMS, later, "fF1", { fF1: before.answers.fF1 }, { fF1: afterF1.answers.fF1 });
  assert.deepEqual(undone.answers, { i1: { choice: "take" } });
  // Q1's variant retired Q2's answer into a draft; undoing Q1 puts both back, as they were before the key.
  const q2 = D.choose(ITEMS, D.choose(ITEMS, D.empty(), "q1", "keep"), "q2", "yes"), keys = ["q1", "q2"];
  const retired = D.choose(ITEMS, q2, "q1", "revert"), pick = (s) => Object.fromEntries(keys.map((k) => [k, s.answers[k]]));
  assert.deepEqual(status(retired, "q2"), { state: "not-applicable", draft: { choice: "yes" } });
  const back = D.undo(ITEMS, retired, "q1", pick(q2), pick(retired));
  assert.deepEqual([status(back, "q1").choice, status(back, "q2").choice], ["keep", "yes"]);
  // An action whose item has changed since is superseded: the same state comes back, and the newer answer stays.
  const changed = D.choose(ITEMS, afterF1, "fF1", "leave");
  assert.equal(D.undo(ITEMS, changed, "fF1", { fF1: undefined }, { fF1: afterF1.answers.fF1 }), changed);
});

test("an answer under a parent still open says which parent it waits for", () => {
  const s = D.choose(ITEMS, D.choose(ITEMS, D.empty(), "q2", "yes"), "q3", "a");
  assert.deepEqual([D.waitingFor(ITEMS, s, "q2"), D.waitingFor(ITEMS, s, "q3"), D.waitingFor(ITEMS, s, "q1")], ["q1", "q1", null]);
  const decided = D.choose(ITEMS, s, "q1", "keep");
  assert.deepEqual([D.waitingFor(ITEMS, decided, "q2"), D.waitingFor(ITEMS, decided, "q3")], [null, null]);
  const deferred = D.defer(ITEMS, decided, "q1", "ask later");
  assert.equal(D.waitingFor(ITEMS, deferred, "q3"), "q1");
  assert.equal(D.exportOf(ITEMS, deferred, {}).items.find((x) => x.item === "q2").waiting_for_parent, "q1");
  assert.equal(D.waitingFor(ITEMS, D.choose(ITEMS, s, "q1", "revert"), "q2"), null, "a retired question waits for nothing");
});

test("one comment per line or paragraph: new text replaces it in place, empty text removes it, and storage is read defensively", () => {
  let s = D.lineComment(D.empty(), { path: "a.js", side: "head", line: 3 }, "first");
  s = D.lineComment(s, { path: "a.js", side: "base", line: 3 }, "the removed line");
  s = D.lineComment(s, { path: "a.js", side: "head", line: 3 }, " second ");
  assert.deepEqual(s.lines, [{ path: "a.js", side: "head", line: 3, text: "second" }, { path: "a.js", side: "base", line: 3, text: "the removed line" }]);
  s = D.paragraphComment(s, { item: "f1", field: "what" }, "unclear");
  s = D.paragraphComment(D.lineComment(s, { path: "a.js", side: "base", line: 3 }, ""), { item: "f1", field: "what" }, "");
  assert.deepEqual([s.lines.length, s.paragraphs.length], [1, 0]);
  assert.deepEqual(D.normalize({ answers: { q1: { choice: "keep" } }, lines: [{ path: "a", side: "left", line: 1, text: "x" }, { path: "a", side: "head", line: 2, text: "ok" }],
    paragraphs: [{ item: "q1", text: "no field" }] }), { answers: { q1: { choice: "keep" } }, lines: [{ path: "a", side: "head", line: 2, text: "ok" }], paragraphs: [], checks: {} });
  for (const raw of [null, "x", [], 5]) assert.deepEqual(D.normalize(raw), D.empty());
});

test("a comment on a selection keeps its lines, characters and words; it is the one comment of its last line, and a malformed selection is not read", () => {
  let s = D.lineComment(D.empty(), { path: "a.js", side: "head", line: 3, end: 5, from: 4, to: 9, quote: "conv\nert" }, "why here?");
  assert.deepEqual(s.lines, [{ path: "a.js", side: "head", line: 3, end: 5, from: 4, to: 9, quote: "conv\nert", text: "why here?" }]);
  // a whole-line comment on the last line is that comment, edited
  s = D.lineComment(s, { path: "a.js", side: "head", line: 3, end: 5, from: 4, to: 9, quote: "conv\nert" }, "why here, again?");
  assert.equal(s.lines.length, 1);
  // one line selected keeps no end
  s = D.lineComment(s, { path: "a.js", side: "head", line: 7, end: 7, from: 0, to: 2, quote: "if" }, "this guard");
  assert.deepEqual(s.lines[1], { path: "a.js", side: "head", line: 7, from: 0, to: 2, quote: "if", text: "this guard" });
  s = D.paragraphComment(s, { item: "f1", field: "what", from: 2, to: 6, quote: "word" }, "unclear");
  assert.deepEqual(s.paragraphs, [{ item: "f1", field: "what", from: 2, to: 6, quote: "word", text: "unclear" }]);
  const raw = { lines: [{ path: "a", side: "head", line: 4, end: 2, text: "end before line" }, { path: "a", side: "head", line: 1, from: -1, text: "negative" },
    { path: "a", side: "head", line: 1, quote: "", text: "empty quote" }, { path: "a", side: "head", line: 1, end: 3, from: 0, to: 1, quote: "x", text: "ok" }],
    paragraphs: [{ item: "q1", field: "text", from: 1.5, text: "fraction" }, { item: "q1", field: "text", from: 1, to: 2, quote: "a", text: "fine" }] };
  const read = D.normalize(raw);
  assert.deepEqual([read.lines.map((c) => c.text), read.paragraphs.map((c) => c.text)], [["ok"], ["fine"]]);
});

test("the export is schema 9 under the record's and the diff's digests and the reviewed revision: each item's status and the answer in effect, drafts apart, comments with their anchors", () => {
  const items = D.itemsOf({ questions: [
    { id: 1, kind: "decision", variants: [{ id: "keep", text: "Keep it" }, { id: "revert", text: "Revert it" }] },
    { id: 2, kind: "decision", variants: [{ id: "yes", text: "Yes" }, { id: "no", text: "No" }], parent: { question: 1, variants: ["keep"] } },
    { id: 3, kind: "evidence" }], findings: [{ id: 1 }], ideas: [{}] });
  let s = D.choose(items, D.empty(), "q2", "yes");
  s = D.markZone(items, D.write(items, s, "q3", "seen on a phone"), "q3", "1", true);
  s = D.defer(items, D.choose(items, s, "f1", "fix"), "f1", "after the release");
  s = D.write(items, s, "i1", "only if cheap");
  s = D.lineComment(s, { path: "a.js", side: "base", line: 7 }, "why remove this?");
  s = D.paragraphComment(s, { item: "q1", field: "context.0" }, "is this still true?");
  const meta = { recordSha: "r".repeat(64), diffSha: "d".repeat(64), key: "k1", title: "A review", range: "HEAD~1..HEAD" };
  const out = D.exportOf(items, s, meta);
  assert.deepEqual({ ...out, items: undefined, lineComments: undefined, paragraphComments: undefined },
    { schema_version: 9, record_sha256: meta.recordSha, diff_sha256: meta.diffSha, key: "k1", title: "A review", range: "HEAD~1..HEAD", revision: null,
      progress: { total: 5, done: 3, open: 1, deferred: 1 }, items: undefined, lineComments: undefined, paragraphComments: undefined, checks: [] });
  assert.deepEqual(out.items, [
    { item: "q1", kind: "decision", status: "open" },
    // Q2's answer is in effect while its parent is open, and it says so: the parent can still retire it.
    { item: "q2", kind: "decision", status: "decided", variant: { id: "yes", text: "Yes" }, waiting_for_parent: "q1" },
    { item: "q3", kind: "evidence", status: "answered", text: "seen on a phone", zones: [1] },
    { item: "f1", kind: "finding", status: "deferred", reason: "after the release", draft: { option: "fix" } },
    { item: "i1", kind: "idea", status: "decided", text: "only if cheap" }]);
  assert.deepEqual(out.lineComments, [{ path: "a.js", side: "base", line: 7, text: "why remove this?" }]);
  assert.deepEqual(out.paragraphComments, [{ item: "q1", field: "context.0", text: "is this still true?" }]);
  // A retired child travels as not applicable with its answer as a draft, and no longer waits for anything.
  const retired = D.exportOf(items, D.choose(items, s, "q1", "revert"), meta).items[1];
  assert.deepEqual(retired, { item: "q2", kind: "decision", status: "not-applicable", draft: { variant: { id: "yes", text: "Yes" } } });
  assert.doesNotMatch(JSON.stringify(out), /verified|accepted/);
});

test("a check's result is the owner's observation apart from the answers: one of four results with its conditions and note, counted by no decision; a note without a result is exported as a comment", () => {
  const items = D.itemsOf({ questions: [{ id: 1, kind: "fact" }] });
  let s = D.recordCheck(D.empty(), "c2", { result: "pass", conditions: "Chrome 130, demo data" });
  s = D.recordCheck(s, "c1", { note: "not run yet" });
  s = D.recordCheck(s, "c2", { note: "Upper case in the list." });
  assert.deepEqual(s.checks, { c2: { result: "pass", conditions: "Chrome 130, demo data", note: "Upper case in the list." }, c1: { note: "not run yet" } });
  assert.deepEqual(D.progress(items, s), D.progress(items, D.empty()));
  const out = D.exportOf(items, s, { recordSha: "r", diffSha: "d", key: "k", title: "t", range: "x", revision: "abc123" });
  assert.deepEqual([out.revision, out.checks], ["abc123", [{ check: 1, result: null, note: "not run yet" }, { check: 2, result: "pass", conditions: "Chrome 130, demo data", note: "Upper case in the list." }]]);
  // a result chosen again is cleared; an entry left empty is gone; storage keeps only what reads as a check
  s = D.recordCheck(D.recordCheck(s, "c1", { note: "" }), "c2", { result: undefined });
  assert.deepEqual(s.checks, { c2: { conditions: "Chrome 130, demo data", note: "Upper case in the list." } });
  assert.deepEqual(D.normalize({ checks: { c1: { result: "ok" }, x: { result: "pass" }, c3: { result: "fail", note: "  " }, c4: "pass" } }).checks, { c3: { result: "fail" } });
});
