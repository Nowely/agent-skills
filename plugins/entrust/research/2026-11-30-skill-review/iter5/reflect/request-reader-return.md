# Request reader return (iteration 5)

Read: `reflect/request.md`; the review and rnd skills at HEAD `229169c` of `claude/skill-review-mapping`; the committed
research folder (PLAN.md, README.md, metrics.md, plan-7.md, iter5/determinism/result.md, DECISIONS D24-D28, the branch
diff); the uncommitted run result (`iter5/review/` page, response.md, review.json, STATE.md); `iter5/run/run.md` and
the run directory's `metrics.md`. I opened the page in headless Chrome (Summary, Diff, three deep links). Ran
`node scripts/skills.test.mjs` (12 of 12) and `node plugins/entrust/evals/skill-check.test.mjs` (24 passed). The rnd
Change plan of item 38 was not opened (out of my inputs).

## What the user's words ask of the result

| # | The user's words | Mark | Place that shows it |
|---|---|---|---|
| 1 | develop the review skill so it can evaluate a skill and steer its development (item 1); make the review of skills and their development a managed process (item 26), paraphrased | part | Evaluating: `review/references/skill.md`, the v3 run on rnd (20 findings, 11 questions, `iter5/review/response.md`). Steering: rnd's `skill reviewer` offer row (`rnd/SKILL.md:65`), `report-data.md` "The next revision". The cycle answer → change → review of the new revision was not run: rnd changed at `b627fcc`, no review after it; the owner's answers came through dialogs, not the page's export (request.md item 36) |
| 2 | a breakdown of each text by meaning, an explanation of it, a flow and so on (item 1, paraphrased) | met | `report-data.md:320` "Meanings"; the page's Diff tab «По смыслу»: block description plus `B22.1…` meanings (351 over 82 blocks); Summary «Граф фаз / Схема / Список / Дорожки», 6 routes |
| 3 | then show it in an interactive report (item 1, paraphrased) | met | `iter5/review/review.html`: four tabs, answer cards, «Экспорт ответов»; `scripts/page/README.md` |
| 4 | see visually how a skill works, what its flow is and what its texts are (item 1, paraphrased) | met | Same page: phase graph with «Ждём пользователя», lanes by actor, meanings by file (seen in the screenshots) |
| 5 | influence its development more deterministically (item 1, paraphrased) | part | Measured once: `iter5/determinism/result.md`, row 2 "the same meanings cut differently": strict agreement 0.689 / 0.522, 119 against 157 units on SKILL.md, script jobs strict 0. The rule of one meaning is unchanged in the delivered skill (PLAN.md puts it in iteration 6) |
| 6 | allow meaning-preserving rewrites of texts (item 1, paraphrased) | part | Mechanism: `skill.md` "Rewrites and revisions" (fates per obligation, previous meanings as the list), `carry`. Shown only on iteration 4's seeded pair with the older version; PLAN.md: "Meaning-preserving rewrites remain a separate question, not a completed result"; no v3 run on a rewritten text |
| 7 | the precursor references are the terse skill and review itself (item 1, paraphrased) | part | review is the base; terse appears only as an optional item in `fable-plan/plan-v3.md:351,372` ("меры terse", by the owner's word), nothing of it in the delivered skill |
| 8 | say which flows are needed (item 5, paraphrased) | met | `fable-plan/plan*.md` with sketches; routes, phases, lanes in `skill.md` "Routes and map order" |
| 9 | a large weight on the visual side (item 5, paraphrased) | met | The page; visual checks `iter5/vq/` with screenshots. Two of its defects deferred by plan-7 (Lanes, 390 px) |
| 10 | where relevant, flows must mention links and scripts (item 7, paraphrased) | met | `skill.md`: `actor: script` steps, links with `via` and `exit`; the page's «Цитируют извне diff: 2 000 мест», script card with calling steps |
| 11 | for scripts their meaning matters, not their code (item 7, paraphrased) | met | `skill.md` "Scripts by meaning"; DECISIONS D24; script card by jobs and exits with «Code» one click away |
| 12 | once the map is built, use several agents on different directions (item 8, paraphrased) | part | `skill.md:53` "Map before direction helpers" holds only "in `multi` mode"; `review/SKILL.md` Plan keeps "one reviewer" as the default Mode for a skill too. The v3 run did use four helpers after the map (`run.md`) |
| 13 | plan for at least 2 iterations (item 11); likely no more than 3 (item 14), paraphrased | met | PLAN.md state table: iterations 1-3 in the first PR, 4 and 5 after |
| 14 | create the PR (item 11), open the PR (item 16), a new branch and PR (item 26), paraphrased | met | PR #128 (merged, item 25); PR #142 open, draft, head `claude/skill-review-mapping`, pushed at `229169c` |
| 15 | keep the research records (item 11); external references may be looked at in parallel (item 14), paraphrased | met | `research/2026-11-30-skill-review/`; `x1/sources.md` |
| 16 | after each iteration run the reflection and a critic of direction (item 11); after the current iteration the critic of direction and the reflection, then one more iteration (items 33, 34), paraphrased | part | Iteration 1: `iter1/au1`, `iter1/cd1`. Iteration 2: two reflections, no critic of direction's return in the folder. Iterations 3, 4: none found. Iteration 5: in progress now, no critic of direction's return yet; iteration 6 not started |
| 17 | formulate the goal and the acceptance criteria explicitly (item 12, paraphrased) | met | `goal-3.md` (K1-K2…); iteration 5 by `plan-7.md` and `iter5/pc6/return.md` |
| 18 | see the review results of each version or iteration (item 14, paraphrased) | part | v0 `iter1/review/review.html`, v1 `iter2/review/review.html`, v2 `iter3/review-corrected.html` committed; v3 only in `/tmp/…/iter5/review/` (sent to the owner as a scratchpad copy, `run.md` 03:19Z). No one place lists the four; README.md stops at iteration 2 |
| 19 | record the data: review time, tokens and so on (item 14, paraphrased) | part | Run directory `metrics.md`: 105 lines, every agent turn, v0/v1/v3 totals. Committed `metrics.md`: 28 lines, ends at iteration 1. v2: PLAN.md "Full time/token records are unavailable". v3 total is a lower bound (two stopped turns without figures) |
| 20 | run the review at most once per version of the skill (item 14, paraphrased) | met | One run each of v0, v1, v2, v3 (PLAN.md, `run.md`) |
| 21 | commit the record and the versions (item 17, paraphrased) | part | v3 skill committed (`1e5d550`…`10eab2f`), iterations 1-4 record committed; the v3 review record is not |
| 22 | keep the plans in a Markdown file in the research folder and update it as time goes on, so that another session could continue (item 18, paraphrased) | part | PLAN.md exists with "How to take over"; last touched `e28fdad` (03:46Z). Its "Next, in order" still lists the owner's answers, the rnd Change plan and the ISSUES entries as ahead; all three were done in five later commits (07:43Z) |
| 23 | send drafts to the PR too, so that no results are lost (item 23, paraphrased) | part | Followed in iteration 2 and for the page (`809d9b4`). Not for the v3 review: record, page, helper returns have stood in `/tmp` since 03:18Z; PLAN.md: "stays in the run directory until the reflection's privacy read" |
| 24 | there must be a mapping, by analogy with how review works; the work is with meanings (item 26, paraphrased) | met | `meanings` with `witnesses` nested in blocks (`report-data.md:320`); `check` refuses an uncovered line; D24 |
| 25 | the lines themselves must be visible when wanted (item 26, paraphrased) | met | Page: «Показать строки», «Текст», «Diff» switches beside each meaning (screenshot of the Diff tab) |
| 26 | a partly changed skill's answer can be brought up to date with less effort, without reworking what did not change: if a full report takes an hour, its update would take about fifteen minutes (item 32, paraphrased) | part | `carry` brings blocks with meanings (`394531e`, `report-data.md:546`), tests for it, `skill.md:14-18`. No continuation was run on a changed skill, so no time or token figure for an update exists |
| 27 | by the recommendations (item 36, paraphrased): the six questions with a recommendation | met | Q1 keep the gate: no change. Q2 link: `rnd/SKILL.md:122-123`. Q3 return the list: `rnd/SKILL.md:78-79`. Q8 reader checks: `rnd/SKILL.md:121-122`. Q10 only `<dir>`: `check.mjs` `roots` (`2e966bc`). Q11 `unknown` rows: `reflection.md:138` |
| 28 | those without a recommendation shown again with variants (item 36, paraphrased) | met | request.md item 37: five dialogs with variants |
| 29 | Q4 as is (item 37) | met | rnd unchanged there; D25 |
| 30 | Q5 no file of the skill (item 37) | met | `rnd/SKILL.md:21`; `reflection.md` "The record" names Research |
| 31 | Q6 keep both (item 37) | met | Rule unchanged; D26 |
| 32 | Q7 by the owner's words: privacy reader ordinary, evaluator strongest (item 37) | met | `rnd/SKILL.md:60,63`; D27 |
| 33 | Q9 enough (item 37) | met | D28 ("Stands at: no rule") |
| 34 | «Го» on the rnd Change plan (38) | unknown | The plan is outside my inputs. Visible: `b627fcc`, `2e966bc`, D25-D28, ISSUES E217-E219; both rnd suites pass |
| 35 | continue the work afterwards, when the quota recovers (item 10); the quota ran out afterwards, take it into account (item 24), paraphrased | met | Resumes logged in PLAN.md and `run.md`; the stopped critic and verifier were continued, not restarted |

## Findings, by what each costs the user

1. **The managed cycle is built but has never turned once.** The goal's centre (steering a skill's development as a managed process, items 1 and 26)
   needs: answer on the page → export → rnd Change → review of the new revision showing what happened to
   each meaning. Each piece exists; the join is unrun. rnd was changed at `b627fcc` from dialog answers, the export
   path carried nothing, and no continuation reviewed the result. So the update in about fifteen minutes against a full report's hour (item 32) has no figure,
   and meaning-preserving rewrites (item 1) have no evidence on the current version. An agent following the delivery can
   start the cycle; whether it closes is not known.

