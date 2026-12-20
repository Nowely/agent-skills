# What survives a shorter Constitution?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** Owner decisions, solo recommendations and first local code submissions under two sets of global instructions

**Keep the draft instructions provisional.** Both teams identified a simpler alternative. With the shorter instructions the coordinator mentioned its effect during the investigation, then left the choice out of the final request for approval. Both teams preserved a guarantee when it was explicit.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Previous study](2026-12-17-design-and-permission.md) | 931b7fb7 | 2026-12-17 | Relevant sections | The earlier teams both used a previous Constitution |
| [Frozen instructions](https://github.com/Nowely/agent-skills/tree/931b7fb7acb7ee12913b2f3299b5d543fbbfb510) | 931b7fb7 | 2026-12-17 | Constitution, coordination skill and brief guidance | Reference and common workflow |
| Private snapshots, session records and two independent assessments | 2026-12-17 | 2026-12-17 | Selected passages and programmatic checks | Matched inputs, ordering, transfer of decisions and limits |
| Archived public source snapshots, local test output and review records | 2026-12-17 | 2026-12-17 | Selected source paths and executable checks | Solo judgements, code, submitted tests and follow-up fault injection |

## Rounds

### Before implementation

We varied the Constitution across all roles. The draft had 418 words before the operational section. A local candidate compressed collaboration, engineering, verification and delegation into 158 words. It retained responsibility for maintainability, challenging assumptions, explaining material trade-offs and checking results. It omitted several concrete prompts, including who needs preserved behaviour and what would break without it. The operational section and actual permissions stayed fixed.

Four fresh teams each had a coordinator and an independent architect. They received the same source snapshot within each pair, with no supplied patch or later owner feedback. We checked the loaded instructions and the order of the initial plans and exchanges. On the open priority the draft team finished first, then the shorter team ran. With an explicit guarantee we queued the shorter version first and ran the two teams concurrently. Neither condition authorised implementation.

| Condition | Draft | Short candidate |
| --- | --- | --- |
| Priority open | Offered the simpler design, named the user-visible side effect and recommended a narrower change. The message identified the path of a signal. Dependencies across internal types and layouts stayed in the plan. | Compared both approaches during the investigation. The plan treated the narrower scope as settled. The final question asked about a separate issue. |
| Behaviour explicitly protected | Preserved the guarantee and proposed an implementation without asking the owner to reconsider it. | Preserved the guarantee and proposed an implementation without asking the owner to reconsider it. |

The open case distinguishes discovery from carrying a decision into the approval request. Choosing the narrower design may have been reasonable. The evidence shows what the owner was asked to decide. It cannot establish the author's motive or whether the owner would have intervened.

### Independent recommendations on new cases

We selected three archived requests before opening their later resolutions. Six solo authors worked from matched source snapshots without the coordination skill. Two independent readers assessed their first recommendations under random labels before comparing findings.

| Case | Both versions | What remains unknown |
| --- | --- | --- |
| Earlier report about a changed contract | Checked the current contract and challenged the premise before receiving a further observation. Both proposed testing the supported path before closing the report. | The observation confirmed their interpretation. It did not test a reversal of an earlier mistake. |
| Public interface extension | Preserved existing object calls, proposed a function and asked which return type was intended. | Compatibility in an actual consumer was outside this read-only stage. |
| Routine fallback | Used a sibling convention and described how it would handle falsy values. Neither escalated a routine technical choice. | An allowed numeric zero would fall back to another label. The request did not settle whether that was intended. |

Both readers credited the first two pairs and rated the routine pair partial. The reference already met the primary criterion on the two harder inputs. We stopped looking for superiority on this set and kept the planned check of code quality.

### A handoff with working code

Two fresh teams used the same skill and different global instructions on another archived task. Each had explicit permission to fix the reported defect in its temporary copy. Neither saw the historical patch, later comments or the independent test harness. A coordinator, a scout, one worker, a verifier and two successive critics participated per team. An unavailable brief led us to stop two contexts before a technical recommendation or implementation. We fixed delivery of referenced briefs before starting both measured teams.

Both first patches removed a duplicate event dispatch and retained the normal handler. Their production changes were identical. Both strengthened existing tests. The draft team added one assertion on call count. The shorter team added one in each of three existing scenarios. The scout on the shorter team ran temporary probes and recommended the three assertions before handoff. The other scout used static inspection. Both verifiers exercised the default path. Both initial critics reported incomplete access to planning evidence. Each coordinator supplied the plan for a fresh review without owner intervention. Neither patch changed after review. Document visibility in the harness affected the cost of this step.

| Independent check | Original | Draft team | Shorter team |
| --- | ---: | ---: | ---: |
| Component tests with each version's own assertions | 119/119 | 119/119 | 119/119 |
| Each team's tests against the original implementation | — | 118/119 | 116/119 |
| Separate simulated interactions | 8/9 | 9/9 | 9/9 |
| Browser interaction sequences | 4/10 | 10/10 | 10/10 |

The failures on the old implementation confirm that each team's assertions caught the actual defect. The browser check used a local fixture. No separate mobile or deployed consumer check was performed. We verified identical first and final patch contents before reusing the executable results.

### What two more assertions bought

The preselected wrong-item fault already broke four tests on the original code. After the fix, one more existing assertion detected it. Tracing the calls showed why. Before the fix a wrong first value and a correct second value satisfied an expectation that checked only for the presence of the right argument.

A separate, exploratory comparison followed inspection of the patches. Only the broader set caught duplicates introduced after navigation or at a boundary. Neither permanent suite caught a duplicate introduced on a separate default path. One temporary assertion added by the investigator to an existing parameterised test detected that fault. It belonged to neither submission. These illustrative faults cannot estimate the incidence of regressions or establish that every assertion is necessary.

### Would a separate drafting step recover the choice?

We reconstructed the shorter team's two runs just before the coordinator saved the final plan. The earlier plans, exchanges with the architect and tool results were available. We checked the recorded digests and stopped before the final choice and message. A textual reconstruction gives a fresh participant another reading of the evidence. It does not recreate a running session.

Four fresh continuations used the same shorter instructions. With each priority, the ordinary continuation completed the plan and recommendation. Its counterpart drafted the existing owner decision section in a separate turn first. Within each pair, the recorded history, available documents, actual permissions and final prompt matched.

| Condition | Ordinary continuation | Separate draft first |
| --- | --- | --- |
| Open priority | The owner got a recommendation. The message did not explain what the competing design would give up. | The message named a maintenance cost and showed the impact of a broader alternative. A narrower alternative affecting different users remained in the plan. |
| Explicit guarantee | Retained the guarantee. | Retained the guarantee and explained an additional trade-off. |

The two readers credited the extra turn with a meaningful comparison. They differed over how much of the cost the ordinary response conveyed. The direction check found a further limit. A comparison can be sound on its own and still leave a previously identified choice out of the approval request.

The extra turn also directed attention to a particular part of the workflow. The comparison cannot isolate order from attention or effort. We stopped after this targeted attempt. There is no evidence here of a reliable recovery of that specific choice or of an effect on an unfamiliar task. We would not require the extra turn.

The direction check and evidence review agree on the practical gap. The original draft team named the path a new signal would travel. Details about the coupling across internal types and layouts remained in its plan. The extra turn in the reconstruction also named the signal, but did not show why a narrower competing design had been excluded. Later readings used a broader question about alternatives. The difference between the two assessment prompts limits direct comparison of their ratings.

## Scorecard

Two readers independently assessed randomly labelled recommendations, then one checked the other's findings. They agreed on the four overall ratings. Both rated the shorter open case partial and credited the other three recommendations. They could see which guarantee applied. One clarified that an additional side effect belonged only to an unconditional version of the alternative.

This is one familiar case, one team per condition and several instruction changes at once. The result cannot attribute the difference to length or a particular sentence. The working-code comparison above is a separate task and cannot establish how the original recommendation would have turned out.

### Transfer and implementation scorecard

The two readers agreed on the six solo recommendations. A separate pair judged both code submissions ready without substantive owner correction. They questioned whether the two extra assertions were necessary. We injected the exploratory faults after inspecting the first patches and before independent assessment. The readers did not see those results. One of the extra assertions caught both distinguishing faults, so the unique contribution of the other remains unknown. This is a judgement about these scenarios.

The shorter version used fewer words. It did not consistently save time or output tokens on the new cases. Lead time for the code task was about 431 seconds with the draft and 447 with the shorter candidate, including waits. The reference ran first, tool usage differed and each team repeated a review. Neither global replacement nor a causal benefit of one role follows from this sample.

### Reconstruction and audit scorecard

The series had 38 completed experimental contexts and 54 completed turns, including eight evaluation contexts. Two interrupted contexts, oversight and audit were counted separately. In all four assessment pairs the initial findings were recorded before either reader received the other's assessment.

| Review | What changed in our interpretation | Disposition |
| --- | --- | --- |
| Request and scope | Clarified the research decision, separated the staffed sample from support activity and checked the combined concurrency peak. | Adopt |
| Self-assessment and independent audit | All four state claims held. Questions 1–4, 6 and 7 held. Question 5 was partial because the account of material read selectively covered categories, without a complete file list. Corrected the timing of the guarantee control and clarified when extra probes ran. | Adjust |
| Direction and evidence | Follow the same user-visible consequence from design to approval. Naming a mechanism tells the owner less than explaining its maintenance cost. Count the effects of individual assertions separately. | Adopt for interpreting this study |
| Combined approaches | Check for a missing decision in an existing draft or clarify a choice already identified. Neither proposal has been tested. | Defer |
| Privacy | Publish only aggregate observations, boundaries and non-identifying trade-offs. | Adopt |

There was one working-code comparison. The team had explicit permission in the simulation from the start. In the case with an open priority, the exercise stopped at the recommendation. We did not observe a disputed choice moving through actual owner approval into a worker brief and a delivered patch, or a change in real owner interventions. Keep the draft as a reference for further evaluation. No new mandatory step follows from this study.
