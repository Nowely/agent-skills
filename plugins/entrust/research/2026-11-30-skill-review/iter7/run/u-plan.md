# The plan

The review plan for the continuation of the review of the skill `rnd`: the review skill, the object and its diff, the task files, the one repository and `<out>`, then the seven choices.

- The review skill: `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/v4-plugin/plugins/entrust/plugin/skills/review/`
  (the branch `claude/skill-review-mapping` at commit `7a7c9d927ccef7fc2f1d0b936052038d805bc79c`, extracted with `git archive`; `<skill-dir>` is this folder).
- Object: the skill `plugins/entrust/plugin/skills/rnd/` at commit
  `7a7c9d927ccef7fc2f1d0b936052038d805bc79c`, reviewed as an all-added change: base = the empty tree
  (`4b825dc642cb6eb9a060e54bf8d69288fbee4904`), head = that commit. The diff is frozen at
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/run/rnd-head.diff` (sha256 `bcb46c5c3f8a986d404bbcdb27ab47468276beefb0bef7dc2b7164c3991add65`), made by
  `git diff 4b825dc642cb6eb9a060e54bf8d69288fbee4904 7a7c9d927ccef7fc2f1d0b936052038d805bc79c -- plugins/entrust/plugin/skills/rnd`.
- The one repository to read: the worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-head`, detached at
  that commit; it is `<repo>` for `report.mjs scaffold`, `ground`, `check` and `render`, and for every run.
- The task: `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/run/task/task.md` and
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/run/task/discussion.md`; and, since rnd changed after the previous review
  through two rnd Changes, the plans and the owner's words those Changes saved: `task/change-1-plan.md` and
  `task/change-1-word.md` (the first, made from the owner's answers in the export), `task/change-2.md` (the second).
  The skill's own text is the author's account, to test.
- Mode: one reviewer.
- Where: a subagent this session conducts.
- Checking agents: a critic and a verifier, on your saved draft's printout. No independent target: the base and the requirements stand.
- Result: a continuation of `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/previous/review.json`, with the owner's export
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/previous/decisions-0df2d5ad9b.json`, whose answers become requirements.
- Full record: staged self-review.
- Agents, started by the conducting session: critic on Fable; verifier on Sonnet.
- Scope and limits: read the worktree; run `report.mjs` commands, read-only git, rnd's `scripts/check.mjs` and the
  suites that read rnd (`node scripts/skills.test.mjs`, `node plugins/entrust/evals/skill-check.test.mjs`) in the
  worktree, writing only under `<out>` or a directory made with `mktemp -d`; change no file of any repository; post
  nothing. `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter7/review/`. The record's language: Russian for
  what you write; quotes of the skill stay verbatim.
