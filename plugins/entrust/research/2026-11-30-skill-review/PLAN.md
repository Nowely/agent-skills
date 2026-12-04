# Plan and state of the run (kept current by the coordinator)

The living plan of this run, updated at each phase and committed, so that another session can take it over. The
record of what happened is in [decisions.md](decisions.md) (committed up to iteration 1) and the files it names; this
page says where the run stands and what comes next. Times are UTC.

## The run in one paragraph

Develop `entrust:review` so it can review an agent skill: units of meaning with an explanation, the skill's flows
(who acts on each step: the user, the session, an agent, a script), scripts by meaning, links to the repository's
records, several agents by direction, and an interactive page; and, last, meaning-preserving rewrites. Run under
`entrust:rnd` (route Change of `review`) and `entrust:orchestrate` (the coordinator writes plans and briefs only;
agents do the work). Owner's terms, by item of [messages.md](messages.md): at most three iterations (item 14); one
review run per version of the skill, with its time and tokens (item 14); after each iteration rnd's reflection and the
critic of direction (item 11); a PR and research records (items 11, 16, 17); goal and acceptance criteria written down
([goal-3.md](goal-3.md), item 12); this page (item 18). The owner was away; the session decided by root `DECISIONS.md`
D4, with an outside critic on each choice.

## Fixed for every version

- Material: rnd at `08ee1d4` as an all-added change, [v0/rnd.diff](v0/rnd.diff); task files [v0/task/](v0/task/).
- Protocol and measure: [v0/run.md](v0/run.md) (frozen before v0; the measure section frozen before any v1 writer,
  by digest of `iter2/design-v1.md` and `iter2/measure/`).
- One review run per version: reviewer on Fable, behavior, necessity and design helpers on Opus, tests helper on
  Sonnet, critic on Fable, verifier on Sonnet; then one reviewer turn for gaps, outside the run's totals.

## State

