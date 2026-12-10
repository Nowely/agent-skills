# ADR-0011: Default whole-skill reviews to multi-agent and updates to single

- **Status:** Accepted
- **Date:** 2026-12-04
- **Scope:** review, orchestrate
- **Stands at:** [review SKILL.md](../plugin/skills/review/SKILL.md), [review plan.md](../plugin/skills/review/references/plan.md), [review skill.md](../plugin/skills/review/references/skill.md), [review agents.md](../plugin/skills/review/references/agents.md), [orchestrate roles.md](../plugin/skills/orchestrate/references/roles.md)

## Context & Motivation

A single reviewer conducting a cold audit over a full skill missed domain nuances uncovered when specialized direction helpers analyzed separate axes after a shared map (`20/20` blind meanings findings, `12/20` confirmed by verifier in iteration 6 `T2`). Conversely, running five full helpers (`multi` mode) on small continuation diffs made incremental updates costlier (`2.25M` tokens / `~58` min in `v3`) than re-auditing from scratch.

## Decision

1. Default whole-skill reviews with no prior baseline record to `multi` mode: build the map first, then dispatch the four direction helpers plus the meanings helper.
2. Keep ordinary code reviews and skill reviews that continue an existing baseline record (`rnd Change` follow-ups) on a **single reviewer** by default.

## Rejected Alternatives

- **Single reviewer for unbaselined whole-skill audits:** Left cross-cutting meanings and multi-direction gaps unexamined.
- **Full 5-helper `multi` fan-out for baseline continuation updates:** Exceeded the time and token budget of a full baseline audit on small incremental revisions.

## Evidence

- Iteration 6 `v3` log (`2,252,026` tokens, `~58` minutes) and blind `T2` meanings trial (`12` verified findings from `20` returned), recorded in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md) and `E245` in [ISSUES.md](../ISSUES.md).

## Revisit When

Single-pass long-context reviewers achieve comparable verified catch rates across all four review axes and semantic meanings on cold skill packages.
