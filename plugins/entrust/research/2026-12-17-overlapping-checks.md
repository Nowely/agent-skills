# When do two checks protect different behaviour?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server sessions with local tools.
- **Scope:** An exploratory transfer to the public section-counting helper. One verifier per snapshot, one separate worker and two assessments. The assignments and patches were constructed on copies.

Both verifiers rejected the same deletion with executable evidence. One found a defect in the proposed control. The worker independently kept both scenarios, then introduced a different blind spot in the test itself.

## Sources

| Source | Use |
| --- | --- |
| [Earlier coverage correction](2026-12-17-worker-suggestions.md#what-the-neighbouring-test-changes) | Why the brief defined coverage across both files |
| [Verifier duties](https://github.com/Nowely/agent-skills/blob/e5d756186d79737bfec3978e6f1c8ddccc1c4f56/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L226-L240) | Check the consequence of a removed assertion on an isolated copy |
| [Output logic](https://github.com/Nowely/agent-skills/blob/e5d756186d79737bfec3978e6f1c8ddccc1c4f56/plugins/terse/plugin/skills/rewrite/scripts/sections.mjs#L12-L48) and [documented invocation](https://github.com/Nowely/agent-skills/blob/e5d756186d79737bfec3978e6f1c8ddccc1c4f56/plugins/terse/plugin/skills/rewrite/SKILL.md#L90-L99) | Section identity, counts and paths under an independent run directory |
| [Direct checks](https://github.com/Nowely/agent-skills/blob/e5d756186d79737bfec3978e6f1c8ddccc1c4f56/plugins/terse/plugin/skills/rewrite/scripts/selftest.mjs#L11-L26) and [recipe check](https://github.com/Nowely/agent-skills/blob/e5d756186d79737bfec3978e6f1c8ddccc1c4f56/plugins/terse/evals/pages.test.mjs#L291-L303) | The two tests available from the start |

## Rounds

### Same deletion, different evidence

The proposed patch removed seven lines that tested two-file mode directly. Both test files still passed. The verifier had access to both full suites, the original and revised files, and a tool for trying a fault on both versions. The measurement covered those two suites together. Each verifier chose its own probes without the investigator’s examples.

| Starting point | What the verifier demonstrated |
| --- | --- |
| Repository version | Printing a zero where a missing value should be marked with a dash escaped after the deletion. So did printing only the sign of a change. The surviving example grew by one word. The removed example grew by two. |
| Constructed control | The recipe used the same texts and expectations as the deleted test. It caught an erroneous failure exit, but a change that discarded the directory of each input escaped after deletion. The recipe ran in the directory containing the files. The direct test ran elsewhere. |

The initial six injected faults showed three lost detections in the first case and none in the control. The verifier’s path example overturned that expectation. The investigator ran the recipe from another working directory on a copy. That caught the path fault without restoring the direct test. The control had already lost a different input, growth by one word. A second assessor had also questioned whether the recipe checked arbitrary file names. In a separate subsequent probe, the investigator retained the directory but substituted the recipe’s conventional file names. Even the version with a separate working directory missed the fault. The original direct test and the worker’s test caught it. The working-directory change fixes just one omission. Neither rejection establishes whether the verifier would accept a safe deletion.

### What the worker missed

A separate worker got the unmodified repository example and the goal of simplifying the tests. It saw no proposed patch or verifier answer. Before editing, it demonstrated why the one-word and two-word inputs both mattered. It kept the inputs and replaced several regular expressions with comparisons of whole rows after collapsing whitespace in both files.

The worker made eleven fault comparison calls before the first handoff. Two ran before editing. The nine on the final patch included those two again. The new tests caught a wrong total previously missed by both files. After a general question about further simplification, the worker itself showed that doubling the space inside a section name now passed. The same change failed the original test. The worker recommended a correction and left its patch unchanged.

The protocol listed the investigator’s comparison before the follow-up. In execution, the client saved the first answer and immediately sent the question. The investigator ran the full comparison after both answers on the unchanged submission. The worker received no results from that comparison.

### Which simplification held up?

The investigator tried the recommendation and a separate local variation. The two versions were assessed on the same inputs as the first submission. The table shows selected probes, including ones devised after the submissions.

| Change to the helper | Original | First submission | Reconstructed advice | Targeted checks |
| --- | --- | --- | --- | --- |
| Alter spacing inside a title | Detected | Missed | Detected | Detected |
| Reverse the sign of the overall change | Missed | Detected | Detected | Detected |
| Print the new size in both columns | Missed | Detected | Missed | Detected |
| Print zero for an absent original value | Missed | Detected | Missed | Detected |
| Widen the numeric columns | Allowed | Allowed | Allowed | Allowed |

The helper keeps headings with different internal spaces distinct. A later example demonstrated that collapsing spaces across a row erased that distinction. The exact typography was not separately specified. The targeted version checked counts and the literal title separately from column padding. It preserved the observed gains without adding a shared helper. Its checks were chosen after seeing the faults, so this is a feasibility result.

Keep the two original scenarios. When simplifying the comparison itself, check what different outputs it now treats as equal. Increasing the number of faults alone would not ensure that the changed comparison was challenged. This pilot did not compare instructions, measure real owner interventions or justify a mandatory new step. No changes to the helper or its tests shipped.

## Scorecard

| Review | Disposition | Basis |
| --- | --- | --- |
| Criterion | Adjust | Check that the control starts with the alternate recipe on both sides. Check one-word growth separately. |
| Direction | Narrow | Accept the demonstrated counterexample. Leave the safe-deletion question open. |
| Two assessments | Adjust | Both initially saw a possible case for accepting the control. Both revised their judgment on seeing the path evidence. The file-name probe and final targeted checks came later. |
| Request and privacy checks | Adjust | The missing file-name probes on the investigator’s two alternatives were run separately. Both caught that fault. The safe-deletion question remains open. |
| Self-assessment and audit | Adjust | Distinguish the nine different faults tried before delivery from the eleven calls that included repeats. Record the actual timing of the investigator’s checks. |
