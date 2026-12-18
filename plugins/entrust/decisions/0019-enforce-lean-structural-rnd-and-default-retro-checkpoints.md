# ADR-0019: Enforce lean structural rnd workflows and default retro checkpoints

- **Status:** Accepted
- **Date:** 2026-12-18
- **Scope:** rnd, retro, evals
- **Stands at:** [rnd SKILL.md](../plugin/skills/rnd/SKILL.md), [rnd check.mjs](../plugin/skills/rnd/scripts/check.mjs), [rnd research.md](../plugin/skills/rnd/references/research.md), [rnd writing.md](../plugin/skills/rnd/references/writing.md), [retro SKILL.md](../plugin/skills/retro/SKILL.md), [retro audit.md](../plugin/skills/retro/references/audit.md)

## Context & Motivation

During extended skill-improvement iterations on `GPT-6.3 Astra high` (PR #185, ~894 contexts across 15 notes), existing prose guardrails failed to prevent two systemic failure modes:

1. **Asymmetric prose ratchet:** `rnd/scripts/check.mjs --against` mechanically penalized deleting or rewriting lines (requiring dispositions and a `dispositions reader`) while imposing zero friction on adding paragraphs of reactive post-mortem prose. `coordinate` inflated from 5,848 words on `main` to 8,209 words (`33` chars compaction margin) before manual pruning.
2. **Unbounded synthetic loops without supervisor stops:** `rnd`'s `Research` route skipped step 5 (where `Checkpoint` lived), `critic of direction` defaulted to `offer`, `rounds.md` did not track context budgets, uncommitted comment-patch overlays drifted from repository tests, `main` was dropped as a control, and `n=1` synthetic runs chased a `6.5%` (`3/46`) baseline intervention rate where single-run variance exceeds the target effect.

Two external references—Jonathan Nenn's *Principles of Loop Engineering* (subtraction, short feedback loops, cold-read review, separate supervisor loops, countable stop triggers, and closing the production loop) and Hugging Face's *SmolSwarm* (Dec 2026: matched-compute baselines, difficulty stratification showing zero/negative multi-agent gain on easy tasks, collaboration dynamics, and critical-path latency)—independently reinforce moving these constraints from prose advice into structural mechanisms.

## Decision

1. **Symmetric mechanical check in `check.mjs` and `check-skill.mjs`:** Report net word delta on every `--against` run, emit a prompt-style advisory above `+10%`, support `--max-growth <pct>` (used at `10` on failure-fix/retry `Change` passes and `0` on pruning passes) to fail prose bloat alongside lost lines, and print remaining Claude compaction margin in `check-skill.mjs`.
2. **Proportional rigor (`L1`–`L4`) and structural carriers in `rnd`:** Introduce an explicit four-tier rigor ladder (`L1` Diagnostic `<= 4` contexts, `L2` Small pilot `<= 16`, `L3` Supervised live pilot `5–10` real tasks—mandatory exit from synthetic A/B tuning when baseline failure rate is `< 20%`—and `L4` Confirmatory only on explicit owner order). Require one primary intervention per cycle, committed revisions passing offline checks before behavioural runs, the installed `main` control (plus matched-compute simpler baselines and difficulty stratification), one living synthesis note per study/PR, a 4-pattern structural-carrier catalog with 1-in-1-out pruning, and a 2–3 sentence cold-read check in `fresh reader`.
3. **Default stop-trigger `Checkpoint` and `Lightweight Run` in `retro`:** Wire `Checkpoint` directly into `rnd`'s `Research` route and promote `critic of direction` (`top` tier) to `default` whenever a countable stop trigger fires (regressions `>= 50%`, two consecutive non-winning rounds, stage budget reached, `< 20%` / ceiling baseline, or `> 10%` retry prose growth—preserving ADR-0004's ban on dollar cutoffs) with a five-question binding `continue | narrow | stop` gate. Add `Lightweight Run` (single `request reader` ROI check) for `L1`–`L2` and narrow `Change` runs plus a host-neutral `<run>/pilot.md` ledger for `L3` live pilots across Codex, Claude Code, and OpenCode, and add anti-ratchet/control rows to `auditor`.

## Rejected Alternatives

- **Enforcing `--max-growth 10` unconditionally on every `--against` run:** Rejected because legitimate `Create` or new-feature `Change` additions legitimately expand word count; advisory reporting by default plus `--max-growth 10` on failure-fix/retry passes avoids false positives while blocking retry prose ratchets.
- **Hard dollar or token-price landing cutoffs:** Rejected per ADR-0004; countable stage context/session caps trigger a supervisor `Checkpoint` pause with an owner kill-switch/override instead of brittle price rejections.
- **Adding standalone native Codex transcript ingestion to `retro.mjs` in the same PR:** Deferred to keep this PR single-purpose; `<run>/pilot.md` closes the live-pilot feedback loop host-neutrally immediately without touching the 1,500-line Claude transcript parser.
- **Keeping `critic of direction` as `offer`-only and keeping Full `Run` mandatory for `L1`–`L2` diagnostics:** Rejected because `offer`-only checkpoints rarely triggered on their own during 894-context runs while mandatory 7-question Full `Run` audits added unnecessary overhead to narrow diagnostics.

## Evidence

- Observed on `GPT-6.3 Astra high` in Codex app-server sessions during PR #185 (`~894` contexts across 15 notes; real owner-intervention baseline `3/46` = `6.5%`; `RC1` grew to `8,209` words with `33` chars margin while producing identical application code to the shorter `5,870`-word package at `25–41%` higher latency).
- Prior empirical findings in [`2026-12-04-rnd-and-skill-review-findings.md`](../research/2026-12-04-rnd-and-skill-review-findings.md) (structural gates `18/19` vs prose rules `1/19`).
- External design sources: Jonathan Nenn, *Principles of Loop Engineering*; Hugging Face, *SmolSwarm: learning to collaborate through self-distillation* (Dec 2026).

## Revisit When

- A newer model generation in the `top` tier reliably self-prunes prose and stops uninformative synthetic runs without mechanical `--max-growth` or default `Checkpoint` gates (re-verify empirically with observed model, effort, and host); or
- Standalone native Codex transcript parsing is added to `retro.mjs`, allowing `L3` live-pilot metrics to be extracted automatically alongside `<run>/pilot.md`.
