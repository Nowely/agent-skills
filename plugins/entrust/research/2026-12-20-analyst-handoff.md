# A task draft before the first decision

- **Date:** 2026-12-20
- **Models & Host:** Native Codex sessions, GPT-6.3 Astra high for analysts, readers and evaluation. GPT-6.1 Terra medium prepared inputs and checked preservation, the audit and privacy.
- **Scope:** First responses and handoff after one owner decision, using the existing analysis contract. Release preparation only.

For the motivation, earlier comparisons and rejected alternatives, see the [experiment history](2026-12-20-analyst-experiments.md).

## Sources

| Source | Revision | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Analyst](../plugin/skills/analyst/SKILL.md) and [workspace](../plugin/modules/workspace/README.md) | 70876dd8 and candidate | 2026-12-20 | Whole skill, workspace and coordinator handoff sections | Invocation, recovery, provenance and delivery |
| Earlier local experiments | 2026-12-19 and 2026-12-20 | 2026-12-20 | Selected drafts, results and failure reviews | Choice of baseline, use of one analyst and separation of reader effort from correctness |
| Two archived tasks | Frozen local snapshots | 2026-12-20 | Task files, linked decisions, UI frames, design comments and contract examples | Development probes only |
| Ten new cases | Frozen before the test | 2026-12-20 | Full source packets and answers | Two-stage comparison on unseen synthetic tasks |

## Rounds

The earlier pilot used one frozen analyst instruction in four workflows on the same four tasks. The standalone analyst, an analyst writing down scope first, and a coordinator composing the answer each handed off four usable tasks. A reader commenting on the draft before handoff yielded three. Adding a stage took 38–72% more active time in those runs. One failure or tie can change the ranking, and a common owner update supplied a missed condition in one task. We kept a single author.

We capped consolidation at six revisions. The first three concentrated on retaining responsibilities while shortening the text. Independent readers found ambiguities around modes, sources, task boundaries and resumption. The fourth clarified where confirmed outcomes end and choices begin. The last two addressed recovery with no saved run and the routing limit on long responses. We stopped after revision six. With the choice delegated by the owner, we followed the shared recovery rule for a missing run. A new task still starts a fresh workspace.

Revisions two, four and six were exercised on both archive tasks. In the final archive panel the release candidate averaged 90/100 on first responses, compared with 84.75 for the local working copy and 98.25 for an earlier research variant. It assumed an unsupported layout change and asked about expanding a reset rule. In a separate reading probe its main task text scored 12.5/25 against 19.5 for the research variant. A coordinator reproduced both stages of the long handoff and two constructed size probes exactly. In the actual handoff even the short questions travelled by reference. These data do not establish that the new text is always more concise or follows every routing preference.

### Paired check

Three frozen instructions received the same ten synthetic tasks, with no inherited conversation and one generation per condition. The local working copy is an unpublished intermediate baseline. The research variant had shorter instructions but had dropped duties. Neither is the installed release. Participants saw only the task and sources, with no extra analysts. Six cases required a choice. A separate reader checked whether each question elicited the prewritten reply before we resumed that same agent. Four cases required no reply. Two blinded readers independently scored first responses on 20 checks worth five points each. Other readers assessed final handoffs and first-message preference separately. A usable handoff needed no substantive edit.

| Instruction | Words | Mean first score / 100 | Ready to hand off | Preferred first response |
| --- | ---: | ---: | ---: | ---: |
| Working copy | 1,079 | 96.55 | 9/10 | 2/10 |
| Earlier research variant | 676 | 98.45 | 9/10 | 1/10 |
| Candidate | 800 | 98.25 | 10/10 | 7/10 |

The two readiness readers agreed on each case. Both baselines missed the same update to a list after submitting a form. The candidate kept that update after the owner chose how to handle a draft. Every version elicited all six decisions. No reader confirmed an unnecessary product question, reopening of a settled decision or critical error in this set. The candidate asked for confirmation of the wording in all five direct sessions. This was outside the count of product questions. Readiness measures the text's usability, not the end of the dialogue.

The candidate cleared the joint targets of at least 95 points, nine ready handoffs, nine cases without unnecessary questions, no critical errors and no reopening of settled decisions. The two preference readers agreed on all ten choices. They saw the request and response, while accuracy reviewers had source evidence. Their verdicts can differ. The candidate's median visible first response was longer than both controls. It narrowly trailed the earlier research variant on the quality rubric.

A random labeling imbalance put the candidate under the first label in nine cases. After noticing it, we kept the original results and ran an exploratory preference check. Two fresh readers saw identical texts with positions rotated across cases and reversed between readers. The candidate received 12 of 20 votes instead of 14. Both readers preferred it in five cases and split on two. The preference signal is sensitive to presentation. This check did not rescore accuracy or handoff readiness.

The small sample was designed to exercise specific failure modes. Every version had one attempt per task. The first-response score is the equal-weight mean of two reviewers' 20 checks worth five points each, grouped into accuracy, readability, scope, independent investigation and decision support. The same model family wrote and evaluated the responses. High scores are not an estimate of success on future tasks, and no real owner's editing time was measured. The study supports keeping a single author and checking actual handoffs for lost conditions before further changes.

## Scorecard

| Part | Model | Question | Supported finding | Distinct contribution | Outcome |
| --- | --- | --- | --- | --- | --- |
| Rule review | Astra high | What could distort the comparison? | Freeze before opening the cases and require all targets | Keep questions and unseen drafts distinct | Adopt |
| Fresh readers | Astra high | Can an agent resume and relay a long task? | The status and handoff split is usable | Checked both overflow paths | Adjust |
| Preservation | Terra medium | Did required duties move with the text? | The missing-workspace branch differed from earlier wording | The owner delegated the choice and we followed the shared recovery rule | Adjust |
| Independent review | Astra high | Can the changed modes still work together? | Keep brief questions inline where possible | Checked the coordinator's size limit | Adopt |
| Evaluators and confirmers | Astra high | Can the next person use the result? | All ten candidate handoffs were usable in this set | A change across screens distinguished the controls | Adopt |
| Direction critics | Astra high | What justifies another pass? | Stop with a bounded draft and retain archive losses | Label imbalance prompted counterbalancing | Adjust |
| Request check | Astra high | Did the change serve the task? | Distinguish handoff from ending the dialogue | Count routine confirmation separately | Adopt |
| Self-assessment | Primary agent | Four state claims and seven responses | First state and first response supported, others partly supported | Preserve the limitations and routing exceptions | Adjust |
| Audit | Terra medium | Can the results be recounted? | Scores and preference votes reproduced | One of three deviations independently recorded before disclosure | Adjust |
| Privacy | Terra medium | Is the record suitable for the repository? | Aggregate results and synthetic coverage only | Raw tasks and logs stay local | Adopt |

One intermediate response exceeded the delegation limit. The final candidate referred to the full text even when the questions alone would fit. The third deviation was the labeling imbalance above. The audit identified the imbalance in its initial tables. The return-size observations were recorded separately. No instruction was changed after the ten cases were opened.
