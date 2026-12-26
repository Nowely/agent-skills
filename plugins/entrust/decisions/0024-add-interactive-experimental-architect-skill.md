# ADR-0024: Add interactive experiment-driven architect skill

- **Status:** Accepted
- **Date:** 2026-12-23
- **Scope:** architect, orchestrate, dispatch, analyst, advisor
- **Stands at:** [DESIGN.md](../DESIGN.md), [architect](../plugin/skills/architect/SKILL.md), [orchestrate](../plugin/skills/orchestrate/SKILL.md), [dispatch](../plugin/skills/dispatch/SKILL.md)

## Context & Motivation

Real multi-step engineering tasks repeatedly surfaced architectural trade-offs that could not be resolved by text-only review or a single read-only pass: deciding whether a mechanism earns its lines required running deletion probes, comparing competing implementations on concrete caller sequences, checking reverse controls (retries, stale responses, caller-context switches), and iterating with the owner over concrete evidence.

Existing `entrust` skills leave this workflow uncovered:

- `analyst` is strictly read-only and owns requirements framing and `<run>/requirements.md`.
- `advisor` is counsel-only, runs no isolated probes or prototypes, and occupies a standing text-opinion thread.
- `review` audits a completed diff rather than exploring competing designs iteratively before or during implementation.
- `modules/engineering/README.md#design` supplies the comparison table, but provides no iterative `Interactive`/`Delegated` skill loop, helper rules, or isolated scratch-experiment protocol.

## Decision

Add a `top`-tier, model-invocable `architect` skill (`plugins/entrust/plugin/skills/architect/SKILL.md`, with no `agents/openai.yaml`) supporting two modes:

1. **`Interactive`:** works directly with the owner across rounds on concrete code, callers, trade-offs, and isolated reversible experiments in OS temp storage outside the repository until the architectural direction settles.
2. **`Delegated` (opt-in):** invoked from `orchestrate` or `dispatch` on a disputed architectural fork within team agreement, returning a bounded 3–4 KB evidence summary without editing repository or contract files.

Boundaries:

- **Reconciling with [ADR-0020](0020-retire-coordinate-skill.md):** `architect` is not a mandatory pipeline stage, restores no `coordinate` workflow, and creates no mandatory `architect.md` artifact.
- **Reconciling with [ADR-0023](0023-keep-delegated-implementation-opt-in.md):** `architect` stays strictly opt-in; the implementing engineer retains ownership of active working-tree code and production edits.
- **Reconciling with [ADR-0022](0022-keep-one-authored-task-description.md):** `architect` never edits `requirements.md`; if a settled architectural choice alters an observable requirement or caller contract, it flags the change so `analyst` updates both files before dependent work proceeds.
- **Isolation and permissions:** `architect` never mutates the active working tree, keeps probes local and offline unless authorized, cleans up temporary copies and VCS worktrees/refs, requires owner agreement before launching `strong` `probe helper`s (`Start: offer`), and forbids `probe helper` fan-out in `Delegated` mode without explicit owner authorization in the parent brief.

## Rejected Alternatives

- **Expanding `advisor` to run experiments and prototypes:** blurs counsel-only independence (an advisor should not build prototypes it later opines on) and breaks its explicit-only, lightweight standing-thread role.
- **Keeping only `modules/engineering/README.md#design` prose without a dedicated skill:** gives no explicit `Interactive`/`Delegated` entry point for iterative experiment-driven exploration alongside `analyst`, and leaves scratch isolation, dual-sided controls, and helper boundaries implicit.
- **Making `architect` explicit-only (`disable-model-invocation: true`):** blocks the owner's desired parity with `analyst` when invoking architecture exploration naturally for open forks.
- **Reintroducing a mandatory staged design handoff before implementation:** rejected by [ADR-0020](0020-retire-coordinate-skill.md) and [ADR-0023](0023-keep-delegated-implementation-opt-in.md) because splitting design from coding on routine coupled tasks adds drag and stale briefs.

## Evidence

- Iterative deletion and multi-variant experiments during PR #201 (comparing current, deletion, and competing designs across caller sequences and reverse controls) demonstrated that concrete owner-visible trade-offs emerged from runnable isolated probes rather than prose review alone.
- Owner direction on 2026-12-23 explicitly requested an iterative, experiment-driven `architect` counterpart to `analyst` rather than a minimal one-shot comparison note or counsel-only thread.
- **Unmeasured caveat:** The manual experiments during PR #201 motivated extracting the skill, but the `architect` skill loop itself and its `top`/`strong` tier defaults remain an untested design hypothesis—no matched live model/host comparisons have been run yet.

## Revisit When

Live usage shows that `architect` overlaps confusingly with `advisor` or `orchestrate`, triggers unnecessarily on routine local tasks, routinely leaks into production-tree edits or unapproved `probe helper` fan-out, or future model generations resolve disputed architectural forks reliably without a dedicated skill loop.
