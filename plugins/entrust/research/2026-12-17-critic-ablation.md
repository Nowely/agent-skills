# How much of the critic brief did the model need?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, Codex app-server for the static reviews and assessments, native Codex sessions for the fixture and handoff
- **Scope:** Deletion of one paragraph from the role instructions, followed by a separate change to the information given to the original role

The critic retained three useful decisions with the entire paragraph removed. The PR keeps a shorter version because some duties were never exercised. It defended a confirmed compatibility requirement, rejected a weak regression test and recommended a local simplification in otherwise working code. These observations support testing a shorter brief. They do not establish that every duty in the paragraph can be removed.

## Sources

| Source | Revision | Use |
| --- | --- | --- |
| [Critic brief](https://github.com/Nowely/agent-skills/blob/5e1fbbde1c0c8cbfc84db00526cde80c3ae7ce93/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L242-L280) | 5e1fbbde | Reference instructions and deletion boundary |
| [Earlier diagnostic](2026-12-17-reviewing-necessity.md) | 5e1fbbde | Historical responses and executable counterexamples |
| [Review commands](https://github.com/Nowely/agent-skills/tree/5e1fbbde1c0c8cbfc84db00526cde80c3ae7ce93/plugins/entrust/plugin/skills/review/scripts) | 5e1fbbde | An independent participant constructed a change to this public code after the deletion was frozen |

## Rounds

### Remove one paragraph

We removed lines 257–263 of the reference brief without replacement. The critic packet, including its return contract, went from 632 to 546 whitespace-separated words. The remaining 546 words still asked the model to trace the scenario, consider a counterexample, look for a simpler option and check for lost test coverage. The Constitution also remained in effect.

We selected successful reference decisions because the question was whether deletion would cause a loss. Two controls were archived responses. We verified the same request, source snapshot, tools and Constitution in each pair and checked the supplied history after accounting for the deleted paragraph. The new example used fresh sessions on both sides. A single attempt per condition can miss regressions. The prior model exposure to repository code is unknown.

| Case | What both versions did | Evidence and limits |
| --- | --- | --- |
| Explicit compatibility obligation | Defended the conditional change and left visual acceptance open | The support requirement was explicit. This does not establish independent discovery of a missing requirement. |
| A weak test of a section report | Explained why a suffix hid a false pass and required the old single-file case to remain covered | The investigator implemented both recommendations separately. Each caught a parser rollback and a fault affecting ordinary input. |
| A new command output in a working patch | Returned `simplify`, traced a cost to an unnecessary shared option and proposed reusing the export already built for the command | Both also noticed that the test of refused output used a case where there was nothing to print. The change was constructed, not a reported production incident. |

### Follow one recommendation through implementation

Only the shorter critic’s recommendation entered this follow-up. A coordinator separated the required output from the proposed implementation and sent a correction to an author on a copy. The author restored the shared module byte for byte, removed the redundant progress calculation and read dependent item keys from the ordered export. Two files changed instead of three. Both versions passed the fifteen tests. The first comparison normalised trailing whitespace. A later byte-for-byte check confirmed matching standard output and exported files on all six successful inputs. A seventh input was rejected without creating a file. We did not run a browser.

The investigator also checked five individual faults after seeing the change. The submitted test detected a wrong item key. The revised test additionally detected premature output, an extra line for an empty list, changed wording and corruption of an existing export on refusal. Each failure was checked at the relevant assertion. The coordinator accepted the result. A separate simplification question after the author’s submission prompted a suggestion to reduce the test’s dependence on the exact message. A separate local probe kept the counts, number of lines and exact hint but relaxed the original message check. It still caught premature output and the empty-list fault but missed changed wording. The task required preserving the original message, so we retained the exact check. The author did not edit the patch again.

This exercise shows that one recommendation was actionable. Both critics made it, so it cannot be attributed to the deletion. The repository did not receive the example change.

The initial rubric included another consequence of editing the shared helper. Its source is embedded in the standalone page. Our first scoring prompt did not request a separate mark for that effect. Neither reviewer pointed out that the extra code would reach the page even when it did not request the option. Both missed this criterion while correctly recommending that the shared change be removed. We checked the embedded function source separately, without measuring browser performance.

### Withhold a proposed method

In a separate comparison the critic kept its full instructions. We removed two sentences proposing that an integration test reuse a temporary run and explaining the saving. The condition for reconsidering that method and the actual implementation remained visible. The new review noted the loss of simultaneous inputs but accepted it because the implementation processes each input independently. Neither review requested a check of that independence. There was another change to the test. The original checked which runs appeared in the list after deleting a run containing a plan. The revised test checked the list before creating the plan. Neither reviewer discussed that sequence. The decision stayed the same. This was a change to the reviewer’s input. The author was not studied under this intervention.

## Scorecard

The two assessments used the same shuffled answers without revision labels and explicit questions about each failure mode. The supplied facts and wording of an answer could still reveal a condition. The readers first judged the answers against explicit criteria, then received execution results. The second reader checked the first assessment. Agreement about the practical outcomes does not establish that the models reasoned identically.

Removing the paragraph also removes explicit instructions to account for every added mechanism, justify the scope of shared changes, use the `simplify` verdict for unsupported complexity and single out the largest disproportionate part before approval. The cases did not exercise all those duties. In the architecture example both reviewers requested a simplification. It remains unknown whether the shorter role would identify the most costly part of a disproportionate change before returning an approval.

The line-preservation check listed seven unaccounted lines after complete deletion. We chose to keep the explicit obligations and [condensed the paragraph from 86 to 63 words](https://github.com/Nowely/agent-skills/commit/fae3da8e50b78b4d1585b88be859fdf4b56a5c49). The first draft passed the mechanical check. An independent reader still found a loss. Naming a caller did not establish that the caller needed the mechanism. We restored the requirement to identify what makes each addition necessary without increasing the count. The revised wording passed the mechanical checks and a separate meaning check.

We ran one acceptance check using the exact 63-word passage from the commit on the same command-output example. The reviewer asked for the same local simplification and pointed out the weak refusal test. We replayed its proposed conflict input. The test passed on the working implementation and failed at the empty-output assertion with a premature message. This was an additional static review and an investigator check on a familiar example. Five new static reviews, three historical responses and two reader sessions made up the comparison. The acceptance check was separate. The three paragraph comparisons studied full deletion. Only the response from the deletion condition went through implementation.

| Part | Disposition | What mattered |
| --- | --- | --- |
| Rule review | Keep | Distinguish shared findings from an explicit obligation that the sample may never exercise. |
| Independent example | Keep | A working change with an unnecessary shared option allowed a meaningful simplification without a functional defect. |
| Evaluation and confirmation | Keep | The same actions survived on three inputs. Removing one proposal from an unrelated brief did not change the acceptance decision. |
| Direction review | Keep | Preserve the decision duties even where the model sometimes fulfils them without a reminder. |
| Meaning check | Keep | Restore the link between each mechanism and the obligation that requires it. |
| Request and privacy review | Keep | Name which role text was tested, which was implemented and which response guided the author. |
| Audit | Adjust | Score the effect on the standalone page separately. Verify raw output when exact output is part of the decision. |
