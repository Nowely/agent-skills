# ADR-0002: Distill prose rules by context and drop unproven label check

- **Status:** Accepted
- **Date:** 2026-09-29
- **Scope:** terse, clarity, rules
- **Stands at:** [clarity SKILL.md](../plugin/skills/clarity/SKILL.md), [rules.md](../plugin/references/rules.md), [genre notes](../plugin/references/genres/)

## Context & Motivation

Treating writing guidelines as rigid mandatory rules caused writers to strip valuable product context (demos, one-line pitches, problem statements) when rules lacked context boundaries (`2026-09-26` light trial). Additionally, when investigating five fixes to `clarity` after a field report (PR #35), one proposed fix—an explicit check verifying whether every list item matches its group heading label—failed to reliably eliminate misplaced items across multiple evaluation arms.

## Decision

1. Anchor everyday guidance (`clarity`, `rules.md`, and genre notes) in empirical writing-feedback principles framed around reader context, explicit ask-back for ambiguous tasks (`Question 2`), and provenance-tagged examples—never blind rule compliance.
2. Remove the unproven heading/label-fit check from `clarity` (PR #39) while keeping the evaluation fixture for future diagnostic reference.

## Rejected Alternatives

- **Retaining mandatory rigid rule checklists across all genres:** Harmed real technical READMEs (`M30`, `M33`) by cutting opening problem lines or concrete installation routes to appease generic bans.
- **Keeping Fix 5 (`label-fit` check) in `clarity` despite null results:** Both wording variants failed to consistently exclude misplaced list entries (3/3 and 2/3 misses or non-replicating leads against blind reader checks).

## Evidence

- Writing-feedback corpus study ([`2026-09-26-writing-feedback-study.md`](../research/2026-09-26-writing-feedback-study.md)): 144 sessions / 323 feedback episodes distilled into 29 principles (`78/78` clean trigger selection).
- Clarity field evaluation ([`2026-09-29-clarity-eval-and-critical-thinking.md`](../research/2026-09-29-clarity-eval-and-critical-thinking.md)): Fix 1 replicated (`3/3` and `2/3` vs `1/3` and `0/3`), whereas Fix 5 showed no reliable gain.

## Revisit When

A redesigned semantic list-grouping check demonstrates consistent causal improvement over baseline across replicated evaluation runs.
