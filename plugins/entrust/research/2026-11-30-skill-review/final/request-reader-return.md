# Request reader, final: return

Read: `final/request.md` (items 1-44); `review/`, `rnd/`, `orchestrate/` skills at `5d72276`; the research record's
README.md, PLAN.md, goal-3.md, plan-7.md, plan-8.md, metrics.md, iter6/decisions.md, iter6/dry/return.md,
iter5/determinism/result.md, iter5/review/chat-answers.json; `git log origin/main..HEAD` and the diff of everything
outside `research/`. Ran: `scripts/skills.test.mjs` (12 of 12), `scripts/research-index.test.mjs` (7 of 7),
`evals/review-report.test.mjs` (103), `review-page.test.mjs` and `skill-check.test.mjs` (pass). Not opened: any
`reflect/` folder, `iter1/au1`, `iter1/cd1`, `iter2/*-reflection.md`, the run directory, briefs, decisions files other
than the committed `iter6/decisions.md`. Paths below are under `plugins/entrust/` unless they start elsewhere;
`R/` is `research/2026-11-30-skill-review/`.

## What the user's words ask of the result

| # | Item | The user's words | Mark | Place that shows it |
|---|---|---|---|---|
| 1 | 1 | develop the review skill so it can evaluate a skill and steer its development (item 1) | part | Evaluating: `plugin/skills/review/references/skill.md`, four whole-skill reviews of rnd (R/README.md table). Steering: the cycle is written (`rnd/SKILL.md:65` offer row, step 6; `report-data.md` "The page", "The next revision") and its first half ran once (v3 review, answers, rnd Change `b627fcc`); the review after the change, which shows what the change did with each answer, has not run (R/PLAN.md "Left to the real-use PR") |
| 2 | 1 | a breakdown of each text by meaning, an explanation, a flow and the rest (item 1) | met | `report-data.md:320-387` (meanings with witnesses), block `does`/`serves`, `skill.md:50-68` (routes, actors, phases); 351 meanings and 6 routes in R/iter5/review/review.json per R/PLAN.md |
| 3 | 1 | then be able to show it in an interactive report (item 1) | met | `scripts/page/README.md` (Summary routes, Lanes, «By meaning», Decisions, export); R/iter5/review/review.html; 103 report cases pass |
| 4 | 1 | see how a skill works visually, its flow, its texts (item 1) | met | same; the browser suite is local only and I did not run it or open the page in a browser |
| 5 | 1 | influence its development more deterministically (item 1) | part | Decision cards with variants and a recommendation, the export checked by digest, each answer a requirement of the next review (`report-data.md:602-622`). Against it: two readers cut the same text into different meanings (R/iter5/determinism/result.md, row 2, strict 0.69 / 0.52); iteration 6 added two `check` warnings and did not measure again |
| 6 | 1 | allow texts to be rewritten without changing the meaning (item 1) | part | `skill.md:70-92` and `report-data.md:389-440` (every obligation gets a fate; `check` binds quotes); a seeded loss was found in R/iter4. No rewrite of a skill's text has been taken through it by a run (R/PLAN.md "a rewrite shown by a run", left to the real-use PR) |
| 7 | 1 | references: the terse skill and review as precursors (item 1) | unknown | review is the base; I found no place in the delivered skills or in the files I read that says what was taken from terse |
| 8 | 5 | give my goal to Fable, let it plan and say which flows are needed (item 5) | met | R/fable-plan/ (three plans, sketches), R/metrics.md rows FP1 |
| 9 | 5 | a large emphasis on the visual side (item 5) | met | the page's routes, lanes, matrix, phases, meanings view; R/iter5/vq/ (a visual check with screenshots, its fixes in plan-7 step 2). Two of its points stay deferred by plan-7: Lanes and the 390 px width |
| 10 | 7 | links and scripts must be mentioned; their meaning matters, not the code (item 7) | met | `skill.md:31-48` (scripts by contract: jobs, flags, exits, next branch), `script` actor and `exit` on links, citations from outside the skill (`skill.md:99-104`). Limit the text states itself: `ground`'s option check reads only rnd's `check.mjs` (`skill.md:39-42`) |
| 11 | 8 | when the map is built, bring several agents by direction (item 8) | met | `review/SKILL.md:23`, `skill.md:52-54` (map first, then four helpers and the meanings helper), `agents.md` "Meanings helper", `orchestrate/references/roles.md:113-114`, DECISIONS.md D31 |
| 12 | 11 | at least two iterations; make a PR, do research (item 11) | met | six iterations, PR #128 (merged) and #142, R/ |
| 13 | 11 | after each iteration run reflection and the critic of direction by the rnd skill (item 11) | part | By folder names only: iterations 1, 5, 6 have both; iteration 2 has two reflection files and no critic of direction by name; iterations 3 and 4 show neither |
| 14 | 12 | state the goal and acceptance criteria explicitly (item 12) | part | R/goal-1..3.md for iterations 1-3. For iterations 5-6 the goal is a paragraph in R/PLAN.md and the criteria sit in a critic's return (plan-7: «по частям, как в iter5/pc6/return.md») and in plan-8's "goal rows"; goal-3.md was not amended with items 26 and 32 |
| 15 | 14 | I want to see each version's / iteration's review results (item 14) | part | R/README.md "Every version's review": v0, v1, v3 with page, time, tokens; v2's measured page is not in the archive; v4 (what this PR ends on) has no review, by item 39, and the row says so |
| 16 | 14 | record data (review time, tokens, etc.) (item 14) | part | R/metrics.md, every agent turn of iterations 1, 2, 5, 6; v2: "unavailable"; v3 a lower bound; iterations 3-4 have no rows |
| 17 | 14 | run at most one review per skill version (item 14) | met | README table, one run a version |
| 18 | 14 | look at external references (item 14) | met | R/x1/sources.md (22 references) |
| 19 | 17, 23 | commit the record and the versions (item 17); send drafts to the PR too (item 23) | met | `162e621` (0.57.0 alone), HEAD equals `origin/claude/skill-review-mapping`; one edit is not committed: R/messages.md item 42 |
| 20 | 18 | keep your plans in an md file in research and update it so another session can continue (item 18) | met | R/PLAN.md, "How to take over" points at iteration 6 first |
| 21 | 19 | the question whether the branch holds the current version of the skill (item 19) | unknown | a question answered in the chat, if at all |
| 22 | 26 | work in a new branch and PR (item 26) | met | `claude/skill-review-mapping`, PR #142 (open, draft; its title still says "iteration 5") |
| 23 | 26 | make skill review and development a managed process (item 26) | part | as row 1 |
| 24 | 26 | there must be a mapping, like the review's; we work with meanings but must see the lines on demand (item 26) | met | meanings nested in blocks with full-line witnesses, `report.mjs witness` and `lines`, the page's «By meaning» with lines one click away; DECISIONS.md D26 |
| 25 | 32 | update the answer with less effort without redoing the unchanged, for example an hour against fifteen minutes (item 32) | part | `carry` brings unchanged blocks with their meanings (`report-data.md:564-597`); the continuation is the default after an rnd Change with one reviewer (`skill.md:13-20`); a fresh agent planned exactly that from the committed v3 record and export (R/iter6/dry/return.md). No continuation has run, so there is no time for it: the rnd row itself says "not yet timed" |
| 26 | 33, 34 | after this iteration run the critic of direction and reflection and do one more iteration (items 33, 34) | met | R/iter5/reflect/ exists, iteration 6 followed |
| 27 | 36, 37 | "by your recommendations" (items 36-37); Q4 as is, Q5 does not change the skill's files, Q6 keep both, Q7 privacy reader ordinary and evaluator strongest, Q9 enough | met | `rnd/SKILL.md:21` ("changes no file of the skill"), `:60`, `:63` (models), `:83-84` (both halves of the language rule); DECISIONS.md D27-D30; R/iter5/review/chat-answers.json and `decisions-0df2d5ad9b.json` |
| 28 | 39 | Q7 keep ordinary (item 39) | met | `rnd/SKILL.md:63` |
| 29 | 39 | if an inconsistency arose, fix it and think how to prevent it, perhaps edit the rituals (item 39) | met | The inconsistency: `rnd/references/writing.md:9-11` (a finding removes a line only as Facts allows). The ritual: `reflection.md:72-75` (a mark on a matter the user already decided stays in the agent's return; only a new fact goes back), `rnd/SKILL.md:67-68`, step 9's list |
| 30 | 39 | the main thing is effective continuation and reaching the goal, not looping on the unimportant (item 39) | part | Iteration 6 ran no review and made the changes plan 8 named. Against it: of its 3.71M tokens, 1.35M was work and 2.35M reflection, its fixes and the close (R/PLAN.md), with three fix rounds |
| 31 | 39 | no, a cheap test first (item 39) | met | R/iter6/t1/, R/iter6/t2/; no second blind reader ran |
| 32 | 41 | fix, plus a dry run (item 41) | met | `4a96de8`; R/iter6/dry/return.md |
| 33 | 41 | yes, one Opus verifier (item 41) | met | R/iter6/t2v/return.md (12 of 20 confirmed); the open ones in ISSUES.md E232 |
| 34 | 42, 43 | the owner did not know why the rule was added and said the coordinator had worked correctly; AGENTS.md must be edited (items 42, 43) | not met | `/home/user/agent-skills/AGENTS.md:36` still ends "Commit and push only on the owner's word."; no commit on the branch touches AGENTS.md; the only trace is the uncommitted paragraph in R/messages.md |
| 35 | 44 | let us run the critic of direction and the reflection (item 44) | unknown | nothing of it is in what I was given; this read is part of it |

Items 3, 10, 15, 16, 20, 22, 24, 27-29, 31, 35, 38, 40 are approvals, a clarification of which repository, or
"try again"; they ask nothing further of the result.

## What item 39 moved to a later PR, and whether the record says so

The owner's words: real use will come later, in another PR and version.

| Moved | Does the record say so | Where |
|---|---|---|
| A review run of the last version (v4) | yes | R/README.md, row v4: "no review run, by the owner's item 39"; R/plan-8.md opening |
| A timed continuation review on rnd (the number for item 32) | yes | R/PLAN.md "Left to the real-use PR"; R/plan-8.md row 26; `rnd/SKILL.md:65` "not yet timed" |
| A rewrite shown by a run (row 6 above) | yes | R/PLAN.md, R/plan-8.md row 6 |
| The cycle turning once whole on rnd (review, answers, Change, review of the change) | yes | R/plan-8.md "the cycle turning once on rnd" |
| The rnd gate's gaps (the v3 review's findings 0, 1, 4, 8, 11, 17) | yes | R/PLAN.md, R/plan-8.md |
| The meanings reader's open findings on rnd; the fence limit; the witness-quote refusal | yes | ISSUES.md E232, E233, E231 |
| Determinism measured again after the `check` warnings | no | plan-8 names row 5 as one this iteration "moves"; no file I read says the measurement is owed or to whom |
| The critic of direction's hypotheses 3-5 | in part | R/iter6/decisions.md item 90 says they "go to the real-use PR's plan"; R/PLAN.md's list of what is left does not carry them |

