# ADR-0019: Compare independent designs before approval

- **Status:** Accepted
- **Date:** 2026-12-16
- **Scope:** coordinate, analyst handoff, workspace
- **Stands at:** [Plan](../plugin/skills/coordinate/SKILL.md#2-plan-conditional-architect), [Design comparison](../plugin/skills/coordinate/references/briefs.md#design-comparison)

## Context & Motivation

A proposed implementation can turn an unverified assumption into a requirement. A second design
produced alongside the worker arrives after the owner has already considered the plan.

## Decision

For material design choices in `coordinate`, use one independent architect before the first recommendation.
This combines the earlier design sketch and pre-code critique. Keep requirements with the analyst and
the decision with the coordinator.

Compare independent diagnoses before either participant designs a solution. Check a consequential
shared assumption even when both agree. Reframe the problem if the evidence warrants it. This costs
one extra exchange with the same architect. Share only verified findings and open questions at that
point so each participant can still design independently. Compare proposals before approval. Carry
the grounds for the choice and a check that could disprove it into fresh review of the implementation.

The coordinator keeps the analyst’s alternatives and weighs them alongside the independent designs.
Before dropping a viable alternative with materially different outcomes, check what settles the
priority. Record its source in the plan or bring the open choice to the owner with a recommendation.
The coordinator decides between equivalent technical options within scope.

## Rejected Alternatives

- A second design during implementation saves planning time but cannot inform the first recommendation.
- Separate architect and pre-code critic roles add a handoff without giving either responsibility for
  answering the other’s objections.
- Requiring three proposals even when only one meets the contract rewards cosmetic differences.

## Evidence

The [earlier study](../research/2026-12-16-engineering-judgment.md#does-the-handoff-change) on Astra at
high effort in Codex found that more requests for criticism did not reliably improve the trade-off
explained before assignment. It did not test this workflow. The decision concerns when to compare designs.
The effect on quality and cost still needs a controlled comparison.

## Revisit When

Narrow or remove the extra pass if fresh tasks show no improvement in the first recommendation, if
routine work incurs avoidable review or if accepted checks disappear during implementation. Reassess
before transferring any measured effect to a new model generation.
