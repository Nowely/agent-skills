# ADR-0014: Reject unneeded brief lint and duplicate role tables

- **Status:** Superseded by [ADR-0018](0018-retire-orchestrate-skill.md)
- **Date:** 2026-12-04
- **Scope:** orchestrate, adapters
- **Stands at:** no rule (retired with `orchestrate`; see [ADR-0018](0018-retire-orchestrate-skill.md))

## Context & Motivation

During the coordinator-efficiency sprint, three helper additions were proposed before clear demand existed: a standalone `check-brief.mjs` linter, a `--phase` mode in draft linting, and adding a duplicate role-to-tier mapping column inside host model adapter reference pages. Outside architecture critique noted each duplicated existing checks or ownership boundaries without an active consumer.

## Decision

Do not build or ship `check-brief.mjs`, `lint-draft --phase`, or a redundant role-to-tier column in adapter model pages. Keep single ownership of the role-to-tier map in `orchestrate` and rely on existing external prompt checks and page tests.

## Rejected Alternatives

- **`check-brief.mjs`:** No canonical brief schema exists to validate, and existing external-agent prompt verification already checks required fields (`TASK`/`CHECK`/`RETURN`).
- **`lint-draft --phase`:** Had zero active callers, while allowed display names were already pinned by automated page tests.
- **Role-to-tier column on `models.md` pages:** Duplicated `orchestrate`'s tier map across multiple adapter docs that could silently drift out of sync.

## Evidence

- Coordinator efficiency decisions and architecture critique summarized in [`2026-12-03-coordinator-efficiency.md`](../research/2026-12-03-coordinator-efficiency.md).

## Revisit When

- Standardized structured brief schemas emerge with failure modes existing prompt checks miss (`check-brief.mjs`);
- A workflow consumer needs phase-scoped draft linting beyond page test invariants (`--phase`);
- An adapter page read independently of `orchestrate` is observed selecting wrong tiers for lack of an inline role column.
