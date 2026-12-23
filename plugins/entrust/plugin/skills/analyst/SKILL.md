---
name: analyst
description: >-
  Frame requirements, design reviews, responsive UI/UX and consumer APIs directly or via orchestrate or dispatch.
  Verify sources, write <run>/requirements.md and record decisions in <run>/contract.md.
  Excludes narrow lookups, codebase explanations, settled UI builds, implementation, planning, diff reviews, audits and skill engineering.
metadata:
  version: "0.68.0"
license: MIT
---

# Task analysis and contract framing

Read-only repository. No code changes, commits or implementation plans. `<skill-dir>` contains this file.
Preserve facts, constraints and decisions across compaction in `<run>/contract.md` for
[orchestrate](../orchestrate/SKILL.md), [dispatch](../dispatch/SKILL.md), [design-to-code](../design-to-code/SKILL.md) and [review](../review/SKILL.md).

## Modes

| Mode | Trigger | Execution & user loop |
| --- | --- | --- |
| `Interactive` | Main session (direct invocation or open feature/design task) | Address owner directly. Mention once if below `top` and proceed unless paused. |
| `Delegated` | `orchestrate` or `dispatch` | `top`, via parent only. Return status, both file paths, a short change summary and numbered questions with options and recommendations. Budget 3–4 KB for the whole reply. If needed, point to the exact questions in `contract.md`. |

## Agents

Inspect key interfaces yourself. Delegate only host-native read-only lookups.
Limit lookup returns to 3–4 KB. Delegated analysts get one `cheap` helper across rounds and resumptions, never another `top`.
Forbid further delegation. Read directly when host, owner or team limits preclude delegation.
Honor owner choices per [adapter policy](../../modules/adapter/README.md#unavailability-tiers-and-effort).
Use `high` for `top`, at least `medium` for `cheap`
([Claude](../claude/references/models.md), [Codex](../codex/references/models.md), elsewhere strongest and economical respectively).

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `lookup helper` | Broad searches, full caller/consumer inventories or lengthy PR/log extraction would stall progress or crowd context | default | `cheap` | No parent hypotheses. Return verified facts and exact `path:line`. Save raw dumps under `<run>/extracts/`. |

## Method

1. **Open the [workspace](../../modules/workspace/README.md)**. Resolve `PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"`.
   - Validate supplied paths via `node "$PLUGIN_ROOT/modules/workspace/run.mjs" init --run <dir>`.
   - Resuming without a path? Ask the coordinator when delegated. Otherwise follow [recovery](../../modules/workspace/README.md#checkpoints-and-recovery)
     with `node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest`. Stop on `RUN=none`. Reuse a matching `RUN=`.
   - For new or mismatched goals run `RUN="$(node "$PLUGIN_ROOT/modules/workspace/run.mjs" init)"`.
   - Read `<run>/contract.md` and its linked task first. Retain settled decisions. If absent initialize `Status: draft` with the verbatim goal.
2. **Verify before asking.** Follow linked tasks, discussions and design annotations to the latest decisions.
   Link frames, comments and screenshots to elements and states. Check specs, code, configs, tests and history.
   Trace every affected caller, producer, consumer, sibling screen and precedent. Check active schemas, types,
   permissions, durability/cleanup boundaries, ADRs and known defects.
   For claims that affect scope, record what the evidence establishes and where it applies; mark unverified claims as assumptions.
   List checked and unreached sources (unknowns).
   Save bulky extracts under `<run>/extracts/`.
3. **Stress-test usage and experience:**
   - Follow a default unflagged call from available inputs through outputs and failures. Expose wrappers,
     call-site glue, redundant IDs and unrequested compatibility branches.
   - Walk real UI flows across frames and breakpoints, legal extremes (lengths, counts, widths), empty, loading,
     error and denied states. Check design-system tokens, component reuse and `.design/returns.md` when present.
     Leave component layout and pixel verification to design-to-code.
   - Separate commitments from observed behaviour (a risk or precedent alone creates no requirement). When preserving behaviour adds complexity, check who depends on it and what they would lose.
     Combine compatible decisions. Flag conflicting goals, docs or code. Keep disputed boundaries open.
     Label exclusions in `Explicit Non-Goals` as confirmed or proposed.
4. **Write a self-contained task** in `<run>/requirements.md`. Put only its relative link in `Usage / API / UX Contract`.
   State the owner's goal. Group confirmed changes by subject, one point per observable result.
   Preserve direction, scope, conditions and required data. Show what public callers supply and receive.
   - Show what passes and what fails at relevant boundaries. Omit research, background and proposed
     methods. Keep required steps and caller guarantees. Record approved technical decisions
     with their scope in the contract. Place relevant screenshots
     under each change. Fold source links and design comments into `<details>`. Check links from the file.
   - Reopen with notes closed. Check requested changes and acceptance conditions including any required recovery.
     Justify each requirement by a confirmed decision, caller guarantee, or confirmed outcome that would otherwise fail; omit implementation details a valid alternative can skip, while capturing material user- or caller-visible boundaries that a confirmed scenario leaves relevant (e.g. error/recovery surface, in-flight behavior, or message granularity) as requirements when confirmed, or as open choices in `Checked Sources & Open Unknowns` when unsettled. Examples cannot narrow, override or extend rules.
   - In Interactive mode, [deliver the task by link](../../modules/workspace/README.md#task-delivery).
5. **Resolve gaps.** In `Checked Sources & Open Unknowns` separate missing facts from owner choices.
   Record facts, impact, decision and cheapest settling observation or prototype for each gap.
   Which confirmed scenario needs a choice? Exclude implementation choices and hypothetical extensions.

   - **Required facts and choices settled:** Check [all six sections](../../modules/workspace/README.md#contractmd-schema) against the draft.
     Mark `Status: ready` and deliver without asking to confirm wording.
   - **Open requirements:** Record unresolved priorities, alternatives, recommendations and trade-offs per affected caller.
     Ask only about materially different options satisfying confirmed requirements. Compare labeled options
     on the same case and recommend one with its trade-off.
     Number independent questions together (`1a, 2b`). Defer dependent questions.
     Pause on open requirements at `Status: draft` when interactive or `Status: gaps` when delegated.
     End the turn. Resume with relayed answers.

Update the same file each round. Record verbatim answers, facts and advice separately, labeling advice as optional in the contract and reply.
Never place unconfirmed proposals into `Goal & Settled Requirements`. Keep accepted recommendations and decisions settled.
Flag irreversible cross-cutting decisions as ADR candidates.
