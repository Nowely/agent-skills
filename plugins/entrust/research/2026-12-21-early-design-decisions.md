# When should an engineer revisit a design decision?

- **Date:** 2026-12-21
- **Status:** Proposed field protocol, revised before the first assignment. No deliveries counted. No runtime change.
- **Models & Host:** Planned on Codex. Record the actual model, effort, workflow revision and participants. Earlier [self-review trials](2026-12-21-self-review-and-delegation.md) used GPT-6.3 Astra high for engineering and review.

## Decision

Does revisiting a decision at the first unexpected cost of implementing it reduce preventable owner corrections without harming behavior, maintainability or owner time? The [earlier proposal](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7913895451) intervened before coding. The [follow-up](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7914110361) identified a different opportunity. A simpler approach may already be known, but its relative cost may change once the engineer sees the code.

Study one intervention at a time. Observe what happens before coding and at handoff in both conditions. Vary only the response to a new implementation cost. Record ordinary initiative, protocol-driven action and owner-prompted action separately.

## Hypotheses

| Priority | Prediction | Evidence against |
| --- | --- | --- |
| 1. Reopen a choice when its cost changes | Comparing the current approach with the strongest viable alternative before adding the next dependency avoids a workaround or exposes a real product choice sooner. | The ordinary workflow already catches it, the same work moves to another layer, or the owner must resolve more routine questions. |
| 2. Keep one owner of a state transition | Giving one component responsibility for the change reduces synchronization and keeps the next action correct after a delayed response. | A second writer, duplicate notification or extra request appears, or the change loses a manual edit, an automatic default or a required confirmation. |
| 3. Check what the test can actually distinguish | A prior caller, a round trip or an error with cached data can reveal a loss hidden by an otherwise passing suite. | The state cannot occur under the contract, or the proposed check also rejects the protected behavior. |
| 4. Recover the reason behind a decision | Reading the chosen alternative, its scope and later changes prevents counting an approved design as an invented requirement. | The engineer had the complete decision and still misapplied it. Investigate interpretation before adding another document. |

Only the first row changes the process. The others guide the independent assessment of applicable cases. Keep the assessment key out of the engineer's brief.

## Run one stage at a time

Start with one hypothesis. Use the other rows to interpret the result. A review point is a decision about research, never a limit on completing the engineering task.

1. **One saved case.** Use the record up to the first unexpected cost. Locate the changed premise, a viable alternative and a protected outcome. Check whether a different decision was possible with the information then available. Use an existing trace first. If the record settles the diagnosis, skip the replay. Otherwise test one disputed branch on a copy. Stop if the case offers no actionable missed decision.
2. **One pilot on work already requested.** Only proceed if the case exposes an avoidable loss and a plausible intervention. Pick the next eligible task before its outcome. Save the original proposal, then apply the reassessment if a trigger appears. One implementation, no duplicate team or full replay. At handoff, decide whether the check changed a decision, at what incremental cost and with what consequences. This is a feasibility case, excluded from any later paired comparison.
3. **One independent transfer.** Only after a useful pilot, take a different caller or module on the next eligible task. Stop expansion if the change causes harm, displaces the burden or adds no useful decision. Do not retry on the same material. If no trigger occurs, log the result and wait for an eligible observation in ordinary work.
4. **Optional field comparison.** Only if both examples are useful and adoption still depends on a comparison, assign one pair at a time in arrival order. Reassess after each pair. The earlier 5–10 task range describes a possible observation window across normal work, never a launch target. Reassess the study scope before going beyond ten observed tasks, including the pilot and transfer. Stop as soon as another case would not change the decision.

A task qualifies when it changes a public call, state transition, ownership boundary or user step. Count a coupled outcome across repositories and revisions once. Keep successes, justified complexity, exclusions and incomplete follow-up visible. Archived examples never count as field work.

Before work starts, record the primary boundary, the confirmed obligation and an unaffected caller or neighboring behavior. Keep the chosen workflow. In stage 4, within a task kind and mode, assign the first pair to ordinary work then the intervention. Reverse the order for the next pair. Keep original assignments, including missed checks and tasks without a trigger. Treat unmatched cases or changes in model, reviewer access or scope as descriptive. This small series cannot establish general quality parity or a success rate.

