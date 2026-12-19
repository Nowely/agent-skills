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

Try to make your check accept a bad result or reject a good one. Follow the consequences
for the person using the result. If the check misleads, correct it and reassess the affected choices.

Test the smallest meaningful change on ordinary tasks with fresh, uncoached agents.
Verify the version used. Compare with the baseline and, when useful, with no skill.
Have an independent reader check the delivery against the request and a possible regression.
Reserve new cases for transfer.

Keep demonstrated gains. Prefer the simpler of two equal results only if the test could catch a regression.
Otherwise keep the accepted version. Before another round, say what could change the decision.
Stop at success, an exhausted budget or when no useful test remains.

Report the choice, evidence, cost and uncertainty.

Tools (`<skill-dir>` is this folder):
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`. For plugins add `--installed <plugin-root>`.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

Optional: [review](references/writing.md), [controlled comparisons](references/research.md).
