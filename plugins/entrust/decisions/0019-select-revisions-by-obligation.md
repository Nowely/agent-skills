# ADR-0019: Select revisions by obligation

- **Status:** Accepted
- **Date:** 2026-12-19
- **Scope:** rnd, retro
- **Stands at:** [Facts](../plugin/skills/rnd/SKILL.md#facts), [rounds](../plugin/skills/rnd/references/writing.md#rounds), [gate](../plugin/skills/rnd/scripts/check.mjs), [checkpoint](../plugin/skills/retro/SKILL.md#checkpoint-and-run-audit)

## Context & Motivation

A single old line can protect several outcomes. An approved refactor may replace an entire procedure.
Matching words across each physical line makes the second case expensive without proving the first.

## Decision

1. Preserve caller and owner obligations, including explicitly selected methods. Within approved scope a redundant mechanism can go after checking affected routes. This amends [ADR-0002](0002-treat-paper-findings-as-hypotheses-and-preserve-idle-lines.md) item 2. A single idle mark remains insufficient.
2. Keep the factual and audit requirements of [ADR-0007](0007-evaluate-rnd-for-reflection-fact-retention-and-neutral-parity.md). Group related references following the [review model](0010-review-skills-by-meanings-and-scripts-by-jobs.md). The script checks sources, quotes and coverage. A fresh reader checks each duty on the actual revision, including changes behind an unchanged reference. Only an attributable owner decision retires an obligation.
3. Record the selected base and evidence separately from attempted revisions. Stop dependent work for a broken check. An insensitive comparison leaves the incumbent in place.

## Rejected Alternatives

An automatic growth ceiling rewards deletions even when they lose obligations. An explicit budget is appropriate when size is itself a requirement. A new review role would repeat the dispositions reader's job.

## Evidence

A [bounded Codex pilot](../research/2026-12-19-rnd-revision-selection.md) on GPT-6.3 Astra high found an input guarantee weakened even with full mechanical coverage. Grouping reduced the number of references on one refactor. The runs do not establish better user outcomes.

## Revisit When

Recheck on a new model generation, if a new consumer reads the evidence format, or if confirmed losses escape the combined check.
