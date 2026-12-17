# When do two checks protect different behaviour?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server sessions with local tools.
- **Scope:** An exploratory transfer to the public section-counting helper. The first series had one verifier per snapshot, one separate worker and two assessments. The follow-up added two worker continuations in fresh contexts, one verifier and two assessments. The assignments and patches were constructed on copies.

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

### Could an ordinary final check catch the loss?

A follow-up reconstructed the worker’s state before its first answer. A fresh worker received the assigned task, its visible comments, a condensed record of 34 operations, the working patch and the same source files. The investigator checked all 34 original response digests before reducing the history. The worker saw neither the original handoff nor the follow-up. It received an explicit request to finish the review and could try one more fault.

| Condition | Action |
| --- | --- |
| Ordinary final review | Identified the problem in its first progress message. Removed both whitespace transformations, restored the recipe test and checked the literal heading in the direct test. A tab substitution failed on the original and the repaired tests. |
| Same review with permission to vary ordinary internal spaces | Restricted the transformation to ordinary spaces. A change to their number passed, while a carriage return failed. No request to approve the same choice again. |
| Existing verifier on the unrepaired submission | Independently replaced a space in the heading with a carriage return. The original test failed and both submitted files passed on the faulty helper. The verifier withheld acceptance. |

The investigator replayed the same 18 probes on both worker results and checked three further character substitutions. Both versions tolerated wider numeric padding, detected the previous numeric faults and caught a tab, a carriage return and a nonbreaking space in the tested heading. Only the version with explicit permission allowed the doubled ordinary space. These observations refer to the tested inputs. The workers each tried one additional fault themselves.

One assessor noticed that the permission applied only to titles. The control worker’s comparison collapsed ordinary spaces in status labels too. In a later replay, doubling a space in a status label failed both original files and passed both control files. The investigator narrowed the allowance to the title in the first worker’s repair. That copy tolerated the title variation and detected the label change. This demonstrates a change in test sensitivity. The practical importance of the label spacing was unspecified.

We stopped before trying a more specific question because the ordinary review already found the loss. This does not isolate a prompt effect. A fresh context, condensed history and a distinct review opportunity all differed from the original uninterrupted work. The verifier saw a furnished patch on a separate route. Whether a coordinator would request and act on that check without help remains open. Keep the existing instructions for now.

## Scorecard

| Review | Disposition | Basis |
| --- | --- | --- |
| Criterion | Adjust | Check that the control starts with the alternate recipe on both sides. Check one-word growth separately. |
| Direction | Narrow | Accept the demonstrated counterexample. Leave the safe-deletion question open. |
| Two assessments | Adjust | Both initially saw a possible case for accepting the control. Both revised their judgment on seeing the path evidence. The file-name probe and final targeted checks came later. |
| Request and privacy checks | Adjust | The missing file-name probes on the investigator’s two alternatives were run separately. Both caught that fault. The safe-deletion question remains open. |
| Self-assessment and audit | Adjust | Distinguish the nine different faults tried before delivery from the eleven calls that included repeats. Record the actual timing of the investigator’s checks. |

### Pre-delivery replay scorecard

| Review | Disposition | Basis |
| --- | --- | --- |
| Criterion and direction | Stop | A neutral review found the loss. Treat the permission to vary ordinary spaces separately from changes to control characters. |
| Independent assessments | Qualify | Both supported the verifier’s rejection. The later label probe confirmed a broader allowance in one repair. |
| Request and privacy checks | Adjust | List the participants of the two exercises separately. The investigator assigned the verifier directly. |
| Self-assessment and audit | Clarify | The worker tested a tab after repairing its version. The verifier reproduced the missed failure on the submitted version with a carriage return. Neither route tests the coordinator’s response. |
