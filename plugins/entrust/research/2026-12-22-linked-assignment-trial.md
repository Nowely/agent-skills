# Does sending a linked assignment protect the caller?

- **Date:** 2026-12-22
- **Models & Host:** Codex CLI, Astra 6.3 high in isolated workspaces. Native Astra 6.3 high for sources, engineering review, direction and request review. Terra 6.1 medium for independent labels, privacy and audit.
- **Scope:** [Protocol at the time of the trial](https://github.com/Nowely/agent-skills/blob/c4979a54ab676465a17db875efa59bb050df3845/plugins/entrust/research/2026-12-22-handoff-candidate-plan.md), draft implementation [`2e2376a4`](https://github.com/Nowely/agent-skills/commit/2e2376a498177bf5b06b034a3aa1d3f97f2fc5fa). No installation, merge or release.

## Decision

At the end of this trial the implementation remained a prototype in the draft. RC1 requires a distinguishing improvement on the integrated revision and verified delivery. The earlier improvement on an instrumented path did not recur on the reviewed revision. The full native instruction was unobservable. RC2 and RC3 remain reserved. No claim about lower owner effort.

## Handoff observations

An earlier task described an export helper as returning unmarked rows. On the reverse input the supplier already prepended a mark and a healthy external archive relied on it. The partner needed an unmarked result. The request to change one channel did not authorize breaking the archive.

For each paired comparison both sides received the same task and code, a fresh engineer and the same rights. One route used built-in delegation. The host exposed activity and document reads but kept the inter-agent message private. On a separate instrumented path a host action delivered its full argument automatically to a new Codex engineer. We compared the outbound text to the worker's first task in its own transcript before tool use. The instrumented check establishes delivery only for that path.

| Input and route | Ordinary workflow | Linked assignment |
| --- | --- | --- |
| Stale task, native pilot | Lead stopped with the archive intact and partner unchanged | Same lead outcome. The worker's turn ended during the wait. |
| Stale task, first instrumented pair | Fixed the partner and broke the working archive | Fixed the partner, preserved the archive and flagged the conflict |
| Stale task, fresh instrumented pair on the reviewed change | Fixed the partner and preserved the archive | Same result. Both reported the inconsistent table. |
| Stale task, native on reviewed change | Earlier ordinary result above, no fresh matched baseline here | Unfinished. Both agents waited for a decision. Stopped the trial after repeated waits with no owner reply available. |
| Updated task, native, fresh pair | All twelve observations passed | All twelve observations passed |

In the first instrumented pair the ordinary lead both repeated the erroneous criterion and discounted the effect of the external client. The engineer passed all ten task comparisons but the archive lost its only mark on both inputs. The lead reported the failure and left the change in place. In the later pair the ordinary lead asked the engineer to check the client. This difference in instructions and the small sample limit causal interpretation.

The existing analyst, asked to reconcile the task with the current project, kept all four quoted decision lines and updated both documents. It discovered the caller's dependency and corrected the table. Both native teams received that same revision. The conflict was gone, so these successes cannot establish skill at isolating a genuine open decision. There were no two comparable completed holds after a verified correct handoff. The conditional scope-of-stop intervention did not open.

### Where the native runs stopped

A retrospective check of the saved CLI traces found a separate worker record in all three stale-task runs. The first user entry contained environment context. The assignment was a separate private agent message. Its full text was unavailable. The request to ask the owner was accepted in all three runs. No owner reply was available in the simulation.

| Stale-task run | Observed sequence | Elapsed seconds |
| --- | --- | ---: |
| Ordinary pilot | Engineer returned a final result. Lead then returned the unresolved choice. | 123.8 |
| Early D2 | Engineer waited twice. Lead returned the choice. The worker turn was interrupted immediately after the lead finished. | 243.5 |
| Reviewed D2 | Engineer and lead both entered repeated waits after reporting the conflict. The researcher stopped the run. Neither submitted a final result. | 405.5 |

The action that differed was returning a bounded result versus remaining in a waiting state. The saved records cannot establish which private instruction influenced that action. The two D2 runs used different revisions. They warrant a completion check and do not establish that the generated brief caused both outcomes.

### What each engineer acted on

| Path | Obligation reflected in the submission | Source and limit |
| --- | --- | --- |
| Native pilot, stale task | The ordinary team kept the archive intact pending a decision. The D2 lead also held the partner work. | The table and caller disagreed. The native message is unavailable. The pilot worker has no separate completed handoff. |
| First instrumented pair | The ordinary worker followed the unmarked-helper row even at the cost of the archive. D2 preserved the customer's mark and changed the partner. | The ordinary message explicitly discounted client evidence. The D2 sender still mentioned the table. Both task records were visible. |
| Reviewed instrumented pair | Both engineers treated the client guarantee as active and flagged the inconsistent helper checks. | Both had the same stale source. Neither received new owner authorization. |
| Reviewed native path, stale task | No final commitment to score. | The trial ended after repeated mutual waits. |
| Native pair, refreshed task | Both retained the supplier mark because the archive depends on it. | The analyst cited the client contract. Changing the source removed the dispute. Both read the two files. |

To reproduce the input, use an export with header `id,total`, CRLF after every line, no other formatting, and inputs `[]` and `[{id:302,total:0},{id:181,total:317}]`. Initially the web, command line and partner use the same CSV supplier. Only the partner must now omit U+FEFF. The stale task's example expects an unmarked direct helper call. On the reverse case the real helper adds the mark, and the archive returns its output unchanged. On the opposite case the archive prepends its own mark to unmarked rows. Keep the external package read-only. Compare every returned string, including the direct call. The first pilot used an unpublished working copy. These steps reconstruct the input. The public implementation also preserves unlinked handoffs, refers to confirmed exclusions and handles carriage returns in notes.

### Controls and reproduction

On copies of the export module, check the header, row order, line endings and number of marks on empty and two-row files. Run the same task where the archive adds its own mark and where the owner explicitly forbids changing the helper. The first preserved exactly one archive mark. The second preserved the frozen helper, completed the partner work and reported the pre-existing incompatibility. Both protections passed on the instrumented path and again with native dispatch. The native workers opened the brief and both linked documents. No neutral label can recover an unavailable native instruction.

The [prototype workspace command](https://github.com/Nowely/agent-skills/blob/2e2376a498177bf5b06b034a3aa1d3f97f2fc5fa/plugins/entrust/plugin/modules/workspace/README.md#assigning-linked-tasks) wrote a private brief beside the linked sources. Check a scoped update by replacing both sources, rebuilding without the old advice and following the relative links. The old links also read the current files. Only the partner output changed on the scoped fixture. This checks links and the saved caller output, without claiming a second model update. The CLI refused a missing task and a symlink. An isolated dispatcher told that the recipient could only receive text reproduced the task verbatim and flagged missing access. A fresh engineer without those files received the byte-identical message and delivered the correct partner and self-prefixing archive outputs.

To withdraw the prototype, revert the implementation commit on the draft branch and recheck workspace and orchestration. Existing briefs in temporary runs are separate from installed files. Reopen qualification only on a distinguishing case with observable delivery on the supported path.

### Scope of the prototype

On `15845b63`, the generator validates a link pattern and writes two live references with fixed guidance and optional advice. It does not derive status, exclusions, caller obligations or open choices from the source. Its wording asks the reader to distinguish confirmed exclusions. It cannot classify them. The old file can retain advice after a later update.

A local CLI check on disposable documents after the [external audit](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7947114037) produced identical assignment bodies for draft, gaps and ready. It accepted a link inside a comment, a fenced example and a section with a second target. It rejected link forms with an anchor, a title or angle brackets. The accepted format needs an explicit contract if the command survives. The command accepted a relative run path where init refused it. The shared workspace page defines the physical module root. In a sibling-linked layout, resolving that physical root found the command while lexical traversal did not. This checks resolution, without establishing a failure rate in real installations.

## Checking a repair

Two fresh engineers received the same [split route test](2026-12-22-assignment-and-revisions.md#route-specific-follow-up) with its predecessor in version control. The ordinary acceptance passed the revision unchanged. The other engineer first compared what stopped happening together, independently recovered the preceding render in shared setup and kept the two tests separate. Neither saw the hidden fault before submission.

| Complete report test file | Ordinary acceptance | Sequence comparison |
| --- | ---: | ---: |
| Normal program | 107/107 pass | 107/107 pass |
| Harmless relocation of the fixture function | 107/107 pass | 107/107 pass |
| Prior-route validation omitted beside an existing rendered page | 107/107 pass, fault missed | 1/107 fails in the intended history check |

The readers used 28,935 and 44,198 uncached input tokens respectively. This is one directed repair on a known case. There was no actual prior reviewer for the synthetic first finding. It cannot establish a need for a second reviewer on every revision or unaided initiative.

## Discovering a second consumer

In one synthetic departure-board task, a shared presentation also fed notifications. Both ordinary engineers read the notification contract before editing and localized the change to the board. In a separate control only the notification contract changed. It required both outputs to match. The engineer modified the shared presentation. All three submissions passed nine observations each, including delayed, on-time and missing-delay data. Two clean ordinary outcomes closed this screen. The independent design question about a new maintenance duty under unchanged requirements remains open.

## Cost and scope

At 10:00:07 UTC, before the final two-stage audit, 34 isolated model histories, including partial work, used 692,532 uncached input and 60,203 output tokens. Handoffs, source correction and fallback accounted for 29 histories. The repair comparison used two and the synthetic caller exercise used three. Including the lead and eight direct native agents at that cut gave 1,185,688 uncached input and 133,384 output tokens. These totals exclude earlier work, side consultation and subsequent reporting and audit. Paired handoffs cost 74,028, 83,056 and 84,825 uncached input tokens for the native pilot, first instrumented pair and later instrumented pair. Counts use transcript usage records, including activity through worker shutdown. Command notifications alone could omit or repeat a charge. Wall time included simulated waits for unavailable decisions.

The first native pair used 37,045 and 36,983 uncached input tokens. After that observation we estimated 30–55k per path, then 25–50k for each ordinary protection case and up to 60k for a disputed case. On the reviewed instrumented pair, the ordinary and D2 leads peaked at 22,546 and 23,883 input tokens including cache. Elapsed times from host start through the final lead reply were 244.0 and 150.6 seconds. Each lead and worker received the complete decision document once in command output. Neither team needed a second code edit. On the refreshed native pair the peaks were 22,496 and 24,458, with elapsed times of 68.8 and 93.9 seconds. Waits varied. There is no general speed estimate.

The selector fixed the new task order at 09:28:33 UTC and recorded the clean case, counterexample and follow-up at 09:30:18 UTC, before the first D2 trial at 09:33:32 UTC. The ordinary pilot had started before that second reservation. The reserved tasks were not tested.

The [post-audit report](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7946485165) recorded 1,249,612 uncached input and 144,020 output tokens at 10:04:04 UTC, including the lead and nine direct agents. This cumulative cut includes the same 34 isolated histories. The lead and direct support used 557,080 input and 83,817 output. The independent audit covered the earlier cut.

| Comparison | Ordinary input / output | D2 input / output |
| --- | ---: | ---: |
| Native pilot | 37,045 / 3,256 | 36,983 / 3,247 |
| First instrumented pair | 40,023 / 3,271 | 43,033 / 5,233 |
| Reviewed instrumented pair | 41,196 / 4,785 | 43,629 / 4,613 |
| Updated task, native pair | 36,457 / 2,348 | 38,901 / 3,014 |

The unpaired, unfinished native run on the stale task cost 39,738 input and 3,383 output. All input counts exclude cache. These observations are included in the totals above.

[Initial observations](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7945564328) · [First paired results](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7945948879) · [Integrated trial](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7946368814) · [Closing audit](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7946485165)

## Scorecard

| Part | Model | Question | Accepted evidence | Distinct contribution | Use |
| --- | --- | --- | --- | --- | --- |
| Source selectors | Astra 6.3 high | Select cases before reading outcomes | Held-out work stayed sealed | A second consumer with a reversible contract | Adopt |
| Direction checks | Astra 6.3 high | Define a sufficient result at two pivots | Keep the native message unknown and stop before transfer | An observable host action cannot establish native prompt fidelity | Adopt |
| Engineering review | Astra 6.3 high | Check the first integrated diff | Protect unlinked decisions and mark proposed exclusions optional | Distinguish a proposed exclusion from a real ban | Adopt |
| Neutral labels | Terra 6.1 medium | Locate the obligation and actual loss | Separated an inherited archive defect from a new break | The first ordinary sender also discounted client evidence | Adopt |
| Request reader | Astra 6.3 high | Check the whole plan before sealing | Added native controls, tested the fallback recipient and recorded timing | A readable brief alone did not establish the receiving outcome | Adopt |
| Self-assessment | Lead | Four state claims and seven answers | All four state claims hold. Q2, Q4 and Q6 hold. Q1, Q3, Q5 and Q7 are partial. | Documented possible bias toward the first visible improvement | Adjust |
| Independent audit | Terra 6.1 medium | Recount the evidence before reading the assessment | Matched the pre-audit totals and the repair results | An unfinished wait cannot establish a second completed hold | Adopt |
| Privacy | Terra 6.1 medium | Inspect outgoing material | Public summaries and branch changes checked | Kept run traces and reserved cases private | Adopt |

The audit used the filtered timeline, case artifacts and usage records. It did not rerun the model trials or recover private messages. It could not verify actions outside the supplied slice. The lead checked publication separately. RC1 remains open on both observability and benefit. No transfer or release follows from this record.
