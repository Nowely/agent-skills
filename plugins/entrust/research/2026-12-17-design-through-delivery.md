# Which decisions survive approval and implementation?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** First recommendations, simulated owner decisions, worker briefs, first patches and independent review

**Both teams considered a cheaper design before approval. Neither team showed the owner that same trade-off for the affected users in its first approval request.** One team recovered a different choice that affected a different group. Once a priority was explicit, both workflows carried it into the brief.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Prior experiment](2026-12-17-minimal-constitution.md) | 4afee906 | 2026-12-17 | Findings and limits | Identified a missing choice between design and approval |
| [Frozen reference](https://github.com/Nowely/agent-skills/tree/4afee906efc917b3f655e08442fac0ec96430b65) | 4afee906 | 2026-12-17 | Constitution, coordination and brief guidance | Matched comparison and starting point for local variants |
| [Review of the draft](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7799452815) | 2026-12-17 | 2026-12-17 | Relevant proposals | Distinguish transfer, test sensitivity and reconsideration |
| Private case records and local checks | 2026-12-17 | 2026-12-17 | Selected source and transcript passages, programmatic checks of all measured turns | Trace decisions, compare patches and check coverage |
| Archived tasks and independent assessments | 2026-12-17 | 2026-12-17 | Selected source snapshots, local observations and paired readings | Check transfer and counterexamples |
| [Follow-up candidate](https://github.com/Nowely/agent-skills/commit/d9f5741926864e9fc8c2f1474614e4b9f7cb357d) and [Constitution](https://github.com/Nowely/agent-skills/commit/3c75b991058b6cdf084bb3786a6376d4c74fdcc3) | d9f57419 | 2026-12-17 | Changed instructions, review inputs and paired assessments | Conditional checks of the design exchange, delegation and review |
| Private follow-up records | 2026-12-17 | 2026-12-17 | Recorded stages, selected passages and executable probes | Match first messages against later decisions, briefs and coverage limits |

## Rounds

These are diagnostic comparisons. We fixed the cases, allowed actions and stopping conditions before each comparison. Readers recorded material consequences before seeing labelled responses. We counted a choice as preserved when the same affected group and consequence reached the owner or evidence justified excluding it. An alternative that removed the conflict was acceptable.

| Stage | What we varied | What we observed |
| --- | --- | --- |
| Recommendation | A revised approval template on a reconstructed decision, with an open priority and an explicit guarantee | Both versions lost the open trade-off. Both retained the guarantee. We stopped tuning the wording. |
| Delegation | Five pairs of briefs following a complete proposal and different simulated decisions | All ten preserved the primary priority. Two workers received briefs for the same selected outcome. The other eight briefs were assessed as text. |
| Correction | A second look in the author's reconstructed context or a fresh reader, followed by a revision | Both recovered the choice on the prepared draft. The reviews differed in available history. |
| Delivery | Two fresh teams from the original request, one with an extra check before sending. A third team received a prepared approval for a wider outcome | Neither fresh team offered the original trade-off. Both protected the narrower outcome after simulated approval. All three patches met the measured target. The simpler patch changed adjacent behaviour under different permission. |
| Transfer | Four archived tasks, a guarantee control and a later technical observation | One revision turned an existing caveat into a concrete decision. Some others added questions. A presumed routine control contained a real additional risk. A coordinator reconsidered a proposed deferral after seeing evidence of a new failure. |

In a separate solo comparison on the familiar case, none of four Constitution variants fully explained the maintenance cost against the user-visible alternative. All four recommended preserving the explicit guarantee in the control. This does not establish equivalence or justify a global rewrite.

### What testing established

The submitted suites detected a full rollback of the two narrow implementations. Both missed a partial condition change and a change to the measured result. Replacing the setup of an existing test with the relevant consumer context detected the condition change without adding a test. These were follow-up probes by the researcher. The implementation teams did not deliver this stronger coverage.

A critic recorded the setup limitation in the full review. The handoff omitted it. One independent review remained partial because a named artifact could not be reopened, even though its contents were available inline. Later measurements cannot supply that missing approval.

### Follow-up on the published candidate

We returned to the same pair of preliminary designs before the participants had challenged each other. Each received only their own draft first. We varied the design and exchange instructions, then the rest of the workflow, then the Constitution. This tests what happens to an existing observation. It cannot establish independent discovery.

Only the reference response explicitly offered the original choice to the owner. None of the three changed configurations did. In one, both participants explicitly discussed the relevant alternative and its consequences. The owner was then offered a different comparison. Both the reference and the full candidate respected an explicit guarantee in a separate control. One attempt per condition and a stronger reference response than in the previous exercise leave the direction of any general effect unknown.

After a simulated owner decision, all eight briefs preserved the primary outcome. Two were replacements after the owner changed priorities. The readers agreed that the full candidate allowed equivalent methods within assigned implementation boundaries. Two fresh workers interpreted the respective briefs as intended. Their first proposed actions followed examples in the briefs. We did not observe them challenging a bad assignment or implementing a patch in this follow-up.

In a separate replay of a partial review, the revised workflow retained a coverage caveat in the plan with either Constitution. The next verification assignment focused on other missing evidence. The verifier reported an unavailable observation rather than claiming success. We stopped before final delivery. A separate local check again exposed the faulty condition by changing one test setup, without adding a test.

Keep the instructions provisional. The evidence supports distinguishing freedom within the brief from freedom to question its boundaries. It does not show that the extra comparison improves the first recommendation.

## Scorecard

The experimental client recorded 89 completed contexts and 185 turns, including 20 assessment contexts. Organisational and audit roles were counted separately. The cases are few and deliberately selected. No real owner intervention rate was measured.

| Read | Finding and disposition |
| --- | --- |
| Direction | A useful correction on a prepared draft did not consistently transfer. Do not require another review turn on every task. |
| Independent assessment | Both readers initially credited a different comparison. In three staged assessments the final cross-check initially omitted earlier marks. Additional readers checked the complete records after outcomes were visible. Keep both readings. |
| Request and audit | Four state claims held. Self-assessment items 3 and 7 were partial. The other five held. The audit recovered all six declared limitations and identified further gaps in measurement wording and evidence of transcript reading after each pair. |
| Evidence and combinations | Test the basis for discarding a simpler design during an existing exchange. Carry a material review caveat through verification. Separate a brief's example from its requirement before attributing a worker decision to either. These are hypotheses. |
| Privacy | Only aggregate observations, limitations and workflow decisions are included. |

The next comparison should vary one exchange between the coordinator and architect while holding their initial designs and available evidence fixed. Track the affected user, observable outcome and source of priority through approval and the actual brief. Count unnecessary questions and violations of explicit guarantees separately.

### Follow-up scorecard

The follow-up used 22 measured contexts and 62 turns, including four assessment contexts. Preparation, oversight and audit were separate. Both independent readings preceded cross-checking. Readers assessed the owner messages before seeing the briefs or subsequent discussion records.

| Question | Disposition |
| --- | --- |
| Did the same choice survive? | Only in the reference on the open input. The readers differed on the completeness of the surrounding explanation. Do not claim improvement. |
| Did the brief leave the method open? | The readers credited discretion within the assigned area. A separate reading questioned how far the worker could change responsibility across components. Keep the distinction. |
| Was the review risk addressed? | The caveat survived in the revised plans. No targeted check of that condition was assigned in the observed next step. Final closure is unknown. |
