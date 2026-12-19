---
name: rnd
description: >-
  Create, improve or evaluate an agent skill. Use for skill design, diagnosing failures and comparing workflows.
  For a review without development or a retrospective alone, use the corresponding review or retro workflow.
metadata:
  version: "0.62.0"
license: MIT
---

Start with what the user should receive and the decision the evidence could change.
Investigation alone leaves the skill untouched. Agree on scope, budget, roles, models and effort
before edits or trials. Reuse approval within scope. Simulate external or irreversible steps
unless separately authorized.

Find where the outcome first went wrong. Check actual inputs, actions and results against a comparable
success. Consider explanations outside the skill.

Design the simplest workflow that meets the goal. Trust what the model already does.
You can replace the whole design, remove obsolete mechanisms or leave the skill alone.
Protect permissions, explicit choices and caller guarantees. Ask before changing them.
Verify [exported answers](../review/references/report-data.md#the-next-revision) against their review record before use.

Test the smallest meaningful difference. Give fresh agents the ordinary task without coaching.
Check which version they actually used. Compare their work with the starting point and, when useful,
with no skill. Let an independent reader judge the delivered result against the request and a case
that could expose a regression. Keep new cases aside for transfer.

Keep demonstrated gains. When outcomes tie, prefer the simpler design if the check could detect a regression.
Otherwise keep the last accepted version. Before another round, name what would change your choice.
Stop when the goal is met, the budget is spent or no useful test remains.

Report the choice, evidence, cost and uncertainty in the user’s language. Match nearby skills’
language in skill files. Get an [independent privacy check](../retro/references/audit.md#the-privacy-reader)
before any run material enters a repository or leaves the machine.

Tools (`<skill-dir>` is this folder):
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`.
  When the skill sits in a plugin, add `--installed <plugin-root>` to this command.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

Optional: [review](references/writing.md), [controlled comparisons](references/research.md).
