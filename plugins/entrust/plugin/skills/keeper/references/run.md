# Shared run workspace

All workflow skills in `entrust` share one private run directory `<run>` under `<tmp>/entrust/<project>/run-<hex>/`
(`0700`, non-symlink, user-owned), outside the repository.

## Create or reuse `<run>`

In bash commands below, `<keeper-dir>` is `skills/keeper/` inside the installed `entrust` plugin (from `keeper` itself: `<skill-dir>`; from any sibling `entrust` skill: `<skill-dir>/../keeper`).

- **Start or reuse in this run:**
  ```bash
  RUN="$(node "<keeper-dir>/scripts/run.mjs" init)"
  ```
  Reuses `ENTRUST_TEMP_CONTEXT` when inherited in the same process tree; validates `--run <existing-dir>` when
  supplied; otherwise creates a fresh `<tmp>/entrust/<project>/run-<hex>/`.
- **Recover after compaction or pick up a prior standalone run:**
  ```bash
  node "<keeper-dir>/scripts/run.mjs" latest
  ```
  Prints `RUN=<path|none>` and `ARTIFACTS=<csv|none>` (`list [--limit <n>]` prints `RUNS=none` or up to `n` recent runs as
  `updatedAt | <run> | artifacts`). Re-read `<run>/contract.md` and `<run>/state.md` or `<run>/plan.md` (or `card.md`)
  before resuming—do not re-ask settled requirements.

## Standard files inside `<run>`

| File / dir | Owner | Role |
| --- | --- | --- |
| `contract.md` | `analyst` (or `keeper`) | Settled goal, verbatim owner decisions, API/UX contract, facts (`path:line`), non-goals, unknowns |
| `state.md` | `keeper` | Checkpoint / handoff snapshot across compactions or standalone sessions (`git` state, completed/remaining, next step) |
| `plan.md` / `card.md` | `coordinate` / `orchestrate` | Active execution plan, stage state, and worker launch tracking |
| `extracts/`, `brief-*.md`, `attempt-*.diff`, `checks/` | `analyst`, `coordinate` | Raw discovery dumps, delegated briefs, versioned diffs, captured check logs |
| `review.json` / `review.html` | `review` | Structured review record and optional rendered HTML view |
| `answers.md`, `scorecard.md` | `retro` | Sealed run answers and post-run audit scorecard (written at step 8 / `Run`) |

Standalone checkpoints and cross-session handoffs without `coordinate` run through [keeper](../SKILL.md).
`/entrust:cleanup` lists and removes scratch subdirectories (`checks/`, `swarm/`, `evals/`, `agents/`, `.cleanup/`)
and legacy state; whole `<run>` workspaces and their markdown/JSON artifacts stay until the OS purges temporary
storage or you remove them manually (`rm -rf <run>`). Multi-session `retro` corpora stay separate under
`<state>/retro/` (`ENTRUST_STATE_DIR` or `<tmp>/entrust-state/retro/`), which `/entrust:cleanup` neither lists nor removes.
