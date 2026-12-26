# When should an engineer revisit a design decision?

- **Date:** 2026-12-21
- **Status:** No field deliveries counted. The [engineering module](../plugin/modules/engineering/README.md#design) incorporates the forecast and comparison. Observations with that version evaluate the combined workflow. The original protocol below remains frozen.
- **Models & Host:** Planned on Codex. Record the actual model, effort, workflow revision and roles. The [earlier study](2026-12-21-self-review-and-delegation.md) used GPT-6.3 Astra high for engineering and review.

## Decision

Does comparing a recorded plan with the first working change reduce preventable owner corrections without harming behavior, maintainability or owner time? The [earlier protocol](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7914386126) relied on the engineer noticing a surprise. The [external review](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7914679801) identified overlap with the [existing engineering rules](../../../CONSTITUTION.md#design--architecture). Test the forecast and comparison together. Do not attribute any gain to timing or a single line of text in isolation.

## Hypotheses

| Question | Useful evidence | Evidence against |
| --- | --- | --- |
| 1. Does a forecast expose an unplanned cost? | A discrepancy prompts an earlier, cheaper decision or a necessary choice before dependent work. | The ordinary workflow already catches it, work shifts to another layer or extra approvals outweigh the benefit. |
| 2. Who owns a transition? | One owner preserves manual edits, defaults and the next action after a delayed response. | Keeping two writers in sync, duplicate notifications or losing a selection creates a new burden. |
| 3. Can the check distinguish the required behavior? | An unchanged caller, a rapid reversal or a failed refresh with cached data exposes a real difference. | The fake rules out the disputed state or the check rejects a valid alternative. |
| 4. Did the original decision really change? | The source shows the chosen alternative, its scope and what later superseded it. | The full choice was available and was misinterpreted. A second document would not restore it. |
| 5. Is the user step or public boundary necessary? | Removing a whole step or obligation preserves a supported recovery path for all affected callers. | A shorter route loses a required confirmation, access check or ability to recover. |

Only the first row changes the process. The others guide assessment. After one or two confirmed field misses due to a misleading fixture, assess a separate, narrow review change. Keep the assessment key and known defects out of the engineer's instructions.

## One fixed intervention

Use the following instruction verbatim for the pilot, transfer and any intervention arm. Freeze its revision before the pilot. Do not add a study file, bug hint, expected answer or task-specific reminder. Use the existing plan. If it already goes to the owner, include the forecast there without another approval round.

> Before editing, record these four lines in the plan. Use “none expected” or “unknown” where appropriate.
>
> 1. State — which components own and write each affected value?
> 2. Callers — what changes in the ordinary call and for existing consumers?
> 3. Effects — which user steps or requests are added, removed or repeated?
> 4. Alternative — what simpler route did you set aside and on what evidence?
>
> At the first working change, before extending it or handing it off, compare the cumulative diff with those four lines. Include new files. Use an existing trace for effects the diff cannot show. If an obligation was added or an assumption failed, compare the best alternative on the same case before building on that choice. Preserve agreed behavior. Surface a material product choice before changing it.

Do not revise the forecast to fit the patch. Record the comparison even if there is no mismatch. An unplanned writer, caller requirement, extra request or recovery step is a reason to investigate, not proof of a defect. If the facts still support the plan, keep it. If no simpler route exists, say why. Charge for the forecast and comparison even on a match. If an effect is unknown, record the gap and use one focused check only if it can change the decision. Never interrupt required tests or delay reporting a real defect.

## Run one stage at a time

1. **Calibrate on one saved case.** For any case from [#195](https://github.com/Nowely/agent-skills/pull/195), use the existing record only. No new model runs, replays or project copies. Reconstruct the four lines from information available before the edit, mark missing expectations unknown and keep later facts separate. Check whether a mismatch was visible early enough to act. A narrow check on a copy is permitted only for a new, authorized case with unresolved evidence. Stop if no actionable opportunity is established.
2. **One pilot on already requested work.** Assign the next eligible task before its outcome. Use the fixed instruction once, with one implementation. At first handoff trace forecast → observed change → decision → protected behavior → owner response. Identify what the team would have done next and which dependent work, if any, was avoided. No mismatch means no opportunity to measure incremental value.
3. **One transfer.** Only after a useful pilot, try the same instruction with a different caller or module. Keep the original result. Stop escalation on harm or a displaced burden. Log no-trigger tasks as such and wait for eligible work. Do not retry the same material to force a win.
4. **Optional comparison.** Only after both cases help and a comparison would change adoption, take one pair at a time. Within each task kind and mode, assign ordinary work first and the intervention second. Reverse the order in the next pair. Keep the original assignment. Keep pilot and transfer out of the pairs. Reassess after each pair.

Enroll before the first consequential design choice and the first relevant edit. Record any pre-existing owner constraints separately. A task qualifies if it changes a public call, state transition, ownership boundary or user step. Already edited work can provide historical evidence only. If no eligible work has been assigned, leave the pilot pending. Count one coupled outcome across repositories and revisions once. Use arrival order and include successes and justified complexity. Do not introduce the experimental question in ordinary work. Preserve all required approvals and reviews. The earlier 5–10 tasks describe a possible observation window across normal work. They are not a launch target. Reassess before going beyond ten observed tasks. Do not infer a general rate from this small sample.

## Assess both conditions the same way

Keep five short entries for each eligible, authorized task, including ordinary work. Reuse existing records. No extra implementation or reviewer just to fill the log.

1. Assignment, actual workflow and roles, scope, decision source and protected caller.
2. Earliest visible cost, next dependent edit and any difference from the original expectation.
3. First patch when available, first handoff, who noticed what and which prompt was needed.
4. Correction, protected outcome, approval or uncertainty and any subsequent cost to change the same rule.
5. Owner interventions and active time before and after delivery where known, incremental research cost, team input excluding cache, lead peak and elapsed time.

A reader first marks the earliest observable cost and next dependent edit from the evidence then available, before seeing the response or later preference. Distinguish no opportunity, a miss, justified retention, a useful change and insufficient evidence. Record ordinary initiative, protocol-driven action and owner-prompted action separately. Use an independent masked reading for disputed or adoption-changing outcomes.

For an asynchronous change, inspect one relevant reversal before its response arrives. After release check the expected value, effect count and next user action. Prefer existing evidence. A logged value without an assertion is an observation. Verify one known failure and a protected outcome when relevant. Compare only after both approaches meet the same obligations. Use prior behavior for agreed preservation and confirmed requirements for new behavior.

## Decision rule

Report all assigned tasks, then **reviewed first deliveries requiring a preventable substantive correction initiated by the owner / reviewed first deliveries**, by condition. Count explicit acceptance or substantive feedback. Silence and acknowledgements stay unobserved. Include changes to behavior, public obligations, rule ownership and demonstrated synchronization costs. Separate new information, later preferences, approved reversals and cosmetic cleanup. Track [owner effort](2026-12-17-owner-intervention-baseline.md) across the whole task.

Use the decision trace for the pilot and transfer. They can support a bounded candidate. Require a comparison with lower owner burden and no material loss in behavior or permanent coverage before recommending general adoption. Keep unmatched cases descriptive. Pause on harm or after two informative checks change no decision. If the baseline succeeds, retain that success and mark the extra benefit unknown. Before further research, name the choice the next observation could change. Publish only privacy-reviewed aggregates.

## Calibration and field status

The [record-only calibration](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7915226947) used one previously studied case. An existing mechanism acquired a different responsibility. Counting added components alone would miss the change in behavior for an existing consumer. The mismatch was inspectable before handoff, but the original task had no recorded four-line forecast. We cannot tell whether the proposed comparison would have exposed it.

Keep the pilot instruction above unchanged. The next step is one eligible assignment before the first design decision. No pilot, transfer or comparison has been counted. No archived implementation was rerun.

## Scorecard

| Part | Model and effort | Check | Decision | Distinct finding | Outcome |
| --- | --- | --- | --- | --- | --- |
| Direction critic | Astra 6.3 high | Set a success criterion before seeing the protocol, then challenged the timing. | Enroll before both design and editing. | The important choice may precede the first edit. | Adopt |
| Protocol reader | Astra 6.3 high | Described how to apply the procedure from the text alone. | Exclude work already edited. | The draft left that case ambiguous. | Adopt |
| Request reader | Astra 6.3 high | Matched requests to evidence and checked publication receipts. | Label the accounting cutoff. | The observed preparation cost cannot price a future pilot. | Adopt |
| Sealed self-assessment | Astra 6.3 xhigh | Recorded scope, claims and limits before the audit. | C1–C4 hold. Answers 1–6 partially supported, 7 holds. | The record cannot establish how cheap a timely alternative would have been. | Adjust |
| Two-step auditor | Terra 6.1 medium | Checked a limited record before reading the self-assessment. | Keep the outcome open. | The record confirmed the counts but could not independently verify the technical history or every role's reasoning. | Adopt |
| Privacy readers | Terra 6.1 medium | Checked outgoing text. | Retain only the general mechanism and aggregate results. | A combination of details could identify the original example. | Adopt |
