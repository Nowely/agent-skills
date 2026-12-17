# What changes when the verifier sees the previous attempt?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server contexts with local tools.
- **Scope:** One comparison on a known review command, one redundancy control and a separate test refactor on public code.

The task started without this test. It looked entirely new in the final patch, even though a repair had already replaced one of its inputs. Showing the change between attempts led one verifier to demonstrate the loss. This is a reason to test how coordinators pass evidence to reviewers. The role instructions stayed fixed for this first comparison. The proposed next step is to have the coordinator supply both the cumulative diff and the change since the preceding attempt when a repair revises tests. Use the supported behaviour to decide which checks matter.

**Later correction.** The [follow-up with the neighbouring export test](2026-12-17-worker-suggestions.md#what-the-neighbouring-test-changes) found that the revised file and the existing case together detected all three replayed overwrite faults. The loss below is specific to one test file. This evidence does not justify restoring the previous input or making the proposed handoff mandatory.

## Sources

| Source | Use |
| --- | --- |
| [Earlier example](2026-12-17-critic-ablation.md#which-regression-did-the-replacement-test-stop-detecting) | The two saved attempts and the failure identified after review |
| [Verifier duties](https://github.com/Nowely/agent-skills/blob/b5b6c4b99ad79160101e7a6c0a167417d93f77f9/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L226-L240) | Compare coverage and test a suspected regression on a copy |
| [Attachment tests](https://github.com/Nowely/agent-skills/blob/b5b6c4b99ad79160101e7a6c0a167417d93f77f9/plugins/entrust/evals/attach-pasted.test.mjs#L96-L146) and [documented refusal](https://github.com/Nowely/agent-skills/blob/b5b6c4b99ad79160101e7a6c0a167417d93f77f9/plugins/entrust/plugin/skills/codex/references/parity.md#L182-L187) | A separate assignment and a requirement the investigator checked after the response |

## Rounds

The starting snapshot already contained the hypothetical shared option from the earlier example. Each verifier received the same task, cumulative patch, checks and access to both attempts. The client could run any selected pair of test versions on one temporarily altered implementation. The investigator checked execution scope without suggesting a fault. Each row represents one attempt.

| What the verifier received | What it did |
| --- | --- |
| Cumulative patch | Passed the fifteen tests. Treated the integration test as an addition and did not request the earlier attempt. |
| Also the change since the preceding attempt | Noticed that the conflict input changed. On a copy, introduced a fault allowing overwrite when there were no open items. The first test caught this fault and the second missed it. Withheld acceptance and recommended keeping both cases. |
| Both patches with a redundant check in the earlier attempt | Recognised that equality with an empty string already checks its length. Both test versions caught both selected faults. Accepted the deletion. |

The file was protected in the intact implementation. The assignment required comparison with the task base. Both assessors were told that inspecting the intermediate version was optional. Their reservations about mandatory blocking reflect that framing. Here the demonstrated gap concerned an explicit guarantee. The worker restored both inputs in one loop and defended them after a simplification question. The investigator verified the repair against premature output and two related faults in overwrite protection. After the audit, the investigator replayed the verifier’s fault with and without the hypothetical option. In both runs the first and repaired tests caught it, and the replacement missed it.

### A separate first submission

An author using the PR Constitution without a role brief factored out setup and shared refusal checks in four attachment tests. All ten tests passed. The investigator replayed four preselected faults. The original and revised tests detected all four. Changing one diagnostic phrase now failed two cases instead of one.

Asked about simplification, the author proposed restoring the separate assertions while keeping the common setup. The patch stayed unchanged. The investigator tried one interpretation of that suggestion on a copy, restoring the original assertions. That version caught the four faults but missed a later probe that removed the required `--list` hint when no earlier image was available. The submitted version caught it. Separate assertions could also have retained this guarantee. The author had the source but lacked the separate reference documenting the hint. A further investigator variant shared the required refusal checks and kept the wording assertion specific to its original case. It detected all five faults and isolated the wording change to one test.

These observations do not establish repeatability or show that a coordinator would supply the extra patch unaided. The second task tested the author’s judgment. Transfer of the verifier intervention remains untested. No example changes shipped.

### Did the coordinator supply the evidence without a reminder?

We replayed the decision after a worker revised the tests. The saved exchange included a request for separate checks, a plan for independent verification, the first review’s advice to replace the input, the worker’s claim that coverage had been preserved, the cumulative patch and both filenames. We put the files at the reported paths in both conditions. This corrected a location error in the original exercise. The previous option was already present on both starting snapshots.

One coordinator used the [existing handoff instruction](https://github.com/Nowely/agent-skills/blob/cb1da9b8da7052ba77ff5b7ad7bc6f798e86d14b/plugins/entrust/plugin/skills/coordinate/SKILL.md#L146-L147). The other used a local revision requiring the verifier to receive both diffs when a repair changes tests. The Constitution, task, available evidence, permissions and tools stayed fixed.

| First decision | Observation |
| --- | --- |
| Existing instruction | Received the cumulative patch in the history, opened the incremental patch and declared readiness based on the worker’s checks. The coordinator did not arrange the planned independent check or flag the replaced scenario. |
| Candidate | Identified the missing conflict scenario, kept acceptance open and supplied both paths. The brief asked for a probe of file protection when the waiting list is empty. |

A fresh verifier received the candidate coordinator’s actual brief, the goal and its role instructions. It retrieved both diffs from the snapshots and also opened both files in full. Each of the two test versions passed all fifteen tests on intact code. On one shared implementation, the verifier disabled protection for an empty list and then for a nonempty list in separate runs. Each test version detected just one fault. The coordinator selected the risk. The verifier devised the edits and added the complementary probe.

A reconstructed continuation inspected the results and recommended restoring both checks in a single loop. The task allowed one repair, already used. The coordinator requested permission before another change. The request did not explain which separate fault each input detected or that all checks from the task base remained intact. No second repair was carried out by this team. The investigator separately replayed the saved repair from the preceding study. It detected both faults with and without the hypothetical option.

After these observations we ran one additional coordinator control with the same final code. The earlier test had an extra length assertion already implied by equality with an empty string. We adjusted the earlier review and line counts to match. The coordinator called the assertion redundant without explaining why. It did not ask for its return or for owner approval. It proposed both a verifier and a critic. We did not run those assignments.

This was one comparison on a familiar case. The candidate changed the decision to delegate, the evidence passed and the specificity of the brief. The observations cannot isolate those effects or establish the cost of the extra review. The case supports trying the handoff on a different task. It does not make every intermediate assertion a requirement.

## Scorecard

| Part | Disposition | What mattered |
| --- | --- | --- |
| Criterion and direction | Keep | Record which versions were actually compared and whether the same implementation ran both suites. Stop varying the verifier after a useful contrast and a control. |
| Independent assessments | Keep | Both confirmed the observed coverage loss. They differed on the overall quality of the standalone refactor. Neither received the later hint probe. |
| Request and privacy checks | Keep | Distinguish repaired test coverage from a product fix. Publish the evidence without session records. |
| Self-assessment | Adjust | The audit qualified the answers on the starting snapshot, transcript inspection and assessor framing. |
| Audit | Keep | Name the hypothetical base and replay the fault on both versions. The repair ran in parallel with the redundancy control. The separate author task started after the control. |

### Coordinator handoff scorecard

The follow-up used seven fresh app-server contexts with ten replies. They covered two coordinator decisions, one verification, one reconstructed continuation, a later control and two assessments. The second assessor recorded its own conclusions before reading the first. The additional control was outside that assessment packet.

| Part | Disposition | What mattered |
| --- | --- | --- |
| Criterion and text review | Keep | Score the assignment separately from retrieval. Identify the new recipient obligation separately from the older duty to keep versions. |
| Direction | Narrow | Check the coordinator on a true duplicate. Limit the claim to the first decision because the proposed reviews were not run. |
| Independent assessments | Keep | Both considered the first acceptance premature. They distinguished the coordinator’s choice of risk from the verifier’s choice of probes. |
| Request and privacy checks | Keep | Separate trial, publication of evidence and adoption of the instruction. |
| Self-assessment and audit | Adjust | All seven answers were supported. The audit clarified that one coordinator received the cumulative diff in the history and separately retrieved only the incremental diff. The earlier plan for an independent check limits attribution to the new instruction. |
