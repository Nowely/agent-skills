# ADR-0004: Plan spend without hard dollar gates and let owner release

- **Status:** Accepted
- **Date:** 2026-11-28
- **Scope:** rnd, evals
- **Stands at:** [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [rnd research.md](../plugin/skills/rnd/references/research.md)

## Context & Motivation

Session-imposed landing gates ("ship only if delta > X and cost < \$Y") repeatedly misfired—failing a run over a `\$0.004` noise margin within one tool call or stalling useful candidates—while arbitrary sample targets (`20` selection runs) inflated evaluation cost without proportional signal when `n=1` exploratory runs were confused with generalizable benchmarks.

## Decision

1. Define reading rules before measured runs to interpret outcomes honestly, while leaving final release decisions and round caps to the owner rather than self-binding landing formulas.
2. Plan spend via rough estimates of agents, sessions, and time—never enforced dollar or token ceilings—and size samples to the decision needed, explicitly marking single-session trials as case-specific (`n=1`).

## Rejected Alternatives

- **Hard automated dollar/landing thresholds (`v1`–`v3` landing clauses):** Rejected candidates over trivial cost fluctuations and blocked sound improvements until manually waived.
- **Fixed 20-session selection gates or premature large-N benchmarks for tiny margins (`v3` 72-run downstream matrix):** Spent heavily without resolving cross-model generalization or finding reliable signal.
- **Freezing skill prose to ship on schedule:** Sacrificed quality to hit arbitrary gates.

## Evidence

- `skill-creator` `v1`–`v3` rounds and `rnd` dense rounds 2, 4, and 7 summarized in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md).

## Revisit When

Automated cost accounting stabilizes across host providers and repeated eval runs establish reliable statistical power targets per skill type.
