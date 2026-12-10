# ADR-0013: Resolve opencode model families from catalogue newest first

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** opencode, models
- **Stands at:** [opencode SKILL.md](../plugin/skills/opencode/SKILL.md)

## Context & Motivation

Model resolution in `opencode` initially conflicted between reading OpenCode Desktop's local UI SQLite store, matching substrings across raw `provider/model` route names, or stalling whenever a bounded server catalogue wait hit timeout (`CATALOGUE_SETTLED=no`). Desktop's UI list applies display visibility and alphabetical sorting rules that diverge from server capabilities (`glm-4.5` sorting before `glm-5.1`), while route-string matching misclassified `glm-gateway/deepseek-v3` as GLM.

## Decision

1. Resolve named model families strictly from the OpenCode V2 server catalogue (`GET /api/model`) by **model identity** (exact family line first, never gateway/provider path substrings), sorting **newest release first**.
2. Ask the user only when multiple providers offer the resolved model or the requested version is missing—never merely because a single visible route exists or because the catalogue's bounded settle wait ended with `CATALOGUE_SETTLED=no` (present the last snapshot with its incompleteness disclosed).
3. Use `opencode`'s configured effort policy over catalogue-advertised variants instead of copying OpenCode Desktop UI state.

## Rejected Alternatives

- **Reading OpenCode Desktop's SQLite visibility/recents store:** Replicated private GUI presentation rules across platforms (unverified outside macOS) and diverged from active server routes.
- **ASCII catalogue ordering (`first` by ID string) or route-text matching:** Picked outdated versions (`4.5` before `5.1`) and mismatched cross-provider gateway routes.
- **Asking on every single visible route or every incomplete settle:** Added unnecessary interactive stalls when the candidate choice was unambiguous.

## Evidence

- OpenCode V2 catalogue probes across versions `2.1.2`, `2.4.3`, and `2.4.4` recorded in [`2026-12-03-opencode-catalogue.md`](../research/2026-12-03-opencode-catalogue.md), plus `E141` in [ISSUES.md](../ISSUES.md).

## Revisit When

OpenCode's V2 HTTP API introduces an explicit final-catalogue readiness signal and stable release-order metadata directly on `GET /api/model`.
