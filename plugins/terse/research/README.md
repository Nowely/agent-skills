# Research: terse

Distilled, privacy-verified empirical findings for `terse`. Raw traces, logs, fetched vendor dumps, and temporary run directories live in OS temp storage outside git per [root ADR-0004](../../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md); validated by `node scripts/knowledge.test.mjs`. New empirical notes carry `- **Models & Host:** <observed model(s), effort, host>` so findings stay scoped to tested model generations rather than tier labels alone.

Historical raw study folders (14 runs before consolidation) are preserved in git history at commit [`e9c9038`](https://github.com/Nowely/agent-skills/tree/e9c90386a8e051736c03fa0a21d8eb1a931e8e62/plugins/terse/research).

## Distilled Notes

| Note | Scope | Key takeaway |
| --- | --- | --- |
| [2026-09-26-writing-feedback-study.md](2026-09-26-writing-feedback-study.md) | `clarity`, `rules.md`, genre notes | `144` sessions (`323` episodes) distilled to `29` principles (`15` revised against template lock; `78/78` clean selection) |
| [2026-09-28-vendor-guides.md](2026-09-28-vendor-guides.md) | `audit`, `rethink`, `rewrite`, `skills` | `25`-regression autopsy favoring `rethink` shape agreement first, `5,000`-token compaction cliff, and `321` mapped vendor claims |
| [2026-09-29-clarity-eval-and-critical-thinking.md](2026-09-29-clarity-eval-and-critical-thinking.md) | `clarity`, `evals/content.md`, `advisor` | Replicated Fix 1 (`Question 2` ask-back), removed unproven `label-fit` check, and `Opus` `12/12` vs `Sonnet` `7/12` judge regrade |