## Findings, by what each costs the user

1. **The AGENTS.md rule the user asked to change still stands.** `AGENTS.md:36` keeps "Commit and push only on the
   owner's word", against items 42-43. Any session that reads the repository's rules, the take-over session
   R/PLAN.md prepares for included, will stop pushing drafts, which is what item 23 asked for and what a quota stop
   makes costly. The record of the user's word on it is itself uncommitted.
2. **The managed cycle has not closed once.** What the user would use next, a continuation review after a change
   made from their answers, exists as text, as code with passing cases and as one plan-only dry run. No run shows
   that it carries the 351 meanings, gives each changed obligation a fate, or what it costs. The record is plain
   about this, and the user moved it; the cost is that the first real use is also the first test.
3. **"More deterministically" stands on a measurement that failed its threshold and was not repeated.** The one
   measurement says two readers cut the same text differently (strict agreement 0.69 and 0.52). Iteration 6 answered
   with warnings on table rows and frontmatter, which its own test says cover part of the gap (30 of 111 units lie
   where the rule is silent, R/iter6/decisions.md item 83), and nothing says a second measurement is owed. A
   comparison of two revisions by meanings inherits that cut.
4. **Most of the last iteration's spend went around the work.** 2.35M of 3.71M tokens were reflection, fix rounds
   and the close, after the user asked for effective continuation and against looping on the unimportant.
   The rule added to rnd keeps decided matters from returning to the user; nothing delivered bounds
   the fix rounds a reflection starts.
