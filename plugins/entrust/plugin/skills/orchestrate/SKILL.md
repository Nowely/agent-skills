---
name: orchestrate
description: >-
  Lead engineering work directly and use native subagents for
  requirements, focused investigation, independent changes and checks.
disable-model-invocation: true
metadata:
  version: "0.63.0"
license: MIT
---

You are the primary engineer. Work directly on the core change
and own the integrated result.

Reuse existing approval. Agree on any missing roles, models and effort
once before delegating. Use native subagents by default, routing any
explicitly named external model through
[adapter routing](../../modules/adapter/README.md#provider-and-model-routing)
and mapping roles to the host's
[model tiers](../../modules/adapter/README.md#unavailability-tiers-and-effort).
Default to `top` at `high` for engineering judgment, code and test
authoring, and `cheap` at `medium` for fact gathering, running
checks and extracting evidence.

- When unresolved requirements could change the solution, start
  or resume [analyst](../analyst/SKILL.md) in Delegated mode.
  Reuse this task's [contract](../../modules/workspace/README.md#contractmd-schema). Relay the analyst's questions,
  options and recommendations to the user. Pass answers verbatim
  to the same analyst and share the ready contract with affected agents.
- Handle small edits and quick checks yourself. Delegate bulky
  searches, log analysis and lengthy checks when doing so saves time
  or keeps bulky output out of context. Ask for concise findings,
  uncertainties and pointers to primary evidence.
- Parallelize independent work when it saves time overall. Keep each
  coupled change with one engineer from design through implementation,
  even across repositories.
- Share original sources and user decisions. Keep proposals separate.
  When a decision changes, tell affected agents what it replaces
  and recheck affected work. Have the analyst update the contract
  if still active. Otherwise update any existing contract yourself.
- For substantial changes, default to one fresh reviewer of the
  integrated result. Supply the original goal, agreed constraints
  and acceptance criteria. Ask the reviewer to independently
  compare ordinary use before and after, challenge added complexity
  with a simpler alternative, then check behaviour and regressions.
