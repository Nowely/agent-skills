# Writing-Feedback Study: Empirical Principles for Clarity

- **Date:** 2026-09-26
- **Scope:** `terse:clarity`, prose guidance, genre notes
- **Origin:** Replicated corpus analysis across real multi-project sessions (see [issue #20 discussion](https://github.com/Nowely/agent-skills/issues/20#issuecomment-5854752595)).

## Method & Corpus

- **Sample:** `144` Claude Code sessions across `5` projects (`125` independent dialogues, `1,745` user messages including `278` mid-turn interruptions), yielding `323` distinct writing-feedback episodes concentrated across `51` dialogues.
- **Verification pipeline:** Whole-log verification ensured extraction readers read every assigned turn in full (one partial reader covering `419/1,745` messages was re-run). Bottom-up (`Opus`) and top-down (`Codex Sol`) analyses synthesized principles that were stress-tested across `500` cases (`Codex Luna`), judged independently (`Codex Astra`), and compared against the earlier first study.
- **Outcomes baseline:** Most user acceptances were implicit (`163` move-on episodes vs `35` explicit approvals); one single owner generated the corpus, with `5` dialogues accounting for `148` of `323` episodes.

## Key Findings

1. **Convergence across studies:** Comparing against the prior `23`-principle baseline confirmed `9` principles directly, partially confirmed `12`, surfaced `0` contradictions, left `2` unobserved, and uncovered `15` additional principles.
2. **Template-lock risk (`15/29` revised):** Left unconstrained, `15` of the `29` principles (`20` strong, `9` moderate, plus `1` candidate) risked over-fitting one successful phrasing into a mandatory template. Judge revisions shifted them from rigid rules to context-sensitive prompts (`terse` [ADR-0002](../decisions/0002-distill-prose-rules-by-context-and-drop-unproven-label-check.md)).
3. **Skill selection accuracy (`clarity` trigger benchmark):** Across `14` test scenarios and `2` held-out validation sets:
   - Clean environment: selected in **`78 / 78`** matching runs and **`0`** non-matching runs.
   - Owner-configured environment: selected in **`32 / 33`** matching runs and **`0`** non-matching runs.

## What Carried Over

- Core reader-side questions, six drafting mechanisms, and genre notes inside [`clarity`](../plugin/skills/clarity/SKILL.md) and [`rules.md`](../plugin/references/rules.md).
- Provenance attribution for specific prose principles (`P06`, `P29` / `M31`: warn proportionately to reader blast radius; avoid duplicating volatile source counts unless compatibility/reproduction requires them).
- Open issue tracking (`M34`: avoid treating inherited unmeasured bans as statistical rules without context).
