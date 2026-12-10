---
name: keeper
description: >-
  Save, restore, and list persistent task checkpoints (state.md, contract.md, active artifact paths) in the shared
  run workspace for pre-compaction saves, cross-session handoffs, and run recovery outside coordinate. Not for
  discovering or grilling requirements (analyst), orchestrating execution (coordinate), deleting temporary files
  (cleanup), or auditing runs (retro).
metadata:
  version: "0.59.0"
license: MIT
---

# Persistent task state keeper

Zero-subagent persistence over `<run>` ([run.md](references/run.md)). Edits no repository files and writes no secrets
or private host credentials. `<skill-dir>` is the directory this `SKILL.md` was opened from.

Active workflow skills (`coordinate`, `analyst`, `review`, `design-to-code`, `rnd`, `retro`) call `keeper`'s `scripts/run.mjs` directly
per [run.md](references/run.md) without loading `keeper`. Invoke `keeper` for standalone checkpoints, pre-compaction
saves, session handoffs, and cross-session recovery outside `coordinate`.

## Routes

| Route | When | Action |
| --- | --- | --- |
| `Save` | Before compaction, pausing work, or handing off to another session/skill | Open/reuse `<run>`, write `<run>/state.md` (and draft `<run>/contract.md` if chat settled requirements without one) |
| `Restore` | After compaction, or resuming an existing task in a fresh session | Run `latest` (or `list` / `init --run <dir>`), verify task match, read workspace files, check `git` drift, and brief |
| `List` | Finding active runs for this project | Run `list` and show timestamps, paths, and artifacts |

## Save

1. Open or reuse `<run>`: if a parent passed `--run <dir>`, validate it with `node "<skill-dir>/scripts/run.mjs" init --run <dir>`. Otherwise check `node "<skill-dir>/scripts/run.mjs" latest` first (or `list` if multiple tasks share this repo) and reuse its printed `RUN=` directly when it matches this task; else run `RUN="$(node "<skill-dir>/scripts/run.mjs" init)"`.
2. When inside a git repository, capture actual git state (`git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, `git status --short`); outside git, record `VCS: none`.
3. Write or update `<run>/state.md`: if `<run>/plan.md` already exists, reference `<run>/plan.md` instead of duplicating stage progress and plan decisions; otherwise record verbatim user goal, settled decisions, completed vs remaining steps, and open blockers. Always record branch, `HEAD` SHA, dirty files (or `VCS: none`), exact absolute paths to active workspace files (`contract.md`, `plan.md`, `review.json`, diffs, checks), concrete next step, and pending checks.
4. If chat settled requirements or non-goals without a prior `analyst` pass and `<run>/contract.md` does not exist yet, create `<run>/contract.md` following [run.md's schema](references/run.md#contractmd-schema) at `Status: draft` with verbatim owner decisions only, marking unverified analytical sections `"not assessed (no analyst pass)"` (never fabricate API/UX analysis; set `Status: ready` only when all material decisions were explicitly confirmed by the owner with no open unknowns).
5. Return `<run>/state.md` path and a brief confirmation.

## Restore

1. Run `node "<skill-dir>/scripts/run.mjs" latest` (or validate a supplied directory via `node "<skill-dir>/scripts/run.mjs" init --run <dir>`). If `RUN=none`, report that no saved run exists for this project and stop. When resuming via `latest`, inspect its artifacts/goal to confirm it matches the user's current task; if it belongs to another task, run `list` to pick the matching `<run>` (or ask if ambiguous).
2. Read `<run>/contract.md`, `<run>/state.md`, and `<run>/plan.md` (or `card.md`) when present.
3. When `<run>/state.md` records git state and the workspace is a git repository, compare the saved branch/`HEAD`/dirty tree against current `git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, and `git status --short` and call out any branch move, extra commits, or uncommitted drift explicitly; otherwise note whether git state was absent (`VCS: none` or no saved snapshot).
4. Present a compact recovery brief (goal, settled decisions, current stage, drifted state if any, artifact paths, and next step) and hand control back to the caller or active workflow without re-asking already settled questions.

## List

1. Run `node "<skill-dir>/scripts/run.mjs" list` (`--limit <n>` when requested).
2. If `RUNS=none`, report that no active runs exist for this project; otherwise show `updatedAt | <run> | artifacts`. See [cleanup and retention](references/run.md#cleanup-and-retention) for [cleanup](../cleanup/SKILL.md) scope and `<state>/retro/` separation.
