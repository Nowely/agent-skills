# Shared run workspace

All workflow skills in `entrust` share one private run directory `<run>` under `<tmp>/entrust/<project>/run-<hex>/`
(`0700`, non-symlink, user-owned), outside the repository.

## Create or reuse `<run>`

In bash commands below, `<keeper-dir>` is `skills/keeper/` inside the installed `entrust` plugin (from `keeper` itself: `<skill-dir>`; from any sibling `entrust` skill: `<skill-dir>/../keeper`). `ENTRUST_TEMP_CONTEXT` is inherited only inside spawned driver/Node child process trees, **never** across separate agent shell calls.

- **Recover or attach across chat turns / skill handoffs (check first):**
  ```bash
  node "<keeper-dir>/scripts/run.mjs" latest
  ```
  Prints `RUN=<path|none>` and `ARTIFACTS=<csv|none>` (`list [--limit <n>]` prints `RUNS=none` or up to `n` recent runs as `updatedAt | <run> | artifacts`; use `list` when multiple tasks share the same project). `latest` already validates the directory and returns `RUN=<dir>`, so no follow-up `init --run` call is needed. Re-read `<run>/contract.md` and `<run>/state.md` or `<run>/plan.md` (or `card.md`) before resuming—do not re-ask settled requirements.
- **Start fresh or validate a parent-supplied path:**
  ```bash
  RUN="$(node "<keeper-dir>/scripts/run.mjs" init)"
  ```
  Creates a fresh `<tmp>/entrust/<project>/run-<hex>/` (reusing `ENTRUST_TEMP_CONTEXT` when inherited inside a child process tree, or validating `--run <existing-dir>` via `init --run <dir>` when a parent passed an explicit run path).

## Standard files inside `<run>`

| File / dir | Owner | Role |
| --- | --- | --- |
| `contract.md` | `analyst` (or `keeper`) | Settled contract (`Status: draft \| gaps \| ready` and six standard sections below) |
| `state.md` | `keeper` | Checkpoint / handoff snapshot across compactions or standalone sessions (`git` state, completed/remaining, next step) |
| `plan.md` / `card.md` | `coordinate` / `orchestrate` | Active execution plan, stage state, and worker launch tracking |
| `extracts/`, `brief-*.md`, `attempt-*.diff`, `checks/` | `analyst`, `coordinate` | Raw discovery dumps, delegated briefs, versioned diffs, captured check logs |
| `review.json` / `review.html` | `review` | Structured review record and optional rendered HTML view |
| `answers.md`, `scorecard.md` | `retro` | Sealed run answers and post-run audit scorecard (written at step 8 / `Run`) |

## contract.md schema

Canonical header status: `Status: draft` (initial framing or chat fallback), `Status: gaps` (delegated `analyst` awaiting owner answers), or `Status: ready` (all blocking decisions resolved). Populate these six `##` sections:

1. `Status & Run` (`Status`, `<run>` path, date, mode)
2. `Goal & Settled Requirements` (verbatim user goals and confirmed decisions with source attribution)
3. `Usage / API / UX Contract` (ordinary unflagged call / cross-screen flows, bounds, states)
4. `Verified Facts & Precedents` (callers, consumers, schemas, design-kit tokens, exact `path:line`)
5. `Explicit Non-Goals` (excluded features, unrequested compatibility shims)
6. `Checked Sources & Open Unknowns` (inspected paths/commits and unreached dependencies)

## Cleanup and retention

Standalone checkpoints and cross-session handoffs without `coordinate` run through [keeper](../SKILL.md). `/entrust:cleanup` lists and removes scratch subdirectories (`checks/`, `swarm/`, `evals/`, `agents/`) and legacy state (while keeping `.cleanup/` snapshots); whole `<run>` workspaces and their markdown/JSON artifacts stay until the OS purges temporary storage or you remove them manually (`rm -rf <run>`). Multi-session `retro` corpora stay separate under `<state>/retro/` (`ENTRUST_STATE_DIR` or `<tmp>/entrust-state/retro/`), which `/entrust:cleanup` neither lists nor removes.
