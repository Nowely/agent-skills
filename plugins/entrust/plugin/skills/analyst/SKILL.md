---
name: analyst
description: >-
  Analyze and clarify ambiguous or cross-cutting tasks before planning or coding: gather verified codebase facts, trace real
  consumer API ergonomics or responsive UI/UX flows and missing states, run round-by-round decision-tree interviews, and
  persist a grounded contract.md in the shared run workspace. Works standalone or as a delegated top-tier role under
  coordinate. Not for narrow mechanical lookups (scout), writing code or implementation plans, reviewing diffs (review),
  post-run audits (retro), saving checkpoints (keeper), or researching agent skills (rnd).
metadata:
  version: "0.59.0"
license: MIT
---

# Task analysis and contract framing

Strictly read-only on the repository: change no project code, commit nothing, and write no implementation plan. `<skill-dir>`
is the directory this `SKILL.md` was opened from. Opens or reuses `<run>` per [run.md](../keeper/references/run.md) and writes
`<run>/contract.md` incrementally so verified facts, usage constraints, and owner decisions survive compaction and feed
[coordinate](../coordinate/SKILL.md), [design-to-code](../design-to-code/SKILL.md), and [review](../review/SKILL.md).

## Modes

| Mode | Trigger | Execution & user loop |
| --- | --- | --- |
| `Interactive` | Main session invoked directly (`/entrust:analyst`, `$entrust:analyst`, or ambiguous feature/design request) | Recommend switching to a `top` model if running on a lighter one. Inspect key interfaces yourself, delegate wide lookups (`lookup helper`), interview the owner in rounds, and update `<run>/contract.md` after every round until `Status: ready`. |
| `Delegated` | Subagent spawned by a coordinator (`coordinate` Step 1) | Runs on `top` with no direct user chat channel. Spawn `cheap` `lookup helper` subagents only where the host grants a subagent tool (never spawn another `top`); read directly when no subagent tool is present. Write `<run>/contract.md`, pause at `Status: gaps` returning `<= 3–4 KB` (`Status`, `<run>/contract.md` path, and numbered owner questions with labeled options and recommendations) so the coordinator relays answers back to this thread, and once no open questions remain finalize `Status: ready` returning Step 5's summary. |

## Agents

Use host-native read-only delegation only when wide scanning would bloat context or stall progress (`default` starts only when `Runs when` holds).

- Map `Tier` via [Claude](../claude/references/models.md) or [Codex](../codex/references/models.md) (on other hosts, `top` = strongest reasoning model and `cheap` = fast low-cost model); pass at least `medium` reasoning effort (`never` let subagents default silently to `low`), and honor an explicit user model choice.
- Never let a delegated `analyst` agent spawn another `top`-tier agent.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `lookup helper` | Wide multi-module search, full caller/consumer census across large trees, or lengthy PR/log extraction (`Delegated`: only if host allows subagent spawning) | default | `cheap` | Read-only fact gathering without parent hypotheses; save raw dumps to `<run>/extracts/` and return `<= 3–4 KB` verified facts + exact `path:line` |

## Method

1. **Open or reuse `<run>`:** If resuming a direct session without `--run`, check `node "<skill-dir>/../keeper/scripts/run.mjs" latest` first and pass `--run <dir>` when an active run for this task exists; otherwise run `RUN="$(node "<skill-dir>/../keeper/scripts/run.mjs" init)"` (pass `--run <dir>` when a parent supplies `<run>`). If `<run>/contract.md` already exists, read it first and carry settled decisions forward instead of re-asking them; otherwise initialize `<run>/contract.md` at `Status: draft` with the verbatim user goal.
2. **Gather facts before asking:** Never ask the user what code, configs, tests, git history, or accessible specs can establish. Trace and record:
   - **Callers, consumers, and sibling modes:** Every relevant call site, producer of inputs, consumer of outputs, sibling UI screen/variant, and closest code precedent.
   - **Contracts and constraints:** Active schemas, types, design-system tokens/components, permissions, durability/cleanup boundaries, and governing ADRs or open defect entries.
   - Save bulky extracts under `<run>/extracts/` and explicitly list checked sources plus unavailable/unreached items (`unknown`).
3. **Stress-test usage and experience:**
   - **API / library / CLI:** Walk a concrete consumer from what the caller holds at the call site through the **default unflagged call** to outputs and failures. Expose wrappers, call-site glue, redundant IDs, and unrequested compatibility branches.
   - **UI / frontend (before [design-to-code](../design-to-code/SKILL.md)):** Walk real user flows across connected screens, transitions across breakpoints/frames, data bounds (longest legal values, repeat counts, narrowest width), missing states (`empty`, `loading`, `error`, permission denial), and reuse of existing kit components.
   - **Anti-slop check:** Flag contradictions (goal vs contract, docs vs code), and list tempting unrequested additions as explicit `Non-Goals`.
4. **Grill open decisions in rounds (decision tree):** Map remaining open choices as a dependency tree. In each round, ask every decision whose prerequisites are settled as numbered questions with labeled options (`a)`, `b)`, ...), each carrying one concrete recommendation and its trade-off so a brief reply (`"yes"` or `"1a, 2b"`) closes the round. Hold dependent downstream questions until prerequisites resolve. Record verbatim owner answers into `<run>/contract.md` **after every round** until no open questions remain.
   - In `Interactive` mode, confirm shared understanding on the final summary and mark `Status: ready`.
   - In `Delegated` mode, pause at `Status: gaps` whenever questions remain and return only the numbered round; on resume, record the relayed answers verbatim and ask the next dependent round or proceed to Step 5.
5. **Finalize `<run>/contract.md`:** Ensure all six sections are populated and current (`Status & Run`, `Goal & Settled Requirements`, `Usage / API / UX Contract`, `Verified Facts & Precedents`, `Explicit Non-Goals`, `Checked Sources & Open Unknowns`) with `Status: ready`. Hand off `<run>/contract.md` path and a concise summary (naming any irreversible cross-cutting decision as an ADR candidate for the owner—without editing repository files).
