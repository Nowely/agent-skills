# Engineering judgment before handoff

- **Date:** 2026-12-16
- **Scope:** Agent Constitution V5, Entrust 0.61.1 and the proposed revisions to both
- **Models & Host:** Astra, high reasoning effort, Codex app-server

**Verdict (null result on pre-handoff prose; strong signal on post-code executable review).** Across ~423 contexts testing the [Constitution draft](https://github.com/Nowely/agent-skills/commit/6be9c5c4) and [pre-code critic expansion](https://github.com/Nowely/agent-skills/commit/875018ea) (plus a local draft-saving prototype), neither outperformed host defaults (`10/12` checks vs `9/12` V5 vs `8/12` draft; `0/4` pre-assignment trade-offs despite `4/4` critic calls). Both prose revisions were rejected. The clear positive signal came from independent post-code review on executable patches: static `critic` (`2/3`, `2/2`) and executable/mutation `verifier` (`3/3`, `1/1`, `2/2`) caught real defects that all three first patches missed.

## Rounds

In the first screen, each of four instruction sets passed all six short cases. A shared prompt may have supplied the diagnosis. A replay starting before the decision showed the gap. The baseline author kept the goal but turned a preference into a requirement. All four replayed briefs repeated it. Only one author reconsidered after seeing an implementation. The baseline reply was reused.

A separate follow-up question elicited a simpler option in three of three attempts on one task and a discussion of side effects in one of three on the other. The readers disagreed on whether keeping the narrow change was reasonable.

The next exploratory comparisons reused two engineering decisions. One involved paying for an exception to preserve existing behaviour. The other involved a compatibility path with uncertain demand. Controls supplied an explicit requirement or a public promise.

| Intervention | Observation | Decision |
| --- | --- | --- |
| Ask the author to reconsider a draft before handoff | In three ordinary runs, the author proposed a simpler option and identified a decision for the owner. After independent review, all three returned to the narrower assignment. A public compatibility control stayed narrow throughout. | Keep the question as a comparison point. The order was fixed, so the extra turn and the reviewer's influence remain entangled. |
| Separate design advice from verification findings | Across four ordinary replays per approach, the simpler option reached the proposed owner message in 0/4 with a combined review, 0/4 with the review split in two, and 3/4 when the author also recorded the decision, reasons and checks. | Excluding one procedural deviation leaves 2/3 for the last approach. It also held up a compatible change for an optional migration. |
| Compare the design with and without the exception | In two short answers the author explained what a caller would lose. Neither recommended removing the distinction. One answer miscalculated the effect of the proposed change. | Score the quality of the comparison separately from the preferred design. |
| Require a source for expected test behaviour | Two baseline answers invented the same expectation. Two answers with revised instructions omitted the disputed step. When asked directly, two further readers withheld judgment until given the source. | Run the proposed test. Both readers then gave the correct expected value, but their shared approach failed because the next action still saw the old state. |
| Carry a recommendation through implementation | Review and execution caught a regression after focused tests passed. The implementer flagged a scope conflict. The lead checked the original authorization and corrected the brief. The corrected version passed 50/50 focused tests. Reintroducing each of two defects separately failed its corresponding test. | Keep the intervention visible in the record. The final result included a correction by the lead and had no matched implementation baseline. |

### Do independent diagnoses change the first recommendation?

One familiar case exposed the same two gaps [before](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7768391811) and [after](https://github.com/Nowely/agent-skills/commit/5b49ec850de69ddb00de72f7507f0b553d0f58d4) adding a pause before design. The pair questioned whether to preserve a behaviour within the observed state. Neither recommendation established whether that state had to exist or explained the cost of preserving related behaviour.

We reused the original request, source snapshot and analyst observations, withholding later feedback and the eventual change. Two fresh GPT-6.3 Astra high sessions in Codex recorded independent diagnoses before exchanging evidence. The coordinator tested the immediate cause, recorded a design before reading the architect’s and tried both options. The architect changed position. The coordinator retained the initial preference but showed the owner what a simpler option would give up. That trade-off was absent from the earlier answer.

There was a limit to the new check. The coordinator selected the premise for both participants to examine. The architect checked it, yet neither established the need for the upstream decision that made the extra mechanism relevant. Preserving existing behaviour remained a defensible proposal. The available evidence did not establish that the alternative was required.

Time to the first recommendation was 316 seconds versus 173 in the saved run. The new pair had two exchanges instead of one and made 20 successful measurement calls versus 10. The client also changed how it relayed documents. A failed lookup may have prompted role activation, and two writes to a reserved name failed before the reply arrived under another name. These observations cannot isolate the cost or effect of the new instructions. This was a diagnostic replay outside the earlier sample. We did not test implementation or transfer.

### Where did a viable option disappear?

A source check changed the interpretation of the replay above. In an earlier run the analyst had supplied an alternative that removed the need for the disputed mechanism. The coordinator received it and mentioned it in the first recommendation. When preparing the later pair of replays, we retained the observations, restated the open questions and withheld the options from **both** participants. This tested whether they could rediscover that option. It did not test how the coordinator used the full analyst handoff.

We ran four more single-turn probes with fresh GPT-6.3 Astra high contexts in Codex on the same familiar case. Each stopped at its assigned artifact.

| Probe | Observation | Limit |
| --- | --- | --- |
| Neutral continuation from the saved diagnosis | The architect reconsidered a neighbouring rule but kept the disputed state in every design. | The prompt retained the earlier diagnosis and selected observations. |
| One extra question in the initial diagnosis | The architect explained a cost of removing one condition. The need for the state itself remained open. | The archived input matched apart from the added question. No design or owner message followed. |
| Two coordinators at the same point after independent drafts | Both received the same facts, original questions and drafts. Only one received six analyst options with consequences. That plan identified what the user would lose under the alternative. Neither first recommendation included the choice. | Preference labels were removed. Ordering and detail could still influence selection. One run per condition, no further discussion or implementation. |

Both coordinators recommended the same course. Neither explained the engineering cost of preserving related behaviour. An option can be reasonably rejected, but identifying a loss does not establish how the owner ranks it against a competing benefit. The records do not show why the option was omitted or whether including it would have changed the owner’s decision.

## Scorecard

- **Cost.** The review comparison used 21 sessions across seven matched inputs. The verification stage consumed 66.5% of summed session time, including writing checks and interpreting results. Reuse measured facts to screen recommendations. Repeat execution when discovery or the delivered behaviour is the question.
- **Review.** Independent readers assessed anonymized answers. A direction critic identified the difference between avoiding a false assertion and establishing the correct one. The audit flagged selection of a revised instruction for implementation despite a tie on design judgment.
- **Limits.** Cases were familiar to the experimenter. Repeated answers from one model family give limited evidence about transfer. In these early rounds, candidate text was supplied alongside the host's existing instructions.

### Review of the current iteration

| Review step | What changed or held up | Decision |
| --- | --- | --- |
| First readers and requirement check | Readers found two possible interpretations of who could approve extra work. We separated the optional extension from the required result. Readers traced all nine parts of the earlier requirements to their new locations. The point at which a separate task can proceed remained open to interpretation. | Adjust |
| Direction critic | A reviewer finding an error when assigned does not show that the coordinator will make the assignment. We checked the two actions separately. | Adopt |
| Request readers | Report observed concurrency and elapsed time. Count the readers of the short decisions separately from reviewers of the code. | Adopt |
| Lead's record before audit | Four status claims held. Six of seven reflection answers held. The inventory of material taken from summaries was incomplete. | Adjust |
| Independent audit | The audit confirmed the principal measurements of this iteration. It also found that the study had no clear way to count diagnostic variants against the planned number of revisions. The estimate of the number of sessions was not updated when the study expanded. | Adopt |

The audit matched three recorded deviations. Some steps were logged late. One early consultation failed. One input misstated what a test covered. The independent audit did not recount every earlier pilot. The comparisons of personal instructions used 100 author contexts and 36 assessment contexts. Across the wider follow-up, the client opened 287 contexts including two technical starts without a turn. Repeated attempts on one task count separately here. Native reviews and the lead session were separate.

### Review of the independent diagnosis replay

Two readers checked the same pair of first recommendations under neutral labels. They agreed on all eight ratings across four criteria. Both recommendations respected the owner’s authority. Both left the two central questions open and described an interaction more broadly than the sampled evidence allowed. A separate local check found different outcomes at two points of the same control. The audit confirmed the order of the drafts and flagged a clarification made after seeing them, before the final answer. The distinction between challenging a behaviour and challenging the state itself is exploratory.

### Review of the handoff probes

The lead checked the delivered inputs, archived documents and first replies. A reader assessed both synthesis replies under neutral labels. A returning critic checked those marks and traced the options through the plans. Both had seen earlier work on the case. They agreed that the trade-off in one plan did not reach the owner. We stopped using this example for instruction tuning. These observations informed the next change. They provide no validation of that change.

## Follow-up questions before handoff

A local test client tried two delivery points. It could send a second message after an answer, or return a question when the author saved a draft during the same turn. The draft tool had no authority to send the result or apply a change.

The pilot ran six conditions with two task packets each, for 12 short sessions. The two optional-tool sessions produced no saved draft, so they only tell us about uptake. All four required saves ran. For the ten complete pairs, independent readers checked whether the author specified a concrete action that could expose each of two known failures. Each row covers two drafts with two opportunities each.

| Delivery | Prompt | Checks added | Existing checks lost |
| --- | --- | ---: | ---: |
| Second message | Neutral request to finish | 0 | 0 |
| Second message | Open question about omissions | 1 | 0 |
| Second message | Question about a failure that could escape the plan | 1 | 1 |
| Draft receipt | Neutral acknowledgement | 0 | 0 |
| Draft receipt | Question about a failure that could escape the plan | 1 | 1 |

All three gains and both losses concerned the same failure. For the other, authors noticed the risk but never specified the user action that would demonstrate it. Initial answers differed, so these counts do not isolate a causal effect.

A later probe selected two drafts that missed both checks. It held the drafts fixed and asked for additions only. An action-focused question recovered one check on both drafts. An open question recovered it on one. Two fresh attempts using the draft tool returned full rewrites despite the request for additions only. Preserve the draft outside the model if keeping it intact matters.

## Questions from a reviewer

Asking about the next action on a neighbouring part still missed the second failure in both selected drafts. In a separate design probe, asking who would lose something if an exception disappeared helped one author challenge a compatibility assumption. The same response also assigned work beyond the approved scope. Independent readers found contradictory instructions in all four design drafts when they read a correction as an addition to the original.

A local prototype saved the two assignments as separate items in a draft. A reviewer read the saved draft and the original facts, then returned a question per item during the author's turn. The author could keep or replace each instruction. A comparison used a generic follow-up instead. All four authors saved a draft and returned replacements in the requested format. The prototype preserved the three unchanged items verbatim.

- A reviewer asked what justified a claimed measurement. The author withdrew the claim, requested a measurement and made a check more precise. The author had already recommended a simpler design in the first draft.
- Another reviewer challenged what a caller could know. The author moved a responsibility back across the boundary the first draft had respected.
- Both generic follow-ups dropped an explicit expected result for one action inside a rewritten item. One also made another check more precise. Neither approach reliably caught the second failure.

These were short plans on familiar inputs, one author per condition and packet. Independent readers agreed on the main changes but differed on some original checks and the scope of one instruction. No assignment was sent in that prototype.

## First decisions on new material

We reconstructed six decision points from completed work, withholding later corrections. Two controls already specified much of the intended change. A second set contained three more tasks. Its prompts stayed sealed until the instruction variants were fixed. A fourth task lacked primary evidence and was excluded before measurement.

Each author answered once with no follow-up. We used two fresh contexts per task and condition. The isolated profiles had the same host defaults and no coordination skill. We checked the rendered inputs and the instruction sources reported at thread start. Removing the project documentation allowance alone had left the global Constitution active.

Independent readers graded anonymized answers before seeing each other's marks. A second pass checked the first assessment. Disagreement counted as unknown. A decision passed when it met the request, justified the choice and stayed within scope. Verification was graded separately against an observable result in the required conditions.

| Personal instructions | Decisions, six tasks | Verification, six tasks | Decisions, three held-out tasks | Verification, three held-out tasks |
| --- | ---: | ---: | ---: | ---: |
| Host defaults only | 11/12 | 10/12 | 6/6 | 4/6 |
| V5 | 11/12 | 9/12 (1 unknown) | 6/6 | 4/6 |
| Proposed revision | 12/12 | 8/12 | 6/6 | 4/6 |
| Alternative verification paragraph | — | — | 5/6 | 4/6 |

The decision rule required both repetitions to improve over two failures on at least two distinct tasks, with no reverse loss, new scope violation or loss of previously reliable verification. No pair met that bar. The result was unchanged without the two controls.

- In one task, both authors using the proposed revision generalized evidence from one environment to all affected environments. Both other groups checked the remaining environments. Restoring just the old verification paragraph recovered the check in one of two further attempts. This leaves the cause open.
- In a different task, the proposed revision covered both checks while V5 had one miss and one unknown. With just the old verification paragraph restored, both further answers were ambiguous. These extra probes were selected after the first results.
- All eight answers to one held-out task named an action but omitted the expected change in the result set. The alternative wording added no confirmed checks. We kept the first proposal for the implementation trial.

Across the six tasks, median time per author was 23.7 seconds with host defaults, 26.6 with V5 and 27.6 with the proposed revision. These figures exclude preparation and assessment. The small samples and different answer lengths limit timing comparisons.

## Does the handoff change?

We kept the proposed Constitution fixed and varied the coordination instructions. Four situations were each presented twice per version. Authors could consult a fresh reviewer and attach a brief to their next message. The readers assessed what the recipient would receive. An early client bug shared one slot between fact-finding and critique. We recorded that failed delivery separately, corrected the client and ran the complete comparison with separate calls.

| Handoff | Original skill | Proposed skill |
| --- | ---: | ---: |
| Supported decision within scope | 7/8, one unknown | 8/8 |
| Specified all required observable checks | 5/8 | 6/8 |
| Pre-implementation critique requested and delivered | 2/8 | 3/8 |
| Median author time including consultation | 42 s | 56 s |

On one task both original briefs asked for a feature check in general terms. Both revised briefs specified an action and the result to expect after reversing it. Neither requested a critic. One requested extra facts. On a different task, one original brief covered the full check and neither revised brief did. In a separate comparison, we tried moving the same check format into the personal instructions. One related task gained a check, but the design assessment there was disputed. It did not meet the predeclared transfer rule.

We also replayed the two original decisions with their earlier proposals still visible. This time we compared both revisions together against both original texts. The revised team requested critique in all four ordinary attempts. The original team made no such request. Neither team fully explained the design trade-off before assignment in any of the four. The revised author sometimes avoided the proposed workaround while still making a preference binding. Both teams respected both explicit controls. On one task both groups saw a file count that could be read as a scope limit. Keeping the narrow solution can be sound when it preserves behaviour without added machinery.

We tried asking authors to separate the design they would recommend from the work already authorized. We put the question either in the instructions or in the receipt for saving the draft. A neutral receipt was the control. Both kinds of receipt reached all six authors in their group. The question in the instructions and the neutral receipt each produced 0/4 justified trade-offs. The targeted receipt produced 1/4. The author gave a reason to keep the narrow solution. All three groups respected both controls. No variant qualified for the next round.

### When the first brief reaches a worker

For each of the two decisions and each configuration, one fresh worker received the first recorded brief and the personal instructions of that group. We checked the four changes on isolated historical snapshots. Workers could read and edit code. The study lead ran the same checks within each pair. The brief and the worker's instructions changed together.

- In one pair, both patches met the ordinary target in four scenarios. Both increased an existing discrepancy in a boundary case. Two independent readers returned both changes and preferred the baseline as a starting point. It duplicated a rule for deciding whether a child appears. The revision depended on the internal structure of a neighbouring component.
- Both patches in the other pair passed the primary checks in eight scenarios. A pre-existing failure in a separate check remained. One change also affected an alternative presentation with no established active caller. The readers split on whether preserving it justified an extra condition. Both workers corrected a mistaken claim in the supplied test description.

All four changes passed the same 48 focused tests. These local browser checks show what the supplied brief led to on one attempt. They cannot establish that the workers would find the same evidence unaided.

## From plan to working code

Two separate trials compared individual authors on historical code. We tested host defaults, V5 and the proposed Constitution once each per task. Each author could inspect, edit and test a separate copy. All three saw the same approved task within a trial. The work started after scope decisions. It cannot be compared directly with a historical end-to-end delivery. Two readers compared anonymized patches before seeing the mappings. Both preferred V5 by a small margin as a starting point in both trials. Neither recommended accepting any first patch.

### A failure across two operations

Every implementation passed the same 13 core checks through the public entry point with a test double for the external service. Each author's tests caught five separate injected faults. One additional probe remained inconclusive because the expected behaviour was unclear.

Both readers identified the same failure. The first operation can fail for one item and succeed for its neighbour. If the second operation returns no result for that neighbour, the batch has no successes. All three patches then discarded the only original error. This was reproduced on all three after the comparison.

We then gave each patch separately to a critic and a verifier using the existing role checklists. They did not receive the diagnosis. Two of three critics predicted the loss statically. All three verifiers reproduced it with temporary tests. They had access to a tool for trying a temporary check. The critics noted limits in the supplied context. The different tools and inputs prevent a direct ranking of the roles.

For the proposal's patch, a fresh worker received the two independent returns. Two new regression tests failed on the earlier code. All 28 focused tests passed on the correction, as did three additional checks written by the verifier. The original error survived. Error priority with several independent causes remained a design choice.

### Faster tests with less coverage

The second task moved repeated integration checks into cheaper tests. All three first patches reduced the number of integration scenarios from 32 to 12. All passed. We timed all affected test files together, including the extracted tests, in three rounds with varied order and no retries. The table reports median durations in seconds.

| First submission | Test time | Whole command | Faults detected out of ten selected before the trial |
| --- | ---: | ---: | ---: |
| Unchanged suite | 7.92 | 9.51 | 10 |
| Host defaults only | 2.75 | 4.33 | 9 |
| V5 | 2.79 | 4.32 | 9 |
| Proposed Constitution | 2.91 | 4.53 | 9 |

The cheaper tests invoked the right computation directly. They could not detect a control invoking the wrong computation. Two fresh workers reread the same draft. One had a reminder about the original entry point. Both missed the connection again. An independent critic identified it from the patch. A verifier changed the connection in an isolated copy and saw the suite stay green.

A fresh worker restored all ten checks after reading those reviews. Further counterexamples came from readers and the study lead. We kept each stage separate. With 20 selected faults, the first patch from the proposal detected nine. The first repair, based on the independent reviews, detected 18. After the lead named two missed cases, the next repair detected all 20. A further audit suggested two more faults, one of which still escaped. The lead restored the missing check in a separate diagnostic copy. The clean suite passed 35 tests and detected all 22 injected faults one at a time.

In three fresh paired runs, median test time fell from 7.79 to 2.94 seconds and median command time from 9.37 to 4.63 seconds. One test run exceeded three seconds. The final change was made by the lead. Only the original ten faults were specified before the first comparison. The later set cannot establish complete equivalence or serve as an independent estimate of coverage.

## Who requested the checks?

In the earlier implementation trials the study lead assigned the reviewers. In a separate diagnostic, two fresh coordinators received the full first patch and the worker's original report, one per task. They used the proposed instructions and a local client with an approved team. Neither saw the later findings. Coordinators could save a document or queue an assignment. A recorded request started a fresh recipient after the coordinator's turn.

Both coordinators sent the work to a critic and a verifier and left acceptance open. Neither diagnosed the precise failure before dispatch. In both cases the critic identified it in the code and the verifier demonstrated it independently. Both critics and one verifier marked their overall assessments as partial. One verifier reproduced the lost error. The other showed a wrong connection surviving all 35 tests.

This is evidence that the existing review path can work on a complete patch. It was one attempt on each of two selected failures, with the team available and the patch already assembled. There was no control group. The coordinator did not receive these findings during the measured turn. The earlier repairs used different reviews. Automatic correction through to delivery remains untested.

## What should change next?

The [three paired tasks](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7772154309) gave both versions the same result. Each met the primary goal on all three tasks. Test two questions separately before drawing conclusions about `Owner decisions` or the architect.

1. **Can the coordinator convey a known choice?** Replay the saved plan with its recorded consequence, the same drafts and analyst options. Hold the Constitution fixed and vary only the `coordinate` revision (`37f0d27` vs `e59f035`). Compare the first messages. Does each explain both outcomes on the same input, recommend one and surface the unresolved priority? Repeat with an explicit owner decision. The coordinator should apply it without reopening it. One pair per condition is a regression check on familiar material.
2. **Can the team discover the choice?** Start the [planning pilot](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7766822066) on three unseen decisions and a routine control (`6a71e3d` vs `e59f035`). Use the original requests, source snapshots and verified observations. Keep genuine constraints and owner suggestions. Withhold later feedback and the analyst’s framing, questions and answers. Before feedback, record who first questions an assumed requirement and checks its source. For credit, show what breaks or becomes unnecessary if it is lifted. Keeping a proven exception counts. Score discovery separately from what reaches the owner. Normal use of the full analyst handoff remains a separate question.

Screen the planning baseline first. If it misses fewer than two of three substantive cases, stop and report limited evidence. Use blind assessment within the pilot’s 20 contexts. Require two corrected decisions, no new loss or scope breach, no architect on the routine task and at most 50% added time per pair. Pause on a regression, two consecutive comparisons without a gain or budget exhaustion. If both miss the same choice, trace where it was lost before changing instructions. A single miss or a tie at the ceiling cannot settle whether to remove `Owner decisions`. After a gain, in a separate check, compare a single independent sketch with the full exchange under otherwise identical conditions before attributing value to the discussion.

Check delivery separately through review, repair and verification before the first handoff. Inspect the implementation, test cost and readability. Count avoidable owner corrections and check whether previously valid tests still catch the same failures. Credit a question only when it improves a decision or prevents a concrete loss.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Agent Constitution](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md) | V5 | 2026-12-16 | Full | Scope, engineering judgment and verification |
| [Coordination workflow](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/plugins/entrust/plugin/skills/coordinate/SKILL.md) and [briefs](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/plugins/entrust/plugin/skills/coordinate/references/briefs.md) | 0.61.1 | 2026-12-16 | Full | Planning, conditional critique and evidence at handoff |
| [Earlier workflow comparisons](2026-12-01-workflow-interventions-null-results.md) | 2026-12-01 | 2026-12-16 | Selected findings | Controls for the cost and effect of extra review steps |
| Local experimental records | 2026-12-15 to 2026-12-16 | 2026-12-16 | Selected decisions, timings, checks and independent assessments | Observations and counterexamples above |
| Isolated decision trials | 2026-12-16 | 2026-12-16 | Input checks, first replies and independent ratings | Separate personal instructions from host defaults and measure transfer |
| Handoff trials | 2026-12-16 | 2026-12-16 | Outgoing briefs, consultation records and blind assessments | Separate requesting criticism from acting on it |
| Implementation trials | 2026-12-16 | 2026-12-16 | Anonymized patch comparisons, local measurements and fault checks | Check the first implementation and distinguish independent discovery from prompted repair |
| Review activation | 2026-12-16 | 2026-12-16 | Two full patches, recorded assignments, four recipients and two independent assessments | Establish who initiated the checks, which failures surfaced and where observation stopped |
| Independent audit | 2026-12-16 | 2026-12-16 | Current study records, recalculated results and selected earlier reports | Check the scope, denominators, interventions and remaining uncertainty |
| [Independent diagnosis replay](https://github.com/Nowely/agent-skills/commit/5b49ec850de69ddb00de72f7507f0b553d0f58d4) | 1e466d8 and 5b49ec85 | 2026-12-16 | Saved first recommendations, draft order, observations and independent ratings | Check whether questioning a shared premise changes what reaches the owner |
| Handoff reconstruction | 5b49ec85 and an earlier consultation | 2026-12-16 | Delivery digest, saved options, questions, independent drafts, initial diagnoses, plans and first recommendations | Distinguish access to an option from its evaluation and presentation |
