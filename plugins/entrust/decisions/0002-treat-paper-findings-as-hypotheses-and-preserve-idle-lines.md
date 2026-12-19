# ADR-0002: Treat paper findings as hypotheses and preserve idle lines

- **Status:** Accepted
- **Date:** 2026-11-29
- **Scope:** rnd, review
- **Stands at:** [rnd writing.md](../plugin/skills/rnd/references/writing.md), [retro audit.md](../plugin/skills/retro/references/audit.md), [rnd research.md](../plugin/skills/rnd/references/research.md)

## Context & Motivation

Successive paper editing loops around a fresh reader (`20 -> 26 -> 19` findings, `14` of round 12's `19` on lines written by the prior pass) showed low real-session hit rates (`E186`: only `2` of `13` reached paper marks occurred in live sessions). Conversely, deleting skill lines marked `idle` in a single request risked stripping guidance needed for other routes, while waiting for three repeated live failures before fixing clear real-use defects stalled iteration unnecessarily.

## Decision

1. Treat fresh-reader and critic objections on paper as hypotheses to verify under pre-declared test criteria; run the fresh reader once rather than polishing indefinitely until zero findings remain.
2. Retain skill lines marked `idle` on a single request unless the user explicitly chooses to remove them. [ADR-0019](0019-select-revisions-by-obligation.md) updates this rule for independently verified redundancy within approved refactors.
3. Allow a single concrete real-session finding (`n=1`) to land a fix to `rnd` when the improvement is directly useful, without waiting for repeated multi-session failures.

## Rejected Alternatives

- **Iterating fresh-reader rewrites until paper findings drop to zero:** Chased paper edge cases across multiple rounds while failing to eliminate the few blockers sessions actually hit.
- **Auto-pruning `idle` lines after one request's trace:** Over-pruned instructions active only on alternate routes (`Create`, `Research`, `Retro`).
- **Requiring multiple independent sessions before fixing any clear defect:** Multiplied run cost and kept known real-use friction open unnecessarily.

## Evidence

- `rnd` dense rounds 10–13 and `rnd` skill-review records ([`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md)), plus `E186` in [ISSUES.md](../ISSUES.md).

## Revisit When

Static dry-run linters accurately predict runtime failure rates without triggering false positives across alternative skill routes.
