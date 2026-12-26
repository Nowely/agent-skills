# ADR-0009: Restrict folder citations and unify run confirmation wording

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** review, grounding
- **Stands at:** [review report-data.md](../plugin/skills/review/references/report-data.md), [review labels.mjs](../plugin/skills/review/scripts/labels.mjs)

## Context & Motivation

When validating `review` report coverage in `ground.mjs`, permitting any arbitrary folder path as coverage (`0.54.0`) let overly broad directory references (such as `plugins/`) suppress missing-citation warnings completely. Conversely, banning folder summaries outright flooded historical `research/` inventories with over `1,600` warnings. Separately, splitting confirmation wording into `"test"` vs `"run"` blurred the `0.54.0` goal of treating any executable confirmation uniformly.

## Decision

1. Permit folder-level coverage statements in `review`'s `ground` check strictly when they cite paths under `research/`; require file-exact citations everywhere else.
2. Standardize confirmation badges on `"Confirmed by a run"` (`"Подтверждено запуском"`) across both code and skill reviews.

## Rejected Alternatives

- **Allowing any directory path as a valid coverage target:** Masked unverified citations inside broad code directories.
- **Forbidding folder-level summaries under `research/`:** Broke compact empirical inventory citations without adding accuracy.
- **Maintaining separate `"test"` vs `"run"` labels:** Fragmented reporting for identical execution-grounded verification semantics.

## Evidence

- Skill review grounding checks summarized in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md).

## Revisit When

Citation checkers validate semantic symbol/claim coverage directly rather than path-level presence.
