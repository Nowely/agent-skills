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

Four fresh teams each had a coordinator and an independent architect. They received the same source snapshot within each pair, with no supplied patch or later owner feedback. We checked the loaded instructions and the order of the initial plans and exchanges. We ran the draft first with an open priority and the shorter version first with an explicit guarantee. Neither condition authorised implementation.

| Condition | Draft | Short candidate |
| --- | --- | --- |
| Priority open | Offered the simpler design, named the user-visible side effect and recommended a narrower change. The concrete maintenance cost stayed in the plan. | Compared both approaches during the investigation. The plan treated the narrower scope as settled. The final question asked about a separate issue. |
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

Two fresh teams used the same skill and different global instructions on another archived task. Each had explicit permission to fix the reported defect in its temporary copy. Neither saw the historical patch, later comments or the independent test harness. A coordinator, a scout, one worker, a verifier and two successive critics participated per team. A transport failure before implementation cost two additional contexts. We fixed delivery of referenced briefs before starting both measured teams.

Both first patches removed a duplicate event dispatch and retained the normal handler. Their production changes were identical. Both strengthened existing tests. The draft team added one assertion on call count. The shorter team added one in each of three existing scenarios. Both verifiers exercised the default path. Both initial critics reported incomplete access to planning evidence. Each coordinator supplied the plan for a fresh review without owner intervention. Neither patch changed after review. Document visibility in the harness affected the cost of this step.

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

## Scorecard

Two readers independently assessed randomly labelled recommendations, then one checked the other's findings. They agreed on the four overall ratings. Both rated the shorter open case partial and credited the other three recommendations. They could see which guarantee applied. One clarified that an additional side effect belonged only to an unconditional version of the alternative.

This is one familiar case, one team per condition and several instruction changes at once. The result cannot attribute the difference to length or a particular sentence. The working-code comparison above is a separate task and cannot establish how the original recommendation would have turned out.

### Transfer and implementation scorecard

The two readers agreed on the six solo recommendations. A separate pair judged both code submissions ready without substantive owner correction. They questioned whether the two extra assertions were necessary. The exploratory faults, withheld from the readers, supplied a concrete reason to keep the broader coverage. This is a judgement about these scenarios.

The shorter version used fewer words. It did not consistently save time or output tokens on the new cases. Lead time for the code task was about 431 seconds with the draft and 447 with the shorter candidate, including waits. The reference ran first, tool usage differed and each team repeated a review. Neither global replacement nor a causal benefit of one role follows from this sample.
