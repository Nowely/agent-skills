# Plan 9: iteration 7, a continuation that carries what stands, timed on rnd (PR #142)

Owner, item 46 (paraphrased): fix it all in this PR, the staleness rule and the timed continuation on rnd; update
PR #142's title and body and keep it a draft.

Why: the final critic of direction's probe, repeated by the coordinator, ran `report.mjs scaffold` of rnd at the
branch head and `carry` from the v3 record (rnd changed by 42+/29− lines in four files since). Of 80 blocks, 2 were
carried, 67 went to be judged again and 11 were new or changed; 252 of 351 meanings came with their blocks; 0 of 6
routes. `research.md` did not change, yet all 15 of its blocks are to judge again. Cause: a block is stale when its
unit or a unit it uses at any remove changed (`review/scripts/review.mjs` `staleCarried`; `report-data.md` "The next
revision"), and rnd's pages use each other. Counted by lines instead (a block stale when its own lines or a line its
meanings cite changed), up to 69 of 80 would be carried. Item 32 asked an update to cost a quarter of a whole review.

Goal rows this iteration moves: 26 / item 32 (an update's cost, by a timed continuation); the cycle turning once
whole on rnd (review, answers, Change, review of the change, with each changed obligation's fate).

## Step 1: the rule, one writer

W8 (Opus, continued): for a skill's record, a carried block goes stale by its own lines and the lines its meanings
cite, not by its unit's `uses`; a route whose every step's block was carried is carried. Code keeps the unit rule.
`check` proves the same. Cases in `evals/review-report.test.mjs`: an unchanged page that uses a changed one is carried;
a block whose meaning cites a changed line is read again; a code record keeps today's behaviour. CHANGELOG under
Unreleased (0.57.0 is bumped, not released). Small fixes after the checks go to a fresh Sonnet worker, not W8.

## Step 2: checks

Suites (`skills.test.mjs`, the review suites); rnd's gate on review against the branch base with a dispositions file;
the dispositions reader (DR7, Sonnet, continued); the probe again by the coordinator's script, kept in the run.
Refuted if fewer than 60 of 80 blocks carry.

## Step 3: the timed continuation on rnd

`<out>` under `iter7/review/`; previous record `iter5/review/review.json` and the owner's export
`decisions-0df2d5ad9b.json`; head the branch's rnd. Agents as the v3 run had them less the helpers and the target,
so the times compare: reviewer U (Fable, fresh), critic (Fable, fresh, after the reviewer's turn), verifier (Sonnet,
fresh). Wall time and tokens by part. Refuted above 30 minutes of wall time, or if a fact the rnd Change retired
(its dispositions, `iter5`) gets no fate in the record; a dispositions reader (DR7, continued) checks that.

## Step 4: close

The audit's record fixes by one fresh Sonnet worker: the seven owner messages missing from `messages.md`, the
goal-3 amendment, PLAN.md (what this iteration found, what is left, CD7's and CD8's hypotheses named), the research
index row, README's version table. Reflection sized to the change: the request reader (RR8, Fable, continued) and the
auditor (AU8, Sonnet, continued), no lenses unless a mark asks; privacy reader (Sonnet, fresh); record writer (W7,
Sonnet, continued). PR #142's title and body updated, still a draft.

## Team and ceiling

At most 11 agents: W8 Opus; reviewer, critic and request reader Fable, one at a time; the rest Sonnet. Ceiling 3.0M
tokens. One approval covers it; a fix round past one, or an agent not named here, needs the owner's word.

## Amendment after step 1 (owner, item 48)

Step 2's threshold is corrected after its result, with the owner's word. "Fewer than 60 of 80" counted every block
whose lines stand, 69, among them 11 that v3 did not keep, which a continuation judges again by design; and step 1
keeps a skill's scripts on the unit rule, so the 20 kept blocks of `check.mjs`, whose units hold fix blocks, are read
again. The rule can carry at most 38 blocks on this probe. Corrected: refuted if fewer than 90% of the blocks the
rule can carry are carried. Result: 37 of 38 (before the rule, 2 of 80); W8 t6 and t7, commit 1ff22e1.
