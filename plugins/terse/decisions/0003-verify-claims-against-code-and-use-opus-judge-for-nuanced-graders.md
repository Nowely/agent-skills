# ADR-0003: Verify claims against code and use Opus judge for nuanced graders

- **Status:** Accepted
- **Date:** 2026-09-29
- **Scope:** terse, audit, rewrite, evals
- **Stands at:** [audit SKILL.md](../plugin/skills/audit/SKILL.md), [rewrite SKILL.md](../plugin/skills/rewrite/SKILL.md), [evals/content.md](../evals/content.md)

## Context & Motivation

A regression autopsy across early `terse` runs showed that repair rounds routinely introduced fresh contradictions when repairs skipped verification or relied solely on heuristic static gates. Simultaneously, running automated content evaluations (`pr35-field.json`) with a Sonnet judge caused graders (`list-first`, `facts-correct`, `form-matches-neighbours`, `steps-correct`) to frequently contradict blind human/Opus reading on identical outputs.

## Decision

1. Ground document critiques and repairs in direct code/source verification plus executed post-repair structural metrics (`sections.mjs`, formerly `round.mjs`, / word-count diff checks and `writing-rules.md` SHA integrity) rather than an unvalidated multi-rule static gate.
2. Require `--judge-model opus` for nuanced content evaluation cases (`pr35`) in `evals/content.md`, and flag any grader that disagrees with blind review on two or more answers as an unmeasured instrument defect.

## Rejected Alternatives

- **Building an 8-rule mechanical regex/transition gate before round freeze:** Analysis and critique showed transition formulas missed rewritten falsehoods and relied on unverified static approximations.
- **Using Sonnet as default judge for complex formatting/factuality graders:** Sonnet failed `5 of 12` saved rerun verdicts (failing answers that met criteria word for word and splitting `0/3` vs `3/3` on identical `Steps` text), whereas Opus matched expected verdicts on `12 of 12` unanimous votes.

## Evidence

- Vendor guidance audit and process autopsy ([`2026-09-28-vendor-guides.md`](../research/2026-09-28-vendor-guides.md)) showing that prose repair requires fresh-reader defect checks (`M26`, `M28`).
- `pr35` grader regrade comparison ([`2026-09-29-clarity-eval-and-critical-thinking.md`](../research/2026-09-29-clarity-eval-and-critical-thinking.md)).

## Revisit When

Mid-tier judge models demonstrate >95% agreement with blind rubric scoring on nuanced formatting and multi-fact graders without false negatives.
