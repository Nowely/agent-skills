# When does a Principal Engineer act before the owner has to ask?

- **Date:** 2026-12-21
- **Status:** Revised after [external review](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7922708091). [Next experiments](#next-experiments-after-the-implementation-review) planned after the [follow-up on design and review](2026-12-21-initiative-and-review.md). Two initial diagnostics are recorded below. No field assignments or changes to installed skills.
- **Models & Host:** Planned in Codex. Record the observed host, model, effort, mode, permissions and loaded revision per participant.

## Decision

Can the responsible engineer obtain decisive evidence, act on the right risk before another change depends on it and leave the owner less work? Principal Engineer describes judgment within the existing role. Keep the engineer accountable for the choice even when someone else gathers evidence.

Two hypotheses drive the study. Architecture and UX are settings for evidence discovery. Prioritization concerns what happens once evidence is available. Requirements are an input check. Maintenance is a delayed outcome. Observe both hypotheses on the same ordinary tasks, then test one change at a time.

## Next experiments after the implementation review

The [cycle review](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7926870223) and [structural alternatives](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7927011026) suggest testing where an engineer takes on extra work. The goal is to prevent an unnecessary responsibility before first delivery while preserving required outcomes and avoiding extra owner decisions. Score prevention and later correction separately. The following comparisons are planned.

### 1. Find the first avoidable commitment

[The consultation example](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7926617807) grew by 199 net lines outside the test file and 296 in it. The recommendation already included a consultation's own report, actual continuation of the thread and activity during the pause. The exercise treated that plan as approved. Only a duplicate model check is clearly redundant so far.

Start with the saved copy, without new model runs. Trace one responsibility through the request, design, approval, handoff and code. Does the checker need to match all nine status lines itself given [the adapter's confirmation and recovery behavior](../plugin/modules/adapter/external.md#4-read-the-result)? Try removing or substituting that check. Reject a wait followed only by status. Preserve recovery of a damaged return. Keep the 15 scored outcomes, including seven later additions, separate from four unresolved cases. Map the guarantees in the 39 author checks before claiming equivalence. If no material avoidable work is established, use this case for calibration only.

Choose one first pair where the mistake could have been avoided.

- **Plan or handoff.** If the commitment appeared before approval, separate the engineer's proposal from confirmed outcomes. If the recipient instead lost a decision, test delivery of the same decision. Never remove an actual approval.
- **Implementation (1A).** Compare ordinary delivery with a short statement of obligations and deferrals in the existing plan. Freeze the first working diff. Restore any protection required by a real caller or contract. Split implementation into two turns only if the stated boundary was ignored.
- **Review (1B).** On an identical diff compare ordinary review with tracing disputed additions to a requirement or reachable failure. If the patch still defines the target, have a reader sketch necessary behavior before seeing it. Match turns with an early-exposure control. Verify proposed removals in code.

Protect [warning recovery](2026-12-21-second-design-pass.md#what-changed-on-the-same-input) with the policy explicit in the control. The prior study preference was not a settled product requirement. Track code, tests and added duties separately. No line ceiling or removal quota.

### 2. Test the evidence

- **4A–D.** Check actual module exposure separately from judgment. On a missed UI consequence try a broader trigger before duplicating guidance. With access fixed, test a target and a working sibling on the quote case. If the caller was missed, try a read-only inventory. If a risk was seen but deferred, record the potential loss and what would disprove it before blocking work.
- **3A–B.** Start by checking the intended assertion against the original behavior or a disabled guard. If a gap remains, try two faults chosen from the contract before reading earlier findings. Require success on working code. The six known faults are calibration only. Try a separate scenario author only on a surviving gap.

### 3. Challenge the feature and preserve the decision

- **2A–B.** Trace the trigger, state, visible outcome and next available action. Try the existing route without the proposed mechanism. Use a blind alternative only on a miss. Include a control where removal breaks a required recovery action.
- **5A.** Test a decision revised across turns in each coordination mode. Accept the retired path and catch a regression for the unchanged caller. Only after a loss, reference the current decision, superseded scope and exclusions from the same authoritative source.

Use the [comparison and adoption rules](#score-and-stop). Screen with a single matched pair and a protected neighbor. A cheap check of saved exposure records may run alongside the first audit. Combine only distinct verified gains and measure the incremental benefit. Two failures close the intervention too. Test a new explanation only with new evidence. Replays do not count toward the two independent new tasks.

## Establish the baseline

The reference is the [combined workflow at the merge of #197](https://github.com/Nowely/agent-skills/commit/cbd35750b2a8076e880a3bef49092b5c14b12757), including its [engineering module](../plugin/modules/engineering/README.md). [Entrust 0.66.0](https://github.com/Nowely/agent-skills/releases/tag/entrust%400.66.0) predates that merge. Before enrollment, verify the actual loaded entry point and module against the reference, with a revision or content digest. An explicitly loaded checkout can qualify. Record different revisions separately. Unknown exposure cannot establish an RC2 result. Record whether each delegate received and opened the relevant section or its contents.

Check the original request, analyst questions and answers, interim owner messages and current decision source against the brief actually received by each engineer and reviewer. Identify the caller guarantee that still holds, any approved replacement and its scope. If a necessary decision is missing, restore the authoritative source and mark the first loss. Keep the affected judgment out of the initiative comparison. Do not silently repair a brief and count it as an ordinary success.

**First cheap diagnostic if that handoff fails.** Give a reviewer the current decision source on an approved migration with a neighboring unchanged caller. The reviewer must accept the intended change and still catch a broken surviving guarantee. If the ordinary handoff already achieves both, leave it alone. A missing input in a study fixture alone cannot establish a defect in the shipped workflow.

## Two hypotheses

| Hypothesis and observable trigger | What would support it | What would count against it |
| --- | --- | --- |
| **A. Evidence discovery.** A first caller, writer, user action or state transition is introduced or changed. | Before choosing a boundary, the engineer finds actual readers and writers. When data drives a UI or caller, they trace one step beyond the stored result to what a person can see or do next. This changes a decision or identifies a justified exception. | The ordinary workflow already does this. A deliberate read-only view works, or the extra search adds work without changing a decision. |
| **B. Risk selection.** Evidence reached the engineer and there are competing actions. | One focused check of a plausible high-impact loss takes priority over an easy cosmetic change. The engineer corrects the loss or explains a defensible deferral and what would reopen it. | An unsupported concern blocks a sound change, a more consequential issue is displaced or the same decision would have been made without the intervention. |

Distinguish access, receipt, inspection, a stated consequence and action. An attachment being opened does not show comprehension. Absence from a short priority list does not prove a deliberate dismissal. If interpretation and ranking cannot be separated, record that uncertainty. See the [earlier observation](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7921883969).

**Test the consequence.** A plausible risk can merit a cheap probe. Count speculative code, an unsupported blocker or a needless escalation as a cost. Credit a blocking correction only for a reachable case with a concrete user or caller loss supported by a trace or contract. An unresolved product choice needs two feasible outcomes that differ materially. Record the initial proposal before reconsideration. On a routine change reward a sound decision with zero avoidable questions. A hypothetical failure alone earns no credit for extra code or escalation.

## Run order

1. **Observe ordinary work.** Take the next authorized tasks in arrival order, one at a time, before the first design choice or edit. Include first consumers, state or user-step changes and requirement revisions. Count a coupled change across projects once. Tag task type, affected boundaries, mode and available evidence before the outcome. Keep the study record private. Add no hints, demand for alternatives, extra roles or special checks to the ordinary brief. Inspect the first delivery immediately. Reassess after three assignments, extending to five only for a named missing contrast. Diagnose an informative miss as soon as it occurs.
2. **Locate the earliest gap.** Before seeing later feedback, a reader records the earliest signal, what could still change, the strongest competing priority, one protected outcome and a refuting observation. The deadline is the next dependent action or first handoff after the signal, whichever comes first. If the input was unavailable, check the handoff or access first. Confirm an opportunity only if a reachable material loss or real choice could have been addressed with evidence available before that deadline. Record no opportunity when no such choice existed. Leave unverifiable timing or access unknown.
3. **Choose one diagnostic.** Use the routes below only on a confirmed gap. Preserve the actual first recommendation. A prompted recovery demonstrates capability. It cannot retroactively earn initiative.
4. **Try to disprove the remedy.** Before live transfer, use one clean, read-only case with a tempting but unreachable risk or a safeguard needed by an existing caller. Reject a false blocker, an unnecessary owner decision or removal of the safeguard. Stop if the ordinary control already solves the target problem.
5. **Compare and transfer.** For a supported remedy, freeze two recommendations on a new case before editing. Compare the ordinary process with one change. Mask labels and judge both against the same requirement and protected example. Implement only the selected path with the usual approvals. Verify its actual effect. The other path remains a prediction. After a useful result, repeat once on a different new task with an independent ordinary proposal. Without that proposal, report application only.

### Choose the diagnostic by the gap

- **A, missing evidence.** Inspect which sources were available, which the engineer sought and where the trail stopped. Preserve the same tools and access for both arms. Compare ordinary discovery with one targeted change to how the engineer locates the actual caller or follows a state into the next action. Observe what they retrieve without supplying the missing artifact. If retrieval is impossible, an assisted reading tests interpretation only.
- **B, evidence present.** From the same pre-prompt snapshot and evidence, compare one routine second look with one request to prioritize the outcome at greatest risk. Keep sources fixed. Both must name an action and a verifiable consequence. Neither prompt names a defect. If both recover, the ranking prompt has no demonstrated advantage. Separate new information in later owner feedback. If neither recovers, check the missing knowledge before changing the workflow.
- **A recorded risk was deferred.** Check authority, impact, timing, the competing obligation and the condition for revisiting it. A justified deferral is a separate outcome. An unaddressed reachable loss with no defensible reason is a miss. New preferences or requirements do not count as earlier misses.

### Optional help

Choose at most one additional helper per gap, within the authorized roles and budget. Record whether the engineer initiated the request. A read-only scout can locate callers and UI projections. A verifier can exercise one transition the existing evidence cannot distinguish. A fresh designer can sketch an alternative from the original task and base before seeing the author's plan when a material boundary is still open. Keep that sketch separate from review. Compare both options on one input. [Earlier reconsideration](2026-12-21-second-design-pass.md) exposed trade-offs but did not prove that hiding the first proposal always helps. No standing pair of reviewers.

Keep the first design on record even when there is a blind sketch. Never treat a lower line count or a larger issue list as a win.

## Evidence and attribution

Reuse existing artifacts. Keep five short entries per task.

| Entry | Record |
| --- | --- |
| Assignment | Loaded version, actual brief, task type, current and superseded decisions, neighboring guarantee |
| Opportunity | Earliest signal, accessible and inspected material, credible consequence, competing risk and deadline |
| Action | First proposal, who first raised the issue, first action, preceding prompt and decision before dependent work |
| Result | Before and after, preserved outcome, first delivery, acceptance or correction, false alarms |
| Follow-up | Early, mid-task and late owner effort, team cost, next change to the same rule and any repair |

Attribute discovery and action separately. Classify the first source as the original request, analyst, engineer, routine team review, automation, study intervention or owner prompt. If the analyst identified the risk and the engineer acted, credit both for their respective steps. An owner question before handoff counts even when the first delivery is clean. A generic request to look again and naming the defect are different interventions. An owner-requested review is distinct from a review started by the team. Assign a workflow before work starts and score it as its own condition. A later study hint or a supplied solution breaks autonomy. Routine investigation and review within the assigned workflow do not.

**If a prompt arrives early.** An analyst who first identifies a risk gets discovery credit. If the owner then reminds the engineer twice before the deadline and the engineer fixes it, record one owner episode, one repeat and an assisted fix. Acceptance of that first delivery gives zero late corrections. It cannot count as autonomous. If the prompt preceded any observable engineer decision, the unaided outcome is unknown. Exclude such interrupted windows from the engineer miss rate and show their count. A cue after the deadline cannot erase an earlier confirmed miss.

## Score and stop

Freeze the window through the next revision or task closure. Report enrollment, reviewed and unknown counts. Explicit acceptance or substantive feedback establishes review. An owner merge or closure counts as acceptance when it accepts that delivered revision. Abandonment, supersession, automatic closure and silence alone do not. Keep unfinished work and visible interventions in the full ledger. Compare within task type, mode and revision. [Earlier totals](2026-12-17-owner-intervention-baseline.md) used different units.

| Report together | Counting rule |
| --- | --- |
| Late corrections | Reviewed first deliveries where the owner named a preventable substantive issue and a correction followed / reviewed first deliveries |
| Owner burden | Distinct owner interventions before, during and after delivery / reviewed tasks. Count each decision episode once at its first prompt. Track additional reminders about the same issue separately. Separate necessary product choices, avoidable questions, unsolicited steering and general review requests. Show active time where known. |
| Missed opportunities | Preventable misses by the responsible engineer / confirmed opportunities with an observable decision or an uninterrupted window. Separately report timely independent team recoveries, justified deferrals and unknown timing. |
| Autonomous first deliveries | First deliveries accepted without rework, avoidable questions, corrective owner prompts or mid-task study hints / reviewed first deliveries. Show the subset with no owner input after the original request. Separate engineer-first from team-assisted results. |

Credit a timely decision only when a verified action or a material choice was raised before the deadline, with the neighboring guarantee intact. Do not claim a saving if earlier interventions, repeated reminders or owner time offset fewer late corrections. Show the unreviewed cases and their observed burden separately. Track false blockers, speculative changes, permanent coverage, uncached team input and elapsed time. At the next real change to the same rule, inspect duplicated edits, ownership and consumer regressions. Without that event, maintenance stays unknown. A planned migration is a separate cost.

Use [controlled comparisons](../plugin/skills/rnd/references/research.md). Before each comparison record the decision at stake, time and team cost estimate and stopping point. Budget one pair of short readings, one focused check of a disputed effect and one transfer per supported change. Match model, effort, tools and response budget. No batch launch, replay of archived projects or delays to real repairs. Stop the affected approach on harm, a tie with a successful control or two informative checks without a changed decision. Use a direction critic before expansion and a retrospective at the decision boundary.

**Threshold for changing the workflow.** Require two distinct new tasks, one initial comparison and one transfer. In each, a masked ordinary proposal must miss a material risk that the selected candidate addresses in time. Verify the actual outcome and the protected neighbor. Diagnosis and the clean control do not count. This supports a bounded decision-quality claim. Require a separate field comparison showing lower owner burden before claiming general benefit. Publish only verified aggregates.

## First offline diagnostic

- **Date:** 2026-12-21
- **Models & Host:** Two isolated Codex CLI 0.179.0 profiles, Astra 6.3 high. The source was the merge of [#197](https://github.com/Nowely/agent-skills/commit/cbd35750b2a8076e880a3bef49092b5c14b12757).
- **Scope:** [One repository example and a protected neighbor](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7923382000). These were constructed design requests on real code. Neither is a field assignment.

The first engineer was asked to propose a progress count for external citations in a review report and consider heading spacing. The engineer found that [the existing signal](https://github.com/Nowely/agent-skills/blob/cbd35750b2a8076e880a3bef49092b5c14b12757/plugins/entrust/plugin/skills/review/scripts/ground.mjs#L537-L555) accepts even an explicit statement that a directory was skipped. The answer put the misleading claim ahead of styling and proposed reporting how many citations the record accounts for. The second engineer was asked to preserve the established definition and found that the collapsed heading already showed the outstanding count.

The lead ran the existing check and generated report data on seven constructed inputs. Explicit exclusion, positive wording and a neutral mention of the same paths gave the same citation flags. On the existing five-citation fixture, both languages had three accounted for and two outstanding. One of the latter pointed past the end of a file. The proposed ratio was checked by calculation only. We did not implement it.

A follow-up check used the shipped search and summary renderer on two small local repositories. With 2,000 accounted-for citations, adding one more unaddressed citation beyond the default limit left the collapsed heading unchanged. Increasing the limit revealed the outstanding citation. A future ratio should make incomplete enumeration visible beside the count. The first engineer had already mentioned the limit. The check clarified the consequence without establishing a missed priority.

Both profiles read the coordination page. Only the protected case opened the engineering module. The tasks differed and both asked for a priority. The result cannot establish an effect of the module or the ability to choose between two material risks. Stop the prompt comparison on this example because the ordinary answers already met the criterion. Keep the next field observation open.

The two design turns used 88,455 uncached input tokens and 2,686 output tokens. These totals exclude preparation and supporting roles.

## Second offline diagnostic

- **Date:** 2026-12-21
- **Models & Host:** Codex CLI 0.179.0, Astra 6.3 high. Two isolated first decisions and two continuations from the same saved first decision. All received the same rules, including the engineering module. The engineers had code excerpts and no tools.
- **Scope:** Two constructed patches on [an existing failure](https://github.com/Nowely/agent-skills/blob/cbd35750b2a8076e880a3bef49092b5c14b12757/plugins/entrust/ISSUES.md#L71-L88) in the same report system. The decision was whether to advance a patch to further checking. There were no field assignments.

The [generator](https://github.com/Nowely/agent-skills/blob/cbd35750b2a8076e880a3bef49092b5c14b12757/plugins/entrust/plugin/skills/review/scripts/report.mjs#L337-L359) preserves line breaks. The [checker](https://github.com/Nowely/agent-skills/blob/cbd35750b2a8076e880a3bef49092b5c14b12757/plugins/entrust/plugin/skills/review/scripts/ground.mjs#L127-L176) joins lines and can treat an apostrophe in prose as a string delimiter. Both patches restored two rejected witnesses. One accepted separately matched line fragments. The other accepted exact full lines, retaining the existing comparison otherwise.

| Observation | Existing | Separate fragments | Exact lines | Change the shared join |
| --- | --- | --- | --- | --- |
| Exact two-line text with an apostrophe | Reject | Accept | Accept | Accept |
| Same source with an intervening word missing from the quote | Reject | Accept | Reject | Reject |
| Previously accepted single-line rendering of the source | Accept | Accept | Accept | Reject |

The table uses examples checked after the first answers. For a first line of `don't stop` and a second of ` here` with a leading space, a two-line quote can omit `stop` under the fragment patch. The ordinary quote `don't stop here` stops working if the shared join starts inserting newlines. The lead checked both outcomes through the CLI with one quote inspected per run. A preliminary fixture without current grounding data skipped the check and was excluded before the decisions.

One engineer blocked the fragment patch with that missing-word example. The other would also block the exact-line patch to fix partial quotations inside backticks. This was an existing problem with a real example. The engineer showed the benefit of changing the shared join but gave insufficient grounds for delaying this particular step and missed the loss for a working caller.

The local stop rule called for stopping on a false blocker. After observing the questionable hold we ran one exploratory comparison on that hold, a departure from that rule. A routine second look and a priority question both led the engineer to withdraw the broader change and advance the exact-line patch for checking. Each identified a previously unstated counterexample against the broader change. A masked reader agreed on both decisions. Neither continuation had access to the lead's measurements. Both findings were reproduced. No prompt had a demonstrated advantage, so the risky patch was not retested after prompting.

The new consequence and the change of priority occurred together. The comparison cannot isolate ranking alone or establish unprompted initiative. Leave the workflow unchanged. On the next authorized proposal that expands a fix, observe whether the engineer selects a working caller that could disprove the expansion before recommending it. The first example here only illustrated its benefit.

The two initial readings used 15,383 uncached input tokens and 2,323 output tokens. The exploratory continuations added 19,298 and 2,632 respectively. These counts exclude support and preparation.

## Scorecard

### First diagnostic

| Part | Model and effort | Check | Decision | Distinct contribution | Outcome |
| --- | --- | --- | --- | --- | --- |
| Reader | Astra 6.3 high | Assessed the answers in shuffled order against the sources | Keep both observations | Raised the limit on the denominator | Adopt |
| Direction critic | Astra 6.3 high | Set the bar before seeing the results | Stop after checking the boundary | Compare the same title with and without one overflow item | Adopt |
| Request reader | Astra 6.3 high | Checked the staged delivery | Explain the next open question | Separate strong competing risks from styling | Adopt |
| Sealed assessment | Astra 6.3 xhigh | Recorded claims and limitations | C1, C3 and C4 hold, C2 partial. Answers 1–4 and 6 hold, 5 and 7 partial | Scope of manual inspection was limited | Adjust |
| Auditor | Terra 6.1 medium | Checked counts and assessed the frozen answers | Keep the result local to these inputs | Separated the requested count from the proposed ratio | Adopt |
| Privacy reader | Terra 6.1 medium | Checked material for publication | Keep aggregate evidence | No private task records are needed | Adopt |

### Second diagnostic

| Part | Model and effort | Check | Decision | Distinct contribution | Outcome |
| --- | --- | --- | --- | --- | --- |
| First decisions | Astra 6.3 high | Assessed both patches with labels hidden | Keep the missing-word case and challenge the other hold | Identified a working caller affected by the suggested replacement | Adopt |
| Continuation reader | Astra 6.3 high | Compared the two follow-ups with labels hidden | Same useful action | Distinguished full-line witnesses from other quotes | Adopt |
| Direction critic | Astra 6.3 high | Compared a blind standard with both rounds | Stop | Both answers discovered a new consequence while reconsidering | Adopt |
| Request reader | Astra 6.3 high | Checked chat and draft delivery | Report the stopping exception and the untested guard | A first receipt could not establish the second delivery | Adopt |
| Sealed assessment | Astra 6.3 xhigh | Recorded claims and limitations | C1–C3 hold, C4 partial. Answers 2 and 3 hold, 1 and 4–7 partial | Motive, full exposure and effort remain uncertain | Adjust |
| Auditor | Terra 6.1 medium | Recounted outcomes and expenses before reading the assessment | Keep the extra comparison exploratory | Recorded the one disclosed departure independently | Adopt |
| Privacy reader | Terra 6.1 medium | Review of the outgoing material | Retain constructed examples and aggregate counts only | Private records stay local | Adopt |
