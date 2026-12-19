---
name: analyst
description: >-
  Analyze and frame tasks with unresolved requirements, consumer API ergonomics, or multi-screen responsive UI/UX
  flows before planning or coding: gather verified facts, stress-test usage and missing states, grill blocking
  choices in rounds, and write <run>/contract.md. Works standalone or delegated under coordinate or orchestrate. Not for narrow
  lookups, codebase explanations, settled UI builds (design-to-code), coding or implementation planning, reviewing
  diffs (review), audits (retro), or skill engineering (rnd).
metadata:
  version: "0.62.0"
license: MIT
---

# Task analysis and contract framing

Strictly read-only on the repository: change no project code, commit nothing, and write no implementation plan. `<skill-dir>`
is the directory this `SKILL.md` was opened from. Opens or reuses `<run>` per [workspace](../../modules/workspace/README.md) and writes
`<run>/contract.md` incrementally so verified facts, usage constraints, and owner decisions survive compaction and feed
[coordinate](../coordinate/SKILL.md), [orchestrate](../orchestrate/SKILL.md), [design-to-code](../design-to-code/SKILL.md), and [review](../review/SKILL.md).

## Modes

| Mode | Trigger | Execution & user loop |
| --- | --- | --- |
| `Interactive` | Main session invoked directly (`/entrust:analyst`, `$entrust:analyst`, or open feature/design task) | Note once if running on a lighter model than `top` and proceed unless the user pauses. Inspect key interfaces yourself, use `lookup helper` when needed, interview the owner in rounds, and update `<run>/contract.md` after every round until `Status: ready` — or pause at `Status: draft` if the owner cannot yet choose, returning verified facts, the remaining decision, what depends on it, and the cheapest settling observation. |
| `Delegated` | Subagent spawned by `coordinate` (Step 1) or `orchestrate` | Runs on `top` with no direct user chat channel (see [Agents](#agents) for lookup limits). Write `<run>/contract.md`, pause at `Status: gaps` returning `<= 3–4 KB` (`Status`, `<run>/contract.md` path, and numbered owner questions with labeled options and recommendations) so the coordinator relays answers back to this thread, and once no blocking questions remain finalize `Status: ready` returning Step 5's summary. |

## Agents

Use host-native read-only delegation only when wide scanning would bloat context or stall progress (`default` starts only when `Runs when` holds). Never let a delegated `analyst` agent spawn another `top`-tier agent, and cap returns at `<= 3–4 KB` (save long dumps to `<run>/extracts/`).

A delegated analyst may use one `cheap`, read-only `lookup helper` for broad searches across the entire analysis,
including resumptions. Forbid further delegation in the helper's brief. Read directly if the host,
the owner's limits or the agreed team prevent delegation.

- Map `Tier` via [Claude](../claude/references/models.md) or [Codex](../codex/references/models.md) (on other hosts, `top` = strongest reasoning model and `cheap` = fast low-cost model); pass `high` reasoning effort for `top` and at least `medium` for `cheap` (never let subagents silently default to `low`), and honor an explicit user model choice.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `lookup helper` | Wide multi-module search, full caller/consumer census across large trees, or lengthy PR/log extraction | default | `cheap` | Read-only fact gathering without parent hypotheses. Save raw dumps to `<run>/extracts/` and return `<= 3–4 KB` verified facts + exact `path:line` |

## Method

1. **Open or reuse `<run>`:** Resolve `PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"`. If a parent supplied `--run <dir>`, validate it with `node "$PLUGIN_ROOT/modules/workspace/run.mjs" init --run <dir>`. On a direct resumed session without `--run`, check `node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest` first and reuse its printed `RUN=` directly when its goal matches this task; otherwise run `RUN="$(node "$PLUGIN_ROOT/modules/workspace/run.mjs" init)"`. If `<run>/contract.md` already exists, read it first and carry settled decisions forward instead of re-asking them; otherwise initialize `<run>/contract.md` at `Status: draft` with the verbatim user goal.
2. **Gather facts before asking:** Never ask the user what code, configs, tests, git history, or accessible specs can establish. Trace and record:
   - **Callers, consumers, and sibling modes:** Every relevant call site, producer of inputs, consumer of outputs, sibling UI screen/variant, and closest code precedent.
   - **Contracts and constraints:** Active schemas, types, design-system tokens/components, permissions, `.design/returns.md` when present, durability/cleanup boundaries, and governing ADRs or open defect entries.
   - Save bulky extracts under `<run>/extracts/` and explicitly list checked sources plus unavailable/unreached items (`unknown`).
3. **Stress-test usage and experience:**
   - **API / library / CLI:** Walk a concrete consumer from what the caller holds at the call site through the **default unflagged call** to outputs and failures. Expose wrappers, call-site glue, redundant IDs, and unrequested compatibility branches.
   - **UI / frontend (before [design-to-code](../design-to-code/SKILL.md)):** Walk real multi-screen user flows, transitions across breakpoints/frames, data bounds (longest legal values, repeat counts, narrowest width), missing states (`empty`, `loading`, `error`, permission denial), past `.design/returns.md` constraints, and reuse of existing kit components; keep component-level layout/pixel verification inside `design-to-code`.
   - Separate contract and owner commitments from observed behaviour. If preserving it would
     rule out a simpler option, check who depends on it. Put unresolved priorities in
     `Checked Sources & Open Unknowns` with both outcomes for the same caller and a recommendation.
     Keep settled decisions closed.
   - Flag conflicts between the goal, docs and code. List explicit exclusions and proposed
     exclusions of unrelated additions in `Explicit Non-Goals`. Keep disputed boundaries open.
4. **Grill open decisions in rounds (decision tree):** Focus strictly on **blocking or decision-changing** open choices and map them as a dependency tree. In each round, ask every choice whose prerequisites are settled as numbered questions with labeled options (`a)`, `b)`, ...), each carrying one concrete recommendation and its trade-off so a brief reply (`"yes"` or `"1a, 2b"`) closes the round. Hold dependent downstream questions until prerequisites resolve. Record verbatim owner answers into `<run>/contract.md` **after every round**, keeping verified facts, owner-confirmed decisions, and unconfirmed recommendations strictly separate (never place unconfirmed proposals into `Goal & Settled Requirements`). If the owner asks to proceed with your recommendations, record those recommendations as settled choices and advance to Step 5.
   - In `Interactive` mode, confirm shared understanding on the final summary and mark `Status: ready`. If the owner cannot yet choose, keep `<run>/contract.md` at `Status: draft` and stop with: verified facts, the remaining decision and what depends on it, and the cheapest observation or prototype that could settle it so the run can resume once new evidence exists.
   - In `Delegated` mode, pause at `Status: gaps` whenever blocking questions remain and return only the numbered round; on resume, record the relayed answers verbatim and ask the next dependent round or proceed to Step 5.
5. **Finalize `<run>/contract.md`:** Ensure all six canonical sections in [workspace](../../modules/workspace/README.md#contractmd-schema) are populated and current with `Status: ready` (preserving the distinction between owner decisions, verified facts, and non-binding notes). Hand off `<run>/contract.md` path and a concise summary (naming any irreversible cross-cutting decision as an ADR candidate for the owner—without editing repository files).
