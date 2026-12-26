---
name: rnd
description: >-
  Create, improve or evaluate an agent skill. Use for skill design, diagnosing failures and comparing workflows.
  For a review without development or a retrospective alone, use the corresponding review or retro workflow.
metadata:
  version: "0.68.1"
license: MIT
---

## Routes

Agree on scope, resources, roles, models and effort before edits or trials. Reuse approvals and requested
[retro](../retro/SKILL.md#checkpoint-and-run-audit) checkpoints and audits across stages.
Simulate external or irreversible actions unless separately authorized.

| Request | Work | Finish when |
| --- | --- | --- |
| Bounded repair | Fix the local defect, run the format and affected checks | The failing example works and a protected case still works |
| Diagnosis | Trace the first failure without editing | Report evidence, uncertainty and next decision |
| Create or change a skill | Follow the steps below | The recipient can use the result within the agreed guarantees |
| Compare variants | Also follow [controlled comparisons](references/research.md) | Apply the frozen selection and stop rules |

## Choosing an intervention

| Evidence | Next action |
| --- | --- |
| A needed instruction is missing, ambiguous or contradictory | Clarify it at the decision it governs. Test both sides. |
| A clear instruction repeatedly failed in use | Change how the work is done. Use a check, change what the next person receives, or give one question to a fresh agent. Do not retry reminders. |
| The host, input or measurement is wrong | Exclude the observation. Repair the cause if authorized, otherwise report it. |
| The cause is unclear | Pick the cheapest observation that would change the next action. |
| Two rounds led to the same decision or all controls pass | Close this comparison. Return to the unmet goals in `state.md`. |

## Agents

Use fresh contexts and the host [routing](../../modules/adapter/README.md#provider-and-model-routing) and
[tier rules](../../modules/adapter/README.md#unavailability-tiers-and-effort). A small repair or diagnosis needs no automatic direction review.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `researcher` | Independent questions compete for the lead's attention | as needed | top | Assign one question from discovery through follow-up. Share sources, agreed limits and the stop rule. The researcher chooses and runs the next check or stops, then returns a conclusion, decisive evidence and remaining uncertainty. Route updates to the same researcher. |
| `consumer` | A substantive deliverable is ready to test | default | top | Use only the artifact and ordinary task inputs. Return concrete decisions and unresolved cases. [Verification](references/writing.md#counterexample-verification) |
| `gatekeeper` | Planned checkpoint, stall, regression, approaching limit or proposed expansion | default | top | Fresh [direction critic](../retro/SKILL.md#checkpoint-and-run-audit). Send only the request, confirmed decisions and agreed acceptance conditions. Collect its standard **before** sharing work, history or proposals. Then supply the evidence and proposed action for its direction verdict and blind-spot pass (confounds, harness flaws, prior null results, overfitting beyond the benchmark, and sibling artifacts). |
| `privacy reader` | Research material enters a repository or leaves the machine | default | cheap | Check the complete [outgoing material](../retro/references/audit.md#the-privacy-reader). |

While a researcher investigates, the lead works on other questions. On return, the lead checks the decisive
evidence, resolves conflicts and decides whether the overall goal is met.

## Steps

1. **Frame.** Separate hypotheses from the request, decisions and acceptance conditions in the [workspace](../../modules/workspace/README.md) contract. In `state.md` track each goal's best result, evidence and remaining gap, plus spent budget and closed approaches.
2. **Locate the loss.** Reuse authorized examples before running trials. Ask before searching other private sessions. Compare actual inputs, actions and results with a success. Verify [exported answers](../review/references/report-data.md#the-next-revision) against their record.
3. **Choose the simplest design.** Remove, replace or leave mechanisms alone. Preserve permissions, explicit choices and caller guarantees. Ask before changing them.
4. **Test before delivery.** Give the consumer no solution hints. Compare actual use against the request, baseline and a protected case. Stop once the agreed rule decides. Recheck corrections. Reserve unseen cases for transfer.
5. **Decide.** Record the intended action before criticism and the actual decision after. Follow the verdict within scope or explain disagreement with evidence. Revisit all goals at each pivot. Reopen closed approaches only for new evidence, changed requirements or a reasoning error. Stop when done, out of budget or out of useful checks.

Keep demonstrated gains. Prefer a simpler tie only with regression-sensitive checks. Otherwise keep
the accepted version. Show the user the before/after result, decision, cost, uncertainty and open goals
in their language. Match nearby skills' language in skill files.

## Tools

`<skill-dir>` is this folder:
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`.
  When the skill sits in a plugin, add `--installed <plugin-root>` to this command.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

References: [design and structural carriers](references/writing.md), [controlled comparisons](references/research.md).
