# ADR-0005: Prefer Pareto guardrails over exhaustive enforcement

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** repo, ci, processes
- **Stands at:** [AGENTS.md](../AGENTS.md#repository-rules)

## Context & Motivation

Every audit can uncover another theoretical loophole in process rules or documentation parity. Trying to close every possible failure mode with exhaustive CI regex gates, rigid branch lock-downs, and speculative assertions creates maintenance drag, false positives, and brittle tooling without making compliance truly 100% airtight.

## Decision

Target roughly 80% Pareto guardrail coverage: keep cheap, high-leverage automated checks for recurring or high-blast-radius invariants (release notes format, manifest/README/invocation parity, flat research and ADR schemas, and skill structural caps), and rely on concise documentation plus peer/human review for long-tail edge cases. Promote an unguarded edge case into an automated check only after it actually occurs repeatedly (`>= 2` incidents) or breaks a release or plugin installation.

This 80/20 Pareto rule applies strictly to automated guardrails, linters, and CI gates — never as an excuse for architectural shortcuts, misplaced shared modules, or accumulating technical debt when clean refactoring is fast.

## Rejected Alternatives

- **Exhaustive 100%-fortress enforcement:** Adding PR-body CI linters, repository ruleset lock-downs, and speculative script checks for zero-occurrence edge cases raises ceremony and maintenance cost for diminishing returns.
- **Prose-only rules with no automated checks:** Leaves recurring metadata drift, broken links, and raw dumps unguarded across future AI sessions.

## Evidence

- A fresh read-only repository audit on `main` (`ba0243b`, 2026-12-10) verified that existing offline suites (`scripts/hygiene.test.mjs`, `scripts/knowledge.test.mjs`, `scripts/skills.test.mjs`, `scripts/release.test.mjs`) already maintained zero broken same-file anchors, zero ADR status mismatches, zero `DESIGN.md` skill-map gaps, and zero manifest/version mismatches; proposed extra CI and script gates targeted zero active defects.
- Immediately after recording the initial version, an agent misapplied the Pareto rule to propose keeping shared workspace utilities inside a retiring skill directory rather than extracting them out of the retiring skill, confirming the architecture boundary must be explicit.

## Revisit When

A specific unguarded failure mode recurs in practice (`>= 2` incidents) or breaks a release or plugin installation — promote only that concrete failure mode into a cheap automated check.
