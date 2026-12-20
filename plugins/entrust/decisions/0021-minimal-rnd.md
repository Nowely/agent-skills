# ADR-0021: Keep rnd focused on outcomes

- **Status:** Accepted
- **Date:** 2026-12-19
- **Scope:** rnd, retro, review
- **Stands at:** [rnd](../plugin/skills/rnd/SKILL.md), [study reference](../plugin/skills/rnd/references/research.md), [retro](../plugin/skills/retro/SKILL.md)

## Context & Motivation

Comparing each removed line creates work on a rewrite and does not establish that the revised workflow honours a caller's contract. A fixed sequence of readers also competes with behavioural trials for the same budget.

## Decision

Use the structured workflow evaluated as RC4. In line with [ADR-0001](0001-keep-skill-instructions-dense-structured-and-trusted.md), route bounded repairs, diagnosis, skill development and controlled comparisons separately. If a clear instruction keeps failing, change the check, the handoff or the division of work. Exclude invalid observations and resolve uncertainty before scaling a comparison.

The roles have distinct inputs and triggers.

- A fresh `consumer` uses the proposed artifact with ordinary inputs before delivery. Check its decisions against confirmed requirements and a possible regression.
- At a direction checkpoint a fresh `gatekeeper` first reads only the request, confirmed decisions and agreed acceptance conditions. Collect its standard before sharing the current result, proposal and prior stops. The lead acts within approval or records evidence for disagreeing.
- A `privacy reader` checks complete outgoing material. Local scratch that stays private is excluded.

This replaces the fixed reflection sequence in [ADR-0007](0007-evaluate-rnd-for-reflection-fact-retention-and-neutral-parity.md) and the mandatory post-run audit in [ADR-0015](0015-extract-autonomous-retro-skill.md) for skill development. Preserve caller guarantees, explicit owner choices, approval boundaries and requested audits. Keep the existing format and optional comparison commands, including `--against` and `--dispositions`.

## Rejected Alternatives

- **Mandatory line reports.** They can locate deletions but cannot establish whether a recipient can still act correctly.
- **Rely on reminders alone.** The short guide left the response to repeated failures implicit.
- **One helper for every task.** A single assignment can require both a direction check and independent use of the final result.

## Evidence

The [initial pilot](../research/2026-12-19-minimal-rnd.md) supported a simpler workflow. The [follow-up with autonomous teams](../research/2026-12-20-rnd-release-candidate.md#follow-up-with-team-size-chosen-by-the-leads) showed both roles in use on both direction repeats. Both guides recovered the main handoff conditions. Cost depended on the task. The study could not isolate the effect of the critic or establish a general advantage.

## Revisit When

Revisit if independent review repeatedly misses a protected outcome that a removed check catches, or if a new model generation changes the benefit of the guide.
