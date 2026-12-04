# Record copier: the final reflection and iteration 7 into the repository (role: record writer)

R=/tmp/entrust/agent-skills/run-f9457f71c265; RF=/home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review. The privacy reader's return is $R/iter7/privacy-return.md (passes 1 and 2): it names each private line
by path:line and the text it should read instead. Read it whole.

1. Copy, keeping each file's path:
   - into $RF/final/: $R/final/ answers.md, brief-request-reader.md, brief-auditor.md, brief-critic-direction.md,
     request-reader-return.md, auditor-return.md, critic-direction-return.md (not request.md);
   - into $RF/iter7/: $R/iter7/ brief-w8.md, brief-s7-setup.md, s7-return.md, brief-s7-record.md, dr-return.md,
     answers.md, request-reader-return.md, auditor-return.md, scorecard.md, brief-privacy.md, brief-record-copy.md;
     run/run.md, run/u-plan.md, run/task/*.md;
   - into $RF/iter7/review/: $R/iter7/review/ STATE.md, response.md, helpers/*.md, logs/*.txt, stages/*.md, task.md,
     discussion.md, change-*.md, draft.txt, final.txt, review.json, comparisons.json, ground.json, review.diff,
     review.html (not previous/, draft/, work/, cmp-base/: previous/ is $RF/iter5/review/, named in run.md).
   Items 82 to the end of $R/decisions.md go to $RF/iter7/decisions.md under "# Decisions, the final reflection and
   iteration 7 (items 95 on of the run's decisions file)", from item 95 (items 82-94 are already in iter6/). Copy
   $R/metrics.md over $RF/metrics.md.
2. In the copies only, replace each line the return marks private with the text it gives; where it gives none,
   paraphrase in English with the owner's item number, or drop a quota or usage-limit time. Keep markdown tables and
   JSON valid; if a JSON or HTML file needs a change, say which and make it only if the return gives the exact text.
3. Check: no Cyrillic left outside the review's own record prose and quotes of skills (list what remains in the
   non-review files with `LC_ALL=C.UTF-8 grep -nP '\p{Cyrillic}'` and why each stays); no session, agent or task ids;
   no transcript path; no quota clock times; no scratchpad paths; every link from $RF/README.md and PLAN.md into
   iter7/ and final/ resolves (PLAN.md and README.md say "once copied": drop those two words and link the folders);
   `node /home/user/agent-skills/scripts/research-index.test.mjs` and `skills.test.mjs` pass.
Change nothing else, commit nothing, start no agent. Return the files written, lines replaced per file, the Cyrillic
check and anything unclear.
