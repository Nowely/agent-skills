# ADR-0023: Keep delegated implementation opt-in

- **Status:** Accepted
- **Date:** 2026-12-21
- **Scope:** dispatch, orchestrate, analyst
- **Stands at:** [dispatch](../plugin/skills/dispatch/SKILL.md), [orchestrate](../plugin/skills/orchestrate/SKILL.md), [shared handoff](../plugin/modules/workspace/README.md#task-delivery)

## Context & Motivation

On long tasks, the owner may want space for decisions in the main conversation while another engineer reads code, runs checks and iterates. Delegation can increase total work. The deciding question is whether it preserves the quality of the integrated outcome while keeping the main session useful.

## Decision

Keep `orchestrate` for direct ownership by the primary engineer. Offer `dispatch` only by explicit invocation. A dispatcher owns the conversation and the integrated outcome. One engineer owns each coupled change through revisions. Both modes use the same approval, routing and [analyst handoff](0022-keep-one-authored-task-description.md). The reviewer checks substantial changes against the original request and the evidence. The dispatcher investigates gaps and conflicts.

This narrows the single-entry-point choice in [ADR-0020](0020-retire-coordinate-skill.md). Its retirement of `coordinate` and the decision against mandatory stages and separate design handoffs stand.

## Rejected Alternatives

- Switching automatically by task size can override a deliberate choice of working mode.
- Requiring separate architects and implementers makes a provisional design harder to revise when the code contradicts it.
- Repeating every investigation in the lead context gives up the reason to delegate it.

## Evidence

[The first comparisons](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7907305322) reduced peak lead input by different amounts. Both modes met the tested acceptance conditions. A dispatcher that reread all the worker's evidence gained little on one task. The [follow-up comparisons](../research/2026-12-21-delegation-and-pending-states.md) show how earlier assignment changed the lead peak, team cost and duplicate work. In [three pairs with native reviewers](../research/2026-12-21-self-review-and-delegation.md#native-delegation-on-three-archived-tasks), dispatch reduced peak lead input at a higher team cost. The comparisons do not establish general quality parity or fewer owner corrections.

## Revisit When

Reconsider the separate mode if actual handoffs repeatedly lose decisions, the lead must repeat the work to accept it, or ordinary orchestration provides the same context relief at a lower cost.
