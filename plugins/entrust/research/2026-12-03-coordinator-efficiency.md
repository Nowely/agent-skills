# Coordinator Efficiency & Context Composition

- **Date:** 2026-12-03
- **Scope:** `entrust:orchestrate`, `prepare-feedback` (now `retro`), repository knowledge hygiene
- **Origin:** Context/cost attribution across `11` historical sessions (`A`–`K`, 2026-11-11 to 2026-12-03) plus a live `orchestrate` audit run (`curse-of-knowledge` + `records-audit`).

## Key Measurements

- **Context growth parity:** Loading `orchestrate` (`Session A`: `356` coordinator calls, `84k -> 760k` context, `50` agents, `$328` total session spend) yielded `1.9k` tokens/call growth—within the same range as un-skilled full sessions (`1.5k–2.8k`/call).
- **What changed in context mix:** `orchestrate` shifted coordinator intake from raw **shell output** (`0.10` share vs `0.29` median without skill) to **subagent returns** (`0.39` share vs `0.05` median). Across sessions without the skill, shell output dominated (`0.33` token-calls); in long compacted windows, the coordinator's own output dominated (`0.40`).
- **Return bloat (`14` returns = `116 KB`):** In the live run (`114`-call snapshot), coordinator input-side share was `$9.13` of `$57.64` estimated spend (`16%` of dollars, `7.1%` of cache-read tokens). `6 of 13` structured subagent returns exceeded 30 lines, contributing `27–31%` of context growth (`~3k` tokens per large handback) even when prose caps existed in the skill page.
- **Moving read/shell work to subagents:** Estimated counterfactual savings of offloading ~25% of coordinator context (`~9–12 USD` of `~42 USD` input-side cost vs `~3–4 USD` per helper) is near break-even in dollars, paying off mainly by buying context headroom past `~600k` tokens.
- **Coordinator model pricing:** At `98%` cache reads, a `Fable` coordinator costs `~1.13–1.71x` an `Opus` coordinator (median `1.28–1.38x`) and roughly `<= 5%` of total multi-agent run spend; a `Sonnet` coordinator costs `~0.5x`. (Exact `n=1` judgment differences vs Opus could not generalize model quality.)

## Context Loss, Compaction & Repository Hygiene Findings

1. **Curse of knowledge (`12/26` prescribed vs `6` improvised, `6` ambiguous, `2` card conflicts):** Fresh coordinator turns re-improvised mechanics missing from the post-compaction re-read: preserving verbatim request + standing grants + agent IDs (`0/3` continued agent IDs logged across sessions with `17` and `19` continuations), surfacing over-budget return sizes structurally, and tracking the final verifier on `card.md`.
2. **Stop-hook commit nudges:** Accounted for `11/78` turns (`18%` of context reads in the live run)—identified as harness behavior rather than something skill prose should fight.
3. **Record lookup & noise cost (`990` coordinator calls / `~679k` estimated tokens across `11` sessions):** Historical record reading split across raw `research/` runs (`50%`), verbose `CHANGELOG.md` (`27%`), `ISSUES.md` (`13%`), and `DECISIONS.md` (`10%`). Audit uncovered `17/46` (`37%`) unindexed runs, `13` runs lacking READMEs, `848/2,969` stale relative links, and `12` home-path leaks.

## Rejected Specs & Resulting Decisions

- Rejected speculative tooling lacking active consumers ([ADR-0014](../decisions/0014-reject-unneeded-brief-lint-and-duplicate-role-tables.md): `check-brief.mjs`, `lint-draft --phase`, duplicate model-role tables).
- Codified standing team/PR-push cadence ([root ADR-0001](../../../decisions/0001-agree-subagent-teams-once-and-push-work-continuously.md)), `executor` tier terminology ([ADR-0012](../decisions/0012-route-mechanical-single-worker-edits-by-property-and-reserve-executor-term.md)), and the architectural shift to slim changelogs, ADRs, and flat research records ([root ADR-0004](../../../decisions/0004-store-per-plugin-design-adrs-and-distilled-research-only.md)).
