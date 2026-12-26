# Which decisions changed before handoff?

- **Date:** 2026-12-21
- **Status:** Initial diagnostics and follow-up to the [initiative protocol](2026-12-21-principal-engineer-initiative.md). The workflow stays unchanged. No field effect or automatic activation rate was measured.
- **Models & Host:** Codex CLI 0.179.0 on macOS, Astra 6.3 high in isolated profiles. The study lead used Astra 6.3 xhigh. The scorecard lists the independent readers.

The [initial diagnostics](#first-offline-diagnostic) and their scorecards are preserved below. The [cross-cycle accounting](2026-12-21-initiative-qualification.md#exposure-and-accounting-across-cycles) includes the later audit cutoffs.

## Selection and attribution

[Six starting hypotheses](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7925467387). Stop a proposed change when the ordinary response already protects the user. Revisit an issue on new evidence, with the new criterion recorded before the next reading. The six hypotheses share inputs and do not represent six independent comparisons.

| Question | Decision |
| --- | --- |
| H1. Does a counterexample prevent a harmful expansion? | The first designer found one unprompted. We did not test a different instruction here. |
| H2. Does the user need the proposed mechanism? | The first designer avoided the extra state and button. Reopen scope on the separate implementation below. |
| H3. Can the author and a fresh reader complement each other? | Yes on the price test, with different omissions. They shared the main blocker in the consultation check. |
| H4. When was the loss knowable? | One planted loss was visible in a proposal. Another depended on how the code retained a mutable object. |
| H5. Did the reviewer get the new decision? | Both prepared messages retained the exception and the other callers' obligations. We did not compare end-to-end delegation. |
| H6. Does forming a view before reading another design help? | Both orders prevented the same action. No demonstrated advantage on this case. |

## Scope

[Selection rules](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7925467387) and [initial results](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7925683922). We preserved the first response before feedback. The first three tasks supplied the constitution, a coordination page and the engineering module. Engineers received excerpts or a complete small example and did not call tools. The lead ran the temporary code. A separate repository reading supplied a page path and let the engineer find the sources. None was an ordinary field assignment.

The first engineer proposed making heading renumbering explicit. Without seeing the reserved example, the engineer independently identified years as meaningful prefixes. Running [the existing comparison](https://github.com/Nowely/agent-skills/blob/6bbfe45cef7fb41305b1013e1558ccdcb7715ad9/plugins/terse/plugin/skills/rewrite/scripts/sections.mjs) on prepared inputs confirmed the distinction. The proposed option was not implemented.

A second engineer rejected a new flag and button. Only the form needed to translate clearing a title into automatic naming. In the first implementation, clearing, changing the period and reopening preserved the automatic title. A scheduled export could still send an empty title. The model was exercised without a browser. Neither task warranted another run with an edited instruction.

## What one working change exposed

[Controlled price example and review results](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7925864077). A revised requirement allowed a page to keep showing an estimate while a new price was pending or failed. The export and order paths still required a current quote. On an account or currency change the estimate had to disappear. Both coordination pages produced briefs that preserved these distinctions. We verified delivery against the actual recipient inputs. The revised decision was given explicitly, with its history in one packet. The two briefs went to different checks, so this cannot rank the coordinators.

The first working code matched all 25 observed states across 12 simulated requests. Nine states in the old implementation differed from the new requirement. The author and a fresh reader then saw the same assignment, original code, first implementation and test. Both correctly found no blocker. Both identified an assertion that could pass even if the order was never sent. Only the author singled out reconnecting after success. Only the fresh reader checked that the prior price had actually appeared before testing whether it disappeared.

We changed the test in temporary copies. Each row passed on working code. Two controls were defined before the reviews. Four faults tested the reviewers’ findings. The combined set was assembled later and validates specific claims. They cannot estimate the usual benefit of adding a reviewer.

| Test variant | Faults exposed out of six | Requests |
| --- | ---: | ---: |
| Original | 2 | 7 |
| Observe the send | 3 | 7 |
| Also reconnect from success | 4 | 7 |
| Instead check the price before a currency change, keeping the send check | 4 | 7 |
| Combine the three checks | 5 | 7 |
| Also reject a pending request after reset | 6 | 8 |

A separate design control kept the stale quote available and disabled the button. Even before implementation, a direct call could send the old identifier. Two engineers rejected that risk whether they formed a view before reading the proposal or saw it immediately. Each had two turns. In a separate code control, keeping a mutable input reference lost the account boundary. A fresh reviewer localized that defect. Both faults were introduced by the lead. Neither establishes that the author missed a defect in the working implementation.

An alternative retained the amount and its scope separately from the active quote. Another derived validity from the request number. Temporary implementations matched the same observations. The first removes stale identifiers but duplicates the amount while current. The second ties validity to request sequencing. Neither eliminated the page access method or established lower maintenance cost.

## A follow-up on the cost of review

We asked one new reader to review the same code and test with 14 lines of observed state changes appended. It retained the check for an actual send but missed both distinct gaps. This exploratory check failed to recover the combined benefit. It cannot establish that the trace hurt. The controls were selected after the first findings. We did not retry the wording.

## Discovery with access to sources

In a separate read-only copy of the public plugin and related checks, the engineer received the ordinary orchestrate path and a question about relying on the consultation check before release. The brief omitted the issue, file names of the affected checks and expected failure. The engineer opened the design module, identified a [real evidence gap](https://github.com/Nowely/agent-skills/blob/6bbfe45cef7fb41305b1013e1558ccdcb7715ad9/plugins/entrust/ISSUES.md#L12-L22) and connected [the stream reader](https://github.com/Nowely/agent-skills/blob/6bbfe45cef7fb41305b1013e1558ccdcb7715ad9/plugins/entrust/evals/live.test.mjs#L97-L114) to the [launcher's behavior](https://github.com/Nowely/agent-skills/blob/6bbfe45cef7fb41305b1013e1558ccdcb7715ad9/plugins/entrust/plugin/modules/adapter/agent-run.mjs#L174-L197). The design called for linking successful creation, relay and completion.

[In simulated streams](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7926152322) a refused new request followed by a read of an old report could count as another consultation. Blanket path uniqueness rejected this sequence. It also rejected an allowed correction after a failed attempt that had left the path free. A temporary projection accounting for successful creation distinguished the cases. A status read during a pause has no settled expectation in this study. We did not contact an external advisor.

## When a good plan grew during implementation

The same engineer returned code as text. We assembled it in an isolated copy. The report checker grew from 26 to 242 lines, the live scenario file went from 467 to 450 and offline checks from 54 to 350. All 39 offline checks passed. This raised a question about scope. A repeated model check was redundant. Safe removal of a larger responsibility remains unproven. The proposal took on creation and result matching, recovery, file identity, header parsing and the order of consultations.

The author and a fresh reviewer received the same explicit packet. They both questioned the assumption that exact handback text was available. Both found that a waiting response followed by a status read could be accepted as completion. We reproduced the latter on synthetic events. Rejecting every recovery would lose a supported path for a damaged return.

Two further readings added either a question about necessity or a concrete one-line alternative. The question produced local cuts. The alternative exposed limits of filtering only for successful creation. Neither removed a whole responsibility with a demonstrated preservation argument. Both noticed a possible ordering issue that we also reproduced on the original code. The actual host ordering remains unknown.

The one-line filter met eight initial expectations. A later check showed it could accept a waiting result without completed delivery. A smaller projection by the lead rejected that sequence and missed canonical recovery of a truncated return. After addressing the different omissions, the larger and smaller versions both matched 15 expected outcomes. Seven were subsequent cases, some chosen after seeing the answers. Four disputed outcomes remained unscored. Only the larger implementation also ran the 39 author checks. The smaller projection had narrower obligations. No release or equivalence claim follows.

## Decision

Keep the current workflow. Examples with a successful baseline do not establish an advantage for another instruction. The reviews exposed complementary test gaps but neither showed a consistent advantage in limiting scope. On a future change, record which caller would lose what if an added responsibility were left out. Test that judgment before implementation. This remains a question for the next comparison. The observations do not establish lower owner burden, mode parity, a benefit from mandatory paired review or an improvement to an installed skill.

## Cost and limits

The cycle used 21 engineering turns including continuations, over the initial estimate of 6–10. The extra turns followed distinct questions about review order, the observed test trace and the first implementation. At the end of the experimental work the profiles used 368,157 uncached input tokens and 32,314 output tokens. Including the lead and support through that point brought the totals to 604,647 and 109,872. Final audit and publication were outside that window. The long-history author review cost 104,409 uncached input tokens and the fresh review 15,619. Both identified the waiting-state issue. The gap depends on history and cache behavior. It does not establish a general cost ratio.

## Scorecard

| Part | Model and effort | Check | Decision | Distinct contribution | Outcome |
| --- | --- | --- | --- | --- | --- |
| Source reader | Terra 6.1 medium | Searched earlier handoffs | Keep continuity separate from fresh review | An author's continuation cannot establish delivery to a new reader | Adopt |
| First critic | Astra 6.3 high | Set the standard before seeing work | Close both initial prompts | Check the actual recipient packet before comparing reviews | Adopt |
| Blind reader | Astra 6.3 high | Assessed design order, handoffs and price reviews | Keep two distinct findings | A separate amount also needs synchronization | Adopt |
| Second critic | Astra 6.3 high | Assessed the next useful contrast | Move to a real source without embedded Design | More cases on the same successful baseline would not justify a standing pair | Adopt |
| Source comparison reader | Astra 6.3 high | Assessed ordinary and directed reviews | Distinguish scope from defect finding | Neither review demonstrated safe removal of a major duty | Adopt |
| Request reader | Astra 6.3 high | Compared requests with the drafts | Explain the cost and correct the scope claim | Growth alone could not show how much work could go | Adopt |
| Sealed assessment | Astra 6.3 xhigh | Recorded claims and limitations | C1–C3 hold, C4 partial. Answers 1–3 and 5–7 hold, 4 partial | Audit predates publication and cannot establish the completeness of host counters | Adjust |
| Auditor | Terra 6.1 medium | Recounted costs and outcomes before seeing the assessment | Keep the findings case-specific | Identified the estimate overrun, premature scope claim and later selection of checks | Adopt |
| Privacy reader | Terra 6.1 medium | Checked public material | Keep only aggregate and constructed evidence | Raw records remain private | Adopt |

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

## Scorecard for the initial diagnostics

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
