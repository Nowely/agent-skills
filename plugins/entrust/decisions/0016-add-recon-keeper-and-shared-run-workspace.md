# ADR-0016: Add recon, keeper, and shared plugin-root run workspace

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** recon, keeper, coordinate, run-workspace
- **Stands at:** [DESIGN.md](../DESIGN.md), [run.md](../plugin/references/run.md), [recon SKILL.md](../plugin/skills/recon/SKILL.md), [keeper SKILL.md](../plugin/skills/keeper/SKILL.md), [coordinate SKILL.md](../plugin/skills/coordinate/SKILL.md)

## Context & Motivation

Shared temporary run directory management lived inside `skills/orchestrate/scripts/temp-dir.mjs` (a skill queued for replacement by `coordinate`), forcing active skills (`cleanup`, `retro`, `codex`, `claude`, `opencode`, `swarm`) to import across a retiring skill boundary while `coordinate`, `rnd`, `review`, and `design-to-code` improvised or omitted run paths. Meanwhile, `coordinate`'s cheap `scout` handled only narrow codebase lookups, leaving ambiguous tasks without structured API consumer ergonomics tracing, responsive UI/UX flow exploration, or durable requirement grilling—and standalone sessions outside `coordinate` lacked a dedicated checkpoint/recovery skill.

## Decision

1. Promote shared run-workspace management to the plugin root (`plugin/scripts/run.mjs` + `plugin/references/run.md`, decoupled from `orchestrate` with a thin compatibility forwarder at `skills/orchestrate/scripts/temp-dir.mjs`), adding `init`, `latest`, and `list` commands and a standardized `<run>/` file layout (`contract.md`, `state.md`, `plan.md`/`card.md`, `review.json`, `answers.md`, `scorecard.md`). Keep a symmetric zero-dependency `scripts/run.mjs` in `terse` supporting `--root <entrust-run>` nesting without cross-plugin runtime coupling.
2. Add model-invocable `entrust:recon` (`top` tier by default, with optional `cheap` lookup helpers) supporting both `Interactive` (main session) and `Delegated` (`coordinate` Step 1 subagent) modes to stress-test consumer APIs and adaptive UI/UX flows, run decision-tree grilling, and flush settled decisions into `<run>/contract.md` after every round so `coordinate`, `design-to-code`, `verifier`, and `review` share one grounded contract.
3. Add model-invocable, zero-subagent `entrust:keeper` for standalone checkpoints (`state.md` and `contract.md` when missing), cross-session handoffs, and compaction recovery without loading `coordinate`, while keeping direct active skill links pointed at `scripts/run.mjs` / `references/run.md` to avoid extra skill-invocation hops.

## Rejected Alternatives

- **Wrapping `run.mjs` directory management in an obligatory `keeper` invocation for every skill:** Adds an extra tool/skill hop, listing noise, and compaction-budget overhead inside automated workflows (`coordinate`, `review`, `rnd`) where direct CLI scripts are faster and strictly deterministic.
- **Keeping `temp-dir.mjs` owned inside retiring `skills/orchestrate/` under Pareto:** Violates clean modular boundaries ([root ADR-0005](../../../decisions/0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md)) and blocks future deletion of `orchestrate`.
- **Expanding cheap `scout` or explicit-only `advisor` into requirements discovery:** Cheap models miss consumer ergonomics and cross-screen UX design bugs; explicit-only invocation prevents `coordinate` from invoking the role automatically on open tasks.

## Evidence

- [incidents.md](../plugin/skills/claude/references/incidents.md#explicit-only-skills) shows explicit-only skills fail to load when not named by the user, confirming model-invocable configuration for coordinator-dispatched `recon` and `keeper`.
- `skills/orchestrate/scripts/temp-dir.mjs` was directly imported/executed from `22` files across adapters, `cleanup`, `retro`, `swarm`, and eval suites prior to extraction.

## Revisit When

Host runtimes provide native cross-skill persistent task workspaces or remove per-skill invocation/compaction overhead, or when `orchestrate` is retired and its forwarder stub can be deleted.
