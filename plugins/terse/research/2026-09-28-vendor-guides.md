# Vendor Prompting Guides & Documentation Process Audit

- **Date:** 2026-09-28
- **Scope:** `terse` (`audit`, `rethink`, `rewrite`), repository skill specs, prompting practices
- **Origin:** Regression autopsy across 9 historical rounds, Anthropic/OpenAI documentation mapping (`173` + `216` claims), and live README rethink/rewrite rounds.

## Key Findings

### 1. Why Document Rewrites Regressed (`25` historical failures)

- Auditing 9 prior rounds showed naive explanations failed: simply executing declared checks would have caught `4/25`, the existing ledger `2/25`, explicit writer rule breaches `7/25`, while `12/25` stemmed from missing unmeasured evidence (`15/25` introduced lifecycle claims written from inference rather than execution).
- **Pre-freeze verifier probe:** A blind post-draft verifier run caught `6/10` planted defects (`n = 1`), demonstrating value for independent checking alongside executed word-count diff instrumentation (`round.mjs`), whereas multi-rule static transition formulas failed on subtle rewrites (`c2-design-critique`).
- **Reader calibration limits:** Self-reported "clear" ratings did not correlate with reader accuracy (readers reporting no confusion answered wrong, while confused readers answered correctly—measured answer keys + quoted sources outperformed comfort ratings). Reader binary checks showed `2/7` label flip noise across unchanged text.

### 2. Shape Before Prose

- Owners rejected drafts in early rounds (`70–93` min full deep runs) when the writer polished prose over the wrong macro structure (`M29`, [ADR-0001](../decisions/0001-require-shape-agreement-before-rewriting-prose.md)).
- Agreeing document genre, audience, and section deliverables first (`rethink`) drove repair regressions down to `0` (`1 -> 0 -> 0` across Waves 11–15).
- Rigid "no invented problems" or de-contextualized checklists harmed real technical READMEs (`M30`, `M32`, `M33`): `21/37` readers rejected navigation/badges ahead of purpose, while praising explicit opening problem lines.

### 3. Vendor Prompting & Skill Guidance Refresh

- **No guidance withdrawn:** All `105` baseline claims (`59` OpenAI, `46` Anthropic) remained intact on refresh, plus `216` new mapped claims across Opus, Claude Code skills docs, and Skill Authoring Best Practices.
- **Skill vs. prose divergence:** `51` of `85` core claims mapped specifically to model-execution briefs (`SKILL.md`, briefs) and were marked inapplicable (`unknown`) to human-facing technical documents—vendors provided zero controlled evidence that agent prompting habits directly improve human comprehension (`no-document` baselines absent).
- **Compaction size cliff (`5,000` tokens):** `SKILL.md` files exceeding `5,000` tokens risk silent truncation during Claude Code compaction re-attachment (observed dropping trailing sections on `codex/SKILL.md` at `5,510` words).
- **Model-split verification:** Vendor recommendations diverged by model family (fresh external verifiers required for Codex-class runs; unnecessary under Opus self-checking in single-pass contexts, though live `terse` evidence still mandates verification for document repairs).

## Limits & What Carried Over

- Vendor documentation states argued principles rather than controlled human-readability trials; every adopted change still requires runnable validation.
- Anchored `scripts/skills.test.mjs` shared skill size/linking checks (`M1`–`M6`, skill genre note [`skill-page.md`](../plugin/references/genres/skill-page.md)), and established `terse` [ADR-0001](../decisions/0001-require-shape-agreement-before-rewriting-prose.md) and [ADR-0003](../decisions/0003-verify-claims-against-code-and-use-opus-judge-for-nuanced-graders.md).
