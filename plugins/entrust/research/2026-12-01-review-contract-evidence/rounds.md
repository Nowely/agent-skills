# Review and orchestration pilot

**Decision.** Retain the shared `orchestrate` and `review` instructions in the baseline. Round 2 tested one addition to the handoff instructions, and round 3 tested three additions to the review instructions in separate comparisons. We had agreed to adopt an addition only if it corrected a missed issue, preserved the control's supported findings and introduced no unsupported recommendation. None of those four additions met all three conditions.

The baseline was Entrust 0.53.2. Each comparison had one run per variant on the same input. Round 1 compared complete review workflows. Round 4 examined a separate question: what happens when an optional local skill is available? We kept that skill local.

| Round | What we observed | Decision |
| --- | --- | --- |
| [1. Baseline](01-review-baseline.md) | Both workflows found the same defect on the second revision. Each also reported a finding the other missed. One treated a design assumption as a requirement. The other inferred a downstream result from a value observed earlier in the call chain. | Use these two errors as cases for checking the source of a requirement and the reach of the evidence. |
| [2. Reader handoff](02-reader-handoff.md) | The extra instruction asked the reader to establish the consumer version or name the missing fact that would change the decision. Both teams traced the data through the library. Both missed a dependency version available in a consumer lockfile. | Keep the existing handoff. The extra instruction did not resolve the observed omission. |
| [3. Review decisions](03-review-evidence.md) | In three separate pairs, the stock reviewer closed a fixed finding while retaining an active one, distinguished a callback from a downstream effect, and challenged an unsupported decision to keep code. One proposed instruction also put a valid link between code and a requirement in doubt. | Keep the existing instructions for all three tasks. The linked exercises describe what to look for in a future comparison. |
| [4. Optional skill](04-skill-selection.md) | On a public API change, the reviewer with the local skill found a consumer import and its pinned version. The control spotted a gap in access to the migration guide that the other reviewer missed. On an internal style change, the reviewer opened the skill and finished within the library. | Keep the skill local. The contract case yielded a useful fact; neither case established an overall advantage. |

## Paired measurements

Elapsed time runs from the first session start to the last completion in a chain. For the handoff, this includes the coordinator, the reader and the coordinator's acceptance of the result. Tool calls are summed across that chain.

| Comparison | Control (seconds) | Variant (seconds) | Control (tool calls) | Variant (tool calls) |
| --- | ---: | ---: | ---: | ---: |
| 1. Ordinary review / stock review skill | 189 | 225 | 12 | 22 |
| 2. Reader handoff | 254 | 226 | 25 | 19 |
| 3. Carrying findings forward | 126 | 119 | 11 | 10 |
| 3. Checking an observation | 43 | 42 | 5 | 5 |
| 3. Checking a keep decision | 61 | 45 | 7 | 6 |
| 4. Public API change | 107 | 123 | 11 | 11 |
| 4. Internal style change | 86 | 103 | 10 | 14 |

The handoff variant finished sooner in its run and still missed the available version. A single run per variant cannot establish typical speed or cost. Revisit an instruction when a fresh case shows a specific failure of the current workflow; keep the control's useful findings among the acceptance criteria.
