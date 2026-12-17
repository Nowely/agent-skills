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
