---
name: rnd
description: >-
  Create, improve or evaluate an agent skill. Use for skill design, diagnosing failures and comparing workflows.
  For a review without development or a retrospective alone, use the corresponding review or retro workflow.
metadata:
  version: "0.63.0"
license: MIT
---

## Routes

Agree on scope, resources, roles, models and effort before edits or trials. Reuse approval within scope.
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
| The cause is unclear | Make the cheapest check that separates explanations. |
| Two rounds led to the same decision or all controls pass | Close that comparison. Record what could reopen it. Continue only on an unmet goal with a different useful test. |

## Agents

Use fresh contexts and the host [routing](../../modules/adapter/README.md#provider-and-model-routing) and
[tier rules](../../modules/adapter/README.md#unavailability-tiers-and-effort). A small repair or diagnosis needs no automatic direction review.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `consumer` | A substantive deliverable is ready to test | default | top | Use only the artifact and ordinary task inputs. Return concrete decisions and unresolved cases. [Verification](references/writing.md#counterexample-verification) |
| `gatekeeper` | A study stalls, regresses, approaches its limit or would expand | default | top | Fresh [direction critic](../retro/SKILL.md#checkpoint-and-run-audit). First send only the original request, confirmed decisions and agreed acceptance conditions. Collect its independent standard **before** sending any plan, work product, history or recommendation. Then supply the evidence and proposed next action. |
| `privacy reader` | Research material enters a repository or leaves the machine | default | cheap | Check the complete [outgoing material](../retro/references/audit.md#the-privacy-reader). |

## Steps

1. **Frame.** Keep the request, confirmed decisions and what suffices to finish in the [workspace](../../modules/workspace/README.md) contract. Keep hypotheses separate. In `state.md` record the best delivery available now, remaining gaps, spent budget and closed approaches.
2. **Locate the loss.** Check actual inputs, actions and results against a comparable success. Use the table above. Verify [exported answers](../review/references/report-data.md#the-next-revision) against their record.
3. **Choose the simplest design.** Trust what the model already does. Replace, remove or leave mechanisms alone. Preserve permissions, explicit choices and caller guarantees. Ask before changing them.
4. **Test before delivery.** Give the consumer no solution hints. Check what it actually used and did against the request, the starting point and a possible regression. Correct a demonstrated loss and check the affected result. Keep unseen cases aside for transfer.
5. **Decide.** At a direction review record your intended next action before criticism. Act on the verdict inside the approved scope or record evidence for disagreeing. Stop an exhausted approach without dropping the goal. Reopen only on new evidence, changed requirements or a reasoning error. Stop when done, out of budget or out of useful tests.

Keep demonstrated gains. On a tie prefer simplicity only if the check could detect a regression.
Otherwise keep the last accepted version. Report the choice, evidence, cost and uncertainty in
the user's language. Match nearby skills' language in skill files.

## Tools

`<skill-dir>` is this folder:
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`.
  When the skill sits in a plugin, add `--installed <plugin-root>` to this command.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

References: [design and structural carriers](references/writing.md), [controlled comparisons](references/research.md).
