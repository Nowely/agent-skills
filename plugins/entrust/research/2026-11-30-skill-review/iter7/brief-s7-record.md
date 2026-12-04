# S7, iteration 7 step 4: the audit's record fixes (plan 9)

Same role as before, now the record. Repository /home/user/agent-skills, branch claude/skill-review-mapping; RF is
plugins/entrust/research/2026-11-30-skill-review/, R is /tmp/entrust/agent-skills/run-f9457f71c265. Sources: the final
auditor's return R/final/auditor-return.md (sections 1, 2, 4 and "Findings"), the final critic of direction's return
R/final/critic-direction-return.md, plan-9.md with its amendment, R/decisions.md items 95-104, R/iter7/run/run.md.

Public-file rules (AGENTS.md "Research & privacy"; the run's standing constraints): English paraphrase only, never the
owner's Russian words; no quota, usage-limit or reset times or percentages; no session, agent or task ids; no
transcript paths or row numbers; no email; no other repository's name; no model ids. Write in the style of the files.

1. RF/messages.md: add a section "## Owner messages left out of the numbered list" after item 48, one short entry each,
   dated, paraphrased, for the seven the auditor lists in section 1 ("not in request.md") and item 19's correction
   (the owner corrected a word of item 19 to "skill"). The status question of 11-30 and the two screenshots: say only
   that they were sent and what is known of them. Leave the numbered items as they are.
2. RF/goal-3.md: add the amendments the run's copy R/goal-3.md holds and the committed copy lacks (after Au1, after
   P2), verbatim as the run wrote them, with a line saying they were made during the run and committed at its end.
   Then a short "## Acceptance for iterations 5 to 7" naming where each iteration's criteria live (plan-7 and
   iter5/pc6/return.md; plan-8's steps; plan-9 and its amendment) and how each ended (one line each, from PLAN.md and
   run.md).
3. RF/PLAN.md: an "Iteration 7" section in the style of iteration 6's: the rule (commit 1ff22e1; probe 2 → 37 of 80
   carried, 37 of the 38 the rule can carry; the threshold corrected after the result with the owner's word, item 48);
   the timed continuation (28 min 15 s against about 58; 976,132 tokens against at least 2,252,026; four agent turns;
   all six retired facts with a fate; the review's verdict, its six new findings by name and its two questions, which
   wait on the page and start no Change here). Fix any line of PLAN.md that still calls the update cheap without the
   figures. Rewrite "Left to the real-use PR" as one complete list, each with where it lives: the review's two
   questions and its open findings (R's iter7 review, to be copied by the record writer to RF/iter7/review/); the rnd
   gate's gaps (the v3 review's findings 0, 1, 4, 8, 11, 17, in RF/iter5/review/, still open at 7a7c9d9 per the
   continuation); E231-E233; a rewrite shown by a run; determinism measured again (two readers, by fates of one
   edit, CD8 hypothesis 5); a second run of one version (plan-7 question 1); VQ 5 and VQ 10 (plan-7); the final critic
   of direction's hypotheses 2-5 and its "measure first" and "do not repeat" lists, and iteration 6's critic's
   hypotheses 3-5, each named in a line, with the returns they come from (RF/iter6/reflect/, RF/final/ once copied);
   the privacy read of iteration 2's gate files and plan critics' returns, still in the run directory. Say PR #142 is
   a draft, kept so by the owner's word (item 46).
4. RF/README.md: the version table gains the continuation's row (review at 7a7c9d9 continuing v3 on rnd at 7a7c9d9:
   wall 28 min 15 s, 976,132 tokens, four agent turns, page RF/iter7/review/review.html once copied); bring its
   opening and the decisions index ("items 1 to 19") up to the run's end where they say less.
5. plugins/entrust/research/README.md, the run's row (line about 59, "Three iterations"): say what the run is now in
   one or two sentences.

Run `node scripts/research-index.test.mjs` and `node scripts/skills.test.mjs`. Do not commit; return in English with
the files changed, the test results, and any line you left out for privacy.
