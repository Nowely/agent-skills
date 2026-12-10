# ADR-0003: Retain structured reflection across rnd routes

- **Status:** Superseded by [ADR-0015](0015-extract-autonomous-retro-skill.md)
- **Date:** 2026-11-29
- **Scope:** rnd, reflection
- **Stands at:** [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [retro SKILL.md](../plugin/skills/retro/SKILL.md), [retro audit.md](../plugin/skills/retro/references/audit.md)

## Context & Motivation

Early attempts to compress `rnd` either stripped reflection down to a bare scorecard or skipped running the post-change auditor on `Change` routes unless sessions were marked. Cold-start `Change` trials never self-initiated reflection (`C6`: `0` offers even with an advisory note), repeatedly forcing the owner to request reflection manually, while merging `critic of direction` into `evidence`/`from zero` muddied which limits bound which lens.

## Decision

1. Keep reflection's core components (`17 of 20` original parts: sealed answers, auditor, lenses, scorecard, and retro) inside `rnd`, omitting redundant answer-leaking steps and duplicated tables.
2. Run the post-work auditor on every `Change` route as well as every `Create` route by default.
3. Keep `critic of direction` as its own distinct lens row in `reflection.md`, preserving `evidence` and `from zero` in its activation condition.

## Rejected Alternatives

- **Retiring reflection or reducing it to scorecard output alone:** Lost grounded verification of unexecuted claims and conflicted with the owner's primary value for `rnd`.
- **Running the `Change` auditor only on demand or via an extra user question:** Failed cold-start discovery (`0` voluntary reflections) or added an unwanted user turnaround tax.
- **Bundling `critic of direction` inside `evidence`/`from zero` as one merged lens:** Left trigger ownership ambiguous and caused fresh readers to mark lens conditions `partial`.

## Evidence

- `rnd` dense reflection audit, cold-start `Change` trials, and real-use lens evaluations ([`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md)).

## Revisit When

Post-session evaluation telemetry automatically produces verified retrospectives without requiring a dedicated in-workflow auditor step.
