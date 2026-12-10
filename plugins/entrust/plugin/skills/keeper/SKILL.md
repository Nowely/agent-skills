---
name: keeper
description: >-
  Save, restore, and list persistent task state (state.md, contract.md, active artifact paths) inside the shared run
  workspace via scripts/run.mjs across compactions, resumed sessions, or standalone workflows without coordinate. Not for
  discovering or grilling requirements (recon), orchestrating execution (coordinate), deleting temporary files
  (cleanup), or auditing runs (retro).
metadata:
  version: "0.59.0"
license: MIT
---

# Persistent task state keeper

Zero-subagent persistence over `<run>` ([run.md](../../references/run.md)). Edits no repository files and writes no secrets
or private host credentials. `<skill-dir>` is the directory this `SKILL.md` was opened from.

Active workflow skills (`coordinate`, `recon`, `review`, `design-to-code`, `rnd`, `retro`) call `scripts/run.mjs` directly
per [run.md](../../references/run.md) without loading `keeper`. Invoke `keeper` for standalone checkpoints, pre-compaction
saves, session handoffs, and cross-session recovery outside `coordinate`.

## Routes

| Route | When | Action |
| --- | --- | --- |
| `Save` | Before compaction, pausing work, or handing off to another session/skill | Run `init`, write `<run>/state.md` (and `<run>/contract.md` if chat settled requirements without one) |
| `Restore` | After compaction, or resuming an existing task in a fresh session | Run `latest` (or `init --run <dir>`), read saved workspace files, verify against `git`, brief without re-asking |
| `List` | Finding active runs for this project | Run `list` and show timestamps, paths, and artifacts |

## Save

1. Open or reuse `<run>`: if resuming an active task without `--run`, check `node "<skill-dir>/../../scripts/run.mjs" latest` first and reuse its `RUN=` via `init --run <dir>` when it matches this task; otherwise run `RUN="$(node "<skill-dir>/../../scripts/run.mjs" init)"` (or pass explicit `--run <dir>`).
2. When inside a git repository, capture actual git state (`git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, `git status --short`); outside git, record `VCS: none`.
3. Write or update `<run>/state.md` with:
   - verbatim user goal and settled decisions (quoting sources; never silently condense or invent rules);
   - completed work vs remaining steps and open questions/blockers;
   - branch, `HEAD` SHA, dirty files (or `VCS: none`), and exact absolute paths to active workspace files (`contract.md`, `plan.md`, `review.json`, diffs, checks);
   - concrete next step and pending checks.
4. If requirements or non-goals were settled in conversation without a prior `recon` pass and `<run>/contract.md` does not exist yet, write `<run>/contract.md` with the six standard sections (`Status & Run`, `Goal & Settled Requirements`, `Usage / API / UX Contract`, `Verified Facts & Precedents`, `Explicit Non-Goals`, `Checked Sources & Open Unknowns`), separating verbatim owner rulings from unverified assumptions; set `Status: ready` only when all material decisions were explicitly confirmed by the owner with no open unknowns, otherwise `Status: draft`.
5. Return `<run>/state.md` path and a brief confirmation.

## Restore

1. Discover the latest run (`node "<skill-dir>/../../scripts/run.mjs" latest`) or validate a supplied directory (`node "<skill-dir>/../../scripts/run.mjs" init --run <dir>`). If `RUN=none`, report that no saved run exists for this project and stop.
2. Read `<run>/contract.md`, `<run>/state.md`, and `<run>/plan.md` (or `card.md`) when present.
3. When `<run>/state.md` records git state and the workspace is a git repository, compare the saved branch/`HEAD`/dirty tree against current `git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, and `git status --short` and call out any branch move, extra commits, or uncommitted drift explicitly; otherwise note whether git state was absent (`VCS: none` or no saved snapshot).
4. Present a compact recovery brief (goal, settled decisions, current stage, drifted state if any, artifact paths, and next step) and hand control back to the caller or active workflow without re-asking already settled questions.

## List

1. Run `node "<skill-dir>/../../scripts/run.mjs" list` (`--limit <n>` when requested).
2. If `RUNS=none`, report that no active runs exist for this project; otherwise show `updatedAt | <run> | artifacts`. Note that [cleanup](../cleanup/SKILL.md) only clears scratch leaves (`checks/`, `swarm/`, `evals/`, `agents/`) while whole `<run>` directories stay until OS purge or manual removal (`<state>/retro/` corpora stay separate and untouched by `cleanup`).
