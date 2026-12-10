# ADR-0006: Isolate temporary run dirs and record distilled outcomes

- **Status:** Accepted
- **Date:** 2026-11-29
- **Scope:** rnd, repo-hygiene
- **Stands at:** [AGENTS.md](../../../AGENTS.md#repository-rules), [entrust AGENTS.md](../AGENTS.md), [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [rnd writing.md](../plugin/skills/rnd/references/writing.md), [retro audit.md](../plugin/skills/retro/references/audit.md)

## Context & Motivation

Writing live run directories directly inside the git checkout exposed unvetted session prompts, raw artifacts, and baseline copies before privacy inspection, and logging every routine edit turned `research/` into a noisy commit diary. Meanwhile, placing repository-specific `AGENTS.md` triggers inside `rnd` broke portability for external repos.

## Decision

1. Store temporary run directories outside the repository in OS temp space; only privacy-checked empirical records (flat `research/YYYY-MM-DD-<slug>.md` notes per [root ADR-0004](../../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md)) enter the git tree. A routine `Create` or `Change` is not a research entry unless it produces durable empirical findings.
2. Keep round bounds and regression-stop rules self-contained and portable inside `rnd`, leaving repository-specific archival rules strictly in `AGENTS.md`.

## Rejected Alternatives

- **Placing run working directories inside the checked-out repository:** Risked committing raw session data prior to privacy screening.
- **Recording every routine skill edit in `research/` or mutating old frozen scorecards:** Polluted the empirical knowledge index with changelog-level noise.
- **Hardcoding repository-specific critic routing inside `AGENTS.md` triggers (`rnd` retro forks):** Broke `rnd` behavior on external repositories lacking matching repo rules.

## Evidence

- Architecture critic round 11 brief/returns and retro portability trials summarized in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md).

## Revisit When

Dedicated artifact stores or pre-commit privacy hooks automate staging and scrubbing of research runs across all hosts.
