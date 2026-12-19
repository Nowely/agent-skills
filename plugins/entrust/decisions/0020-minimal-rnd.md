# ADR-0020: Keep rnd focused on outcomes

- **Status:** Accepted
- **Date:** 2026-12-19
- **Scope:** rnd, retro, review
- **Stands at:** [rnd](../plugin/skills/rnd/SKILL.md), [study reference](../plugin/skills/rnd/references/research.md), [retro](../plugin/skills/retro/SKILL.md)

## Context & Motivation

Comparing each removed line creates work on a rewrite and does not establish that the revised workflow honours a caller's contract. A fixed sequence of readers also competes with behavioural trials for the same budget.

## Decision

Use an outcome, a comparison and an independent check of the delivered result. The host and the owner agree on resources. Keep the existing format and comparison commands available. Running the latter and preparing line dispositions are no longer part of the development workflow.

This replaces the fixed reflection sequence of [ADR-0007](0007-evaluate-rnd-for-reflection-fact-retention-and-neutral-parity.md) and the mandatory post-run audit and role table for skill development in [ADR-0015](0015-extract-autonomous-retro-skill.md). Explicitly requested audits, approval boundaries, privacy checks and protected caller behaviour remain in force. Existing review and retrospective consumers still have linked references.

## Rejected Alternatives

Mandatory line reports catch deletions but cannot establish intent. Automatically skipping independent assessment also loses a chance to discover weakened obligations.

## Evidence

The [Codex pilot](../research/2026-12-19-minimal-rnd.md) compared GPT-6.3 Astra high with and without development guides. Ordinary execution solved the same application cases. The smaller guide used fewer output tokens than the published workflow in this sample. Its use remains experimental.

## Revisit When

Revisit if independent review repeatedly misses a protected outcome that a removed check catches, or if a new model generation changes the benefit of the guide.
