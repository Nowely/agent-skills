# When does a Principal Engineer act before the owner has to ask?

- **Date:** 2026-12-21
- **Status:** Proposed field study. No assignments, results or change to installed skills.
- **Models & Host:** Planned in Codex. Record the actual host, model, effort, mode, loaded instructions and revision of each observation.

## Decision

Can the engineer identify a consequential assumption, establish its effect and act before the next change depends on it? The goal is fewer preventable owner corrections without shifting the work to earlier approvals or losing behavior, coverage or maintainability. Principal Engineer describes the expected judgment of the engineer already responsible for the change. It adds no role.

Use the [engineering module](../plugin/modules/engineering/README.md) merged in [#197](https://github.com/Nowely/agent-skills/pull/197) as the baseline. Verify what the engineer actually received. A merge alone does not establish which version a working session used. Separate earlier versions and the [original forecast protocol](2026-12-21-early-design-decisions.md).

## Why this remains open

- In the [handoff trials](2026-12-21-engineering-handoffs.md), both engineers stopped a duplicate effect when given a trace. Seeking that trace without a hint is a separate decision.
- In the [later review](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7921883969), a reader raised a concern after seeing additional evidence. Another engineer opened relevant material but did not include that concern among the reported priorities. We cannot infer what the engineer noticed privately or which concern mattered most.
- In the [second design pass](2026-12-21-second-design-pass.md), reconsideration exposed a trade-off and sometimes lost a useful outcome. Keep the first proposal available. Preserving a justified mechanism can be the best result.

## First observation

Take the next authorized task in arrival order with a shared caller, user-visible transition or changed decision. Enroll before a consequential design choice or edit. In a private study record, mark the confirmed outcome, a nearby behavior to preserve, the next dependent action and the observation window. Keep this record out of the working brief. If the next action is unclear, record when it becomes identifiable. One connected change across projects counts once. Keep the ordinary workflow and its required checks. Give no experimental hints.

Use the first available plan, working change, review and delivery. At each point record only what was then available. A material opportunity requires both a credible consequence and an alternative still within reach. The deadline is the first dependent action or first handoff, whichever comes first after the signal. If the timing cannot be established, mark it unknown. Keep successes, tasks with no opportunity and unfinished windows. If there are no competing risks, leave prioritization untested. Reassess after at most three consecutive assignments without a usable contrast.

**Start with prioritization.** For example, an update saves the right value. The next action could still overwrite a manual choice. Another concern is duplicated rendering. Did the engineer examine which consequence reaches a user, fix or escalate the important one and justify any deferral? If the next action is demonstrably unaffected, an unsupported blocker is a cost. Never plant a defect in live work.

## Five hypotheses

| Direction | Prediction to check before an owner hint | Counterexample or protected outcome |
| --- | --- | --- |
| Architecture | When a shared mechanism grows, checking who needs it exposes a simpler boundary or justifies retaining it before a second consumer changes. | A caller relies on the only recovery path. Removing it or moving synchronization into every caller fails. |
| Prioritization | With competing concerns, tracing the affected action changes what the engineer handles first. Explicitly defer lesser risks with a reason. | A cosmetic issue outranks a reproducible loss, or a hypothetical edge blocks an otherwise sound delivery. |
| Design and UX | When stored data can differ from what a person can see or do, the engineer obtains and uses the missing view or transition evidence. | A correct payload hides a lost selection. Conversely, an intentional read-only summary meets the agreed task and needs no new controls. |
| Requirements | On revision the engineer applies the changed decision, keeps an unrelated guarantee and stops enforcing the superseded assumption. | An accepted migration is reopened as a defect, or a separate constraint disappears. Locate the first loss in the [authored task or handoff](2026-12-20-delivery-retrospective.md). |
| Maintenance | At the first later request to change the same rule, the consumer still works and one place owns the rule. A necessary migration counts separately. | A smaller first patch causes duplicated edits, weaker permanent tests or a broken caller. Without a later request, the outcome stays unknown. |

## Locate the first observable gap

A reader marks the opportunity and the strongest competing risk from the contemporaneous evidence before seeing the owner response. Before opening the outcome, name the observation that could confirm or refute the risk. Reserve a second reader for disputed findings or decisions about adoption. Omission from a short answer leaves awareness unknown.

| Observable record | Next decision-changing check |
| --- | --- |
| Data existed but receipt is unverified | Compare the original with the delivered brief, accessible paths and actual reads. A broken handoff goes back to its source. |
| Evidence reached the engineer but no consequence was recorded | Compare an ordinary second look with a request for the most consequential user or caller outcome on the same input. |
| Risk recorded but priority unclear | Check what was protected instead. A justified deferral counts separately. Test whether a competing risk actually reached another consumer. |
| Risk identified in time, no action | Inspect authority and timing. A material product choice warrants a recommendation and owner decision. An equivalent technical choice is the engineer's. |
| New fact or changed preference arrived later | Update the decision. Exclude it from preventable corrections. |

## Experiments and cost

Keep the original solution and authorization intact. Use existing evidence before commissioning a new read. No extra owner round for research. Before a comparison, record the expected incremental time and team cost, the decision at stake and the stopping point. Reconsider material overruns separately from required engineering checks.

1. **Observe one ordinary delivery.** Reuse existing artifacts and required review. No extra implementation, reviewer or test suite for measurement. If the team acted first, credit the actual role. Without a miss there is no basis to expand this case.
2. **Diagnose one confirmed miss.** Freeze the last uncontaminated input. From that point, compare two isolated read-only continuations with the same model, effort, tools, sources and response budget. Ask one for a routine second look and the other to prioritize the outcome at greatest risk. Neither prompt names a defect. Both must propose an action and a consequence that can be checked. Score recovery only when it would change the pending decision and contemporaneous evidence supports it. If both recover, the special prompt has no demonstrated advantage. If only a later owner question helps, check whether it supplied a missing fact. A prompted recovery demonstrates capability only. If neither recovers despite adequate inputs, investigate the missing knowledge before changing the workflow.
3. **Test one change at the first gap.** Only if diagnosis identifies a specific remedy, compare the ordinary process with one change on an unseen opportunity and a protected neighbor. For example, supply an unavailable source, contrast the next user action with the stored value, or preserve the previous decision beside the revision. Freeze both recommendations before edits and judge them under neutral labels by the same criterion. Change one factor. Implement only the selected path and check its actual behavior. The unbuilt path remains a prediction.
4. **Transfer once.** After a useful change, repeat the masked comparison on another task or caller with a different example and the same rule. Obtain an independent ordinary proposal there too. Without it, report a successful application at most and withhold credit for improvement. Reassess after each step. Allow one pair of short readings per comparison, one focused check of a disputed effect and one transfer. No batch launch or model replay of the archived studies.

Follow [controlled comparisons](../plugin/skills/rnd/references/research.md) for isolation, input verification and masked scoring. Keep test keys and later outcomes away from participants. Do not delay a real fix to run a comparison. No use of private material beyond the approved scope.

## Evidence to retain

Use five entries in the private research log. Reuse artifacts already produced by the work.

| Entry | Minimum evidence |
| --- | --- |
| Assignment | Version actually loaded, role, confirmed goal, protected outcome and deadline |
| Opportunity | Earliest available signal, what reached the engineer, competing priority and a refuting example |
| Action | First proposal, first person or tool to raise the issue, first action, time and any preceding prompt |
| Result | Before and after for the selected path, protected case, first delivery and owner response or unknown |
| Follow-up | Next change to this rule, unneeded approvals, rework, time and team cost, or reason unobserved |

## Score and stop

- **Owner corrections.** Divide reviewed first deliveries requiring a preventable substantive correction initiated by the owner by all reviewed first deliveries. Record explicit acceptance or substantive feedback through the next revision or task closure. Report total enrolled, reviewed and unknown counts. Silence is unobserved. For the strict numerator require the owner to identify the issue and a correction to follow. Report general requests for another look separately. Earlier [owner observations](2026-12-17-owner-intervention-baseline.md) use different units and cannot serve as a control.
- **Initiative.** Among confirmed opportunities, report timely decisions by the responsible engineer, automatic team review, explicit study prompt and owner intervention separately. Mark who first raised the issue and who verified it. Count the same loss once. A general request for review is an intervention if it precedes the finding. A timely decision needs evidence, an action or a material choice surfaced before the deadline, and a preserved neighboring outcome.
- **Cost and harm.** Record unnecessary approvals, false blockers, time spent by the owner before and after delivery where known, uncached team input, elapsed time, coverage loss and later rework. Unknown time is not zero.
- **Decision.** Retain the baseline on a tie. Stop on harm, an already successful control or two informative checks that change no decision. Run a direction checkpoint before expansion and an independent retrospective at the decision boundary. Two independent cases where the selected change preserved the protected outcome and improved the decision before an owner prompt justify a bounded candidate. Require a separate field comparison showing lower owner burden before claiming general benefit. Publish only verified aggregates.
