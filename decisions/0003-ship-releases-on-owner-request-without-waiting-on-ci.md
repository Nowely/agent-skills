# ADR-0003: Ship releases on owner request without waiting on CI

- **Status:** Accepted
- **Date:** 2026-12-03
- **Scope:** repo, releases
- **Stands at:** [RELEASING.md](../RELEASING.md)

## Context & Motivation

Because offline suites run continuously throughout branch development and PR head checks validate the exact tree being squash-merged (verified by `release.mjs verify --head` catching upstream movement), pausing the release workflow after merge to poll GitHub Actions—especially macOS runners that frequently queue-timeout—added long manual stalls without blocking bad artifacts that weren't already merged.

## Decision

An explicit owner request to release authorizes executing the entire publish flow (push, PR, squash merge when agreed, tag, and GitHub release) straight through without polling post-merge CI or redundantly re-running already-green offline test suites.

## Rejected Alternatives

- **Blocking tag/release on post-merge `main` CI:** Only checks an already-merged commit and repeatedly stalled when macOS runners were unavailable (3 of 6 pushes on `main` had macOS cancelled after 15 minutes without a runner, e.g., during the `0.55.1` release cycle).
- **Mandatory suite rerun at release time:** Redundant when branch head already matches the tested commit (`verify --head`).

## Evidence

- `0.55.1` release execution logs showing identical pre-merge and post-merge trees while post-merge macOS CI timed out awaiting runners before passing unchanged on rerun.

## Revisit When

Release artifacts switch from source-tagged commits to async build pipelines whose compiled binaries are produced only on CI runners after tagging.
