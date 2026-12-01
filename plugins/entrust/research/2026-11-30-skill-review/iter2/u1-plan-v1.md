# The approved review plan (review v1 on rnd)

`iter1/u1-plan.md` with only these changed (v0/run.md, amendments): the review skill's path, `<out>`, and the one
repository to read.

- The review skill: `/tmp/entrust/agent-skills/run-f9457f71c265/v1-plugin/plugins/entrust/plugin/skills/review/`
  (review v1, the branch at commit `89aa996`, extracted with `git archive`; `<skill-dir>` is this folder).
- Object: the skill `plugins/entrust/plugin/skills/rnd/` at commit `08ee1d4`, reviewed as an all-added change: base =
  the empty tree, head = `08ee1d4`. The diff is frozen at
  `/tmp/entrust/agent-skills/run-f9457f71c265/v0/rnd.diff` (sha256 dc866aad6f1aedf15b30e009f3e59b5136e12669a6789e931b1dab8b94adf758).
- The one repository to read: the worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-08ee1d4`, detached at
  `08ee1d4`; it is `<repo>` for `report.mjs scaffold`, `ground`, `check` and `render`, and for every run.
- The task: `/tmp/entrust/agent-skills/run-f9457f71c265/v0/task/task.md` and
  `/tmp/entrust/agent-skills/run-f9457f71c265/v0/task/discussion.md`. The skill's own text is the author's account, to
  test.
- Mode: multi. You are the reviewer under a conductor and the coordinator of the review; four direction helpers —
  behavior, necessity, design, tests — run on your briefs, started by the conducting session.
- Where: a subagent this session conducts.
- Checking agents: a critic and a verifier, on your saved draft's printout. No independent target.
- Result: the full record and its page.
- Full record: staged self-review (no comparison reader).
- Agents, started by the conducting session: behavior, necessity and design helpers on Opus; tests helper on Sonnet;
  critic on Fable; verifier on Sonnet.
- Scope and limits: read the worktree; run `report.mjs` commands, read-only git, rnd's `scripts/check.mjs` and the
  suites that read rnd (`node scripts/skills.test.mjs`, `node plugins/entrust/evals/skill-check.test.mjs`) in the
  worktree, writing only under `<out>` or a directory made with `mktemp -d`; change no file of any repository; post
  nothing. `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter2/review/`. The record's language: Russian for
  what you write; quotes of the skill stay verbatim.
