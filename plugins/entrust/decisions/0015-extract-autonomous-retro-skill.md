# ADR-0015: Extract autonomous retro skill

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** rnd, retro, models
- **Stands at:** [retro SKILL.md](../plugin/skills/retro/SKILL.md), [retro audit.md](../plugin/skills/retro/references/audit.md), [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [DESIGN.md](../DESIGN.md)

## Context & Motivation

Post-run reflection, direction critique, and session-corpus feedback were split between `rnd` (`references/reflection.md`, including an explicit `Retro` route) and an explicit-only `prepare-feedback` skill that forcibly loaded `orchestrate` just to run native readers and `prepare-feedback.mjs`. Separating mid-run zoom-out checkpoints and post-run auditing into an autonomous, agent-invocable `retro` skill lets `rnd` invoke `Checkpoint` (with `critic of direction`) and mandatory step-8 `Run` audits directly, unifies standalone `## Agents` tier tables around `claude/references/models.md` and `codex/references/models.md` (`bulk`, `cheap`, `strong`, `top`), and avoids pulling `orchestrate` machinery into retrospectives.

## Decision

1. Replace `prepare-feedback` cleanly (no alias) with an autonomous, model-invocable `retro` skill (`skills/retro/SKILL.md`, `references/audit.md`, `scripts/retro.mjs`, state root `<state>/retro/<date>-<slug>/`), excluding both `retro` and historical `prepare-feedback` loads in `SELF` corpus filtering.
2. Keep `retro` independent of `orchestrate`: declare its own `## Agents` table (`| Agent | Runs when | Start | Tier | Brief |`) mapped directly to host adapter tiers (`cheap`/`top`), run `source reader` batches (<= 6), and keep `--card <card.md>` purely optional in `retro.mjs`.
3. Gate `Corpus` multi-session host log scans on explicit user request and `"go"` confirmation, while allowing parent agents (such as `rnd`) to invoke `Checkpoint`, `Run`, and `Measure` within an approved session scope.
4. Retain mandatory step-8 reflection in `rnd` (`Create`, `Change`, `Research` -> `retro` `Run` mode) and a distinct `critic of direction` zoom-out row (`top` tier) for mid-iteration checkpoints when round regressions reach 50% or more or at a planned checkpoint.
5. Adopt the unified `## Agents` table format (`| Agent | Runs when | Start | Tier | Brief |` with `models.md` tiers `cheap`/`top`) in `rnd` and `retro`, and bind empirical conclusions and model-dependent ADR evidence to the observed models, effort, and host.

## Rejected Alternatives

- **Keeping `retro` dependent on `orchestrate`:** Unnecessarily pulls coordinator cards, draft linting, and bulk-orchestration machinery into lightweight reflection audits.
- **Keeping `prepare-feedback` as a stub alias:** Splits documentation, evals, and discovery across two skill names for zero behavioral gain (`AGENTS.md` and `README.md` parity is cleaner with one name).
- **Making `retro` purely advisory without mandatory step-8 wiring or dropping `critic of direction` to a cheap tier:** Previously documented `0` voluntary reflection starts on `Change` runs (`ADR-0003`) and quality drops from `16` to `7/21` valid catches when critics ran on the weakest tested models (`ADR-0005`).
- **Building a shared cross-skill role registry file:** Rejected in favor of a shared table convention per domain skill (`ADR-0014`).

## Evidence

- Empirical findings in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md) (`C6` cold-start `Change` trials produced `0` voluntary reflection offers; body-only prose close-out ran in only `1/19` `Change` sessions vs `18/19` for deterministic gates) and [`ADR-0005`](0005-match-agent-model-tier-to-decision-weight-unless-overridden.md) (running critics on the host's cheapest tier dropped catches to `7/21` against a `16`-bar threshold).
- Design boundaries documented in [`DESIGN.md`](../DESIGN.md) and prior constraints from [`ADR-0003`](0003-retain-structured-reflection-across-rnd-routes.md), [`ADR-0005`](0005-match-agent-model-tier-to-decision-weight-unless-overridden.md), and [`ADR-0014`](0014-reject-unneeded-brief-lint-and-duplicate-role-tables.md).

## Revisit When

- A new generation of `cheap` or `bulk` models matches `top`-tier critic reliability (`>= 16/21` valid catches on `rnd`/skill benchmarks under blind evaluation); or
- Remaining skills (`coordinate`, `review`) are migrated to the unified standalone `## Agents` table convention or an explicit cross-skill registry becomes necessary.
