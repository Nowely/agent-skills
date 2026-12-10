# Repository Architecture Decision Records (ADRs)

Durable architectural and workflow decisions that span multiple plugins or repository infrastructure. Plugin-specific ADRs live inside each plugin (`plugins/entrust/decisions/`, `plugins/terse/decisions/`).

## When to Record an ADR (3 Gates)

Create a new numbered ADR (`NNNN-short-imperative-slug.md`) only when all three gates hold:

1. **Cross-cutting impact:** The choice affects multiple skills, releases, CI, or future work across sessions (not a local refactor or single typo fix).
2. **Real alternatives & trade-offs:** At least two plausible options existed and a future contributor could plausibly re-propose the rejected option without knowing the rationale.
3. **Explicit trigger to revisit:** There is a concrete condition under which the decision should be reconsidered rather than treated as dogma.

Use sequential four-digit IDs (`0001`, `0002`, ...) with `Status`, `Date`, `Scope`, and `Stands at` metadata and these five `##` sections: `Context & Motivation`, `Decision`, `Rejected Alternatives`, `Evidence`, and `Revisit When`. When a decision depends on model capabilities, record the concrete tested models, effort, and host in `Evidence` and set `Revisit When` to new model generations arriving in that tier. Never link temporary local directories or verbose raw logs.

## Index

| ID | Title | Scope | Status | Summary |
| --- | --- | --- | --- | --- |
| [ADR-0001](0001-agree-subagent-teams-once-and-push-work-continuously.md) | Agree subagent teams once and push work continuously | repo, orchestrate, rnd | Accepted | Agree team tiers and ceiling once; run cheap read-only quality roles standing and push drafts continuously; wait on owner only for upgrades, scope shifts, and destructive or merge actions |
| [ADR-0002](0002-keep-shared-research-method-in-installed-rnd-skill.md) | Keep shared research method in installed rnd skill | repo, rnd | Accepted | Store the shared skill-research method inside the installed `rnd` package rather than a root repo document |
| [ADR-0003](0003-ship-releases-on-owner-request-without-waiting-on-ci.md) | Ship releases on owner request without waiting on CI | repo, releases | Accepted | Execute owner-requested releases end to end immediately without waiting on post-merge CI or re-running already-green offline checks |
| [ADR-0004](0004-store-per-plugin-design-adrs-and-distilled-research-only.md) | Store per-plugin DESIGN, ADRs, and distilled research only | repo, plugins | Accepted | Keep durable design boundaries in `DESIGN.md`, numbered ADRs in `decisions/`, and flat privacy-verified research `.md` notes only |
| [ADR-0005](0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md) | Prefer Pareto guardrails over exhaustive enforcement | repo, ci, processes | Accepted | Target ~80% Pareto guardrail coverage via cheap high-leverage checks; only automate new edge cases after concrete recurrence or release breakage |
| [ADR-0006](0006-keep-workflows-vcs-neutral-with-git-fast-path.md) | Keep workflows VCS-neutral with Git fast path | repo, workflows, workspace, cleanup | Accepted | Keep shared contracts/prompts VCS-neutral (`VCS: none` only when untracked) while using Git as a built-in script fast path with `cwd` fallback and no speculative VCS adapters |

## ADR Template

```markdown
# ADR-NNNN: <Short imperative title>

- **Status:** Accepted
- **Date:** YYYY-MM-DD
- **Scope:** <scope>
- **Stands at:** <relative link to enforced rule or "no rule">

## Context & Motivation

## Decision

## Rejected Alternatives

## Evidence

## Revisit When
```