2. **"More deterministic" is measured and came out short.** Two readers of the same SKILL.md gave 119 and 157
   meanings; strict agreement 0.689 and 0.522, script jobs 0 (`iter5/determinism/result.md`). The meanings are the
   baseline the next revision's fates are counted against, so a second reader would report different "lost" and
   "changed" counts for the same edit. The rule that says what one meaning is stands as it was in `report-data.md`.

3. **The v3 review's results and most of the figures are not in the repository.** The page, record and helper returns
   of the last run are only under `/tmp` (rows 18, 21, 23); the committed `metrics.md` stops at iteration 1 while the
   run directory's has all 105 lines (row 19); README.md indexes iterations 1-2 only. The user asked twice not to lose
   results and to see every version's review at the end; a cleared `/tmp` now loses the v3 one.

4. **PLAN.md would send a takeover session back over finished work.** Its "Next, in order" predates the rnd Change,
   D25-D28 and the ISSUES commits; a session reading it would ask the owner for answers he has given and plan a
   Change that is merged into the branch (row 22).

5. **A skill review by the delivered text does not have to use several agents, and trips on a known defect.** Mode's
   default stays "one reviewer"; the map-then-helpers order of item 8 applies only if multi is chosen, and rnd's offer
   row describes "several agents" without fixing the Mode (row 12). `report.mjs witness` still writes multi-line
   quotes that `check` refuses (ISSUES E219, found by this run, open). Seen in passing and not established: the deep
   links `#diff/b1` and `#diff/b12` rendered an empty page in headless Chrome, while `#diff`, `#diff/b22`,
   `#summary/r1` and `#decisions/f3` rendered; worth one look in a real browser.
