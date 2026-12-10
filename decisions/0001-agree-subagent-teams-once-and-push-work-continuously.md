# ADR-0001: Agree subagent teams once and push work continuously

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** repo, orchestrate, rnd
- **Stands at:** [AGENTS.md](../AGENTS.md#repository-rules), [orchestrate plan rules](../plugins/entrust/plugin/skills/orchestrate/references/plan.md)

## Context & Motivation

Asking for separate owner permission before launching every cheap read-only reviewer or before pushing intermediate draft commits slowed sessions down and repeatedly interrupted progress. Conversely, launching expensive higher-tier models unapproved or holding work only locally until completion risked unexpected spend or lost results if a session stopped early.

## Decision

1. Agree the subagent team (roles, model tiers, and ceiling) with the owner once per task or milestone.
2. Cheap read-only quality roles (verifiers, final readers) run on standing approval when bounded in the plan.
3. Require explicit owner confirmation before using a model above the agreed cheapest tier, switching to another provider or route ([`plan.md`](../plugins/entrust/plugin/skills/orchestrate/references/plan.md#approvals-agreed-once)), exceeding the ceiling, adding new rights, creating or merging a PR, tagging, releasing, pushing to `main`, or force-pushing.
4. Commit and push work-in-progress updates to the task's PR branch continuously on the owner's standing word so completed rounds are never lost.

## Rejected Alternatives

- **Per-launch approval for every agent:** Interrupted turns repeatedly (observed four separate asks before a single answer) and cost more coordinator turns than the cheap reader itself.
- **Blanket unspecific "go ahead":** Caused unapproved launches beyond what the owner intended.
- **Zero-commit rule until final owner sign-off:** Left multi-round research and draft edits unpushed and vulnerable to loss on interruption.
- **Enforced dollar or token budgets in prompts:** Rejected in [entrust ADR-0004](../plugins/entrust/decisions/0004-plan-spend-without-hard-dollar-gates-and-let-owner-release.md) because brittle numeric thresholds create friction without improving output.

## Evidence

- Coordinator efficiency findings ([`2026-12-03-coordinator-efficiency.md`](../plugins/entrust/research/2026-12-03-coordinator-efficiency.md)) and `rnd` skill-review trials ([`2026-12-04-rnd-and-skill-review-findings.md`](../plugins/entrust/research/2026-12-04-rnd-and-skill-review-findings.md)).
- Related defect history in [plugins/entrust/ISSUES.md](../plugins/entrust/ISSUES.md) (E183).

## Revisit When

Host runtimes introduce native per-run spend approvals or automated branch checkpointing that eliminates manual PR-branch commits and team-table sign-off.
