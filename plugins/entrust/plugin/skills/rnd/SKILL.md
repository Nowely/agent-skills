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
If asked to investigate, leave the skill untouched.

Find where the outcome first went wrong. Check actual inputs, actions and results against a comparable
success. Consider explanations outside the skill.

Design the simplest workflow that meets the goal. Trust what the model already does.
You can replace the whole design, remove obsolete mechanisms or leave the skill alone.
Preserve permissions, explicit choices and guarantees that callers rely on. Ask before changing them.

Test the smallest meaningful difference. Give fresh agents the ordinary task without coaching.
Check which version they actually used. Compare their work with the starting point and, when useful,
with no skill. Let an independent reader judge the delivered result against the request and a case
that could expose a regression. Keep new cases aside for transfer.

Keep demonstrated improvements. Prefer simplicity on a sensitive tie. Otherwise retain the last
accepted version. Before spending another round, name the observation that would change your choice.
Stop when the goal is met, the budget is spent or no useful test remains.

Report the choice, evidence, cost and uncertainty.

Optional tools (`<skill-dir>` is this skill's directory):
- Format: `node "<skill-dir>/scripts/check.mjs" <directory>`.
- [Shared workspace](../../modules/workspace/README.md): use
  `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"` with `latest` or `init`.

See [skill review](references/writing.md) or [controlled comparisons](references/research.md) when needed.
