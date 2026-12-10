# Clarity Field Evaluation & Grader Calibration

- **Date:** 2026-09-29
- **Scope:** `terse:clarity`, `evals/content.md`, `entrust:advisor`
- **Origin:** Multi-arm content harness runs (`$17.43` paid eval cost), blind human-aligned Opus readings, Sonnet vs. Opus grader regrades, advisor probe, and trigger isolation fix.

## Intervention Outcomes (`pr35-field.json`, 3 runs/arm on Opus 5.5)

Five fixes motivated by a real long-thread field failure were tested with `clarity` forced on (`after` vs `pr35-before`):

| Fix tested | Target grader (Rerun / Conf.) | Blind reader (Rerun / Conf.) | Status |
| --- | --- | --- | --- |
| **1. Ask owner what comes back (`Question 2`)** | **`3/3` vs `1/3`**, **`2/3` vs `0/3`** | **`3/3` vs `1/3`**, **`3/3` vs `0/3`** | **Kept & replicated:** Writer cleanly surfaced unresolved two-way choices to the owner across two rounds. |
| **2. Form matches neighboring texts** | `1/3` vs `3/3`, `1/3` vs `0/3` | `1/3` vs `3/3`, `2/3` vs `2/3` | **Inconclusive:** Initial delta did not replicate; confirmation grader disagreed with blind reader on `3/6` answers. |
| **3. Lead with the conclusion list (`list-first`)** | `1/3` vs `0/3`, `1/3` vs `1/3` | `1/3` vs `3/3`, `3/3` vs `3/3` | **Inconclusive (ceiling/grader defect):** Models frequently opened with item counts/lists under both arms; Sonnet grader failed compliant answers (`3/6` and `4/6` disagreements). |
| **4. Quote actionable verification checks** | `3/3` vs `3/3`, `3/3` vs `2/3` | `3/3` vs `3/3`, `3/3` vs `3/3` | **At ceiling:** Baseline already quoted checks (`E` ceiling effect). |
| **5. Heading / label-fit check** | `2/3` vs `0/3`, `2/3` vs `1/3` | `2/3` vs `0/3`, `2/3` vs `1/3` | **Removed (PR #39):** First phrasing failed (`3/3` kept `"No database"` under `Requirements`); second failed frozen confirmation threshold. |

## Grader Reliability Finding (`Sonnet` vs `Opus`)

Four Sonnet automated graders proved unreliable (`>= 2` disagreements out of `6` answers against the blind reader triggers exclusion as an instrument defect):
- `list-first` failed outputs opening with `"I count three jobs..."` followed immediately by the matching table despite explicit criterion allowances.
- `steps-correct` scored `0/3` and `3/3` on identical `Steps` text across two runs.
- **Regrade on `12` verbatim Haiku-echoed rerun answers (`cases 1 & 3`):** Sonnet matched expected verdicts on **`7 / 12`** (`facts-correct: 4/6`, `list-first: 3/6`), whereas **`Opus` agreed on `12 / 12` unanimously** (Note: verdicts were authored alongside reworded criteria on the rerun set, confirming strict instruction adherence rather than fresh generalization).

## Related Checks

- **Advisor premise probe (`entrust`):** `4 / 4` Fable advisors caught a planted false config premise both with and without an explicit prompt to list premises; adding the ask shifted output format from open questions to explicit source-checked annotations.
- **Trigger isolation (`E99`):** Fixed control sessions accidentally loading installed `terse` (`1/1` isolated control clean; `1/1` candidate run loaded candidate only after baseline `3/3` trigger match on `ticket-check`).

## What Carried Over

- Retained Fix 1 (`Question 2` ask-back) and removed Fix 5 (`label-fit`) per [ADR-0002](../decisions/0002-distill-prose-rules-by-context-and-drop-unproven-label-check.md).
- Updated [`evals/content.md`](../evals/content.md) to mandate `--judge-model opus` for nuanced `pr35` cases ([ADR-0003](../decisions/0003-verify-claims-against-code-and-use-opus-judge-for-nuanced-graders.md)), keeping `pr35` fixtures as historical regression benchmarks.
