# ADR-0005: Match agent model tier to decision weight unless overridden

- **Status:** Accepted
- **Date:** 2026-12-04
- **Scope:** rnd, models
- **Stands at:** [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [retro SKILL.md](../plugin/skills/retro/SKILL.md)

## Context & Motivation

Placing every agent on the cheapest tier crippled quality critics (`7/21` valid catches against a `16`-bar threshold), whereas forcing every read-only check onto the strongest tier wasted scarce quota. In the `ff7fa5b` `rnd` review, generic tier defaults reversed an earlier explicit owner preference for two specific roles: privacy checking vs final evaluation.

## Decision

Default to assigning stronger models to heavier architectural or judgment decisions and cheaper models to mechanical checks, unless the owner specifies a concrete role assignment—keeping `rnd`'s evaluator on the strongest (`top`) tier (originally `Opus`-class; mapped to `Fable` on Claude's `top` tier) and `rnd`'s privacy reader on the ordinary tier. Later, [ADR-0015](0015-extract-autonomous-retro-skill.md) extracted the privacy reader into standalone `retro` (`cheap` tier) while keeping evaluators and `critic of direction` on `top`.

## Rejected Alternatives

- **Moving all roles to the cheapest tier:** Undermined quality auditing, case selection, and blind scoring fidelity.
- **Running every role on the strongest model tier:** Spent top-tier budget on mechanical scanning and formatting checks.
- **Overriding explicit owner role choices with generic weight defaults (`ff7fa5b` inversion):** Reassigned privacy reader to strongest and evaluator to ordinary against recorded owner preference (reaffirmed even after surfacing a prior ordinary-tier safeguard stop).

## Evidence

- `skill-creator` Experiment A, `rnd` dense delivery audit, and the `ff7fa5b` review Q7 record ([`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md)).

## Revisit When

Mid-tier models match top-tier judgment reliability on blind evaluation tasks or privacy scanners gain deterministic pre-filters.
