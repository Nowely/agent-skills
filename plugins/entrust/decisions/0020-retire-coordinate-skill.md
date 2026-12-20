# ADR-0020: Retire coordinate and consolidate on orchestrate

- **Status:** Accepted
- **Date:** 2026-12-20
- **Scope:** orchestrate, coordinate, analyst
- **Stands at:** [DESIGN.md](../DESIGN.md), [orchestrate](../plugin/skills/orchestrate/SKILL.md), [analyst](../plugin/skills/analyst/SKILL.md)

## Context & Motivation

[ADR-0019](0019-keep-coupled-work-with-one-engineer.md) introduced `orchestrate` alongside `coordinate` so users could compare direct ownership against staged delegation. Real Codex/Astra production sessions showed that staged `coordinate` execution hurt delivery on coupled work by splitting design from implementation, inflating coordinator context, and hardening tentative briefs into constraints. Meanwhile `orchestrate` and `analyst` landed on `main` with focused follow-up checks. Keeping both coordination entry points splits user choice and duplicates documentation and test maintenance around a retired workflow.

## Decision

1. **Remove `skills/coordinate/` completely** (`SKILL.md`, `references/briefs.md`, `agents/openai.yaml`), making `orchestrate` the single primary coordination skill.
2. **Do not copy legacy `coordinate` prose guards into `orchestrate/SKILL.md`.** Leave `orchestrate` concise and add new rules only for recurring observed problems caused by delegation.
3. **Repoint active references and evals without shims:** update `AGENTS.md`, root ADRs, `DESIGN.md`, `plugin/README.md`, `modules/workspace/README.md`, skill cross-links (`analyst`, `claude`, `codex`, `opencode`, `review`), and replace `evals/coordinate.test.mjs` with `evals/orchestrate.test.mjs`. Keep `plan.md` in `modules/workspace/run.mjs` `KNOWN_ARTIFACTS` for existing workspace and `retro` fixtures; remove the `coordinate`-only `architect.md` row from `modules/workspace/README.md`.
4. **Supersede [ADR-0019](0019-keep-coupled-work-with-one-engineer.md)** with this decision.

## Rejected Alternatives

- **Keeping `coordinate` until a long side-by-side owner pilot completes:** The owner already found `coordinate` harmful on real production tasks; continuing to advertise and maintain it adds dead surface area and friction for every subsequent change touching `analyst` or shared routing.
- **Transplanting `coordinate` checklists, brief templates, or parallel-writer prose into `orchestrate/SKILL.md`:** Recreates the heavy multi-page workflow that undermined `orchestrate`'s direct-first design.

## Evidence

- Production transcript analysis ([`2026-12-19-astra-coordinate-transcripts.md`](../research/2026-12-19-astra-coordinate-transcripts.md)) documenting ownership splits, brief lock-in, and overhead under `coordinate` 0.62.0 on Codex/Astra.
- Orchestration experiments ([`2026-12-20-orchestration-and-engineering-judgment.md`](../research/2026-12-20-orchestration-and-engineering-judgment.md)) and transition-check follow-up ([`2026-12-20-orchestrate-transition-checks.md`](../research/2026-12-20-orchestrate-transition-checks.md)) confirming `orchestrate` and rejecting speculative prose guards.
- Analyst completion follow-up ([`2026-12-20-analyst-completion.md`](../research/2026-12-20-analyst-completion.md)) tightening delegated relay and settled-task completion on `main`.

## Revisit When

Live `orchestrate` sessions demonstrate recurring delegation failures (such as parallel-writer collisions, dropped decisions across compaction, or missed reviews) that require an explicit structural safeguard or separate staged workflow.
