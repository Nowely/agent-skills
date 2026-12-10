# `rnd` Engineering & Skill-Review Findings

- **Date:** 2026-12-04
- **Scope:** `entrust:rnd`, `entrust:review`, `AGENTS.md`, [`ISSUES.md`](../ISSUES.md) (`E186`, `E188`, `E194`, `E245`)
- **Origin:** Synthesis of `rnd` development (`v1`–`v3`, dense rewrite rounds 1–13, Research route, session retro) and seven iterations of upgrading `review` to audit agent skills (`v0`–`v4`).

## Key Empirical Findings on `rnd`

### 1. Structural Carriers vs. Prose Caveats

- Appending prose rules for individual paper objections bloated `rnd/SKILL.md` from `9,221` to `19,825` characters across 47 commits without landing improvements on downstream tasks (`v1`–`v3` missed landing gates; `v3` scored `68.9` vs `68.0` on Create at `2.2x–11.6x` host cost).
- Across 19 recorded `Change` sessions, deterministic CLI gates ran reliably (**`18 / 19`** ran `check.mjs`), while body-only prose close-out requests executed only **`1 / 19`**. When a prose sentence named reflection judges inside `C2`, the session queried the owner and started zero judges ([ADR-0001](../decisions/0001-keep-skill-instructions-dense-structured-and-trusted.md)).
- Usage audit of 33 recorded `rnd` sessions (`scan.py`): `Create` opened nearly every reference file (`14/14` `analysis.md`, `13/14` `structure.md`/`checks.md`/`critics.md`), whereas `10/19` `Change` sessions opened only `SKILL.md`.

### 2. Dense Rewrite & Fresh-Reader Diminishing Returns

- Iterative prose tuning against fresh-reader paper marks plateaued (`20 -> 26 -> 19` findings, `14` of round 12's `19` fell on lines rewritten in round 11), while live round-13 Sonnet runs hit only **`2 / 13`** reached paper findings (`E186`), proving paper `guesses` over-report ([ADR-0002](../decisions/0002-treat-paper-findings-as-hypotheses-and-preserve-idle-lines.md)).
- **Minimal subtraction (`e117`):** Stripping `Change` fact-preservation invariants caused both bare host (`51/54`, fact 23 mutated) and stripped probe (`52/54`, fact 23 mutated) to silently drop values `present rnd` preserved (`54/54` across `C1`/`C2`), confirming the rule's core mechanics work when isolated.
- **Held-out round 13 (`handoff` Create & `E168`):** Dense `rnd` satisfied key cross-host obligations (`agents/openai.yaml`: `20` met, `7` part, `3` not met) the bare host missed (`20/6/4`, `key requirement not met`, `1` must-not violation). Notice an active defect surfaced: sessions given a copy of `rnd` outside the repo still executed the checked-out repository's `check.mjs` instead of the candidate's (`E188`).
- **Retro usability:** Two cold readers tracing exported session folders surfaced stops/guesses around retro `AGENTS.md` scope and missing `evidence` rule locations (`E194`), while headless container probes noted headless nested `claude` runs did not load repo instructions automatically (`2.1.332`).

### 3. Research Route & Retrospective Separation

- Extracting the shared research method into installed `rnd/references/research.md` keeps external repos portable ([root ADR-0002](../../../decisions/0002-keep-shared-research-method-in-installed-rnd-skill.md)).
- Separating cold-start reflection defaults (`Change` auditor missed `0` voluntary runs in `C6`, so auditor runs on every `Change` & `Create` by default: [ADR-0003](../decisions/0003-retain-structured-reflection-across-rnd-routes.md)) and storing scratch runs outside git ([ADR-0006](../decisions/0006-isolate-temporary-run-dirs-and-record-distilled-outcomes.md)) curbed leakage and unrequested stops.

## Key Empirical Findings on Skill Reviews (`review` `v0`–`v4`)

| Review Mode / Version | Material | Wall Time | Agent Tokens (turns) | Architectural Takeaway |
| --- | --- | --- | --- | --- |
| `v0` baseline (`08ee1d4`) | Whole `rnd` diff | `59 min` | `2,813,848` (`9` turns) | Focused on scripts/code (`11` `ran` findings in `check.mjs`); lacked flow graphs & skill structure views. |
| `v1` (`89aa996`) | Whole `rnd` diff | `60 min` | `2,734,271` (`9` turns) | Added route views and `confirmedBy`; still needed finer prose-meaning mapping. |
| `v3` (`10eab2f`) | Whole `rnd` diff | `~58 min` | `2,252,026+` (`9` turns) | Introduced semantic `Meanings` (`351` meanings), **Diff** tab (`g f`), and interactive phase graph ([ADR-0008](../decisions/0008-use-phase-graph-and-diff-terminology-in-review-ui.md), [ADR-0010](../decisions/0010-review-skills-by-meanings-and-scripts-by-jobs.md)). Blind `T2` meanings-only review returned `20` findings (`12` confirmed by verifier: `E245`). |
| `v4` continuation (`7a7c9d9`) | `1,058`-line update (`37/88` unchanged blocks carried) | **`28m 15s`** | **`976,132`** (`4` turns, `<= 43%` of `v3`) | Skipping 5 helpers on baseline updates halved wall time and >57% of token cost, anchoring `single` reviewer default for continuations vs `multi` for cold whole-skill audits ([ADR-0011](../decisions/0011-default-whole-skill-reviews-to-multi-agent-and-updates-to-single.md)). |

- **Gate & grounding fixes discovered along the way:** Backtick value changes (`xhigh -> high`) bypassed `check.mjs`'s short-word/code-span filter (`E207`); `ground.mjs` restricts folder-wide citations exclusively to `research/` ([ADR-0009](../decisions/0009-restrict-folder-citations-and-unify-run-confirmation-wording.md)).
