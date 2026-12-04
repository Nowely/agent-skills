# Request reader's return, iteration 6

Read: `request.md` whole; `review/` (SKILL.md, references skill.md, agents.md, plan.md, report-data.md sections
Meanings, Decision cards, The page, The next revision; `scripts/page/README.md` lines 1-60; a grep of the scripts);
the rnd diff `origin/main..HEAD`; the research record's README.md, PLAN.md, plan-8.md, `iter5/determinism/result.md`,
`iter5/loop/owner-word.md`, file listings of `iter1`-`iter5`; `iter6/t1/return.md` (counts, patterns, verdict),
`iter6/t2/return.md` (head, findings 1-2, density, limits); `metrics.md` (both copies, diffed); CHANGELOG "Unreleased"
head, ISSUES E219/E220 heads. Ran: `scripts/skills.test.mjs` (12 of 12), `evals/review-report.test.mjs` (102),
`evals/skill-check.test.mjs` (24), `evals/review-page.test.mjs` (pass). Paths below are relative to
`plugins/entrust/` unless they start with `/`; `R/` is `research/2026-11-30-skill-review/`.

## What the user's words ask of the result

| # | Item | The user's words | Mark | Place that shows it |
|---|---|---|---|---|
| 1 | 1 | develop the review skill so it can evaluate a skill and steer its development (item 1, paraphrased) | part | Evaluating: `plugin/skills/review/references/skill.md`, v3 run in `R/iter5/review/` (82 blocks, 351 meanings, 20 findings). Steering: the join is written (`report-data.md` "The page", "The next revision"; rnd SKILL.md `skill reviewer` row), and turned once as far as an rnd Change (PLAN.md iteration 5); no review of the revision after it was run (PLAN.md "Left to the real-use PR") |
| 2 | 1 | judging the quality of a text is hard (item 1, paraphrased) | part | `agents.md` "Meanings helper" is written; T2 (`iter6/t2/return.md`) shows a reader of meanings alone gives 20 findings on rnd's text, 8 at places the review's 20 did not touch (PLAN.md iteration 6). The helper has not run inside a review; T2's own limits say no finding rests on an observed failure |
| 3 | 1 | a breakdown of each text by meaning, an explanation of it, a flow (item 1, paraphrased) | met | `report-data.md` "Meanings" (`text`, `witnesses`), block `does`; routes with actors, phases, links in `skill.md` "Routes and map order"; `R/iter5/review/review.json` |
| 4 | 1 | then show it in an interactive report (item 1, paraphrased) | met | `scripts/page/README.md` (Summary routes, Lanes, «Routes and steps», Diff «By meaning»); `R/iter5/review/review.html` and three earlier pages |
| 5 | 1, 5 | see visually how a skill works, what its flow and texts are (item 1); a large weight on the visual side (item 5); paraphrased | met by the page's description, unknown as seen | `scripts/page/README.md`; shots under `R/iter5/vq/shots/`. I opened no picture and no page in a browser; the browser suite is local-only and I did not run it |
| 6 | 1 | influence its development more deterministically (item 1, paraphrased) | part | Measured once: «Row 2: the same meanings, cut differently», strict 0.689 / 0.522 (`R/iter5/determinism/result.md`). Iteration 6 adds two `check` warnings (table row, frontmatter value: `scripts/skill-comparison.mjs:190-214`). T1 counts 24 of A's units off a deciding clause; the two warnings reach 11 of them, and 30 units sit where the rule is silent with no text added (`iter6/t1/return.md` "Counts", "Warnings"; plan-8 step 1). Not measured again |
| 7 | 1 | allow meaning-preserving rewrites of texts (item 1, paraphrased) | part | `skill.md` "Rewrites and revisions", `report-data.md` "Skill comparison"; one seeded removal found by two readers (`R/iter4/README.md` via PLAN.md "Merge-preparation acceptance"). No rewrite of a text shown kept by a run: PLAN.md "Left to the real-use PR: ... a rewrite shown by a run" |
| 8 | 1 | the precursor references are the terse skill and review itself (item 1, paraphrased) | unknown | The record's README names both as precursors; nowhere I was allowed to read shows what was taken from terse |
| 9 | 5 | pass the goal to Fable, have it make a plan and say which flows are needed (item 5, paraphrased) | met | `R/fable-plan/` (three plans, sketches) |
| 10 | 7 | flows must mention links and scripts; what matters in a script is its meaning, not its code (item 7, paraphrased) | met | `skill.md` "Scripts by meaning", "Evidence and citations"; `report-data.md` "Meanings", last paragraph (jobs, exits); `script` actor on route steps |
| 11 | 8 | once the map is built, several agents on different directions (item 8, paraphrased) | met in text | `review/SKILL.md` Plan («the default for an agent skill reviewed whole»), `skill.md` "Map before direction helpers", `plan.md` Mode. The v3 run was multi with four helpers; the default itself and the fifth helper are unrun |
| 12 | 11 | at least 2 iterations; create the PR and keep the research records; after each iteration the reflection and a critic of direction (item 11, paraphrased) | part | Six iterations, PRs #128 and #142, record under `R/`. Reflection and critic of direction are on file for iterations 1 and 5 (`R/iter1/au1`, `cd1`; `R/iter5/reflect/`); iteration 2 has two reflection files and no critic of direction by name; `R/iter3/` and `R/iter4/` list neither; iteration 6's is running |
| 13 | 12 | state the goal and the acceptance criteria explicitly (item 12, paraphrased) | met | `R/goal-1.md`, `goal-2.md`, `goal-3.md`; `R/iter5/card.md` |
| 14 | 14 | see the review results of each version or iteration (item 14, paraphrased) | part | `R/README.md` "Every version's review": v0, v1, v2, v3 with folders and pages. The version this PR ends on (iteration 6's edits to review) has no review and the table does not say so; README's opening and its Files table still describe iterations 1-2 («decisions.md ... items 1 to 19») |
| 15 | 14 | record the data: review time, tokens and so on (item 14, paraphrased) | part | `metrics.md`; README table. v2: «unavailable»; v3 tokens a lower bound; iteration 6's eight rows are only in `/tmp/entrust/agent-skills/run-f9457f71c265/metrics.md`, not yet in `R/metrics.md` |
| 16 | 14 | run the review at most once per version of the skill (item 14, paraphrased) | met | README table, one run a version |
| 17 | 14 | in parallel, external references may be looked at (item 14, paraphrased) | met | `R/x1/sources.md` (22 references, by README) |
| 18 | 16, 17, 23 | open the PR (16); commit the record and the versions (17); drafts go to the PR too when the quota risks stopping the task (23); paraphrased | part | 40 commits on `claude/skill-review-mapping`, pushed (origin at `8f44830`). Iteration 6's `t1/return.md`, `t2/return.md` and metrics rows are outside the repository; E220 already cites `research/2026-11-30-skill-review/iter6/t2/return.md`, a path that does not exist on the branch |
| 19 | 18 | keep the plans in a Markdown file in the research folder, updated as time goes on, so another session could continue (item 18, paraphrased) | part | `R/PLAN.md`, current to iteration 6. Its "Current state and next work (2026-12-01)", "How to take over" and "Open for the owner" sections were not brought forward: they send a new session to `card.md`, `goal-3.md`, `v0/run.md` and list the v0 review's nine questions as open |
| 20 | 26 | make the review of skills and their development a managed process (item 26, paraphrased) | part | As row 1 |
| 21 | 26 | there must be a mapping, as review works: the work is with meanings, but the lines themselves visible when wanted (item 26, paraphrased) | met | `report-data.md` "Meanings" (each meaning with witnesses, `B12.2`); page README: «a step whose block has meanings lists them in its panel, each opening its lines»; CHANGELOG «the lines one click away»; 351 meanings in `R/iter5/review/review.json` |
| 22 | 32 | bring the answer up to date with less effort, without reworking what did not change: a full report in an hour, its update in about fifteen minutes (item 32, paraphrased) | part | `report-data.md` "The next revision" (`carry` with meanings), `skill.md` "Diff, task and blocks". No continuation of a skill review was run or timed: PLAN.md "Left to the real-use PR: a timed continuation review on rnd (item 32's cost)" |
| 23 | 36 | the questions without a recommendation shown again, with variants (item 36, paraphrased) | met | Done at item 37. For later runs: `review/SKILL.md` "Record and respond" («carries variants and a recommendation»), `report-data.md` "Decision cards". The card may still open «No clear recommendation», so a question without a recommended variant can reach the owner again |
| 24 | 37 | Q5 «Не меняет файлов навыка»; Q7 privacy reader ordinary, evaluator strongest; Q6 «Оставить обе»; Q4 «Как есть»; Q9 «Достаточно» | met | rnd SKILL.md route table («changes no file of the skill»), Agents table (evaluator `strongest`, privacy reader `ordinary`), `:84` language rule standing; reflection.md "The record" («on Research the skill it studies») |
| 25 | 39 | if an inconsistency arose, fix it and think how not to let it happen again; perhaps fix those rituals (item 39, paraphrased) | met in text | rnd `references/reflection.md` "What a mark makes you do", first bullet; SKILL.md Agents bullet links it. No run shows it holding |
| 26 | 39 | what matters is continuing the work efficiently and meeting the goal, not getting stuck on what is unimportant; real use comes later (item 39, paraphrased) | met | plan-8: no review run, five edits toward rows still `part`; rnd gate gaps, E219, E220 put off to the real-use PR |
| 27 | 39, 40 | «Нет, сначала дешёвый тест»; «Го по плану 8» | part | Steps 0-2 done (PLAN.md iteration 6; T1, T2). Step 3's version bump and CHANGELOG release entry are «next»; `review/SKILL.md` still says 0.55.1 |

## Findings, by what each costs the user

1. **The cycle the goal names has not turned once, and the piece that joins it is missing for the one review that
   could start it.** The owner's answers to the v3 review (items 36, 37) were given in the chat. The new rule writes
   such answers as `decisions-<key>.json` beside the record, and a continuation reads only that export
   (`report-data.md` "The page", "The next revision": without the three inputs «the review is a fresh one»).
   `R/iter5/review/` holds no such file. So the first real use, a review of rnd after its Change, starts as a whole
   review of about an hour, or someone first rebuilds the export from messages. Rows 1, 20, 22.
2. **The owner's hour-to-fifteen-minutes (item 32) has no number behind it.** The continuation exists as text, `carry` and tests; no skill
   review was continued, so the user cannot tell whether an update costs a quarter of a review or most of one. The
   record says so plainly, but it is the one figure the user gave as the idea's point. Row 22.
3. **Determinism was measured as failing and not measured again.** The only measurement is row 2 (0.69 / 0.52).
   Iteration 6's two warnings fire on table rows and frontmatter, 11 of the 24 units T1 found off a deciding clause;
   list items and sentences (42 deciding units, most of A's misses) get no warning, and the 30 units where the rule is
   silent get no rule. Two readers of the same skill should still be expected to cut it differently, which also
   weakens the continuation's baseline. Row 6.
4. **The final version of review is the only one with no review result, and the index does not say so.** The meanings
   helper, multi as default and the chat-answer export are checked by suites, a dispositions reader and a verifier,
   not by a run. README's table stops at v3 without a line for the last version, its opening still says iteration 2's
   reflection is open, and iteration 6's tests and metrics rows are not on the branch while E220 already points at
   one of them. A user who opens the PR to see the review results of each version (item 14) sees four of them and an index
   two iterations stale. Rows 14, 15, 18.
5. **A session that takes the run over is sent to the wrong state.** PLAN.md's iteration tables are current, but the
   sections a new session is told to read first ("Current state and next work (2026-12-01)", "How to take over",
   "Open for the owner") describe iteration 2-4 and name v0's nine questions as the open ones; the real open list
   (version bump, release entry, what waits for the real-use PR) sits at the bottom. Row 19.

## Not read, so not judged

- No page was opened in a browser and no screenshot viewed; the visual rows rest on the page's developer note.
- `decisions.md`, briefs, agents' returns and reflection files, as the brief excludes; rows 12 and 13 rest on file
  names only.
- The review record `R/iter5/review/review.json` and its response were not read through; counts are PLAN.md's.
- What was taken from terse (row 8), and whether the plan was brought up to main at item 10.