## One comparison during implementation

An eligible trigger is the first **new, observable cost** of the chosen approach. Examples include an additional writer for a value, a public parameter that another caller must supply, a duplicate request or a new recovery step. Record its first evidence and the next dependent edit. A larger diff alone is insufficient.

- **Ordinary work.** Use the requested workflow unchanged. No study question is sent to the engineer.
- **Reassessment.** The engineer watches for the same trigger. Before the next dependent edit, compare the current path with the strongest viable alternative on one example. Reuse an earlier rejected option if its original objection can now be checked. Identify which caller would lose what. If none is viable, explain why and proceed. Use the existing plan or at most 15 lines of local notes.

Keep the decision when it still protects a real need. Change equivalent implementation details within scope. When an alternative changes approved behavior, show the consequences and obtain a new decision before changing it. Preserve required approvals and reviews in both conditions. No mandatory file, extra reviewer or owner checkpoint.

After handoff, use the same timeline review in both conditions. From the evidence available at each step, mark the earliest observable cost and the next dependent edit before revealing the engineer’s response or the owner’s feedback. If the record is incomplete, mark it unknown. Distinguish no trigger, a missed opportunity, justified retention and a useful change. A response to an owner hint stays classified as prompted even if the agent later proposes the better solution independently.

## Identical assessment in both conditions

Save the first proposal, the implementation before internal review when available, the first owner-facing delivery and later corrections. Use an existing independent review where available. For a disputed or adoption-changing result, have a reader assess the sources and masked first delivery before seeing later choices. Assess the opportunity from the record as it stood at the time. Never withhold a known defect for the study.

Start with the record. For a disputed claim, select one distinguishing case and one necessary guard. Establish the expected result independently of the current patch. Use the prior version for agreed preservation and the approved requirement for changed behavior. A recorded value without an assertion is an observation. Verify that the check can reject the wrong outcome and accept a valid alternative.

For a task affecting asynchronous state, inspect one round trip at the selected boundary even if nobody reports a problem. Compare the ordinary sequence with an immediate reversal before the response arrives. After release, verify the expected value, number of effects and next user action. Reuse an existing trace or run a narrow authorized check. Missing evidence leaves preservation unconfirmed.

Compare alternatives only after each meets the same requirements. Include new synchronization and any work pushed onto the caller. Count necessary coordinated edits on the next real change to the same rule if one occurs.

## Recording and decisions

Keep five short entries per task in the existing private record.

1. Assignment, original decision and sources, environment, caller and any rejected alternative.
2. First unexpected cost, earliest evidence, first person or agent to notice and next dependent edit.
3. First implementation and delivery, trigger response, and minimum assistance needed.
4. Substantive correction, confirmed outcome, protected case and harm from any attempted simplification.
5. Owner interventions before and after coding, active time if known, team input excluding cache, lead peak and elapsed time.

For each condition report all assigned tasks, then **reviewed first deliveries requiring a preventable substantive correction initiated by the owner / reviewed first deliveries**. Count a delivery once. Count a first delivery as reviewed when the owner explicitly accepts it or gives substantive feedback on that delivery. An acknowledgement or silence is insufficient. A substantive correction changes behavior, an API obligation, rule ownership or a demonstrated need to keep multiple writers in sync. Track purely stylistic cleanup separately. Distinguish new facts, later preferences, approved reversals and original defects. Separately report opportunities, self-initiated actions, study-triggered actions, false alarms and work saved or displaced. Include [owner effort before delivery](2026-12-17-owner-intervention-baseline.md).

Before each extra run, record the unresolved choice and how each possible result would change it. Include setup, history reloads, helpers and repeated checks in research cost, separately from delivery. Do not add a reviewer or a complete test cycle merely to fill the record. Stop a tactic on harm or after two informative checks that change no decision. Never interrupt delivery for a research threshold. If no triggers occur or the baseline succeeds without help, keep those cases and label the added benefit unknown. The pilot and transfer can justify a bounded candidate. Require a comparison with lower owner correction burden and no material loss in behavior, permanent coverage or owner effort before recommending general adoption. Unknown evidence stays open. Reconsider the earlier pre-code comparison separately if the loss consistently predates implementation. Publish only privacy-reviewed aggregates.
