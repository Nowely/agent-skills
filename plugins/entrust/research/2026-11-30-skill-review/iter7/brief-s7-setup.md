# S7, iteration 7 step 3 setup: freeze the continuation run of review on rnd (plan 9)

Role: setup worker. Read plan-9.md in /home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review/
(step 3), then iteration 5's protocol and plan, which you adapt: /tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/run.md (sections "Material" to "The plan"
and "Review's seven choices") and /tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/u1-plan.md. R below is /tmp/entrust/agent-skills/run-f9457f71c265.
<H> is the branch head commit you are given in the message that starts you (it holds W8's carry-by-lines change).

Make, outside the repository, and change no repository file:
1. A detached worktree R/wt-head at <H>, sparse without plugins/entrust/research/2026-11-30-skill-review/, as
   iteration 5 made wt-9d2c878 (if `git worktree add` contends on a lock, retry).
2. The review skill: `git archive <H> plugins/entrust/plugin` extracted to R/iter7/v4-plugin/; diff -r its
   skills/review/ against the worktree's, expect none.
3. The frozen diff: R/iter7/run/rnd-head.diff = `git diff <empty tree> <H> -- plugins/entrust/plugin/skills/rnd`, with
   its sha256, file count and added-line count.
4. <out> = R/iter7/review/ with <out>/previous/: copy iter5's final record and its diff from the repository's
   research/2026-11-30-skill-review/iter5/review/ (review.json, review.diff) and the owner's export
   decisions-0df2d5ad9b.json; check that the export's `record_sha256` equals the copied review.json's sha256 and that
   review.json names review.diff's digest. Do not scaffold: the reviewer does.
5. The task files R/iter7/run/task/task.md and discussion.md: iteration 5's (R/iter5/run/task/), each quotation
   rechecked at <H> with `git show <H>:<path>`; a quote whose words stand but whose lines moved gets its new lines; one
   whose words changed is replaced by the words at <H> and listed; one gone is listed. Root DECISIONS.md was renumbered
   by a merge (D24-D29 became D26-D31), so expect moved headings. Record each file's sha256.
6. The protocol R/iter7/run/run.md, frozen before the reviewer starts, in iteration 5's form: material (the above with
   digests), the review skill at <H>, the task files, the plan, the seven choices as taken (below), metrics (raw per
   agent turn: reviewer turns, critic, verifier; wall time from the reviewer's start to its final `render`, any pause on
   a usage limit left out and stated), and the two refutations: wall time above 30 minutes; a fact that rnd's Change
   retired with no fate in the record. For the second, list the retired facts from the dispositions files in R:
   R/iter5/loop/ (the rnd Change's dispositions; find the file) and R/iter6/w/dispositions-rnd-3.txt, with each
   `retired` line and what it names; that list goes in run.md as the key the dispositions reader checks against.
7. The reviewer's plan R/iter7/run/u-plan.md, from u1-plan.md with: review skill R/iter7/v4-plugin/.../review/;
   object rnd at <H> from the empty tree, the frozen diff; repository R/wt-head; task files above; Mode one reviewer;
   Where a subagent this session conducts; Checking agents a critic and a verifier on the saved draft's printout, no
   independent target (the base and the requirements stand); Result a continuation of <out>/previous/review.json, with
   the owner's export <out>/previous/decisions-0df2d5ad9b.json, whose answers become requirements; Full record staged
   self-review; Agents critic Fable, verifier Sonnet, started by the conducting session; Scope as before with
   <out> = R/iter7/review/; the record's language Russian. No direction, expected finding or schema beyond that.
8. Proof the setup works, in a `mktemp -d` folder with v4-plugin's review: scaffold from the frozen diff, carry from
   the previous record; report the carry line (carried, to judge again, new or changed, meanings, routes).

Start no agent. Return in English: each file with its sha256, the task-file quotes changed or gone, the retired-facts
list, the proof's figures, and anything you doubt.
