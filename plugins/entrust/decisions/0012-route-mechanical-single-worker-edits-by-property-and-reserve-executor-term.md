# ADR-0012: Route mechanical single-worker edits by property and reserve executor term

- **Status:** Superseded by [ADR-0018](0018-retire-orchestrate-skill.md)
- **Date:** 2026-12-03
- **Scope:** orchestrate
- **Stands at:** no rule (retired with `orchestrate`; see [ADR-0018](0018-retire-orchestrate-skill.md))

## Context & Motivation

When simplifying `orchestrate` for trivial low-risk changes, defining the single-worker fast path by "any single writable field" allowed multi-paragraph article prose to bypass verification, while enumerating field names (`title`, `label`, `tag`) left out other safe metadata edits without explaining why they qualified. Simultaneously, overloaded terminology calling any non-coordinator agent an `"executor"` blurred the boundary that keeps strong critic models off shell execution loops.

## Decision

1. Define `orchestrate`'s single-worker mechanical-edit fast path strictly by safety properties (bounded, mechanical, non-content/design change) rather than a mutable field-name list or blanket single-field heuristic.
2. Reserve the term `"executor"` in `orchestrate` specs exclusively for the ordinary worker model tier, distinct from coordinators, relays, and top-tier critics.

## Rejected Alternatives

- **"Any single writable field":** Exposed prose/body fields to unverified edits without independent review.
- **Static field allowlists (`title`, `label`, `tag`):** Hid the safety rationale and failed to generalize to equivalent metadata fields.
- **Using `"executor"` for every subagent:** Confused model-tier separation during coordinator planning.

## Evidence

- Coordinator efficiency decisions (`2026-12-03-coordinator-efficiency`) and field-workflow evaluations summarized in [`2026-12-03-coordinator-efficiency.md`](../research/2026-12-03-coordinator-efficiency.md) and [`2026-12-01-workflow-interventions-null-results.md`](../research/2026-12-01-workflow-interventions-null-results.md).

## Revisit When

Role schemas separate execution permissions and model tiers orthogonally in host-enforced manifests.
