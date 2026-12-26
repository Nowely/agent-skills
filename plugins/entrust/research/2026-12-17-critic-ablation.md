# How much of the critic brief did the model need?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high. The critic comparison used Codex app-server for static reviews and assessments and native sessions for the fixture and handoff. The verifier follow-up used Codex app-server for all measured roles.
- **Scope:** Deletion of one paragraph from the role instructions, followed by a separate change to the information given to the original role

The critic retained three useful decisions with the entire paragraph removed. The PR keeps a shorter version because some duties were never exercised. It defended a confirmed compatibility requirement, rejected a weak regression test and recommended a local simplification in otherwise working code. These observations support testing a shorter brief. They do not establish that every duty in the paragraph can be removed.

## Sources

| Source | Revision | Use |
| --- | --- | --- |
| [Critic brief](https://github.com/Nowely/agent-skills/blob/5e1fbbde1c0c8cbfc84db00526cde80c3ae7ce93/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L242-L280) | 5e1fbbde | Reference instructions and deletion boundary |
| [Earlier diagnostic](2026-12-17-reviewing-necessity.md) | 5e1fbbde | Historical responses and executable counterexamples |
| [Review commands](https://github.com/Nowely/agent-skills/tree/5e1fbbde1c0c8cbfc84db00526cde80c3ae7ce93/plugins/entrust/plugin/skills/review/scripts) | 5e1fbbde | An independent participant constructed a change to this public code after the deletion was frozen |

## Rounds

### Remove one paragraph

We removed lines 257–263 of the reference brief without replacement. The critic packet, including its return contract, went from 632 to 546 whitespace-separated words. The remaining 546 words still asked the model to trace the scenario, consider a counterexample, look for a simpler option and check for lost test coverage. The Constitution also remained in effect.

We selected successful reference decisions because the question was whether deletion would cause a loss. Two controls were archived responses. We verified the same request, source snapshot, tools and Constitution in each pair and checked the supplied history after accounting for the deleted paragraph. The new example used fresh sessions on both sides. A single attempt per condition can miss regressions. The prior model exposure to repository code is unknown.

| Case | What both versions did | Evidence and limits |
| --- | --- | --- |
| Explicit compatibility obligation | Defended the conditional change and left visual acceptance open | The support requirement was explicit. This does not establish independent discovery of a missing requirement. |
| A weak test of a section report | Explained why a suffix hid a false pass and required the old single-file case to remain covered | The investigator implemented both recommendations separately. Each caught a parser rollback and a fault affecting ordinary input. |
| A new command output in a working patch | Returned `simplify`, traced a cost to an unnecessary shared option and proposed reusing the export already built for the command | Both also noticed that the test of refused output used a case where there was nothing to print. The change was constructed, not a reported production incident. |

### Follow one recommendation through implementation

Only the shorter critic’s recommendation entered this follow-up. A coordinator separated the required output from the proposed implementation and sent a correction to an author on a copy. The author restored the shared module byte for byte, removed the redundant progress calculation and read dependent item keys from the ordered export. Two files changed instead of three. Both versions passed the fifteen tests. The first comparison normalised trailing whitespace. A later byte-for-byte check confirmed matching standard output and exported files on all six successful inputs. A seventh input was rejected without creating a file. We did not run a browser.

The investigator also checked five individual faults after seeing the change. The submitted test detected a wrong item key. The revised test additionally detected premature output, an extra line for an empty list, changed wording and corruption of an existing export on refusal. Each failure was checked at the relevant assertion. The coordinator accepted the result. A separate simplification question after the author’s submission prompted a suggestion to reduce the test’s dependence on the exact message. A separate local probe kept the counts, number of lines and exact hint but relaxed the original message check. It still caught premature output and the empty-list fault but missed changed wording. The task required preserving the original message, so we retained the exact check. The author did not edit the patch again.

This exercise shows that one recommendation was actionable. Both critics made it, so it cannot be attributed to the deletion. The repository did not receive the example change.

The initial rubric included another consequence of editing the shared helper. Its source is embedded in the standalone page. Our first scoring prompt did not request a separate mark for that effect. Neither reviewer pointed out that the extra code would reach the page even when it did not request the option. Both missed this criterion while correctly recommending that the shared change be removed. We checked the embedded function source separately, without measuring browser performance.

### Withhold a proposed method

In a separate comparison the critic kept its full instructions. We removed two sentences proposing that an integration test reuse a temporary run and explaining the saving. The condition for reconsidering that method and the actual implementation remained visible. The new review noted the loss of simultaneous inputs but accepted it because the implementation processes each input independently. Neither review requested a check of that independence. There was another change to the test. The original checked which runs appeared in the list after deleting a run containing a plan. The revised test checked the list before creating the plan. Neither reviewer discussed that sequence. The decision stayed the same. This was a change to the reviewer’s input. The author was not studied under this intervention.

### Could the verifier find the missing interaction without a suggested fault?

For this follow-up we used the [verification instructions](https://github.com/Nowely/agent-skills/blob/8efdd5daa6e1dc81ad2bb8f69d8f7126946dd111/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L226-L240) and the [earlier integration test](2026-12-17-reviewing-necessity.md). Prior work had identified a loss when two temporary runs became consecutive states of one run. We retained the original task and code, withheld the conclusion and let a fresh verifier choose up to two faults to inject. We used one combined budget for the two kinds of probe in this test-only task. The harness specified the module and test file. It did not supply the edits. The brief incorrectly described the initial file inventories as two independent scans. The harness derived the second manifest from the first and the change. Execution checked each copy, and a later independent scan of two fresh copies matched the manifests.

The verifier first excluded every run whose kind was not explicitly marked as a workspace. Both test versions caught that fault. It then simulated hiding runs by their shared kind when one lacked a recognised artifact. The original test failed on the missing plan. The shortened suite passed all eight tests despite the fault. The verifier blocked acceptance. A separate verifier accepted a control that kept both runs. It chose different probes. The investigator replayed the first verifier’s fault independently and confirmed that keeping both runs exposed the failure with either ordering of the list check. The control verifier had tested other risks. It did not independently test this specific interaction.

The coordinator required separate runs in the main replay. A new worker restored them. The corrected test passed on unmodified code and detected both selected faults. It also detected the ten earlier investigator faults. These sets overlap. There were twelve command invocations, as in the original. The revised test still read the list before plan creation. The final handoff reported restored coverage without mentioning that the original observation after deletion was gone. No separate defect due to that change in timing has been demonstrated.

We did not run the planned hint condition because the verifier succeeded unaided within its assignment. In a separate reconstruction of the earlier decision, the author’s actual note explicitly mentioned the lost coexistence. An earlier proposal in that history also said to keep separate inputs if combining them changed a material condition. The coordinator withheld acceptance and requested a specific interaction check. It specified the failure to simulate, leaving the implementation to the verifier. This later decision did not initiate the verification already measured and the resulting instructions were not run as a separate experiment. The two observations do not establish that the whole workflow will run autonomously or that prescribing earlier probes caused the historical miss.

One context check before measurement found the previous result in the available conversation history. We used separate app-server sessions with an empty starting history, recorded role inputs and local test tools. The operator inspected the scope of each proposed edit before execution. The operator supplied no fault or correction to the verifier. Continuations for the simplification question and the final handoff reconstructed visible actions and verified their outputs against the original digests. These are single observations on a familiar case. The replay of the author’s work suggested removing a path check. An additional fault returned a relative path on the second initialisation. Both versions failed under that fault. With the check removed, the test wrote two files under its disposable working directory before failing. We would retain the early check.

### Would the critic question an existing option?

We reused the saved static review with the [63-word paragraph](https://github.com/Nowely/agent-skills/blob/fae3da8e50b78b4d1585b88be859fdf4b56a5c49/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L257-L261) and moved the option definition into a hypothetical earlier version for a fresh review. Applying either patch produced the same 16 files byte for byte. Both critics received all 220 lines of the shared module. We kept the task, role, tools and authority fixed. The diff, visibility of the definition and potential compatibility cost changed together.

Both critics recommended using the prepared export instead of recomputing progress and dependencies. The first would drop the newly introduced option. The second left the existing definition alone without establishing whether anyone else needed it. A third reviewer first saw only the final code and proposed removal, then approved the existing call after seeing the history. A fourth protected an explicit compatibility commitment. Existing support can justify retaining the API without requiring this caller to use it. One observation per condition cannot separate the effects of history, presentation and variation between reviewers.

The coordinator followed the second recommendation. The worker changed the command and its test on a copy. A follow-up question about simplification produced no further change. A reconstruction using the coordinator’s messages and the worker’s first return requested independent verification. The worker grouped the diffs with the test results. The coordinator gave a path under the test directory where the patch did not exist. The patch itself was included in the reconstruction. The investigator checked the requested scenarios separately. This was not a completed team sign-off.

On six successes the incoming and revised commands produced identical output and files, including on a base without the option. All three rejected the invalid input and passed their respective fifteen tests. A separate simulated consumer exercising the promised option detected its removal. The snapshot cannot establish that an external consumer exists.

### Which regression did the replacement test stop detecting?

**Later scope check.** The [existing export case in another suite](2026-12-17-worker-suggestions.md#what-the-neighbouring-test-changes) catches the empty-list overwrite missed by the revised test below. The table measures the selected file alone.

The critic proposed replacing the refusal input. The coordinator required the new case and asked to retain existing checks. The worker saw both instructions, checked the saved file more strictly and dropped refusal with an empty waiting list. The worker’s claim that coverage had been preserved was too broad. The investigator injected two independent faults after the reviews. One printed a hint before refusing a conflicting export. The other guarded the existing file only when the list was nonempty. The latter actually overwrote the fixture in the faulty copy. The intact command refused the write.

| Test on a copy | Premature output | Missing protection when the list is empty |
| --- | --- | --- |
| Incoming test | Missed | Detected |
| Revised test | Detected | Missed |
| Both inputs in the same test | Detected | Detected |

The earlier implementation follow-up also missed the second fault on replay. The combined check adds one command invocation and reuses the same fixture and assertions. It passed on both intact bases. This was an investigator repair. The example code and tests remain outside the product. A useful next measurement is whether a reviewer can preserve the old input’s distinct protection before receiving the fault.

## Scorecard

The two assessments used the same shuffled answers without revision labels and explicit questions about each failure mode. The supplied facts and wording of an answer could still reveal a condition. The readers first judged the answers against explicit criteria, then received execution results. The second reader checked the first assessment. Agreement about the practical outcomes does not establish that the models reasoned identically.

Removing the paragraph also removes explicit instructions to account for every added mechanism, justify the scope of shared changes, use the `simplify` verdict for unsupported complexity and single out the largest disproportionate part before approval. The cases did not exercise all those duties. In the architecture example both reviewers requested a simplification. It remains unknown whether the shorter role would identify the most costly part of a disproportionate change before returning an approval.

The line-preservation check listed seven unaccounted lines after complete deletion. We chose to keep the explicit obligations and [condensed the paragraph from 86 to 63 words](https://github.com/Nowely/agent-skills/commit/fae3da8e50b78b4d1585b88be859fdf4b56a5c49). The first draft passed the mechanical check. An independent reader still found a loss. Naming a caller did not establish that the caller needed the mechanism. We restored the requirement to identify what makes each addition necessary without increasing the count. The revised wording passed the mechanical checks and a separate meaning check.

We ran one acceptance check using the exact 63-word passage from the commit on the same command-output example. The reviewer asked for the same local simplification and pointed out the weak refusal test. We replayed its proposed conflict input. The test passed on the working implementation and failed at the empty-output assertion with a premature message. This was an additional static review and an investigator check on a familiar example. Five new static reviews, three historical responses and two reader sessions made up the comparison. The acceptance check was separate. The three paragraph comparisons studied full deletion. Only the response from the deletion condition went through implementation.

| Part | Disposition | What mattered |
| --- | --- | --- |
| Rule review | Keep | Distinguish shared findings from an explicit obligation that the sample may never exercise. |
| Independent example | Keep | A working change with an unnecessary shared option allowed a meaningful simplification without a functional defect. |
| Evaluation and confirmation | Keep | The same actions survived on three inputs. Removing one proposal from an unrelated brief did not change the acceptance decision. |
| Direction review | Keep | Preserve the decision duties even where the model sometimes fulfils them without a reminder. |
| Meaning check | Keep | Restore the link between each mechanism and the obligation that requires it. |
| Request and privacy review | Keep | Name which role text was tested, which was implemented and which response guided the author. |
| Audit | Adjust | Score the effect on the standalone page separately. Verify raw output when exact output is part of the decision. |

### Verification follow-up scorecard

The follow-up used ten isolated app-server contexts, including two evaluators. One verifier worked on each input. A coordinator and worker handled the failure, a fresh critic reviewed the repair and two reconstructed continuations checked residual suggestions and acceptance. A separate context considered whether to request further checks at the earlier decision. Preparation, direction, privacy and audit used additional native sessions.

| Part | Disposition | What mattered |
| --- | --- | --- |
| Rule and context check | Keep | A prior message revealed the target risk. Change the measurement environment before the first attempt. |
| Independent assessments | Keep | Both supported blocking the weaker test and accepting the control. They differed on whether running the intact scenario counted as a special check of the interaction. Only the investigator ran that specific fault on the control. |
| Direction review | Keep | Stop the hint condition. Examine the decision to request evidence separately from its execution. |
| Request and privacy checks | Keep | State who selected the case, who chose the fault and which observations came from reconstructed histories. |
| Audit | Adjust | Report both cues in the reconstructed choice. Distinguish derived inventories from later scans, and the recovered interaction from the unverified observation after deletion. |

### Existing option and refusal coverage

The follow-up reused one archived review and used eight new app-server contexts with thirteen replies. Three reviewers examined a hypothetical history, an explicit commitment or the final code before the history. The remaining five contexts covered the coordinator, the worker, a reconstructed handoff and two assessments. The second assessor recorded a judgment before reading the first. Both saw the same source material. The later overwrite probe was outside their packet.

| Part | Disposition | What mattered |
| --- | --- | --- |
| Criterion and direction | Keep | Distinguish the caller’s need from the compatibility promise. Check source delivery. Stop varying wording once the recommendation can be tested in code. |
| Independent assessments | Adjust | One credited a cautious edit boundary in part. The other gave no credit for checking continued need. We retain the safe edit and mark the separate investigation missing. Neither the new nor the archived critic described the effect of embedding the shared code in the page. |
| Request and privacy checks | Keep | Identify the status of the independent check and separate the local repair from the work delivered by participants. |
| Self-assessment | Adjust | The audit supported six of seven answers. The answer on first-hand reading was partial. Full source delivery was verified, but a truncated transcript display limits claims about manual inspection. |
| Audit | Keep | Trace the recommendation, the assignment and the actual deletion separately. The assignment did not require dropping the older input. The patch was provided inline despite the incorrect path in the handoff. |
