# ADR-0002: Keep shared research method in installed rnd skill

- **Status:** Accepted
- **Date:** 2026-11-28
- **Scope:** repo, rnd
- **Stands at:** [AGENTS.md](../AGENTS.md#where-to-look), [rnd research.md](../plugins/entrust/plugin/skills/rnd/references/research.md)

## Context & Motivation

Originally the shared skill research and evaluation protocol lived at repository root in `RESEARCH.md`. When bundling `entrust:rnd` as a portable plugin skill for external repositories, linking out of the installed plugin directory to a repository-root file broke portability and violated installed-package self-containment.

## Decision

Keep the shared skill research and evaluation methodology inside the installed `rnd` skill (`plugins/entrust/plugin/skills/rnd/references/research.md`), and discover it from repository instructions via `AGENTS.md` rather than duplicating or maintaining a separate root `RESEARCH.md`.

## Rejected Alternatives

- **Maintaining a root `RESEARCH.md` referenced by `rnd`:** Violates the requirement that installed plugin skills never link outside their own installed files and creates drift between repo docs and shipped skill behavior.

## Evidence

- `rnd` Research route integration findings ([`2026-12-04-rnd-and-skill-review-findings.md`](../plugins/entrust/research/2026-12-04-rnd-and-skill-review-findings.md)).

## Revisit When

A research standard applies purely to repository CI or non-skill domains that do not live inside `entrust:rnd`.
