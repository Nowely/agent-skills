# ADR-0019: Keep coupled work with one engineer

- **Status:** Superseded by [ADR-0020](0020-retire-coordinate-skill.md)
- **Date:** 2026-12-19
- **Scope:** orchestrate, coordinate, analyst
- **Stands at:** [DESIGN.md](../DESIGN.md), [orchestrate](../plugin/skills/orchestrate/SKILL.md), [analyst](../plugin/skills/analyst/SKILL.md)

## Context & Motivation

When a library and its caller change together, separating design from implementation
can turn a tentative idea into a constraint for both authors. The engineer who sees
both sides needs room to revise the design as the implementation reveals its costs.

## Decision

Offer two explicit choices. In `orchestrate` the primary engineer works on the core
change and delegates independent outcomes and bulky checks. In `coordinate` the
coordinator delegates implementation through a staged workflow.

Reuse [team approval](../../../decisions/0001-agree-subagent-teams-once-and-push-work-continuously.md),
the shared model tiers and the analyst's contract. Default to one fresh review of
substantial integrated changes. Reuse only the name retired by
[ADR-0018](0018-retire-orchestrate-skill.md). Its other decisions stand, including
the removal of the old runtime, foreman, implicit adapter trigger and retro dependency.

## Rejected Alternatives

- Changing `coordinate` in place would remove the staged option before users can compare them.
- An additional plan and role-specific briefs would create more copies of decisions to keep current.

## Evidence

The [earlier workflow comparison](../research/2026-12-18-pilot-package-comparison.md)
found the same application change with different explanations and test coverage.
It motivates checking whether decisions survive delegation. It did not evaluate this skill.

## Revisit When

Reconsider keeping both options after comparable tasks show whether direct ownership
preserves user decisions and permanent coverage with fewer corrective handoffs.
