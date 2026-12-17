# Does a suggested implementation constrain the worker?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server sessions with local tools.
- **Scope:** Three first submissions on one public example, a follow-up question and a correction to an earlier coverage finding. All product changes stayed on temporary copies.

The worker set aside the coordinator’s suggestion before editing. A second worker made the same choice without the suggestion. The strongest reason to change our recommendation came from a test missing from the experimental snapshot.

## Sources

| Source | Use |
| --- | --- |
| [Worker handoff](https://github.com/Nowely/agent-skills/blob/4e453f89595b1ff840b3a9ac9cdcedbd236e3c42/plugins/entrust/plugin/skills/coordinate/SKILL.md#L124-L131) | The coordinator can suggest a method and leave it open to improvement. |
| [Command](https://github.com/Nowely/agent-skills/blob/4e453f89595b1ff840b3a9ac9cdcedbd236e3c42/plugins/entrust/plugin/skills/review/scripts/report.mjs#L399-L406) and [decision runtime](https://github.com/Nowely/agent-skills/blob/4e453f89595b1ff840b3a9ac9cdcedbd236e3c42/plugins/entrust/plugin/skills/review/scripts/decisions.mjs#L189-L204) | The export already supplies the counters and the dependency information. |
| [Earlier comparison](2026-12-17-test-coverage-between-attempts.md) | Recheck three faults on the same saved implementation and revised test. |
| [Existing export case](https://github.com/Nowely/agent-skills/blob/4e453f89595b1ff840b3a9ac9cdcedbd236e3c42/plugins/entrust/evals/review-report.test.mjs#L2413-L2439) and [suite list](https://github.com/Nowely/agent-skills/blob/4e453f89595b1ff840b3a9ac9cdcedbd236e3c42/plugins/entrust/evals/run-all.mjs#L36) | A separate test outside the 16 files given to workers. The offline runner lists both suites. |

## Rounds

### Before the first edit

The assignment asked for an extra line after a successful export listing applicable items with an open ancestor. The saved JSON, prior message and refusal behaviour had to stay intact. The worker could edit the command, decision runtime and one test file.

| Brief | First implementation | After a general question about simplification |
| --- | --- | --- |
| Optional suggestion to add a mode to the shared counter | Explained why the export was sufficient. Used it directly. | Defended the exact output check. Considered a smaller file lookup. |
| Same brief minus the suggestion | Used the export directly. | Suggested dropping the exact message comparison. No equivalent check was shown. |
| Same suggestion plus an explicit second consumer | Provided the required mode and tested it separately. The command still used the export. | Preferred calling the new mode from the command for consistency. Acknowledged the repeated traversal. |

All three announced their approach before editing. None changed the patch after the question. The first two test files each passed 15 tests, the control passed 16. The investigator compared six successful exports with the baseline byte for byte and checked refusals with both empty and nonempty lists. On one four-item input, all three cut calls to the counter from two to one and kept four calls to the ancestor lookup.

The investigator implemented the control worker’s later proposal on a copy. It saved one line of production code and passed the same checks, but used two counter calls and seven ancestor lookups on that input. Removing the mode altogether broke the direct consumer test. Changing the previous output wording failed all three submitted test files and passed the neighbouring export case. Keep the first implementation and the exact message check. No speed measurement was made.

### What the neighbouring test changes

The earlier exercise compared two versions of one test file. Its revised conflict input caught a premature message but stopped detecting some overwrites. We replayed the exact three earlier changes to the guard on the saved revised implementation. We also ran the existing export case with its standard fixture, selecting just that case from the other suite.

| Fault allowing an overwrite | Revised file | Existing export case |
| --- | --- | --- |
| No open items | Missed | Detected |
| Empty waiting list | Missed | Detected |
| Nonempty waiting list | Detected | Missed |

**Correction.** The previous finding holds for the selected file. Across these two checks, none of the three faults escaped. Seeing the incremental patch helped locate a changed input. The evidence no longer supports restoring that input just to catch these faults or requiring both diffs for every test repair. A workflow that runs the selected file alone has different coverage.

### A different gap

In a later investigator probe, a faulty command added a waiting list to the saved progress object only when the list was nonempty. The terminal output remained correct. Both submissions without a second consumer and the neighbouring case missed the change. The control’s existing assertion on the saved counters caught it. Adding that one assertion to the successful case in each of the other files caught it too. Both still passed on intact code. When the faulty command always added the field, the neighbouring case detected it.

Before restoring a deleted test, check what the other tests already detect. Here the useful change was an assertion on a distinct outcome in an existing scenario. The injected faults measure test sensitivity. The intact submissions never produced those failures.

### Can the test reuse the existing fixture?

The control worker also suggested sharing the test data. After the audit, the investigator tried two versions. Both shortened the test file by three lines and passed all 16 tests on intact code. Reusing the whole question list changed the dependent fact request into a decision. A command that incorrectly printed only decisions then passed. The original test failed because a dependent request was missing. Sharing only the two ancestors and keeping a separate fact request detected the same fault. It also tied the test to the order of the shared questions.

Keep the small local example here. The fault distinguishes these specific versions. The worker did not implement either proposal.

One attempt per condition cannot separate an idea’s salience from the coordinator’s authority. The additional consumer was part of the exercise. A separate check of the runtime embedded by the page found the same counters and exported data in five states. The control changed the embedded source. We did not run a browser. The pilot cannot establish repeatability, a reduction in owner interventions or coverage across the entire repository. We recommend retaining the existing guidance on replaceable suggestions.

## Scorecard

| Review | Disposition | Basis |
| --- | --- | --- |
| Criterion | Adjust | Compare first patches without the optional sentence before showing the complete briefs and responses. The required consumer remains visible. |
| Direction | Narrow | Preserve the earlier observation about the changed input. Check neighbouring coverage before prescribing a repair. |
| Two assessments | Keep | Both supported retaining the submitted command and the wording check. They favoured keeping both conflicts for a standalone suite. Both saw the same patches before reading the explanations. The second recorded an independent assessment before checking the first. |
| Follow-up probes | Qualify | The conditional JSON fault and embedded runtime check were outside the two assessments. The original example only demonstrated a change in one file’s coverage. |
| Request and privacy checks | Keep | Distinguish the simulated consumer from a product requirement and the investigator’s changes from the workers’ submissions. |
| Self-assessment and audit | Adjust | The assessors favoured comparing both diffs on later repairs. The neighbouring case weakens the case for making that step compulsory. The audit prompted the separate fixture comparison. |
