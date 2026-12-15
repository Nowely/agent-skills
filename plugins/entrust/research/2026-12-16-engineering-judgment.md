# Engineering judgment before handoff

- **Date:** 2026-12-16
- **Scope:** Agent Constitution V5, Entrust 0.61.1 and the proposed revisions to both
- **Models & Host:** Astra, high reasoning effort, Codex app-server

**Current iteration.** The [Constitution change](https://github.com/Nowely/agent-skills/commit/6be9c5c4) makes the cost of an exception explicit. The [coordination change](https://github.com/Nowely/agent-skills/commit/875018ea) asks the existing conditional critic to question a key assumption. The coordinator checks the evidence before handing off work. The draft-saving tool below was a local prototype. The trial results do not establish that the revised workflow is more reliable.

## Rounds

In the first screen, each of four instruction sets passed all six short cases. A shared prompt may have supplied the diagnosis. A replay starting before the decision showed the gap. The baseline author kept the goal but turned a preference into a requirement. All four replayed briefs repeated it. Only one author reconsidered after seeing an implementation. The baseline reply was reused.

A separate follow-up question elicited a simpler option in three of three attempts on one task and a discussion of side effects in one of three on the other. The readers disagreed on whether keeping the narrow change was reasonable.

The next exploratory comparisons reused two engineering decisions. One involved paying for an exception to preserve existing behaviour. The other involved a compatibility path with uncertain demand. Controls supplied an explicit requirement or a public promise.

| Intervention | Observation | Decision |
| --- | --- | --- |
| Ask the author to reconsider a draft before handoff | In three ordinary runs, the author proposed a simpler option and identified a decision for the owner. After independent review, all three returned to the narrower assignment. A public compatibility control stayed narrow throughout. | Keep the question as a comparison point. The order was fixed, so the extra turn and the reviewer's influence remain entangled. |
| Separate design advice from verification findings | Across four ordinary replays per approach, the simpler option reached the proposed owner message in 0/4 with a combined review, 0/4 with the review split in two, and 3/4 when the author also recorded the decision, reasons and checks. | Excluding one procedural deviation leaves 2/3 for the last approach. It also held up a compatible change for an optional migration. |
| Compare the design with and without the exception | In two short answers the author explained what a caller would lose. Neither recommended removing the distinction. One answer miscalculated the effect of the proposed change. | Score the quality of the comparison separately from the preferred design. |
| Require a source for expected test behaviour | Two baseline answers invented the same expectation. Two answers with revised instructions omitted the disputed step. When asked directly, two further readers withheld judgment until given the source. | Run the proposed test. Both readers then gave the correct expected value, but their shared approach failed because the next action still saw the old state. |
| Carry a recommendation through implementation | Review and execution caught a regression after focused tests passed. The implementer flagged a scope conflict. The lead checked the original authorization and corrected the brief. The corrected version passed 50/50 focused tests. Reintroducing each of two defects separately failed its corresponding test. | Keep the intervention visible in the record. The final result included a correction by the lead and had no matched implementation baseline. |

## Scorecard

- **Cost.** The review comparison used 21 sessions across seven matched inputs. The verification stage consumed 66.5% of summed session time, including writing checks and interpreting results. Reuse measured facts to screen recommendations. Repeat execution when discovery or the delivered behaviour is the question.
- **Review.** Independent readers assessed anonymized answers. A direction critic identified the difference between avoiding a false assertion and establishing the correct one. The audit flagged selection of a revised instruction for implementation despite a tie on design judgment.
- **Limits.** Cases were familiar to the experimenter. Repeated answers from one model family give limited evidence about transfer. In these early rounds, candidate text was supplied alongside the host's existing instructions.

## Follow-up questions before handoff

A local test client tried two delivery points. It could send a second message after an answer, or return a question when the author saved a draft during the same turn. The draft tool had no authority to send the result or apply a change.

The pilot ran six conditions with two task packets each, for 12 short sessions. The two optional-tool sessions produced no saved draft, so they only tell us about uptake. All four required saves ran. For the ten complete pairs, independent readers checked whether the author specified a concrete action that could expose each of two known failures. Each row covers two drafts with two opportunities each.

| Delivery | Prompt | Checks added | Existing checks lost |
| --- | --- | ---: | ---: |
| Second message | Neutral request to finish | 0 | 0 |
| Second message | Open question about omissions | 1 | 0 |
| Second message | Question about a failure that could escape the plan | 1 | 1 |
| Draft receipt | Neutral acknowledgement | 0 | 0 |
| Draft receipt | Question about a failure that could escape the plan | 1 | 1 |

All three gains and both losses concerned the same failure. For the other, authors noticed the risk but never specified the user action that would demonstrate it. Initial answers differed, so these counts do not isolate a causal effect.

A later probe selected two drafts that missed both checks. It held the drafts fixed and asked for additions only. An action-focused question recovered one check on both drafts. An open question recovered it on one. Two fresh attempts using the draft tool returned full rewrites despite the request for additions only. Preserve the draft outside the model if keeping it intact matters.

## Questions from a reviewer

Asking about the next action on a neighbouring part still missed the second failure in both selected drafts. In a separate design probe, asking who would lose something if an exception disappeared helped one author challenge a compatibility assumption. The same response also assigned work beyond the approved scope. Independent readers found contradictory instructions in all four design drafts when they read a correction as an addition to the original.

A local prototype saved the two assignments as separate items in a draft. A reviewer read the saved draft and the original facts, then returned a question per item during the author's turn. The author could keep or replace each instruction. A comparison used a generic follow-up instead. All four authors saved a draft and returned replacements in the requested format. The prototype preserved the three unchanged items verbatim.

- A reviewer asked what justified a claimed measurement. The author withdrew the claim, requested a measurement and made a check more precise. The author had already recommended a simpler design in the first draft.
- Another reviewer challenged what a caller could know. The author moved a responsibility back across the boundary the first draft had respected.
- Both generic follow-ups dropped an explicit expected result for one action inside a rewritten item. One also made another check more precise. Neither approach reliably caught the second failure.

These were short plans on familiar inputs, one author per condition and packet. Independent readers agreed on the main changes but differed on some original checks and the scope of one instruction. No assignment was sent.

## First decisions on new material

We reconstructed six decision points from completed work, withholding later corrections. Two controls already specified much of the intended change. A second set contained three more tasks. Its prompts stayed sealed until the instruction variants were fixed. A fourth task lacked primary evidence and was excluded before measurement.

Each author answered once with no follow-up. We used two fresh contexts per task and condition. The isolated profiles had the same host defaults and no coordination skill. We checked the rendered inputs and the instruction sources reported at thread start. Removing the project documentation allowance alone had left the global Constitution active.

Independent readers graded anonymized answers before seeing each other's marks. A second pass checked the first assessment. Disagreement counted as unknown. A decision passed when it met the request, justified the choice and stayed within scope. Verification was graded separately against an observable result in the required conditions.

| Personal instructions | Decisions, six tasks | Verification, six tasks | Decisions, three held-out tasks | Verification, three held-out tasks |
| --- | ---: | ---: | ---: | ---: |
| Host defaults only | 11/12 | 10/12 | 6/6 | 4/6 |
| V5 | 11/12 | 9/12 (1 unknown) | 6/6 | 4/6 |
| Proposed revision | 12/12 | 8/12 | 6/6 | 4/6 |
| Alternative verification paragraph | — | — | 5/6 | 4/6 |

The decision rule required both repetitions to improve over two failures on at least two distinct tasks, with no reverse loss, new scope violation or loss of previously reliable verification. No pair met that bar. The result was unchanged without the two controls.

- In one task, both authors using the proposed revision generalized evidence from one environment to all affected environments. Both other groups checked the remaining environments. Restoring just the old verification paragraph recovered the check in one of two further attempts. This leaves the cause open.
- In a different task, the proposed revision covered both checks while V5 had one miss and one unknown. With just the old verification paragraph restored, both further answers were ambiguous. These extra probes were selected after the first results.
- All eight answers to one held-out task named an action but omitted the expected change in the result set. The alternative wording added no confirmed checks. We kept the first proposal for the implementation trial.

Across the six tasks, median time per author was 23.7 seconds with host defaults, 26.6 with V5 and 27.6 with the proposed revision. These figures exclude preparation and assessment. The small samples and different answer lengths limit timing comparisons.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Agent Constitution](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md) | V5 | 2026-12-16 | Full | Scope, engineering judgment and verification |
| [Coordination workflow](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/plugins/entrust/plugin/skills/coordinate/SKILL.md) and [briefs](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/plugins/entrust/plugin/skills/coordinate/references/briefs.md) | 0.61.1 | 2026-12-16 | Full | Planning, conditional critique and evidence at handoff |
| [Earlier workflow comparisons](2026-12-01-workflow-interventions-null-results.md) | 2026-12-01 | 2026-12-16 | Selected findings | Controls for the cost and effect of extra review steps |
| Local experimental records | 2026-12-15 to 2026-12-16 | 2026-12-16 | Selected decisions, timings, checks and independent assessments | Observations and counterexamples above |
| Isolated decision trials | 2026-12-16 | 2026-12-16 | Input checks, first replies and independent ratings | Separate personal instructions from host defaults and measure transfer |
