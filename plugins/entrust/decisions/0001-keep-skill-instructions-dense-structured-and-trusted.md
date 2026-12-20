# ADR-0001: Keep skill instructions dense, structured, and trusted

- **Status:** Accepted
- **Date:** 2026-11-28
- **Scope:** rnd, skill-authoring
- **Stands at:** [rnd writing.md](../plugin/skills/rnd/references/writing.md), [rnd SKILL.md](../plugin/skills/rnd/SKILL.md)

## Context & Motivation

Across 47 early commits on `rnd`, layering prose caveats and reminders to fix individual paper objections doubled `SKILL.md` from `9,221` to `19,825` characters without improving empirical run outcomes. Trial sessions still skipped prose close-out exhortations (`1/19` Change runs) while reliably executing bounded structural commands such as `check.mjs` (`18/19` Change runs).

## Decision

1. Write skill instructions to be dense and scannable: every line earns its place, procedures use numbered steps, conditions sit one per bullet, routing choices use tables, and the model is trusted even at minor score variance.
2. Enforce critical session behavior through structural carriers—a narrow single-question agent, an explicit plan table row, or an executable script gate—rather than cautionary prose sentences.

## Rejected Alternatives

- **Appending a caveat sentence for every critic or judge objection:** Bloated context without changing downstream behavior (`C2` put a plan sentence under `AGENTS.md` Fan-outs and started no judges, whereas deterministic `check.mjs` ran consistently).
- **Dense narrative paragraphs or raw byte-size targets:** Buried conditional triggers inside prose and rewarded arbitrary truncation over structural clarity.

## Evidence

- `rnd` dense rewrite trials and `rnd` Research route / skill-review findings ([`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md)).
- [ADR-0021](0021-minimal-rnd.md) applies these principles to the roles and routes in `rnd` and retires the earlier fixed audit sequence.

## Revisit When

Host runtimes enforce declarative skill schemas directly at tool-call boundaries, making structural prompt tables redundant.
