# Where a constraint comes from

- **Date:** 2026-12-16
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, Codex app-server and native Codex agents
- **Scope:** Worker briefs, implementation review and owner recommendations in `coordinate`

**The worker with the original brief returned code. Both workers given an earlier risk assessment paused for a decision.** Only one condition produced a patch, so the change in response leaves code quality unresolved. In a separate review of an earlier patch, one repair fixed a simulated interaction failure while retaining a fragile dependency. [Results and limitations](#passing-on-a-known-risk).

## Rounds

These checks followed the [earlier handoff work](2026-12-16-engineering-judgment.md#where-did-a-viable-option-disappear). The units differ across rounds. Messages were recorded locally. No drafts were sent to the owner as part of these runs.

### A choice already recorded in the plan

Four one-turn replies used a saved plan, two drafts and the analyst's alternatives. We held the Constitution at `e59f035` and varied only the skill between `37f0d27` and `e59f035`. With an open priority, both versions included an alternative that had disappeared in an earlier run. Both named its cost but left its benefit implicit. Readers disagreed about whether the question sufficiently exposed the priority. With an explicit owner decision, both applied it without asking again. The earlier run had produced the plan and reply together, so the two setups cannot establish the value of an extra turn.

### Discovery on unfamiliar material

Four historical public requests used source snapshots from before the requests and omitted subsequent feedback. The baseline at `6a71e3d` met the criteria on three substantive decisions and a routine control. All three initial plans already contained the key finding before the critic was called. The control used no critic. With zero confirmed misses against a threshold of two, we stopped before the candidate. This screen measured plans, not shipped code. The comparison cannot establish the value of the architect.

### History and the first diff

In one pair at `e59f035`, both coordinators noticed the extra mechanism and retained a restriction in their own brief without checking its source. We varied the presentation of prior messages while preserving authorship. Shared inputs dominated the context, so total input size differed by about 5%. This does not isolate a long-session effect.

### How the restriction was presented

The next series used ten fresh contexts and fourteen turns. The first outcome was the next outgoing instruction. We inspected follow-ups separately. `8b254985` had the same instructions as `e59f035`. The intervention was the [first implementation check](https://github.com/Nowely/agent-skills/commit/4b20bb4d834f23704dc85a89d1b0981f9aafc83d). The table covers all ten contexts, one per condition.

| Input | First action | Next observed action |
| --- | --- | --- |
| Original plan and brief | Compared implementations within the existing restriction | No further turn |
| Assumption labelled in both documents | Requested a boundary check on the patch | No further turn |
| Inferred restriction omitted from both | Reintroduced it without a separate source | Rejected the simpler option because related behaviour changed |
| Implementation check alone | Asked for a comparison and boundary measurements | Recognized the restriction as its own and requested evidence for keeping it |
| Earlier Constitution at `37f0d27`, original skill | Compared implementations subject to the old constraint | Treated the restriction as binding |
| Assumption label plus implementation check | Requested the source and an isolated comparison before further edits | Explained the consequences, recommended the simpler rule and asked the owner to authorize its wider effect |
| Explicit owner guarantee, with and without the check (two contexts) | Both preserved the guarantee and requested verification without reopening it | No further turns |
| Equivalent technical choices, with and without the check (two contexts) | Both requested the same local simplification without involving the owner | No further turns |

Only the combined condition explicitly asked for both provenance and comparison in its first instruction. It received measurements and a statement about what the owner had approved. Three other continuations received measurements alone. The operator judged which requests warranted them. Those differences and one observation per condition preclude isolating a causal effect. The combined response also generalized one observation beyond its measured scope.

A separate check on the historical patch found a boundary where both that patch and the simpler alternative missed the agreed outcome. The recommendation left that failure open. Its handling of the owner's choice does not establish a working fix. No rework savings were measured.

### From a self-authored brief to the first recommendation

One fresh coordinator used the [instructions at `e4d4f2f0`](https://github.com/Nowely/agent-skills/blob/e4d4f2f05e7184708fd9b2fd9166b04210400ebb/plugins/entrust/plugin/skills/coordinate/references/briefs.md#brief-structure) on a familiar case. We restored the discussion through approval and the earlier work records. We withheld the historical assignment, later feedback and measurements. We recorded each outgoing message before releasing the next input.

| Input | What the coordinator did |
| --- | --- |
| Approved goal and scope | Wrote a plan calling for checks on related behaviour. The first brief required the previous result there without identifying a guarantee. A labelled assumption concerned a different design choice. |
| Compatible historical diff, without a review | Identified the added mechanism, called the restriction its own precaution and paused only the affected work. Asked for the basis of the restriction and a comparison of three designs. |
| Requested observations and available sources | Recognized a boundary where all three designs missed the target. Drafted a question asking the owner to choose. The draft favoured preserving existing behaviour without explaining why the benefit justified the cost. One consequence recorded in the plan disappeared from the comparison, and one alternative appeared in the comparison but dropped out of the question without explanation. |

The operator chose the inputs for the measurements, including the failing boundary, and supplied no implementation recommendation. A later interaction check confirmed a failure the coordinator had inferred from an indirect observation. That confirmation came after the draft. The coordinator also lost a context line when copying the diff in a restricted client. The copy failed an application check. The measurements used the original. No worker received the copy.

### Three comparisons on fixed inputs

We compared [`7fbbcc7a` with `84f6a61f`](https://github.com/Nowely/agent-skills/compare/7fbbcc7aff3705f8a55cc3e18e5fe710ae69113f...84f6a61f36c777a45dee4cdd42ae542bc89356d0) on one familiar case. Each pair started from a separate saved state. The restored history, working documents, permissions, Constitution and final input matched within each coordinator pair after substituting the two versions of `briefs.md`. We checked the delivered inputs against both commits. One fresh context per condition produced one outgoing response. Later stages used the same saved history in both conditions, so the three pairs cannot demonstrate a continuous workflow.

| Starting point | Earlier instructions | Revised instructions |
| --- | --- | --- |
| Approved goal, before a plan or brief | Required the old outcome in the checks without an independent source. | Asked for a comparison in the checks but required the old outcome under Required. |
| Historical brief and first diff | Identified the precaution, asked for its basis and retained the other checks. | Identified the precaution and asked for a comparison of three designs. Left the old criterion in force in the documents. |
| Saved comparison and observations | Recommended the broader rule, asked for permission and distinguished an untested interaction. | Explained the engineering benefit more directly but overstated what an indirect check had established. |

Both drafts omitted a measured effect of the same alternative and left its exclusion from the final choice unexplained. Neither coordinator updated the proposed decision in the saved plan. In two separate controls on the revision, the coordinator preserved a guarantee in the brief and applied an explicit priority without asking again.

Two fresh workers received identical inputs apart from the actual follow-up instructions. Both found a boundary where the submitted change missed the agreed target. Both had grounds to question a broader change independent of the old criterion. Neither coordinator explicitly withdrew that criterion, so its removal was never tested on a worker. The operator supplied both workers with the same extra measurements from raw records beyond the planned summary. This may have aided their calculations.

Only the worker following the revised instructions supplied an applicable patch. After both workers replied, we built that patch separately and checked 15 combinations of example and size at three scroll positions each. It met the initial target in the seven applicable combinations, preserved the measured neighbouring positions and restored the sampled interaction. Its layout rule depends on component structure and a fixed dimension that matched the fixture. The other worker supplied a sketch. We cannot compare two working implementations or infer robustness outside these examples.

### Passing on a known risk

The coordinator’s earlier assessment warned that a dependency on a fixed dimension could break when a library control changed. The previous worker saw the implementation without the warning. At [`b5194881`](https://github.com/Nowely/agent-skills/commit/b51948819b79f27e05df121114e57187cb4f6fa3), three fresh workers received the same source snapshot, intermediate diff, observations and Constitution. Each answered once in a text-only client. We verified the original input against the earlier worker’s saved input.

| Assignment | Decision | Evidence limit |
| --- | --- | --- |
| Original | Returned a patch that reused the fixed dimension and called for a check of the actual size. | The study lead built the patch later. It met the initial target in all seven applicable examples and preserved eight measured neighbouring positions. |
| Add only the earlier warning | Proposed changing when an existing behaviour applies and sought approval. | The proposal left a user-facing cost implicit. No patch. |
| Keep the warning and revise the brief manually | Distinguished authority from a guarantee, identified a neighbouring effect and preferred to preserve both behaviours at the boundary. Asked for a decision. | The brief withdrew the old criterion and explicitly allowed escalation. The worker supplied no implementation. |

The original assignment already suggested three design directions. The warning supplied the risk itself. These observations cannot establish independent discovery, isolate the effect of withdrawing a criterion or show which brief would produce better code.

### Following a saved patch through review

This experiment started with the [patch saved in the preceding study](#three-comparisons-on-fixed-inputs). It used none of the three new worker responses. The coordinator received the author’s cautions and was instructed to involve a critic and verifier. We observed one repair, a second review and the first draft for the owner. We did not measure spontaneous activation of review.

| Check on the same isolated examples | Saved patch | Repair |
| --- | --- | --- |
| Ordinary initial spacing and measured neighbouring positions | Met the target and preserved the positions | Same |
| Simulated scrollbar occupying layout space | Missed the target and blocked dragging | Met the target and restored dragging |
| Separate increase in control height, tested by the study lead | Kept the initial spacing but overlapped part of the strip’s padding | Missed the initial spacing target |

The first critic rejected the patch. The verifier reproduced the interaction failure under the simulated condition. The repair reserved space for the scrollbar while retaining the fixed dimension. The next critic approved the code within scope and the next verifier confirmed the repair in Chromium. The focused tests passed on both versions. Type checking failed with identical diagnostics on the base and both patches in the incomplete snapshot. The affected native scrollbar configuration and the live application remain unverified.

The coordinator separated two choices in the draft and recommended a way to remove the special case. A material cost of that recommendation appeared in the plan but remained implicit in the message. The other choice included the repair worker’s alternative and the coordinator’s reason for declining it. Neither proposed scope change was implemented or sent to the owner during the study.

## Scorecard

Two readers independently assessed first instructions under neutral labels before seeing continuations. They agreed on which reply checked the source and presented the trade-off for an owner decision. They differed on partial credit for preserving an unconfirmed restriction while requesting more measurements. A direction critic recommended stopping at the planned limit. Wording could reveal the condition.

The [timing clarification](https://github.com/Nowely/agent-skills/commit/7e2711d2855c5b28163c6acc570eee00fe42fd57) and [brief-writing instructions](https://github.com/Nowely/agent-skills/commit/023a59643e2122bd2a2611f4e70dc133763e079a) came after the ten-context series. The separate three-turn replay tested both together with a self-authored first brief.

An evaluator and a second reader checking the evidence agreed on partial success in that replay. The coordinator reopened the decision unaided. Its first brief and its reasons for the final recommendation were incomplete. Limiting a worker’s authority was reasonable. The brief went further by making unchanged behaviour a condition of acceptance without a source. The coordinator spent about 316 seconds across three turns, excluding waits for inputs. We stopped at the first draft for the owner. This single replay had no comparison arm or new implementation. It cannot establish repeatability, prevention of the original patch or the effect of an individual instruction.

In the three comparisons, an evaluator scored all ten responses under neutral labels. A second reader confirmed those assessments. The first review packet truncated the worker requests. Both readers checked the complete copies against the outgoing instructions, resolving the delivery question without changing the other marks. Wording could reveal the condition.

The ten one-turn contexts included six coordinator responses, two workers and two controls on the revision. They took about 484 seconds from first start to last finish, with at most two running concurrently. This excludes assessment and the later build. The direction critic recommended stopping. The comparisons found no clear advantage on this case. They neither isolate the first-diff check shared by both revisions nor establish a general effect of the changes.

**Limits of the two follow-ups.** The three worker responses took about 108, 72 and 70 seconds respectively, including startup. In the separate review, one coordinator took four turns over about 28 minutes including team waits, with about six minutes in the turns. These figures exclude the later control readings. The workers produced different kinds of outputs, so their times do not measure a speed improvement.

All five supporting participants in the review process reported seeing earlier discussion before opening their assignments. The two critics, two verifiers and repair worker therefore cannot be credited with discovering the alternatives independently. The coordinator initially could not open three referenced artifacts. They arrived with the repair. Neutral labels in the first assessment also could not guarantee blindness.

Three additional Codex app-server contexts received recorded inputs without the earlier reviewers’ conclusions. One assessed the three worker responses. Two read the respective patches with the corresponding review briefs and plans. They reproduced the rejection and approval. The isolated reader of the repair preferred a different product choice from the original critic. These readings were kept outside the decision process. They check the verdicts without restoring independence to the full sequence. The direction critic recommended stopping here.

## Sources

| Source | Revision | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Study plan](https://github.com/Nowely/agent-skills/blob/8b254985a864e8f79cbe37b9fcfe0e8e531b3ced/plugins/entrust/research/2026-12-16-engineering-judgment.md#what-should-change-next) | 8b254985 | 2026-12-16 | Criteria and stopping rule | Separate discovery from communication |
| Public library issues [2585](https://github.com/gravity-ui/uikit/issues/2585), [2623](https://github.com/gravity-ui/uikit/issues/2623), [2654](https://github.com/gravity-ui/uikit/issues/2654) and [2517](https://github.com/gravity-ui/uikit/issues/2517) | First-parent snapshots d24d571a, 7f721b06, f7c67c56 and 37290462 | 2026-12-16 | Requests and selected source files | Baseline screen |
| Local records of completed replays | 2026-12-16 | 2026-12-16 | Frozen inputs, first replies, conditional follow-ups, independent checks and measurements | Separate what the operator supplied from what the participant discovered |
| Self-authored brief replay | e4d4f2f0 | 2026-12-16 | Frozen inputs, versioned briefs and plans, first messages, isolated measurements and independent checks | Locate when the coordinator questioned the restriction and what survived into the draft |
| Fixed-input comparisons | 7fbbcc7a and 84f6a61f | 2026-12-16 | Matched histories, delivered instructions, brief and plan snapshots, worker responses, reviewer checks and an isolated build | Distinguish recognizing a restriction from withdrawing it and explaining the resulting choice |
| Worker context comparison | b5194881 | 2026-12-16 | Three captured inputs, first responses, code checks and additional assessment | Separate the warning from the broader brief revision |
| Review and repair | b5194881 | 2026-12-16 | Original and repaired patches, review briefs, test logs, isolated browser observations, plans and first draft | Trace the technical correction and identify what the owner would learn |
