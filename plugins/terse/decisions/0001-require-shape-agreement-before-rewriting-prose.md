# ADR-0001: Require shape agreement before rewriting prose

- **Status:** Accepted
- **Date:** 2026-09-26
- **Scope:** terse, rethink, rewrite
- **Stands at:** [rethink SKILL.md](../plugin/skills/rethink/SKILL.md), [rewrite SKILL.md](../plugin/skills/rewrite/SKILL.md), [plugin README](../plugin/README.md)

## Context & Motivation

Early `terse` rewrites polished sentence wording on documents whose macro structure, section order, and audience fit were misaligned, causing the owner to reject whole drafts (`2026-09-11` and `2026-09-23` trials). Multiple design proposals tried adding an extra fourth skill (`triage`), complex effect-tuple handovers, or automated "no change" exit gates before reaching agreement on what the document should contain.

## Decision

Require explicit user agreement on the document's **shape** (target reader, purpose, section list, and what each section delivers) through `rethink` (or an existing `audit` report confirming the structure holds) before `rewrite` drafts full prose. Keep the skill lineup to four focused skills (`audit`, `rethink`, `rewrite`, `clarity`) and review drafts using clean diffs and concrete open decisions rather than formal effect tuples.

## Rejected Alternatives

- **Standalone `triage` skill with a `no change` verdict:** Added another workflow entrypoint without an unmeasured-baseline test proving triage prevented misses better than `audit` + owner review.
- **Skipping structure confirmation before drafting prose:** Repeatedly wasted full writer + multi-critic runs (70–93 minutes per deep run) on outlines the owner rejected on reading.
- **Heavy effect-tuple handovers:** Replaced by concise diffs plus explicit default decisions, which the owner acted on directly in Wave 15.

## Evidence

- Documented regression autopsy and live README rethink/rewrite rounds ([`2026-09-28-vendor-guides.md`](../research/2026-09-28-vendor-guides.md), Waves 1–6 & 11–15) and [measurements.md](../plugin/references/measurements.md) (`M29`, `M30`).

## Revisit When

Automated structural detection reliably infers reader intent and document genre across disparate documentation types without human skeleton approval.
