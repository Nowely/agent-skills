# ADR-0016: Add analyst, keeper, and keeper-owned run workspace

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** analyst, keeper, coordinate, run-workspace
- **Stands at:** [DESIGN.md](../DESIGN.md), [run.md](../plugin/skills/keeper/references/run.md), [analyst SKILL.md](../plugin/skills/analyst/SKILL.md), [keeper SKILL.md](../plugin/skills/keeper/SKILL.md), [coordinate SKILL.md](../plugin/skills/coordinate/SKILL.md)

## Context & Motivation

Shared temporary run directory management lived inside `skills/orchestrate/scripts/temp-dir.mjs` (a skill queued for replacement by `coordinate`), forcing active skills (`cleanup`, `retro`, `codex`, `claude`, `opencode`, `swarm`) to import across a retiring skill boundary while `coordinate`, `rnd`, `review`, and `design-to-code` improvised or omitted run paths. Meanwhile, `coordinate`'s cheap `scout` handled only narrow codebase lookups, leaving ambiguous tasks without structured API consumer ergonomics tracing, responsive UI/UX flow exploration, or durable requirement grilling—and standalone sessions outside `coordinate` lacked a dedicated checkpoint/recovery skill.

## Decision

1. Make `entrust:keeper` the single owner of `entrust`'s shared run-workspace layer (`skills/keeper/scripts/run.mjs` + `skills/keeper/references/run.md`, decoupled from retiring `orchestrate` with a thin compatibility forwarder at `skills/orchestrate/scripts/temp-dir.mjs`), adding `init`, `latest`, and `list` commands and a standardized `<run>/` file layout (`contract.md`, `state.md`, `plan.md`/`card.md`, `review.json`, `answers.md`, `scorecard.md`). Keep a compact standalone `scripts/run.mjs` in `terse` supporting `--root <entrust-run>` nesting while `terse` remains a separate plugin.
2. Add model-invocable `entrust:analyst` (`top` tier by default, with optional `cheap` lookup helpers) supporting both `Interactive` (main session) and `Delegated` (`coordinate` Step 1 `offer` subagent, confirmed with the owner unless already authorized) modes to stress-test consumer APIs and adaptive UI/UX flows, run decision-tree grilling, and flush settled decisions into `<run>/contract.md` after every round so `coordinate`, `design-to-code`, `verifier`, and `review` share one grounded contract.
3. Add model-invocable, zero-subagent `entrust:keeper` for standalone checkpoints (`state.md` and `contract.md` when missing), cross-session handoffs, and compaction recovery without loading `coordinate`, while keeping direct sibling skill calls pointed at `keeper`'s `scripts/run.mjs` / `references/run.md` to avoid extra skill-invocation hops.

## Rejected Alternatives

- **Sharing one external `keeper` skill across `entrust` and `terse` via symlinks, `source: "./"`, or a 3rd `keeper@nowely` plugin:** Host manifests forbid `..` path escapes and remote skill URLs inside `plugin.json`; Codex drops symlinks when caching plugins and lacks cross-plugin `dependencies` installation; and `source: "./"` leaks full repo contents into both caches without filtering in Codex. Keeping `keeper` inside primary plugin `entrust` preserves single-command installs on both hosts and avoids duplicate `/entrust:keeper` and `/terse:keeper` entries.
- **Wrapping `run.mjs` directory management in an obligatory `keeper` invocation for every skill:** Adds an extra tool/skill hop, listing noise, and compaction-budget overhead inside automated workflows (`coordinate`, `review`, `rnd`) where direct CLI calls to `keeper`'s script are faster and strictly deterministic.
- **Keeping `temp-dir.mjs` owned inside retiring `skills/orchestrate/` under Pareto:** Violates clean modular boundaries ([root ADR-0005](../../../decisions/0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md)) and blocks future deletion of `orchestrate`.
- **Expanding cheap `scout` or explicit-only `advisor` into requirements discovery:** Under the working hypothesis that cheap tiers miss subtle consumer ergonomics and cross-screen UX edge cases, decision weight favors defaulting `analyst` to `top`; explicit-only invocation prevents `coordinate` from loading or dispatching the role once the user confirms.

## Evidence

- [incidents.md](../plugin/skills/claude/references/incidents.md#explicit-only-skills) shows explicit-only skills fail to load when not named by the user, confirming model-invocable configuration for coordinator-dispatched `analyst` and `keeper`.
- `skills/orchestrate/scripts/temp-dir.mjs` was directly imported/executed from `22` files across adapters, `cleanup`, `retro`, `swarm`, and eval suites prior to extraction.
- Defaulting `analyst` to `top` is an unmeasured design hypothesis (no paired live model/effort/host trial run yet).

## Revisit When

When newer `cheap`/`strong` model generations demonstrate equivalent API ergonomics and cross-screen UX defect discovery against `top` in paired live trials, when `terse` is merged into `entrust` (letting `terse` skills call `keeper` directly and removing `plugins/terse/plugin/scripts/run.mjs`), when host plugins support cross-plugin dependencies across both Claude Code and Codex, or when `orchestrate` is retired and its forwarder stub can be deleted.
