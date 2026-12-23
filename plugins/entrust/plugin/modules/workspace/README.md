# Shared run workspace

All workflow skills in `entrust` share one private run directory `<run>` under `<tmp>/entrust/<project>/run-<hex>/`
(`0700`, non-symlink, user-owned), outside the repository.

## Create or reuse `<run>`

In bash commands below, `<workspace-dir>` is `<plugin-root>/modules/workspace`, where `<plugin-root>` is the physical installed `entrust` plugin root (`PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"` from any `entrust` skill `<skill-dir>`, resolving symlinked skill layouts before walking up). `ENTRUST_TEMP_CONTEXT` is inherited only inside spawned driver/Node child process trees, **never** across separate agent shell calls.

- **Recover or attach across chat turns / skill handoffs (check first):**
  ```bash
  node "<workspace-dir>/run.mjs" latest
  ```
  Prints `RUN=<path|none>` and `ARTIFACTS=<csv|none>`. For multiple tasks, `list [--limit <n>]` prints `RUNS=none` or `updatedAt | <run> | artifacts` per run. `latest` already validates the directory. Follow [recovery](#checkpoints-and-recovery) before resuming.
- **Start fresh or validate a parent-supplied path:**
  ```bash
  RUN="$(node "<workspace-dir>/run.mjs" init)"
  ```
  Creates a fresh `<tmp>/entrust/<project>/run-<hex>/` (reusing `ENTRUST_TEMP_CONTEXT` when inherited inside a child process tree, or validating `--run <existing-dir>` via `init --run <dir>` when a parent passed an explicit run path).

## Standard files inside `<run>`

| File / dir | Owner | Role |
| --- | --- | --- |
| `contract.md` | `analyst` (or checkpoint / interactive `architect`) | Task contract (`Status: draft \| gaps \| ready` and six standard sections below) |
| `requirements.md` | `analyst` | The single user-facing task description, updated in place and linked from the contract |
| `state.md` | workflow checkpoint | Handoff snapshot across compactions or sessions (VCS state, completed/remaining, next step, artifact paths) |
| `plan.md` | session | Active execution plan, stage state, and team launch and outcome tracking |
| `extracts/`, `brief-*.md`, `attempt-*.diff` | `analyst`, `architect`, `orchestrate`, `review` | Raw discovery dumps, delegated briefs and versioned diffs |
| `target.md` | `review` | Independent sketch for the standalone review |
| `checks/`, `ledgers/` | `capture-check`, drivers, `orchestrate` | Captured check output logs and compact check receipts |
| `review.json` / `review.html` | `review` | Structured review record and optional rendered HTML view |
| `answers.md`, `scorecard.md` | `retro` | Sealed answers and scorecard for a `retro` `Run` audit |

## Capturing command checks

Run noisy builds or test suites via `node "<workspace-dir>/capture-check.mjs" --label <question> --ledger <run>/ledgers/<id>.jsonl -- '<command>'` so full output stays in `<run>/checks/` and only a bounded receipt prints back.

## Checkpoints and recovery

- **Saving `<run>/state.md`:** Capture current VCS state when the workspace is tracked by a VCS (for git: `git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`, `git status --short`; use equivalent branch/revision/status commands for other VCSes, and record `VCS: none` only when no VCS tracks the workspace). If `<run>/plan.md` exists, reference it instead of duplicating stage progress; otherwise record verbatim user goal, settled decisions, completed vs remaining work, open blockers, exact absolute paths to active workspace files, concrete next step, and pending checks. Never write secrets or private host credentials.
- **Writing `<run>/contract.md` from chat when absent:** If chat settled requirements without an `analyst` pass and `<run>/contract.md` does not exist, create it at `Status: draft` containing verbatim owner decisions only. Mark unverified analytical sections `not assessed (no analyst pass)` — never fabricate API or UX analysis. Set `Status: ready` only when all material decisions were explicitly confirmed by the owner with no open unknowns.
- **Replacing an owner decision:** For a linked task, the analyst updates both files. Record the new decision verbatim in `contract.md` with its source and scope, even at `Status: ready`. Supersede the old decision only within that scope. Update affected requirements and exclusions. Preserve unrelated decisions and their provenance. For an existing inline contract, the active analyst or authorized lead updates `Usage / API / UX Contract` in place without creating a second description (or marks it stale at `Status: draft` until synchronized).
- **Resuming after compaction or across sessions:** On `RUN=none`, report the missing workspace and stop. Verify the selected run matches the task. Read `contract.md`, any linked `requirements.md`, `state.md` and `plan.md` when present. Compare saved VCS state with the current branch, revision and working tree. Flag drift before acting and reuse settled decisions.

## contract.md schema

Canonical header status: `Status: draft` (initial framing, interactive pause before choice, or chat fallback), `Status: gaps` (delegated `analyst` awaiting owner answers), or `Status: ready` (all blocking decisions resolved). Populate these six `##` sections:

1. `Status & Run` (`Status`, `<run>` path, date, mode)
2. `Goal & Settled Requirements` (verbatim user goals and owner-confirmed decisions with source attribution — never unconfirmed recommendations or open options)
3. `Usage / API / UX Contract` (for analyst work, only a relative link to `requirements.md`, which covers ordinary calls, cross-screen flows, bounds and states)
4. `Verified Facts & Precedents` (callers, consumers, schemas, design-kit tokens, exact `path:line`; state what is observed and where it applies)
5. `Explicit Non-Goals` (label exclusions as confirmed or proposed, including compatibility limits)
6. `Checked Sources & Open Unknowns` (inspected paths/commits, unreached dependencies, assumptions, open choices, and unconfirmed recommendations or advice with what depends on each)

Read the linked task with the contract. Preserve scope and provenance for decisions, facts, unknowns and advice.
Recover a broken link before relying on it.

**Consumer handoff rule:** Preserve `Status` and provenance across every consumer (`orchestrate`, `dispatch`, `architect`, `design-to-code`, `review`, `terse`). Verified facts (with citations) may be relied on when checking existing behavior, and verbatim owner-confirmed decisions are binding for their stated scope. At any status, unconfirmed recommendations, assumptions and open choices are never binding acceptance criteria. Check applicable caller contracts before treating current behavior as required. A `Status: ready` contract informs a plan. Implementation still requires the applicable approval.

## Task delivery

- **Linked task:** Link the current `requirements.md` with a brief overview or just the changes.
  Check access from the recipient's side. For inline delivery or an inaccessible task, quote the
  visible task verbatim. If asked for full Markdown, copy it verbatim, including folded sources.
- **Older inline contract:** Deliver the existing `Usage / API / UX Contract` block.

If the worker cannot open `contract.md`, relay the applicable decisions and exclusions verbatim
with their status and scope. Quote relevant verified facts separately with their sources.
Share only authorized material. Flag missing evidence, inaccessible sources and open choices.

## Copying a handoff

Prefer the original run. For a separate destination, copy the cited contract and any linked task together.
Copy only authorized local evidence, byte for byte. Preserve relative paths or adjust link targets
in the two copied documents only, including references outside the run. Never edit the originals.
Check the handoff from the destination. Report missing or excluded sources separately.
A link alone grants no permission to copy its target.

## Cleanup and retention

`/entrust:cleanup` ([cleanup](../../skills/cleanup/SKILL.md)) proposes finished scratch leaves (`checks/`, `evals/`, `agents/`), empty scratch shells, and legacy state while listing inactive `<run>` workspaces of this project as selectable by number (never auto-suggested, and keeping `.cleanup/` snapshots and any live workspace); otherwise `<run>` workspaces stay until OS purge or `rm -rf <run>`. Multi-session `retro` corpora stay separate under `<state>/retro/` (`ENTRUST_STATE_DIR` or `<tmp>/entrust-state/retro/`), which `/entrust:cleanup` neither lists nor removes.
