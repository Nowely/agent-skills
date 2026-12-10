# Shared run workspace

All workflow skills in `entrust` share one private run directory `<run>` under `<tmp>/entrust/<project>/run-<hex>/`
(`0700`, non-symlink, user-owned), outside the repository.

## Create or reuse `<run>`

In bash commands below, `<workspace-dir>` is `modules/workspace/` inside the installed `entrust` plugin (from any `entrust` skill `<skill-dir>`: `<skill-dir>/../../modules/workspace`). `ENTRUST_TEMP_CONTEXT` is inherited only inside spawned driver/Node child process trees, **never** across separate agent shell calls.

- **Recover or attach across chat turns / skill handoffs (check first):**
  ```bash
  node "<workspace-dir>/run.mjs" latest
  ```
  Prints `RUN=<path|none>` and `ARTIFACTS=<csv|none>` (`list [--limit <n>]` prints `RUNS=none` or up to `n` recent runs as `updatedAt | <run> | artifacts`; use `list` when multiple tasks share the same project). `latest` already validates the directory and returns `RUN=<dir>`, so no follow-up `init --run` call is needed. Re-read `<run>/contract.md` and `<run>/state.md` or `<run>/plan.md` (or `card.md`) before resuming—do not re-ask settled requirements.
- **Start fresh or validate a parent-supplied path:**
  ```bash
  RUN="$(node "<workspace-dir>/run.mjs" init)"
  ```
  Creates a fresh `<tmp>/entrust/<project>/run-<hex>/` (reusing `ENTRUST_TEMP_CONTEXT` when inherited inside a child process tree, or validating `--run <existing-dir>` via `init --run <dir>` when a parent passed an explicit run path).

## Standard files inside `<run>`

| File / dir | Owner | Role |
| --- | --- | --- |
| `contract.md` | `analyst` (or checkpoint) | Settled contract (`Status: draft \| gaps \| ready` and six standard sections below) |
| `state.md` | workflow checkpoint | Handoff snapshot across compactions or sessions (VCS state, completed/remaining, next step, artifact paths) |
| `plan.md` / `card.md` | `coordinate` / `orchestrate` | Active execution plan, stage state, and worker launch tracking |
| `extracts/`, `brief-*.md`, `attempt-*.diff` | `analyst`, `coordinate` | Raw discovery dumps, delegated briefs, and versioned diffs |
| `checks/`, `ledgers/` | `capture-check`, drivers, `coordinate` | Captured check output logs and compact check receipts |
| `review.json` / `review.html` | `review` | Structured review record and optional rendered HTML view |
| `answers.md`, `scorecard.md` | `retro` | Sealed run answers and post-run audit scorecard (written at step 8 / `Run`) |

## Capturing command checks

Run noisy builds or test suites via `node "<workspace-dir>/capture-check.mjs" --label <question> --ledger <run>/ledgers/<id>.jsonl -- '<command>'` so full output stays in `<run>/checks/` and only a bounded receipt prints back.

## Checkpoints and recovery

- **Saving `<run>/state.md`:** Capture current VCS state when the workspace is tracked by a VCS (for git: `git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, `git status --short`; use equivalent branch/revision/status commands for other VCSes, and record `VCS: none` only when no VCS tracks the workspace). If `<run>/plan.md` exists, reference it instead of duplicating stage progress; otherwise record verbatim user goal, settled decisions, completed vs remaining work, open blockers, exact absolute paths to active workspace files, concrete next step, and pending checks. Never write secrets or private host credentials.
- **Resuming after compaction or across sessions:** Run `latest` (or `list` if multiple tasks share the repo), verify the workspace matches the current task, read `<run>/contract.md`, `<run>/state.md`, and `<run>/plan.md` (or `card.md`) when present, and compare saved VCS state against current branch/revision/working tree to call out any drift before acting.

## contract.md schema

Canonical header status: `Status: draft` (initial framing or chat fallback), `Status: gaps` (delegated `analyst` awaiting owner answers), or `Status: ready` (all blocking decisions resolved). Populate these six `##` sections:

1. `Status & Run` (`Status`, `<run>` path, date, mode)
2. `Goal & Settled Requirements` (verbatim user goals and confirmed decisions with source attribution)
3. `Usage / API / UX Contract` (ordinary unflagged call / cross-screen flows, bounds, states)
4. `Verified Facts & Precedents` (callers, consumers, schemas, design-kit tokens, exact `path:line`)
5. `Explicit Non-Goals` (excluded features, unrequested compatibility shims)
6. `Checked Sources & Open Unknowns` (inspected paths/commits and unreached dependencies)

## Cleanup and retention

`/entrust:cleanup` ([cleanup](../../skills/cleanup/SKILL.md)) proposes finished scratch leaves (`checks/`, `evals/`, `agents/`), empty scratch shells, and legacy state while listing inactive `<run>` workspaces of this project as selectable by number (never auto-suggested, and keeping `.cleanup/` snapshots and any live workspace); otherwise `<run>` workspaces stay until OS purge or `rm -rf <run>`. Multi-session `retro` corpora stay separate under `<state>/retro/` (`ENTRUST_STATE_DIR` or `<tmp>/entrust-state/retro/`), which `/entrust:cleanup` neither lists nor removes.
