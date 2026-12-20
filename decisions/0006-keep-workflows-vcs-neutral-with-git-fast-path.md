# ADR-0006: Keep workflows VCS-neutral with Git fast path

- **Status:** Accepted
- **Date:** 2026-12-10
- **Scope:** repo, workflows, workspace, cleanup
- **Stands at:** [AGENTS.md](../AGENTS.md), [workspace README](../plugins/entrust/plugin/modules/workspace/README.md), [run.mjs](../plugins/entrust/plugin/modules/workspace/run.mjs), [cleanup.mjs](../plugins/entrust/plugin/skills/cleanup/scripts/cleanup.mjs)

## Context & Motivation

`AGENTS.md` requires shared skills and scripts to stay host- and VCS-neutral, yet day-to-day repositories in this workspace use Git. In practice, writing Git-only assumptions into shared contracts (such as instructing agents to record `VCS: none` for any non-Git directory) silently misclassifies Mercurial, Jujutsu, or Subversion checkouts, while building a speculative pluggable VCS adapter layer in every script before a second VCS is used adds dead code and maintenance cost.

## Decision

1. **VCS-neutral contracts and prompts:** Shared skill docs and module contracts (`modules/workspace/README.md`, `orchestrate`, `review`, `terse`) describe VCS state in generic terms (branch/revision/working tree). They may show Git commands as concrete examples, must instruct agents to use equivalent commands for other VCSes, and reserve `VCS: none` strictly for directories tracked by no VCS.
2. **Git built-in fast path with safe fallback in scripts:** Deterministic workspace helpers (`modules/workspace/run.mjs`, `cleanup.mjs`) may detect Git repository roots (and `modules/adapter/drivers.mjs` may manage Git worktrees) directly, falling back cleanly to `cwd` outside Git without failing or claiming `VCS: none`.
3. **No speculative non-Git script adapters:** Do not build abstract VCS adapter registries or multi-VCS CLI wrappers until a concrete second VCS requires automated root discovery, diffing, or worktree isolation.

## Rejected Alternatives

- **Hardcode Git assumptions across shared prompts and scripts:** Breaks or mislabels non-Git repositories (e.g., marking Mercurial/Jujutsu repos as `VCS: none` in checkpoint handoffs) and contradicts the portable-workflows principle in `AGENTS.md`.
- **Introduce a pluggable VCS adapter layer upfront (`git`/`jj`/`hg`/`svn`):** Adds untested code paths and CLI surface area without an active consumer or live fixtures to verify them.

## Evidence

- Review feedback on `modules/workspace/README.md` (formerly `skills/keeper/SKILL.md`) identified that `"outside git record VCS: none"` mislabeled non-Git VCS repositories.
- `modules/workspace/run.mjs` (`resolveProject`) and `skills/cleanup/scripts/cleanup.mjs` (`gitToplevel`) already degrade safely to canonical `cwd` outside Git without breaking non-Git directories.

## Revisit When

When a second VCS (such as Jujutsu or Mercurial) becomes an active daily workflow in projects using `entrust` or `terse` and needs automated repository-root detection, isolated worktrees, or diff capture in scripts.
