# ADR-0018: Retire orchestrate and consolidate coordination on coordinate

- **Status:** Superseded by [ADR-0019](0019-keep-coupled-work-with-one-engineer.md)
- **Date:** 2026-12-11
- **Scope:** coordinate, orchestrate, retro, claude, codex
- **Stands at:** [DESIGN.md](../DESIGN.md), [coordinate SKILL.md](../plugin/skills/coordinate/SKILL.md), [coordinate briefs.md](../plugin/skills/coordinate/references/briefs.md), [retro.mjs](../plugin/skills/retro/scripts/retro.mjs)

## Context & Motivation

After [ADR-0017](0017-extract-shared-adapter-and-workspace-modules.md) moved shared external-adapter runtime/routing into `modules/adapter/` and shared run workspaces into `modules/workspace/`, `skills/orchestrate/` remained a 15-file (~1,415 lines) heavy skill plus ~3,800 lines of `orchestrate`-only eval suites (`card.mjs`, `lint-draft.mjs`, `return.mjs`, `gate-checks.mjs`, `roles.md`, `foreman.md`). In practice—especially on Codex models, the primary consumer of these skills—`orchestrate` had grown too heavy to execute reliably without skipping multi-page ceremonies, which is why `coordinate` was written as its lean replacement. Keeping both skills split user attention, kept a hard code coupling from `retro.mjs` into `orchestrate/scripts/card.mjs`, and forced `claude/SKILL.md` to carry a special `/entrust:orchestrate` trigger and `## The foreman` section.

## Decision

1. **Remove `skills/orchestrate/` completely** (along with its six `orchestrate`-only eval suites and `evals/lib/gate-checks.mjs`), making `coordinate` the single primary coordinator workflow.
2. **Transplant only high-leverage, host- and VCS-neutral guards into `coordinate`** (no state-card scripts, no foreman hierarchy, no 5-minute cache TTL assumptions, no subagent compaction ceremony):
   - Team bounds & escalation aligned with [root ADR-0001](../../../decisions/0001-agree-subagent-teams-once-and-push-work-continuously.md): host capacity and explicit owner limits, pause on ~3× runaway batch growth or ~99% quota, and direct application of tiny self-contained edits after approval.
   - VCS-neutral parallel-writer safety: never run concurrent writers on overlapping files; forbid checkout-wide VCS mutations while writers share a checkout; note isolated checkout/worktree starting state, land only within approved authority, verify the combined tree, and **immediately clean up temporary worktrees/isolated checkouts once landed or dropped**.
   - `unknown` discipline: treat missing/cut/timed-out write-worker returns as `unknown` and inspect working tree/processes before retrying; treat unexecuted decisive checks as `unknown`, never refutation; open at least one complete return artifact before trusting a unanimous parallel `pass`/`approve`.
   - Fresh verification/critique: never resume a thread to judge or verify its own work; reuse a `worker` only for an approved follow-up on the same artifact (at most two clarifications), starting fresh for new stages, plan changes, or stale context.
3. **Clean cut across dependents without backwards-compatibility shims:**
   - Remove `card.mjs` import, `--card`, `audits.card`, `cardOutsideMoments`, and `return.mjs` exemptions from `retro.mjs`; detect `<run>` workspaces from `run.mjs` / `capture-check` / canonical `<tmp>/entrust/<project>/run-<hex>` paths and pass `--out` as a run directory in `retro.mjs measure`. Drop `card.md` from `modules/workspace/run.mjs` (`KNOWN_ARTIFACTS`).
   - Remove the `/entrust:orchestrate` trigger and `## The foreman` section from `claude/SKILL.md` and `## The foreman` from `codex/references/orchestration.md`.
   - Relocate shared-platform tests from `orchestrate.test.mjs` into `capture-check.test.mjs`, `agent-contract.test.mjs`, and `coordinate.test.mjs`, and move the three non-`orchestrate` live checks (Claude `model:` tag, Codex Astra root-thread/delegation probe, `/entrust:advisor`) into `evals/live.test.mjs`.
4. **Supersede `orchestrate`-only ADRs:** Mark [ADR-0012](0012-route-mechanical-single-worker-edits-by-property-and-reserve-executor-term.md) and [ADR-0014](0014-reject-unneeded-brief-lint-and-duplicate-role-tables.md) as superseded by this ADR.

## Rejected Alternatives

- **Keeping `orchestrate` deprecated in place or retaining `card.mjs` inside `retro`:** Preserves ~5,200 lines of dead workflow prose, scripts, and tests for a retired flow with no active use case, and keeps `card.md` ceremony alive in `retro` and `modules/workspace`.
- **Porting `orchestrate`'s 5-minute cache TTL rule, subagent compaction ritual, or `foreman` delegation layer into `coordinate`:** Claude main-session cache TTL is closer to an hour and Codex cache TTL is undocumented/different; subagent compaction is impractical in host runtimes; and `foreman` adds an extra orchestration hop that weakens coordinator oversight.
- **Hardcoding `git stash/checkout/reset/restore/clean` in `coordinate`:** Violates [root ADR-0006](../../../decisions/0006-keep-workflows-vcs-neutral-with-git-fast-path.md) for workflows whose checkouts are not tied to Git.

## Evidence

- Coordinator efficiency findings ([`2026-12-03-coordinator-efficiency.md`](../research/2026-12-03-coordinator-efficiency.md)) and Sonnet pilot regressions showing multi-page `orchestrate` ceremonies (steps 6–7, `card.mjs`, `lint-draft`) were repeatedly skipped even after explicit prompts.
- Owner operational experience on Codex and Claude Code showing `coordinate` delivers stronger subagent coordination with far lower coordinator context overhead.
- Independent fresh-context audit confirming zero remaining runtime consumers of `orchestrate` outside `retro.mjs`'s `--card` import and shared tests that belong in `agent-contract`, `capture-check`, `coordinate`, and `live`.

## Revisit When

Host runtimes or real multi-session `retro` corpora demonstrate recurring failure modes in `coordinate` that prose guards cannot contain and that warrant a specific structural script gate (without reviving a monolithic multi-page `orchestrate` skill).