5. **The record's front doors are stale.** `research/README.md:59` still says "Three iterations"; R/README.md
   describes how iterations 1-2 were built and indexes decisions "items 1 to 19"; PR #142 is a draft titled
   "(iteration 5)" while R/PLAN.md calls it ready for the owner; goal and acceptance criteria for iterations 5-6
   are spread over plan-7, a critic's return and plan-8. A reader who starts there, the owner on the PR page
   included, sees an earlier run than the one delivered.

## Can the user say the goal is met

Of this PR, as the user narrowed it in items 26, 32, 39 and 41: mostly yes. An agent that follows the delivered
`review` maps a skill by meaning with the lines on demand, reads scripts by their jobs and exits, draws the flows with
who acts, brings several agents after the map, takes chat answers as the page's export, and plans a cheap
continuation after an rnd Change; rnd offers that review and no longer returns decided matters to the user; the
suites I ran pass and the record says what was left for the real-use PR. Two things keep it from a plain yes: the
AGENTS.md edit of item 43 is not in what was delivered, and the cost of an update (item 32) is a default and a dry
plan, not a number. Of the goal as a whole, item 1 as restated in item 26 (a managed process for skill review and development): not yet.
Seeing how a skill works, its flows and its texts, is delivered and was used once
on rnd with the user's answers applied. Steering more deterministically and rewriting text without changing meaning
are built and unproven: the cycle has not turned once whole, no rewrite has gone through it, and the one measurement
of the meanings' cut came out below its threshold. The record names the first two as the next PR's work and is
silent on the third.

Could not read, by the brief: the reflection folders, so row 13 rests on folder names, and whatever answers
items 19 and 44 got in the chat.
