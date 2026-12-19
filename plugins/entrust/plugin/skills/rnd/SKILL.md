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
before edits or trials. Reuse approval within scope.

Find where the outcome first went wrong. Check actual inputs, actions and results against a comparable
success. Consider explanations outside the skill.

Design the simplest workflow that meets the goal. Trust what the model already does.
You can replace the whole design, remove obsolete mechanisms or leave the skill alone.
Preserve permissions, explicit choices and guarantees that callers rely on. Ask before changing them.

Test the smallest meaningful difference. Give fresh agents the ordinary task without coaching.
Check which version they actually used. Compare their work with the starting point and, when useful,
with no skill. Let an independent reader judge the delivered result against the request and a case
that could expose a regression. Keep new cases aside for transfer.

Keep demonstrated gains. When outcomes tie, prefer the simpler design if the check could detect a regression.
Otherwise keep the last accepted version. Before another round, name what would change your choice.
Stop when the goal is met, the budget is spent or no useful test remains.

Report the choice, evidence, cost and uncertainty.

Tools (`<skill-dir>` is this folder):
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`. For plugins add `--installed <plugin-root>`.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

Optional: [review](references/writing.md), [controlled comparisons](references/research.md).
