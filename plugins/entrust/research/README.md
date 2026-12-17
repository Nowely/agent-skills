# Research: entrust

Distilled, privacy-verified empirical findings for `entrust`. Raw traces, logs, HTML reports, and temporary run directories live in OS temp storage outside git per [root ADR-0004](../../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md); validated by `node scripts/knowledge.test.mjs`. New empirical notes carry `- **Models & Host:** <observed model(s), effort, host>` so findings stay scoped to tested model generations rather than tier labels alone.

Historical raw study folders (48 runs before consolidation) are preserved in git history at commit [`e9c9038`](https://github.com/Nowely/agent-skills/tree/e9c90386a8e051736c03fa0a21d8eb1a931e8e62/plugins/entrust/research).

## Distilled Notes

| Note | Scope | Key takeaway |
| --- | --- | --- |
| [2026-10-09-host-driver-mechanics.md](2026-10-09-host-driver-mechanics.md) | `claude`, `codex`, `opencode`, `proxy` | Driver isolation bounds, relay prompt pasting, V2 HTTP API migration, and corrective rejection handling |
| [2026-12-01-workflow-interventions-null-results.md](2026-12-01-workflow-interventions-null-results.md) | `orchestrate`, `review`, `design-to-code` | Null/tie pilots for handoff additions, mechanical single-worker cost savings, and `design-to-code` numeric calibration |
| [2026-12-03-coordinator-efficiency.md](2026-12-03-coordinator-efficiency.md) | `orchestrate`, `prepare-feedback` (now `retro`), repo hygiene | Session context mix (`0.39` returns vs `0.10` shell), compaction drift, and high historical record-lookup costs |
| [2026-12-03-opencode-catalogue.md](2026-12-03-opencode-catalogue.md) | `opencode` | Absence of a V2 final-catalogue signal, `1.5 s` / `5 s` cold settle window timings, and server-canonical sorting |
| [2026-12-04-fable-coordinator-trial.md](2026-12-04-fable-coordinator-trial.md) | `orchestrate` | Stage 2 offline decision comparison (`Fable 8/8` vs `Opus 5/8`, narrowing to `DP1` & `DP4`) with live Stage 3 next |
| [2026-12-04-rnd-and-skill-review-findings.md](2026-12-04-rnd-and-skill-review-findings.md) | `rnd`, `review`, `AGENTS.md` | Structural gates (`18/19`) beating prose caveats (`1/19`), fresh-reader over-reporting, and single-reviewer continuations (`<= 43%` cost) |
| [2026-12-10-evals-error-analysis-reference.md](2026-12-10-evals-error-analysis-reference.md) | `retro`, `rnd` | External reference synthesis (Husain & Shankar FAQ / Field Guide, Huryn X thread): open/axial coding, first upstream failure, transition matrices, `specification` vs. `generalization` triage, synthetic tuples, and `TPR`/`TNR` judge alignment |
| [2026-12-16-engineering-judgment.md](2026-12-16-engineering-judgment.md) | Constitution V5, `coordinate` | Null result for pre-handoff prose/critic tweaks (host defaults `10/12` >= V5 `9/12` > draft `8/12`, `0/4` pre-assignment trade-offs across ~`423` contexts); post-code `critic` (`2/3`, `2/2`) and executable/mutation `verifier` (`3/3`, `1/1`, `2/2`) caught real patch defects |
| [2026-12-16-constraint-provenance.md](2026-12-16-constraint-provenance.md) | `coordinate` | After a rejection, two reconstructed continuations reached an owner-facing choice before a new patch. The combined instructions showed no clear advantage over the revised skill alone. |
| [2026-12-17-engineering-tradeoffs.md](2026-12-17-engineering-tradeoffs.md) | Constitution V5, `coordinate` | On one familiar case all ten configurations found a conflict, but the cost of preserving a neighbouring behaviour never reached the owner. Three implementations received further decisions. |
| [2026-12-17-design-and-permission.md](2026-12-17-design-and-permission.md) | Engineering judgement, `coordinate` | On one familiar case the revised workflow surfaced an alternative before approval. Its implementation cost stayed in the plan. The two workflows used the same earlier Constitution. |
| [2026-12-17-minimal-constitution.md](2026-12-17-minimal-constitution.md) | Constitution, `coordinate` | A separate draft clarified a trade-off but left a closer alternative in the plan. Both teams fixed a new code defect. The shorter guidance showed no consistent savings. |
| [2026-12-17-design-through-delivery.md](2026-12-17-design-through-delivery.md) | Constitution, `coordinate` | Both teams considered a simpler option but lost its trade-off before approval. All ten prepared briefs retained the primary priority. A stronger setup exposed a missed regression without adding a test. |
| [2026-12-17-reviewing-necessity.md](2026-12-17-reviewing-necessity.md) | Engineering judgement, review | Compare a neutral second look with a request for simplification. Check which work the first handoff missed and what would break if a mechanism were removed. |
| [2026-12-17-critic-ablation.md](2026-12-17-critic-ablation.md) | Engineering judgement, `coordinate` | On three cases a shorter critic retained the observed decisions. One recommendation removed an unnecessary shared option. Some duties were never exercised. |
