# What changes when the verifier sees the previous attempt?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server contexts with local tools.
- **Scope:** One comparison on a known review command, one redundancy control and a separate test refactor on public code.

The task started without this test. It looked entirely new in the final patch, even though a repair had already replaced one of its inputs. Showing the change between attempts led one verifier to demonstrate the loss. This is a reason to test how coordinators pass evidence to reviewers. The role instructions stayed fixed. The proposed next step is to have the coordinator supply both the cumulative diff and the change since the preceding attempt when a repair revises tests. Use the supported behaviour to decide which checks matter.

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

## Scorecard

| Part | Disposition | What mattered |
| --- | --- | --- |
| Criterion and direction | Keep | Record which versions were actually compared and whether the same implementation ran both suites. Stop varying the verifier after a useful contrast and a control. |
| Independent assessments | Keep | Both confirmed the observed coverage loss. They differed on the overall quality of the standalone refactor. Neither received the later hint probe. |
| Request and privacy checks | Keep | Distinguish repaired test coverage from a product fix. Publish the evidence without session records. |
| Self-assessment | Adjust | The audit qualified the answers on the starting snapshot, transcript inspection and assessor framing. |
| Audit | Keep | Name the hypothetical base and replay the fault on both versions. The repair ran in parallel with the redundancy control. The separate author task started after the control. |
