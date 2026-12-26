# ADR-0004: Store per-plugin DESIGN, ADRs, and distilled research only

- **Status:** Accepted
- **Date:** 2026-12-09
- **Scope:** repo, plugins
- **Stands at:** [AGENTS.md](../AGENTS.md#where-to-look), [README.md](../README.md)

## Context & Motivation

Two legacy patterns made repository knowledge hard to navigate and expensive to maintain:

1. Monolithic `DECISIONS.md` files mixed durable architectural choices with tactical one-run notes, losing clear domain context for why individual skills exist or when choices expire.
2. Tracking raw per-run `research/<date>-<slug>/` folders accumulated over 3,600 files (75+ MB of raw HTML dumps, PNG screenshots, JSON traces, and duplicate transcripts), creating noise for AI context windows and recurring privacy hazards.

## Decision

Structure durable knowledge into three distinct tiers inside the repository:

1. **`plugins/<name>/DESIGN.md`:** Plugin mission, core design principles, explicit non-goals, and per-skill boundaries so no skill operates in a vacuum.
2. **Per-scope `decisions/` ADRs (`decisions/` at root; `plugins/<name>/decisions/` per plugin):** Numbered Matt Pocock-style ADRs filtered through three gates, preserving context, rejected options, evidence, and `Revisit When` criteria.
3. **Flat distilled `research/YYYY-MM-DD-<slug>.md` notes:** Concise, privacy-verified empirical takeaways and benchmark numbers committed only after stripping raw artifacts, personal home directory paths, session IDs/titles, and verbatim owner quotes (aggregate/per-session metrics and stop-hook summaries are permitted). Temporary run artifacts live outside git in OS temp directories.

## Rejected Alternatives

- **Keeping monolithic `DECISIONS.md` plus per-run `research/*/` folders:** Cluttered repository diffs with megabytes of generated HTML/screenshots and required reading multi-file transcripts to recover a single empirical conclusion.
- **Requiring every skill run to commit raw transcripts or decision copies in root:** Turned the research tree into an unmaintainable append-only log instead of reusable knowledge.

## Evidence

- Audit of repository `research/` subdirectories prior to consolidation (`entrust`: 48 folders / 62 MB; `terse`: 14 folders / 13.2 MB), combined with [AGENTS.md](../AGENTS.md) privacy and hygiene standards.

## Revisit When

Automated eval datasets need versioned binary snapshots or large trace corpora in Git LFS rather than external object storage.
