# Decision log

1. 2026-11-29. One Fable agent (id FP1, role: architect, orchestrate roles.md) makes an independent plan for the
   owner's goal and names the flows the report needs, with weight on the visual side. Word: messages.md item 5.
   It gets the owner's words verbatim and the repository's paths, never plan-1.md or plan-2.md, so its plan is not
   anchored on the coordinator's. Plan 2 is not approved; nothing else starts until the owner answers.
2. 2026-11-29. FP1 returned done: fable-plan/plan.md, six sketches. Relayed to the owner with a comparison to plan 2;
   recommended FP1's plan as the base. Its recommendations have no outside critic yet (D2), so an architecture critic
   is proposed before the owner's decisions; nothing started.
3. 2026-11-29. The owner added a requirement (messages.md item 7): links and scripts in the flows where relevant;
   scripts understood by their meaning, not line by line. Plan 3 is not approved (no explicit yes; A1 not started).
   FP1 is continued, within its approved task of naming the flows, to revise its plan as plan-v2.md and new sketches,
   never overwriting the first iteration. A1 waits for the owner's word on the revised plan.
4. 2026-11-29. The owner added a requirement (messages.md item 8): after the map is built, as in the ordinary review,
   several agents by directions for accuracy and quality. Sent to FP1 verbatim, folded into the same revision.
5. 2026-11-29. FP1 returned done on both revisions: fable-plan/plan-v2.md, sketches-v2.html, five v2 PNGs. Relayed to
   the owner. Its phase 0 names 9 strongest agents, which orchestrate's one-top-tier-alive bound runs one by one; the
   owner is asked to choose Fable in sequence or Opus helpers in parallel. A1 still waits for the word.
6. 2026-11-29. Main moved 99bedf5 → 08ee1d4 (entrust 0.52.3, 0.53.0, 0.53.1: review's page and decisions, rnd's
   SKILL.md and reflection.md, DECISIONS). The working branch had no commits of its own and was fast-forwarded to
   origin/main, as the owner's item 10.1 asks the plan to stand on the new main. FP1 is continued to write plan-v3.md
   against 08ee1d4. A1 and the owner's questions still wait. Item 10.2: the run goes on in this session after the quota
   resets (root D5), from card.md, decisions.md and the plans.
7. 2026-11-30. Owner's item 11 read as parameters for the card, and as the word for a PR and for research records:
   at least 2 iterations; after each, rnd's step 8 (request reader, answers.md and auditor, scorecard) and the critic
   of direction, which the owner's word starts after every iteration whatever its lens condition (rnd 0.53.1,
   reflection.md:97). rnd followed is the repository's 0.53.1 at 08ee1d4, not the installed 0.52.2. A self-reminder
   fires at the quota reset. The card is composed when FP1's plan-v3 returns.
8. 2026-11-30. Owner's item 12: goal and acceptance criteria written by the coordinator as part of the card,
   goal-1.md (12 requirements quoted, 9 criteria). The plan critic reads it before the first writer; the record
   of the run carries it (K9).
9. 2026-11-30. FP1 returned plan-v3 on 08ee1d4. Card plan-4.md: iteration 1 = FP1's phase 0 (Research trial, no skill
   change), iteration 2 = phase 1 (Change of review); 27-28 agents; FP1's six owner questions shown with its
   recommendations as defaults. goal-2.md lays the criteria per iteration. Waiting for the word.
10. 2026-11-30. Card approved (item 14): card.md. request.md holds the owner's messages alone, for critics,
    verifiers and the request reader. Next: A1 (Fable) and X1 (Sonnet, web) in parallel; then P0 (Opus); then K1.
11. 2026-11-30. X1 returned partial: x1/sources.md, 22 rows, all read through summaries or snippets. Taken into the
    briefs as evidence to test, not rules: fact fates with an added-facts list and categories for instructions (U1, H*);
    script-card fields checked mechanically, the rest marked "reviewer" (K1, U1); carried decisions (iteration 3+).