| When | Phase | State | Where |
|---|---|---|---|
| 11-29 | plans 1–4, architect's plans v1–v3 | done | [plan-4.md](plan-4.md), [fable-plan/](fable-plan/) |
| 11-30 00:10 | architecture critic A1, plan critic P0 | done | [a1/](a1/), [p0/](p0/) |
| 11-30 00:26–01:25 | iteration 1: review v0 run on rnd | done | [iter1/review/](iter1/review/) |
| 11-30 01:25–01:50 | gaps, mock-ups, verifier, auditor, critic of direction | done | [iter1/](iter1/), [scorecard.md](scorecard.md) |
| 11-30 | quota exhausted; resumed after the reset | — | decisions.md item 21 (next commit) |
| 11-30 06:20 | iteration 1 record and ISSUES committed, privacy-read; draft PR | done | PR [#128](https://github.com/Nowely/agent-skills/pull/128) |
| 11-30 06:15 | iteration 2 design (v1) by the architect | done, archived | [iter2/design-v1.md](iter2/design-v1.md) |
| 11-30 06:15–06:35 | plan critic P2 on iteration 2: change, five objections applied | done | `iter2/p2/`, `iter2/writers-amend.md` (run directory) |
| 11-30 06:35 | the run's repository pinned: a worktree at `08ee1d4` outside the repository; protocol and goal amended | done | `v0/run.md`, `goal-3.md` amendments (run directory) |
| 11-30 06:40–07:40 | writers T (text), R (interface, then citations), P (page: Lanes, matrix, citations) | done | commits 39ffd0e, db9c30c, 33eca36, dd42092 |
| 11-30 07:40–07:55 | fresh reader F1, gate (exit 0, 22 moved, 1 retired on the owner's word), dispositions reader R2, plan critic's second read P2b and one round of answers | done | commits a119616, 89aa996 |
| 11-30 07:55 | verifier V2: K2.1–K2.4 reported as holding | historical report; subsequent reflection leaves K2.3 open | [iter2/v2/](iter2/v2/), [independent reflection](iter2/independent-reflection.md) |
| 11-30 08:01–09:01 | one review run of review v1 on rnd: 60 min, 2,734,271 tokens (v0: 59 min, 2,813,848); 264 blocks, 59 requirements, 25 findings, 10 questions, 13 ideas | done | [iter2/review/](iter2/review/) (`response.md`, `review.html`) |
| 11-30 | quota exhausted; resumed | — | |
| 11-30 11:45 | the measure, v1 against v0: steps with `actor` 0 → 54; page steps confirmed by a run 0 → 4; places citing rnd listed by `ground` 0 → 1,699; blocks typed by hand 123 → 247 | done | [iter2/m25/measure.md](iter2/m25/measure.md) |
| 11-30 11:50 | iteration 2 drafts committed after a scan for the owner's words; the privacy reader stopped to save quota, so the gate files and the plan critics' returns stay in the run directory | done | `iter2/` |

## State after iterations 2–4 (2026-12-01, historical)

- Iteration 2's six code fixes from the owner's review (F1, F16, F19, F20, F21 and F22) are applied;
  the follow-up Chromium run covered F21. [Errata](errata.md) records corrections without rewriting frozen evidence.
  E209 is fixed and its regression reproduced before the fix. Coordinator and independent reflections are recorded:
  [coordinator](iter2/coordinator-reflection.md), [independent](iter2/independent-reflection.md).
- M1 counted 24/37 fields marked for v0 and 37/37 for v1; counting only fields that own the fact, 13 against
  30. The arithmetic was recounted, but the marks allow partly present or off-panel information and do not establish
  complete visual coverage. See [the count](iter2/m1/count.md) and [independent reflection](iter2/independent-reflection.md).
- K2.3 remains open: finding backlinks does not prove that instructions and scripts agree. The v1 design set automatic
  mismatch detection aside; the published evidence cannot establish the owner's approval of that scope choice.
- Archival gaps remain: original private conversation and some gate materials, returns and raw v1 timing records were
  unavailable. The reflections assess the preserved public record; the historical runs were not repeated. See
  [errata](errata.md) and [independent reflection](iter2/independent-reflection.md).
- Iteration 3 implements comparison of a selected route against its verified previous record and saved diff, matching
  only titles unique on both sides; the current report alone owns answers and export. The skill instructions ask for
  script input, effect and branch, an attributable decision for a retired fact, and validation of a review export
  against its record before mapping answers. The worker and independent verifier checked the implementation; both
  mechanical and semantic disposition checks held. Their records and browser checks are in the private run directory.
  A malformed previous route reproduced a CLI render failure before the fix; afterward the report suite passed 84
  cases, and an independent CLI check confirmed comparison, fallback and refusal of a wrong digest. The historical
  full v2 review is completed and archived in [iter3](iter3/README.md). Meaning-preserving rewrites remain a separate question, not a completed result. The v1
  review critic's point 5 documents examples the gate misses.
- The v2 archive preserves the measured record and a corrected page after an independent verifier found three route 7
  edges that joined different fixtures. Original and archive-derivative hashes are in [iter3](iter3/README.md).
  The coordinator observed Astra high as lead and critic, Terra high as four helpers and verifier, with at most three
  children active and helpers queued. Full time/token records are unavailable. The test helper saw historical search
  excerpts; its stated non-reliance does not establish blindness. Four original check warnings remain, including a
  confirmation on other code; the portable index adds a warning until regenerated for the local checkout.
- The owner's questions remain open below. After the last iteration, bump entrust's version in its own commit and
  prepare the release; PR #128 remains draft until publication is explicitly requested.

## How to take over

1. Read the [iteration 7](#iteration-7-2026-12-04-plan-9-the-carry-rule-and-a-timed-continuation-on-rnd-items-46-to-48) section of this page
   first (the current state and what is left), then [iteration 6](#iteration-6-2026-12-04-plan-8-the-last-of-this-pr-approved-item-40), [iteration 5](#iteration-5-2026-12-03-branch-claudeskill-review-mapping-pr-142),
   [README.md](README.md) (every version's review), [plan-8.md](plan-8.md) and [goal-3.md](goal-3.md); the
   sections between are history.
2. The coordinator's run directory is `/tmp/entrust/agent-skills/run-f9457f71c265/` (private: the owner's words
   verbatim, briefs, agents' returns not yet committed). If it is gone, everything committed here is enough to go on;
   what was only there is named in the state table as "run directory".
3. Run as orchestrate's coordinator under rnd; name agents and models before launching; keep this page current.

## Open for the owner

- None pending. The v0 review's nine questions were overtaken by later versions; the v3 review's eleven were answered
  (items 36–37). What is left is listed at the end of the iteration 7 section, for the real-use PR; the review's two new questions wait on its page (iteration 7).

## The owner's review comment on PR #128 (2026-11-30 11:36; historical intake)

[The comment](https://github.com/Nowely/agent-skills/pull/128#issuecomment) reviewed `19739f3`. Session's reading at intake; the current state is above:

- Code of v1, to fix with tests (all hold on reading): F1 a matrix cell may select another actor's step (the
  coordinator kept it as designed; the reproduction refutes that); F16 the past-the-end warning blames the citing file
  though the scanner cannot tell the cited revision; F19 skill.md says "every place" for a capped, partial search;
  F20 a failed `git grep` reads as no citations; F21 the matrix shows an unknown revision as other code; F22 Markdown
  under `tests/` or `assets/` falls into the script lane, against the contract.
- Record, as errata without changing frozen data: 7 put `task.md`/`discussion.md` beside v0's record; 8, 9, 16 v0's
  wrong test line, overstated comparison and shifted witness; 10, 11 mock-up build inputs (`mockups.js` was not
  copied; paths are run-local); 12 goal-1/2 call the paraphrase verbatim; 13 E183, E202, E200 wording; 14 README stale
  and linking `issues-draft.md`; 15 `printout-final.txt` not committed; 17 one audit line; 18 relative links in the
  frozen task files.
- The pre-existing focusable `li` without a role was recorded as E208 and addressed in the follow-up.
- For the owner: Q3 (is the paraphrase of the goal right) and Q4 (does "scripts by meaning" set review depth or only
  presentation).
- "The browser suite did not run" holds for that review's environment; here it ran 141 of 141 (`iter2/v2/ledger.md`).


## Follow-up verification (2026-12-01)

- The local Chromium suite ran with a fresh headless browser and passed all 142 cases, including the F21
  matrix labels for unknown and different revisions. This run checks the follow-up fixes, separately from
  the frozen v1 run.
- The E209 regression test reproduced the wrong description before the fix. After the fix, the report suite
  passed all 83 cases. Continuation leaves ambiguous changed lines for a fresh review.

## Merge-preparation acceptance

- [The focused follow-up](iter4/README.md) compares `ca5dd728` with `5ef63690` and a control with one deliberately
  removed obligation. Two independent readers found the removal. The page shows it as lost even when the route step
  has the same name. The historical whole-skill review stays at `08ee1d47`.
- Four directions read the assembled map for steps 6–7 at `5ef63690`. The final map distinguishes tested CLI
  outcomes from the branches read in the skill's text. The follow-up did not edit `rnd`.
- The decision export and next report were rehearsed with a scripted comment. A real decision followed by an edit
  and another review remains outside the demonstrated result.
- [Whole-skill comparison](iter4/whole-skill.md) checks all five `rnd` files on the same pair; only the export
  contract in steps 6–7 changed. `ground` now detects the acceptance case's unsupported flag from the documented call
  and the closed option parser. Other parser forms and script contracts still require a reader.

## Iteration 5 (2026-12-03, branch `claude/skill-review-mapping`, PR #142)

Goal restated by the owner (items 25–29, paraphrased): skill review and a skill's development as a managed process; a
mapping by meaning like review's block → lines, the lines visible on demand. Approved plan: [plan-7.md](plan-7.md),
after the assessment [iter5/rr](iter5/rr/return.md), [iter5/vq](iter5/vq/return.md) and the plan critic
[iter5/pc6](iter5/pc6/return.md).

| When | Phase | State |
|---|---|---|
| 12-03 | assessment (request reader, visual check), plan critic, plan 7 approved | done, committed |
| 12-03 | design v3 (architect), architecture critic (also the determinism rule's critic), plan critic; design v3b | done, in the run directory until the next privacy read |
| 12-03 | owner: roster and recommendations approved (route's own step number; «Смыслы» on the page) | done |
| 12-03 | writers R (record, check), P (page), T (texts); suites; second read; verifier: review v3 verified at `10eab2f` | done, committed (`1e5d550`…`10eab2f`) |
| 12-03 | owner (item 32, paraphrased): keep the continuation and carry meanings to moved lines, so an update costs less than a whole review | text and tests written (`394531e`, `c2a010f`); at the branch head the carry kept 2 of 80 blocks, so the update was not yet cheap: fixed and timed in iteration 7 |
| 12-03 | protocol and the determinism rule frozen before the reviewer starts | done (`8071d0b`, [iter5/run/](iter5/run/)) |
| 12-03/04 | review v3 run on rnd at `9d2c878` (multi: reviewer Fable; helpers behavior, necessity, design Opus, tests Sonnet; critic Fable; verifier Sonnet) | done: 82 blocks, 351 meanings, 6 routes, 20 findings, 11 questions; about 58 min without the pause on a usage limit; 2.25M tokens (a lower bound); the page sent to the owner; the record stays in the run directory until the reflection's privacy read |
| 12-04 | determinism measurement by [determinism-rule-b.md](iter5/run/determinism-rule-b.md): key, blind pass B, judge | done, **row 2**: the same meanings cut differently ([result.md](iter5/determinism/result.md)); committed |
| 12-04 | the owner's answers to the review's 11 questions (the reviewer's recommendation for six; five by question dialogs with variants, not the page's export); no second blind reader | done; D27–D30 |
| 12-04 | the loop's rnd Change (plan approved with question 1: retire by an attributable decision): the `skill reviewer` offer row and the answers' edits; the gate counts only `<dir>` and its linked pages; dispositions reader 16 of 16 `holds`; verifier | done (`2e966bc`, `b627fcc`, `c8a23fe`, `f24fa56`, `229169c`) |
| 12-04 | reflection: request reader, `answers.md`, auditor, critic of direction, scorecard ([iter5/reflect/](iter5/reflect/)) | done |
| 12-04 | owner (item 39, paraphrased): the retired facts stand; fix the ritual that put a decided matter back, not the facts; real use of the cycle comes later, in another PR and version; go to the goal without dwelling on minor points; the cheap test first | done; decision 81 |
| 12-04 | the v3 record, the loop's and the reflection's evidence, every version's review indexed in README.md, metrics | committed after privacy reads (`726a17c`, `90a7008`, next) |

## Iteration 6 (2026-12-04, [plan 8](plan-8.md), the last of this PR; approved, item 40)

| Phase | State |
|---|---|
| T1 (Sonnet): does the rule of one meaning decide where two readers cut differently | done: it decides 81 of 111 units (15 of 24 places); the record followed it in 2 of 15, so `check` warns, no new rule text |
| T2 (Opus): a reader of the 351 meanings alone, blind to the findings | done: 20 findings, 8 sharing no place with the review's 20; the meanings pay, a direction is added |
| writer (Opus), one pass and one fix round | done: `8b8ba17`…`b63cf0d`, `07f12df`…`a18ec46` |
| dispositions reader (Sonnet), verifier (Opus), each with a recheck | done: all dispositions hold; all claims hold; one limit to ISSUES |
| reflection: request reader (Fable), auditor (Sonnet), then critic of direction (Fable) ([iter6/reflect/](iter6/reflect/)) | done; fix round 2 on their marks (`4a96de8`…`4ba582e`) |
| owner (item 41): fix the dearer update the critic found, with a plan-only dry run; verify the meanings reader's 20 | done: the dry run planned a one-reviewer continuation from the v3 export; 12 of 20 confirmed (5 whole), 2 would make an agent act wrongly |
| merge of main (#143, entrust 0.56.0), this branch's D and E entries renumbered after main's; fix round 3 | done (`6451ef5`…`13dafe3`) |
| entrust 0.57.0 in its own commit; release verify 6 of 6 | done (`162e621`) |
| privacy reads (two passes) and the iteration's evidence in [iter6/](iter6/) | done (`36165d1`) |

The iteration's agents: 12, 20 turns, 3.71M tokens (work 1.35M; reflection, its fixes and the close 2.35M); every
turn in [metrics.md](metrics.md). PR #142 is a draft, kept so by the owner's word (item 46); publication waits for the owner's word.

Left to the real-use PR: the one list at the end of the iteration 7 section. Iteration 7 did the timed continuation.

How to continue a stopped run: the run directory (outside the repository) holds `iter5/run/run.md` (the log),
`iter5/review/` (the reviewer's out, its `STATE.md` and the helper returns) and `metrics.md`; a stopped agent is
continued, not restarted.

## Iteration 7 (2026-12-04, [plan 9](plan-9.md), the carry rule and a timed continuation on rnd; items 46 to 48)

The final critic of direction and the auditor of iteration 6 found that the update item 32 asked for did not exist: a
`carry` of rnd at the branch head from the v3 record kept 2 of 80 blocks, because a block went stale when its unit or a
unit it uses at any remove changed, and rnd's pages use each other. The owner (item 46) took the rule and the timed run
into this PR, kept PR #142 a draft, and approved plan 9 (item 47).

| Phase | State |
|---|---|
| The rule (W8, Opus): for a skill's record a carried block goes stale by its own lines and the lines its meanings cite, not by its unit's `uses`; a route whose every step's block was carried is carried; code keeps the unit rule | done: commit `1ff22e1` |
| Probe 2 (the coordinator's script, kept in the run): 37 of 80 blocks carried, 12 to judge again, 11 new or changed; 252 meanings with their blocks; 0 of 6 routes | below plan 9's first threshold of 60 of 80; see the correction |
| Threshold, corrected after the result with the owner's word (item 48): 60 of 80 had counted the 11 blocks v3 did not keep, which a continuation judges again by design, and a skill's scripts keep the unit rule; the rule can carry at most 38 blocks on this probe | not refuted: 37 of the 38 (before the rule, 2 of 80) |
| Review gate on the change, with a dispositions reader (DR7) | every disposition holds at `7a7c9d9`; one wording note to the record |
| Setup (S7): a frozen run, previous record and export copied, task files rechecked at the head | done: the run's protocol `run.md` and plan `u-plan.md`, frozen before the reviewer started (in the run directory until copied to `iter7/`) |
| The timed continuation of review on rnd at `7a7c9d9` from the v3 record: reviewer Fable, critic Fable, verifier Sonnet | done: below |
| The audit's record fixes (this page, messages.md, goal-3.md, README.md, the research index row) | done |

**The timed continuation.** One reviewer (two turns), a critic and a verifier, on the saved draft's printout; no
direction helpers and no independent target. Wall time 28 min 15 s from the reviewer's start to its final `render`, no
pause (v3: about 58 min); 976,132 tokens over four agent turns (v3: at least 2,252,026 over nine). That is 49% of the
wall time and at most 43% of the tokens: item 32 asked a quarter, the run gives about half. The saving is not carry's
alone: v3 ran four direction helpers and the continuation none, the v3 figures are a lower bound with a pause, and no
one-reviewer whole review was run to split the two (the iteration 7 auditor's finding 1). Neither of plan 9's
refutations holds: the wall time is under 30 minutes, and all six facts that rnd's Change retired have a row in the
fates table (four changed, two lost, the two by the owner's item 39). The record: 88 blocks (37 carried unread), 50
requirements, 22 findings (6 new, 16 carried, 4 closed), 2 questions, 4 ideas, 6 routes, 548 obligation rows (521
preserved, 24 changed, 3 lost); `check` exit 0 with one warning answered in the coverage.

**The verdict.** Fix in place: the change carries the owner's answers to the last review, six of the eight answers that
asked for an edit in full; the gate's gaps (question 1 of the last review) are not fixed, the narrowed gate scope changes
little on rnd itself, and the new rule on marks rests on a file the skill does not create. The six new findings:
`gate-reach` (a line moved into a sibling skill still counts as kept, found by the critic), `return-file` (the file that
holds a mark on an already decided question is never named), `privacy-rerun` (the second half of the answer on the
privacy reader, a rerun on a stronger model, is not written), `model-rule-rows` (the weight rule above the agents table
predicts the privacy reader's and the evaluator's rows the wrong way round), `attributable-term` ("attributable
decision" is undefined and now carries two rules) and `facts-link` ("removes one only as Facts allows" links to a
section with no rule on removal). Its two questions, for the owner on the page alone, with no question dialog beside it
(the final critic's hypothesis 2): what may carry a line for the gate (any page reachable by links, as now; only pages
the skill itself links, and shared pages; or `<dir>` only), and whether the new rule on already decided questions covers
a mark from the dispositions reader (step 7). They wait on the page and start no Change in this PR.

PR #142 is a draft, kept so by the owner's word (item 46).

### Left to the real-use PR

One list, each with where it lives.

1. The review's two questions and its open findings (6 new, 16 carried): the continuation's folder, to be copied by the
   record writer to `iter7/review/` (`review.html`, `review.json`, `response.md`).
2. The rnd gate's gaps: the v3 review's findings 0, 1, 4, 8, 11 and 17, in [iter5/review/](iter5/review/); still open at
   `7a7c9d9` by the continuation.
3. [E231, E232 and E233](../../ISSUES.md) (E233, the fence warning limit; E232, the findings of the blind reader of rnd's
   meanings that wait; E231, the witness quote that leaves an apostrophe or backtick open).
4. A rewrite shown by a run: no meaning-preserving rewrite has gone through a review run yet.
5. Determinism measured again, by two readers' fates of one edit, not by two readers' cuts (final critic's hypothesis 5;
   iteration 6's critic's hypothesis 5, [iter6/reflect/critic-direction-return.md](iter6/reflect/critic-direction-return.md)).
   The cut was measured once: strict 0.689 and 0.522, lenient 0.992 and 1.000 ([iter5/determinism/result.md](iter5/determinism/result.md)).
6. A second run of one version (plan-7's question 1): never answered; the timed continuation is a second run of review
   on a new revision of rnd, but of a changed version, so the question stays ([plan-7.md](plan-7.md)).
7. VQ 5 (Lanes) and VQ 10 (390 px), deferred in [plan-7.md](plan-7.md), part 2; the final critic's hypothesis 2 puts
   page work behind one observation of the owner using a page alone.
8. The final critic of direction's hypotheses 2 to 5 (an observation of the owner with one page, a light review of a
   skill's text first on a skill other than rnd, reflection and fix rounds sized to the change, determinism by fates),
   its "measure first" and "do not repeat" lists, and iteration 6's critic's hypotheses 3 to 5 (time the whole turn and
   test whether rnd's request reader and the next review do one job; one act for "as recommended"; determinism by
   fates). They are in [iter6/reflect/critic-direction-return.md](iter6/reflect/critic-direction-return.md) and in the
   final critic's return, to be copied to `final/` by the record writer.
9. The privacy read of iteration 2's gate files and the plan critics' returns: still in the run directory, never read.
