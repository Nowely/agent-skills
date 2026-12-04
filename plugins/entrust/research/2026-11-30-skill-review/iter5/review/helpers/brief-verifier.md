You are an agent of a code review of an agent skill, started with a fresh context by the session that conducts the review.

- Object: the skill `plugins/entrust/plugin/skills/rnd/` at commit `9d2c878b6e0a350cb9815a30c8cad26e2922cb44`, reviewed as an all-added change: base = the empty tree (`4b825dc642cb6eb9a060e54bf8d69288fbee4904`), head = that commit. Saved diff: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/review.diff` (sha256 `571baa964b6a39ba3d4831f64b805a350fb1092198391b8439209a2e8132922c`).
- The repository: the worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-9d2c878`, detached at that commit. Project instructions: its `AGENTS.md` and `plugins/entrust/AGENTS.md`.
- The task: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/task/task.md` and `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/task/discussion.md`. The skill's own text is the author's account, to test.
- The review skill (for `report.mjs`): `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/v3-plugin/plugins/entrust/plugin/skills/review/`; a block's lines: `node <that folder>/scripts/report.mjs lines /tmp/entrust/agent-skills/run-f9457f71c265/iter5/review <block id>` (run it with no arguments for its usage if that form is wrong).
- Scope and limits: read the worktree; run `report.mjs` read commands, read-only git, rnd's `scripts/check.mjs` and the suites that read rnd (`node scripts/skills.test.mjs`, `node plugins/entrust/evals/skill-check.test.mjs`) in the worktree, writing only under a directory made with `mktemp -d`; change no file of any repository and none under `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/` but your own return; post nothing; start no agent; invoke no mode or approval.
- Return facts with `path:line`, what you ran and what you could not reach. Write your return to the file named below and also send it back as your final message. The draft's language is Russian; write your return in Russian, quotes verbatim.

## Your role: verifier

Your material: the printout of the reviewer's saved draft, `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/draft.txt` (sha256 prefix 84dc83d2), checked against the worktree and the task files. Not the reviewer's working notes (`STATE.md`, `build/`, `stages/`, `helpers/`).

Your return: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/helpers/return-verifier.md`.

Brief:

> The same printout. Each factual claim in it: the source given for each requirement, its quote and its origin, every `met: read`, what calls what, what a
> contract guarantees, what is unavailable, what a removal would eliminate, what a test covers, the reasons for kept
> units, each route step's quoted line at its place, and each confirmation: that its test line asserts that step and
> that its run covered it. Check also the facts in the cards' context, the variants' consequences, the bases of the recommendations, the
> coverage limits and the sources of the accepted tradeoffs. The full text report carries all of these regardless of
> the page's profile. Check each against the source and return it as confirmed or refuted, with the place, or as not
> checkable and why. No new findings.