12. 2026-11-30. A1 returned keep with five objections; each cited place read and holds (review.mjs:1-2,
    AGENTS.md:62-64, report-data.md:163-174, 199-209, 353-355, rnd/SKILL.md:6-7, 38-40). Applied: the skill is
    reviewed as an all-added change in the existing record; no basis field or script-card kind; text/script mismatch
    is a ground place and a finding; no fact-fate owner beside rnd's gate until a trial shows the gate misses; rnd does
    not learn review. Each iteration is one review run of the current review version on the same material, which is
    also the owner's "results of the review of each version" (item 14). K1 dropped from iteration 1; Create blind
    pass dropped; G1 mocks only missing views. A1 on Q3 (page words as the gate's word): does not hold to act on, the
    owner's value, not needed in iterations 1-2: left open for the owner. goal-3.md, card.md "Change after A1".
13. 2026-11-30. P0 returned change with five objections; cited places read and hold (review.mjs:85,
    rnd/SKILL.md:62, AGENTS.md:39-41, evals/review/protocol.md:17-22, 41-44). Applied all five: gap list owned by one
    continuation of U1 after the run; task.md and discussion.md frozen by T0 before U1; an orchestrate verifier V1o
    after G1 and gaps; v0/run.md frozen with the material digest dc866aad…, the seven choices (the dropped target named
    as a deviation) and the metrics; reflection before Pr1 and the commit; RR1 and B1 dropped. U1 idle while C1 runs is
    not counted as alive under the one-top-tier bound: it runs no turn. The run's agents: U1, H1-H4, C1, V1.
14. 2026-11-30. T0 returned done: v0/task/task.md (12 quotes), discussion.md (13 decisions, 3 AGENTS.md rules); frozen
    with their digests in v0/run.md. D10, D13-D16 left out ("Stands at: no rule"), as T0 reports. U1 starts now.
15. 2026-11-30. U1 turn 1 waiting: four helper briefs. Scope widened for every version (v0/run.md amendment): running
    rnd's check.mjs and its suites, writing only under <out> or mktemp. H1-H3 Opus and H4 Sonnet start in parallel on
    U1's briefs, unedited.
16. 2026-11-30. v0 run closed 01:25 (59 min wall, 9 turns, 2.81M tokens). U1 continued once for gaps.md (outside the
    run): units finer than a heading, flows (user waits, agents, route-by-step), scripts by meaning (CLI contract,
    step-to-entry link), links (page graph, reverse view to decisions and issues), and `read` vs "an agent does" are
    gaps; quotes to the owner's words held. G1 (Opus) started on screenshots and mock-ups of those views.
17. 2026-11-30. V1o: K1.1–K1.5 hold; P8 failed in part (no raw/derived marking, no total row in metrics.md): fixed in
    metrics.md. Notes kept for the record: req 44 source `author`; reqs 35 and 43 labelled `discussion` quoting
    AGENTS.md and DECISIONS.md. Next: answers.md, then Au1 (Sonnet) and CD1 (Fable) in parallel.
18. 2026-11-30. Au1 returned: T1 covered 10, part 9, missing 3 (determinism, break text without changing meaning,
    PR — the PR is still ahead); T7 answers.md holds 5, part 5. Acted: goal-3 K1.6 amended (no request reader in
    iteration 1). Taken into iteration 2: the trial shows the gate misses lost facts (gate-code-span, LIMITS in a
    script, typo tolerance xhigh→high), the condition A1 set for designing fact fates; the visual views exist only as
    mock-ups, so v1 must carry real views. answers.md left unchanged as rnd asks; its two figures Au1 recounted
    (145 quote fields; 16 inventory rows and 49 decisions) go to the report.
19. 2026-11-30. CD1 returned: top 1 actor per route step (flow held by the record, lanes and matrix derived), top 2
    sessions via confirmedBy; 3 reverse links by ground; 4 freeze the v1-vs-v0 measure first; 5 blind walk (low).
    Taken 1-4 into iteration 2 under root D4 with P2 as the outside critic of the card; 5 not. Au1's finding 1
    (meaning-preserving rewrites) is iteration 3's, now that v0 showed the gate misses lost facts (A1's condition).
    scorecard.md written. Next: Pr1 (Opus) on the files to commit; G1's 27 MB of screenshots to be downscaled.
