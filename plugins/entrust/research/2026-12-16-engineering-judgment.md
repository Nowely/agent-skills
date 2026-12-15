# Engineering judgment before handoff

- **Date:** 2026-12-16
- **Scope:** Agent Constitution V5 and Entrust 0.61.1, especially `coordinate`
- **Models & Host:** Astra, high reasoning effort, Codex app-server

**Decision so far.** Keep the current instructions. A short question helped an author revisit a draft. We still need to know whether the author will ask it at the right moment and act on the answer without prompting.

## Rounds

These exploratory comparisons reused two engineering decisions. One involved paying for an exception to preserve existing behaviour. The other involved a compatibility path with uncertain demand. Controls supplied an explicit requirement or a public promise.

| Intervention | Observation | Decision |
| --- | --- | --- |
| Ask the author to reconsider a draft before handoff | In three ordinary runs, the author proposed a simpler option and identified a decision for the owner. After independent review, all three returned to the narrower assignment. A public compatibility control stayed narrow throughout. | Keep the question as a comparison point. The order was fixed, so the extra turn and the reviewer's influence remain entangled. |
| Separate design advice from verification findings | Across four ordinary replays per approach, the simpler option reached the proposed owner message in 0/4 with a combined review, 0/4 with the review split in two, and 3/4 when the author also recorded the decision, reasons and checks. | The last approach also held up a compatible change for an optional migration. Retaining a recommendation can preserve a mistake. |
| Compare the design with and without the exception | In two short answers the author explained what a caller would lose. Neither recommended removing the distinction. One answer miscalculated the effect of the proposed change. | Score the quality of the comparison separately from the preferred design. |
| Require a source for expected test behaviour | Two baseline answers invented the same expectation. Two answers with revised instructions omitted the disputed step. When asked directly, two further readers withheld judgment until given the source. | Run the proposed test. Both readers then gave the correct expected value, but their shared approach failed because the next action still saw the old state. |
| Carry a recommendation through implementation | Review and execution caught a regression after focused tests passed. The implementer flagged a scope conflict. The lead checked the original authorization and corrected the brief. The revised implementation passed the targeted checks. | Keep the intervention visible in the record. The final result included a correction by the lead and had no matched implementation baseline. |

## Scorecard

- **Cost.** The review comparison used 21 sessions across seven matched inputs. The verification stage consumed 66.5% of summed session time, including writing checks and interpreting results. Reuse measured facts to screen recommendations. Repeat execution when discovery or the delivered behaviour is the question.
- **Review.** Independent readers assessed anonymized answers. A direction critic identified the difference between avoiding a false assertion and establishing the correct one. The audit flagged selection of a revised instruction for implementation despite a tie on design judgment.
- **Limits.** Cases were familiar to the experimenter. Repeated answers from one model family give limited evidence about transfer. Candidate text was supplied in the task context alongside the host's existing instructions.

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

## Next comparison

Try a question about the next action involving a neighbouring part of the system. Keep the original assignment and review the proposed addition separately. On unfamiliar material, measure recovery of real omissions, loss of prior checks and unnecessary escalation before considering a default.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Agent Constitution](../../../CONSTITUTION.md) | V5 | 2026-12-16 | Full | Scope, engineering judgment and verification |
| [Coordination workflow](../plugin/skills/coordinate/SKILL.md) and [briefs](../plugin/skills/coordinate/references/briefs.md) | 0.61.1 | 2026-12-16 | Full | Planning, conditional critique and evidence at handoff |
| [Earlier workflow comparisons](2026-12-01-workflow-interventions-null-results.md) | 2026-12-01 | 2026-12-16 | Selected findings | Controls for the cost and effect of extra review steps |
| Local experimental records | 2026-12-15 to 2026-12-16 | 2026-12-16 | Selected decisions, timings, checks and independent assessments | Observations and counterexamples above |
