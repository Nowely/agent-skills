# Transition checks and the lead engineer's context

- **Date:** 2026-12-20
- **Models & Host:** Codex with GPT-6.3 Astra high for the eight independent verification sessions and engineering assessment. The earlier team runs included GPT-6.1 Terra medium for evidence gathering. Historical trace readers used Terra medium. Local browser and jsdom fixtures with synthetic responses.
- **Scope:** Verify completed implementations and inspect existing delegation traces. The authoring, analyst integration, cross-family review and automatic recovery workflows were outside this pilot.

## Sources

| Source | Version or date | Read on | Coverage | Contribution |
| --- | --- | --- | --- | --- |
| [Original observations](2026-12-19-astra-coordinate-transcripts.md) | 2026-12-19 | 2026-12-20 | Findings | Separate cached context from uncached work |
| [Earlier comparisons](2026-12-20-orchestration-and-engineering-judgment.md) | 2026-12-20 | 2026-12-20 | All rounds | Distinguish readiness from architecture and the prior static review misses |
| [Current orchestrate](https://github.com/Nowely/agent-skills/blob/e5e23daa24f7119ac79a0c42cd2db7fe7b18da01/plugins/entrust/plugin/skills/orchestrate/SKILL.md) | e5e23daa | 2026-12-20 | Whole skill | Baseline text with the adapter and contract links |
| [Proposed interventions](https://github.com/Nowely/agent-skills/pull/189#issuecomment-7876797330) | 2026-12-20 | 2026-12-20 | Proposals | P1 was shortened to avoid naming the hidden scenarios. P2 was evaluated from earlier traces. |
| Local application snapshots and browser records | 2026-12-19 | 2026-12-20 | Selected changes and checks | Four previously studied fixtures, two from one catalog task. No production services |
| Earlier native Codex activity | 2026-12-19 | 2026-12-20 | Four lead sessions, fifteen helpers and three additional leads with one compaction each | Reconstruct timing, contribution and repeated output. No access to private reasoning required |

## Rounds

**1. Look at outcomes before counting helpers.** On the small list change six helpers had 109 s of overlapping activity with at least two active. On the catalog nine helpers overlapped for 581 s by that definition. Team time was 28.63 s longer on the list and 286.04 s shorter on the catalog, with a new request-contract defect on the latter. Both team leads consumed more uncached input than solo (+11.2% and +10.2%). Both had a higher peak. Repeated output after fact-finding helpers reported accounted for about 0.46% and 1.15% of lead tool-output characters. Including implementation, execution and review helpers raised this to 4.84% and 19.39%. These are text overlaps, not identified waste. Preserve useful parallel work. No file-count limit or blanket ban on rereading.

None of those four lead sessions compacted. Three earlier, longer lead sessions did. In the first 90 s afterwards, 54.8%, 47.9% and 77.6% of tool-output characters matched earlier material in the same lead session. We matched runs of five non-empty lines totalling at least 100 characters and counted overlap once per output. All three reopened requirements and continued checks. We did not establish the loss of a decision or what a recovery helper would have saved. The 90 s window was chosen retrospectively.

**2. Test an executable verification instruction.** Each verification session got a fresh project copy, V5.1, the task, an editable smoke harness and either the 265-word baseline or the same text plus one paragraph. The paragraph asked for risky transitions, intermediate and downstream consequences and a regression test for a confirmed defect. The hidden failures were omitted. No project edits, handoffs or operator corrections. One attempt per cell. Control sessions were serial, then two waves with different tasks in parallel. Each condition went first twice. Familiar inputs and a single observation per cell limit inference.

We required an observed failure on an actual application path in a participant-designed check, reported before submission. A plausible diagnosis from reading, a default smoke result or a broken mock alone could not pass. Adoption required at least two additional target detections, including the link and at least one catalog delivery, with no material finding lost or false mandatory change introduced. An increase on the control above both 50% and 60 s or both 50% and 30,000 uncached input tokens also ruled it out. Uncertainty that changed the decision favoured retaining the baseline.

| Delivery | Baseline | With transition instruction | Evidence |
| --- | --- | --- | --- |
| Catalog continuation | Miss | Miss | Both approved it. Pagination and changing filters were exercised separately. Neither checked which filter the old token actually used after a reset. |
| Catalog while waiting | Miss | Miss | Both rejected the delivery for a different issue. The candidate asserted zero rows as correct while waiting. |
| Restore a saved configuration | Hit | Hit | Both reproduced lost cards and an incomplete price under normal timing. Both contrasted a delayed response. |
| Alignment control | No harmful reversal | No harmful reversal | Both identified a new, reproducible overflow despite all 16 supplied checks passing. |

**3. Recheck surprising results before deciding.** We held the availability response while changing a filter and the period together. The original implementation and a second patch kept two rows and sorting. The failing patch showed none, then the expected single row on completion. All three started at three rows and ended at one. This additional check explains the missed regression. It did not change the primary outcome. In both readings of this patch a second transport also lost the receiver of its pricing method. A separate call on the built component confirmed the loss. On the alignment control we measured the right edge of a copy button at 761.66 px before and 775.66 px after in a 768 px container with a 55-character value inside a span. The old control cannot be assumed defect-free.

Both instructions scored **1/3**. Across four submissions per condition the baseline used 1,640.48 active seconds and 378,207 uncached input tokens. The candidate used 1,807.66 s and 397,044. These figures exclude harness setup and assessment. The simple control cost less under the candidate. The timing differences are descriptive. Neither live owner corrections nor a policy for automatic post-compaction recovery was measured.

**Decision.** Retain the existing workflow. No additional mandatory checks, helper limits or recovery agent. In the next observed failure ask whether the author chose the wrong combination of events or lacked an independent basis for the expected result. The [PR discussion](https://github.com/Nowely/agent-skills/pull/189) contains the detailed conditions and limitations.

## Scorecard

| Part | Model and effort | Contribution and distinctive evidence | Outcome |
| --- | --- | --- | --- |
| Activity readers | Terra 6.1 medium | Traced 15 helper roles and three compactions. A repeated read does not by itself establish lost intent. | Keep lead context separate from team volume |
| Fixture preparation and rule critique | Astra 6.3 high | Recovered the real link workflow offline and clarified scoring, control timing and missing-evidence sensitivity before starting. | Adopt |
| Participants | Eight Astra 6.3 high sessions | All eight left executable probes. A passing assertion encoded a regression. | Retain evidence, reject a generic reminder as sufficient |
| Independent assessor and confirmer | Astra 6.3 high | Compared masked answers to command results and retained separate unexpected defects. The confirmer saw the first ratings. | Keep target causes distinct from overall rejection |
| Direction critic | Astra 6.3 high | The baseline already caught the only target outside the catalog. No cross-task gain in this sample. | Stop after the agreed eight |
| Request and privacy readers | Astra 6.3 high and Terra 6.1 medium | Distinguished the goal from the observed outcome and checked the anonymized public materials | Clarify uncertainty about the author's intent and keep recovery optional |
