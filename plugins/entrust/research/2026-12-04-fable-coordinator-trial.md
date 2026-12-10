# Fable Coordinator Trial (Stage 2 Status)

- **Date:** 2026-12-04
- **Scope:** `entrust:orchestrate` (`plugins/entrust/plugin` at `57be7c5` / `0.55.1`), coordinator model selection
- **Models & Host:** Fable vs Opus (Claude Code)
- **Status:** Stage 2 offline decision-point comparison complete; Stage 1 postponed; Stage 3 live run pending.

## Design & Protocol

Evaluated whether a **Fable** coordinator matches or outperforms an **Opus** coordinator on architectural/orchestration decisions using `orchestrate` unchanged. Stage 2 isolated **`11` frozen closed-choice decision points** in an external scratch bench (avoiding repo leakage of recorded answers).

## Stage 2 Outcome

- **Raw letter-keyed total (`8` scored points; `11/11` vs `8/11` overall):** **Fable `8 / 8`** vs **Opus `5 / 8`**.
- **Reason-adjusted delta:** `DP2`, `DP9`, and `DP10` were excluded from the `8` scored points because both models matched on historical coordinator recommendations accepted by the owner (leaving `11/11` vs `8/11` across all `11` points). Evaluating underlying rationales across the remaining differences showed `DP5` had no practical distinction, narrowing the real model difference strictly to **`DP1` and `DP4`**.
- **Limits:** Offline closed-choice decision points measure isolated single-turn judgment (`n = 1` setup), not multi-turn coordinator discipline, cost variance, or compaction recovery (`2026-12-03-coordinator-efficiency.md` noted `1` live Fable session required `5` owner corrections).

## Next Step

Run Stage 3 on a live `orchestrate` task under Fable coordination and inspect session metrics via [`retro`](../plugin/skills/retro/SKILL.md) before generalizing coordinator tier recommendations.
