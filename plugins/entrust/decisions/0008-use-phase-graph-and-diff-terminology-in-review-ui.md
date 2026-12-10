# ADR-0008: Use phase graph and Diff terminology in review UI

- **Status:** Accepted
- **Date:** 2026-12-01
- **Scope:** review, ui
- **Stands at:** [review page README](../plugin/skills/review/scripts/page/README.md), [review labels.mjs](../plugin/skills/review/scripts/labels.mjs)

## Context & Motivation

Earlier versions of the `review` HTML report named the changed-lines tab `Code`/`Код` even though it displayed docs, configs, and assets rather than unchanged repository code, while alternatives like `Changes`/`Изменения` collided with existing panel headings and mutation buttons. On complex phased skill routes (`27` steps and `40` transitions), step-by-step walkthroughs obscured overall control flow.

## Decision

1. Name the changed-lines tab `Diff` across languages (`g` then `f` shortcut) and drop legacy `#code` / `g c` aliases for a single unambiguous identifier.
2. Open the review summary on an interactive **phase graph** for phased routes (`Граф явно лучше`), exposing the full step list on drill-down through each phase.

## Rejected Alternatives

- **Keeping `Code`/`Код` or renaming to `Changes`/`Файлы`:** Conflicted with existing `Change`/`Карта изменений` controls or implied whole files instead of diff hunks.
- **Keeping backward-compatible `#code` and `g c` aliases:** Added dead paths without active user need.
- **Opening phased routes with a flat walkthrough or route matrix:** Flat walkthroughs hid multi-phase loops (`user wait`, `return after a loss`), while comparison matrices hid sequential flow.

## Evidence

- [PR #126](https://github.com/Nowely/agent-skills/pull/126) review plan approval and external critic verification.
- Phased workflow graph analysis from [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md) (`27` steps, `40` links).

## Revisit When

The `review` UI merges diff browsing with full-repository file inspection in a unified tree view where `Diff` no longer describes the primary surface.
