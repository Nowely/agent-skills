# W8, iteration 7 step 1: carry by lines for a skill's record (plan 9)

Read /home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review/plan-9.md first: its opening and
step 1 are your task; the owner approved it (items 46-47).

The finding: `report.mjs carry` from the v3 record (research/2026-11-30-skill-review/iter5/review/review.json) onto a
fresh scaffold of rnd at the branch head carries 2 of 80 blocks, sends 67 to be judged again and 0 of 6 routes come.
The coordinator's probe, to rerun after your change (outputs only in a scratch dir of your own):

    git diff $(git hash-object -t tree /dev/null) HEAD -- plugins/entrust/plugin/skills/rnd > <scratch>/in/head.diff
    cp iter5/review/review.json iter5/review/review.diff <scratch>/previous/
    node plugins/entrust/plugin/skills/review/scripts/report.mjs scaffold <scratch>/in/head.diff <scratch>/review.json
    node .../report.mjs carry <scratch>/previous/review.json <scratch>/review.json

Cause: `staleCarried` in review/scripts/review.mjs (around line 291) and report-data.md "The next revision" make a
block stale when its unit, or a unit it uses at any remove, changed; rnd's pages use each other.

The change, for a record whose object is an agent skill (as skill.md defines it), not for code:
- a carried block goes stale only when a line it holds or a line one of its meanings cites (a witness `at`) was read
  anew; its unit's `uses` no longer make it stale; a unit whose blocks all stand keeps its verdict;
- a route whose every step's block was carried is carried, renumbered as today;
- `check` proves the same rule, so a carried record passes;
- code records keep today's unit rule, unchanged.
Write the rule once in report-data.md "The next revision" (and skill.md where it says what carry brings), in the
pages' own style; cases in evals/review-report.test.mjs: an unchanged skill page that uses a changed one is carried;
a block whose meaning cites a changed line is read again; a route carries when all its steps do; a code record keeps
the unit rule. CHANGELOG under `## Unreleased` (0.57.0 is bumped and not released; read RELEASING.md for where the
entry goes). rnd's offer row (`rnd/SKILL.md:65`) changes only if its words become wrong.

Then: run the probe and report its figures (carried, to judge again, new or changed, meanings, routes); the review
suites in plugins/entrust/evals/ that cover review; `node scripts/skills.test.mjs`. Write a dispositions file for
rnd's gate on the review skill against origin/main...HEAD's merge base, as you did in iteration 6
(/tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/dispositions-*.txt), to
/tmp/entrust/agent-skills/run-f9457f71c265/iter7/dispositions-review.txt, and run the gate.

Commit in themes (rule and tests; CHANGELOG may go with it), no attribution trailers, and push to the PR branch
(AGENTS.md "Commits", the owner's standing word). If the probe carries fewer than 60 of 80 blocks, stop before
committing and report why. Start no agent. Return in English: what changed by file, the probe's figures, the suites'
and gate's results, the commits, and anything you doubt.
