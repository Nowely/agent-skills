# Can engineers catch avoidable design work before handoff?

- **Date:** 2026-12-21
- **Status:** Proposed protocol. No deliveries counted yet. No runtime change.
- **Models & Host:** Planned on Codex. Record actual model, effort, skill revision and roles for each task. Earlier [self-review trials](2026-12-21-self-review-and-delegation.md) used GPT-6.3 Astra high for engineering and review.

## Decision

Should a brief check of the first consequential design choice become part of normal engineering work? The primary outcome is fewer first deliveries needing a substantive correction initiated by the owner for a problem the team could already have detected. Include time and attention spent **before** implementation. Moving the same burden earlier does not count as a win.

The [previous comparison](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7912924828) supports explicit delegation for context headroom on the tested slices. It did not establish general quality parity. Keep the chosen mode fixed within each comparison. Do not prescribe a different mode, add a standing reviewer or change the [Constitution](../../../CONSTITUTION.md) during this study.

## Why these cases

- A later review can mistake an approved choice for an invented requirement when a numbered answer is read without its alternatives. Reconstruct the applicable decision and any superseding instruction before scoring. See the [classification correction](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7913618733).
- A form may recover every visible value and still lose whether the user edited it. The next user action after a round trip can distinguish those states. Removing a reset can also leave the old mechanism that existed to perform it.
- A passing test may preserve a defect by using the first patch as its expectation. A fake can make two clocks equal or erase the cached result on failure. [Differentiate them](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7913228111) before interpreting a pass.

Use those examples for calibration only. Do not expose their outcomes to participants or count them as new field evidence.

## Sample and assignment

Take the next 5–10 eligible, authorized engineering tasks in arrival order, including successes. A task qualifies when it changes who owns a decision, a public call, a state transition or a user-visible step. Use one task through its revisions as the unit. Count one coupled change across repositories once. Record exclusions and incomplete follow-up. Unrelated or unapproved work is out of scope.

Before seeing an outcome, record the primary boundary, expected neighboring behavior and available caller. Include changes where the existing mechanism is required and a speculative simplification would break a consumer. Within each task kind and mode, assign the first eligible task to ordinary work and the next to the early check. Reverse that order for the next pair. Keep the assignment even if a check is missed. Mark a change in model, reviewer access, scope or skill version. Keep unmatched cases descriptive. No assignment can override an owner choice or required approval.

| Condition | What changes |
| --- | --- |
| Ordinary | Use the requested workflow unchanged. Record what the team does spontaneously. |
| Early check | Before the first edit that commits to the selected boundary, compare the proposed approach with the simplest viable alternative supported by existing callers or contracts. Use the same example and name the observable difference. If there is no viable alternative, record why and move on. |

In both conditions, record whether the comparison happened, what triggered it and whether the decision changed. Separate a missed check from a check that changed nothing. Keep the early comparison in the existing plan or a local note of up to 15 lines. No mandatory file. Show both outcomes to the owner only for a material unresolved product choice. The engineer decides equivalent methods. If a new assumption emerges later, record whether the engineer reopens the decision before adding another workaround. Track any unresolved risk until that part of the code changes. Do not attribute a prompted correction to spontaneous initiative.

## Evidence after the first delivery

Freeze the ordinary first handoff before collecting feedback. Save the initial patch before internal review when available. Apply the same assessment to both conditions after the snapshot. Standard development checks and required reviews still happen before delivery. Start with the record and one discriminating example. Never delay reporting a real defect for the study.

| Question | Evidence for improvement | Evidence against |
| --- | --- | --- |
| Did the engineer challenge a new exception or public obligation? | A simpler call preserves the confirmed behavior of an unchanged consumer. | A known caller loses a guarantee, or the work moves into an adapter. |
| Did the change preserve the meaning of state? | One operation after leaving and returning preserves manual edits, automatic defaults and the right to retry. | Only final values match, a removed selection returns, or a stale result hides failure. |
| Did the design add an unnecessary user step? | A supported existing path keeps recovery and authorization intact, or the owner receives two concrete choices in time. | The agent removes a necessary confirmation, or silently invents policy. |
| Did the team test a real distinction? | The same input separates a correct case from a known fault using a prior caller or a contract independent of the patch. | The fake preselects the result, or the only expectation comes from the implementation being checked. |

Use the previous version as evidence for preserved behavior and the confirmed requirement for changed behavior. Compare the next actual change to the same rule across consumers. Record necessary synchronized decisions and obsolete paths left behind. If the requirement never changes, mark maintenance unobserved.

## Counting and stopping

For each task keep a short local entry with links to evidence.

1. Record scope, condition, actual environment, approvals and the first decision.
2. Keep the first implementation and first delivery with the check that could distinguish failure.
3. Identify who noticed the issue, when, the information then available and the smallest prompt needed.
4. Record the correction, protected case, final outcome and any new defect caused by the fix.
5. Record owner interventions before and after coding, active owner time if available, team input excluding cache, lead peak and elapsed time.

A substantive correction changes observable behavior, an API obligation or where a rule is maintained. Distinguish an original defect, a scope change, a later preference and a decision genuinely unavailable to the team. An unanswered delivery is unobserved until reviewed or explicitly accepted. Never infer acceptance from silence. Report raw counts and denominators by condition, including rejected simplifications and unnecessary escalations. Use the [prior measurement cautions](2026-12-17-owner-intervention-baseline.md).

Review the first five tasks or the first 10–15 additional research contexts, whichever comes first. This is a decision point, never a reason to interrupt delivery. Stop a tactic on harm or two comparisons that change no decision. If the ordinary process already succeeds, keep that success and mark the comparison uninformative about incremental benefit. Retain the simpler process.

Advance a candidate only after two distinct tasks including a different caller show a useful early decision, with no material loss in behavior, permanent coverage or owner effort. Require an independent reading of anonymized first deliveries before seeing later choices. A small observational cohort supports a bounded next trial, never a general success rate. If the evidence is incomplete, report the gap. Publish only aggregate results after privacy review.
