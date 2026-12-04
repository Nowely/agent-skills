# The approved review plan (review v3 on rnd) — second draft by the architect

Everything above the line "The plan" is for the coordinator and is cut before the file is frozen by sha256; the
reviewer gets the plan only.

## What changed from the first iteration and why

| Objection | Mark | How |
|---|---|---|
| PC5 1: the run must use the verified tree | applied | `<C3>` is the commit the verifier passed after the second read's answers; the archive is made from it and compared with it |
| PC5 2: only the run sees the earlier reviews of rnd | applied | the worktree is sparse, without `plugins/entrust/research/2026-11-30-skill-review/`, if `ground` and `check` run on it; the plan's words do not change either way, because the plan names one repository and says nothing of what it holds |
| PC5 3: the rule before the run | applied | this file's digest goes into the protocol, which is committed with `determinism-rule-b.md` before the reviewer starts |
| PC5 5: the task-files worker is unnamed | applied | it is the setup worker of the design's roster (Sonnet, new against plan 7), put to the owner with the roster |
| AC5 1 to 5, PC5 4 | no change here | they concern the design, the rule and the loop; the reviewer's plan has no line on meanings, blocks, exits or rnd's row, as `v0/run.md` requires of a reviewer's brief |

For the coordinator:

- `<D>`: computed on 2026-12-03 with the command in the plan and git's defaults:
  `571baa964b6a39ba3d4831f64b805a350fb1092198391b8439209a2e8132922c` (893 added lines). Recompute when freezing; a
  different value means different git settings, not a different object: freeze what the frozen file hashes to.
- The task files are new, not `v0/task/`: rnd changed between `08ee1d4` and `9d2c878`, and so did the decisions that
  name it. The setup worker writes them from the owner's words on what rnd is for and from the entries of
  `plugins/entrust/DECISIONS.md`, `AGENTS.md` and `plugins/entrust/AGENTS.md` at `9d2c878` that name rnd, each
  quoted with its place; their digests go into the protocol.
- The sparse worktree: `git worktree add --detach --no-checkout`, then a sparse checkout that leaves out the one
  research folder. Before anything is frozen, the setup worker scaffolds a record from the diff in a `mktemp -d`
  folder and runs `report.mjs ground` and `check` against the worktree, and the two suites the plan allows; a
  refusal or a failure the whole worktree does not show means a whole worktree, and the
  protocol records which was used.

---

# The plan

`iter2/u1-plan-v1.md` with only these changed: the review skill's path, the object and its diff, the task files, the
one repository and `<out>`.

- The review skill: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/v3-plugin/plugins/entrust/plugin/skills/review/`
  (review v3, the branch `claude/skill-review-mapping` at commit `<C3, full hash>`, extracted with `git archive`;
  `<skill-dir>` is this folder).
- Object: the skill `plugins/entrust/plugin/skills/rnd/` at commit
  `9d2c878b6e0a350cb9815a30c8cad26e2922cb44`, reviewed as an all-added change: base = the empty tree
  (`4b825dc642cb6eb9a060e54bf8d69288fbee4904`), head = that commit. The diff is frozen at
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/rnd-9d2c878.diff` (sha256 `<D>`), made by
  `git diff 4b825dc642cb6eb9a060e54bf8d69288fbee4904 9d2c878b6e0a350cb9815a30c8cad26e2922cb44 -- plugins/entrust/plugin/skills/rnd`.
- The one repository to read: the worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-9d2c878`, detached at
  that commit; it is `<repo>` for `report.mjs scaffold`, `ground`, `check` and `render`, and for every run.
- The task: `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/task/task.md` and
  `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/task/discussion.md`. The skill's own text is the author's
  account, to test.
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
  nothing. `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter5/review/`. The record's language: Russian for
  what you write; quotes of the skill stay verbatim.
