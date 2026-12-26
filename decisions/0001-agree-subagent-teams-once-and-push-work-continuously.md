# ADR-0001: Agree subagent teams once and push work continuously

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** repo, orchestrate, rnd
- **Stands at:** [AGENTS.md](../AGENTS.md#repository-rules), [orchestrate](../plugins/entrust/plugin/skills/orchestrate/SKILL.md), [adapter policy](../plugins/entrust/plugin/modules/adapter/README.md#provider-and-model-routing)

## Context & Motivation

Asking for separate owner permission before launching every cheap read-only reviewer or before pushing intermediate draft commits slowed sessions down and repeatedly interrupted progress. Conversely, launching expensive higher-tier models unapproved or holding work only locally until completion risked unexpected spend or lost results if a session stopped early.

## Decision

1. Agree roles, models and effort with the owner once before launching, including through plan approval. Reuse the agreement across stages within its scope. Treat planned counts as estimates. Schedule independent work within host capacity and explicit owner limits on concurrency, launches and cost.
2. Cheap read-only quality roles (verifiers, final readers) run on standing approval when bounded in the plan.
3. Require explicit owner confirmation before moving to a higher tier outside the agreement, switching to another provider or route ([`adapter policy`](../plugins/entrust/plugin/modules/adapter/README.md#provider-and-model-routing)), raising an owner limit, adding new rights, creating or merging a PR, tagging, releasing, pushing to `main`, or force-pushing.
4. Commit and push work-in-progress updates to the task's PR branch continuously on the owner's standing word so completed rounds are never lost.

## Rejected Alternatives

- **Per-launch approval for every agent:** Interrupted turns repeatedly (observed four separate asks before a single answer) and cost more coordinator turns than the cheap reader itself.
- **Default launch and concurrency caps:** A cumulative count can block a new stage after every agent has finished. Fixed caps can serialize independent work even when the host has room for several approved top-tier agents.
- **Blanket unspecific "go ahead":** Caused unapproved launches beyond what the owner intended.
- **Zero-commit rule until final owner sign-off:** Left multi-round research and draft edits unpushed and vulnerable to loss on interruption.
- **Enforced dollar or token budgets in prompts:** Rejected in [entrust ADR-0004](../plugins/entrust/decisions/0004-plan-spend-without-hard-dollar-gates-and-let-owner-release.md) because brittle numeric thresholds create friction without improving output.

## Evidence

- Coordinator efficiency findings ([`2026-12-03-coordinator-efficiency.md`](../plugins/entrust/research/2026-12-03-coordinator-efficiency.md)) and `rnd` skill-review trials ([`2026-12-04-rnd-and-skill-review-findings.md`](../plugins/entrust/research/2026-12-04-rnd-and-skill-review-findings.md)).
- Related defect history in [plugins/entrust/ISSUES.md](../plugins/entrust/ISSUES.md) (E183).

## Revisit When

Host runtimes introduce native per-run spend approvals or automated branch checkpointing that eliminates manual PR-branch commits and team-table sign-off.
