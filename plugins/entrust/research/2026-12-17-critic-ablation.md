# How much of the critic brief did the model need?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, Codex app-server for the static reviews and assessments, native Codex sessions for the fixture and handoff
- **Scope:** Deletion of one paragraph from the role instructions, followed by a separate change to the information given to the original role

The shorter critic retained three useful decisions in this pilot. It defended a confirmed compatibility requirement, rejected a weak regression test and recommended a local simplification in otherwise working code. These observations support testing a shorter brief. They do not establish that every duty in the paragraph can be removed.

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

Only the shorter critic’s recommendation entered this follow-up. A coordinator separated the required output from the proposed implementation and sent a correction to an author on a copy. The author restored the shared module byte for byte, removed the redundant progress calculation and read dependent item keys from the ordered export. Two files changed instead of three. Both versions passed the fifteen tests. On six successful inputs the output and file bytes agreed. A seventh input was rejected without creating a file. We did not run a browser.

The investigator also checked five individual faults after seeing the change. The submitted test detected a wrong item key. The revised test additionally detected premature output, an extra line for an empty list, changed wording and corruption of an existing export on refusal. Each failure was checked at the relevant assertion. The coordinator accepted the result. A separate simplification question after the author’s submission prompted a suggestion to reduce the test’s dependence on the exact message. An explicit requirement to preserve that message and a demonstrated failure weighed in favour of retaining the assertion. The author did not edit the patch again.

This exercise shows that one recommendation was actionable. Both critics made it, so it cannot be attributed to the deletion. The repository did not receive the example change.

### Withhold a proposed method

In a separate comparison the critic kept its full instructions. We removed two sentences proposing that an integration test reuse a temporary run and explaining the saving. The condition for reconsidering that method and the actual implementation remained visible. The new review noted the loss of simultaneous inputs but accepted it because the implementation processes each input independently. Neither review requested a check of that independence. There was another change to the test. The original checked which runs appeared in the list after deleting a run containing a plan. The revised test checked the list before creating the plan. Neither reviewer discussed that sequence. The decision stayed the same. This was a change to the reviewer’s input. The author was not studied under this intervention.

## Scorecard

The assessments used the same shuffled answers without revision labels. The readers first judged the answers against explicit criteria, then received execution results. The second reader checked the first assessment. Agreement about the practical outcomes does not establish that the models reasoned identically.

Removing the paragraph also removes explicit instructions to account for every added mechanism, justify the scope of shared changes, use the `simplify` verdict for unsupported complexity and single out the largest disproportionate part before approval. The cases did not exercise all those duties. In the architecture example both reviewers requested a simplification. It remains unknown whether the shorter role would identify the most costly part of a disproportionate change before returning an approval.

The line-preservation check listed seven removed lines. A separate, unmeasured draft condensed the same passage to 63 words and passed the mechanical checks with a mapping to the old obligations. That result alone establishes neither semantic equivalence nor behavioural performance of the draft.
