# ADR-0010: Review skills by meanings and scripts by jobs

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** review, skills
- **Stands at:** [review report-data.md](../plugin/skills/review/references/report-data.md), [review skill.md](../plugin/skills/review/references/skill.md), [review page README](../plugin/skills/review/scripts/page/README.md)

## Context & Motivation

Inspecting an agent skill primarily by diff line blocks (`ff7fa5b`) obscured overlapping semantic obligations: a single prose line often carried two distinct requirements while multi-line procedures split one duty across blocks, preventing clean revision-to-revision tracking. Similarly, reviewing helper scripts line-by-line spent excessive review tokens on syntax when the owner wanted their operational contracts audited.

## Decision

Extract and present skill reviews around semantic **Meanings** (`Смыслы`) mapped to the exact skill lines that state them (showing raw lines on demand while retaining obligation status across revisions), and audit bundled skill scripts by their **jobs and exit behaviors** rather than line-by-line diff commentary.

## Rejected Alternatives

- **Grouping Markdown reviews strictly by exclusive line blocks first:** Assigned shared lines to only one obligation, leaving secondary duties invisible across edits.
- **Line-by-line code commentary on helper scripts by default:** Misaligned depth toward style details rather than behavioral contracts.

## Evidence

- Iteration 5 skill-review visual/request checks summarized in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md).

## Revisit When

Skill audits target compiled binaries or complex multi-module script runtimes where line-level security/memory analysis outweighs high-level job contracts.
