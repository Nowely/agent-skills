# Privacy reader: the final reflection, iteration 7 and the record fixes (rnd, reflection.md "The record")

Role: privacy reader, the ordinary model. Repository /home/user/agent-skills, branch claude/skill-review-mapping;
RF = plugins/entrust/research/2026-11-30-skill-review/; R = /tmp/entrust/agent-skills/run-f9457f71c265. The rule: AGENTS.md "Research & privacy" and root
DECISIONS.md D8 (public scope). Private here: the owner's verbatim words (an English paraphrase with an item number is
public), quota, usage-limit or reset times and percentages, session, agent or task ids, transcript paths and row
numbers, the owner's email, other repositories' names, model ids (claude-...; the names Fable, Opus, Sonnet are
public), the scratchpad's or temp folders' full paths (say "a scratch folder"), and anything private only in
combination with public details. The run directory's own path is public (earlier commits carry it). rnd's and other
skills' text quoted verbatim is public.

Read and mark each line that must change, by path:line, with the text it should read instead:
1. The uncommitted record fixes: `git -C /home/user/agent-skills diff` (RF/messages.md, goal-3.md, PLAN.md, README.md,
   plugins/entrust/research/README.md).
2. To be copied to RF/final/: R/final/answers.md, brief-request-reader.md, brief-auditor.md, brief-critic-direction.md,
   request-reader-return.md, auditor-return.md, critic-direction-return.md. Not request.md.
3. To be copied to RF/iter7/: R/iter7/ brief-w8.md, brief-s7-setup.md, s7-return.md, brief-s7-record.md, dr-return.md,
   answers.md, request-reader-return.md, auditor-return.md, scorecard.md (if present), brief-privacy.md (this file);
   run/run.md, run/u-plan.md, run/task/change-1-plan.md, change-1-word.md, change-2.md (task.md and discussion.md are
   quotes of the public repository; check that alone).
4. To be copied to RF/iter7/review/: R/iter7/review/ STATE.md, response.md, helpers/*.md, logs/*.txt, stages/*.md,
   task.md, discussion.md, change-*.md, draft.txt, final.txt, review.json, comparisons.json, ground.json, review.diff,
   review.html. The large files (review.json, review.html, final.txt, draft.txt, comparisons.json, ground.json) by
   search, not whole: Cyrillic outside quotes of the skill and the reviewer's own record prose (the record's language
   is Russian, which is public); ids; a scratch or temp folder's path; the owner's words quoted from the export or
   messages; then sample the reviewer's prose. Say what you searched for and what you sampled.
Change no file. Write your return to R/iter7/privacy-return.md, sorted by path, each line marked private with its
replacement, and a list of what you read whole, by search, or not at all. Start no agent.
