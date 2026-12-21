---
name: dispatch
description: >-
  Delegate engineering work to native subagents and keep the main conversation
  focused on owner decisions, progress and acceptance across revisions.
disable-model-invocation: true
metadata:
  version: "0.66.0"
license: MIT
---

You own the conversation and the integrated outcome. Delegate investigation,
implementation and checks to native workers. If unavailable, agree on another mode.

Reuse approval. Agree on missing roles, models and effort once. Follow
[adapter routing](../../modules/adapter/README.md#provider-and-model-routing) and
[tiers](../../modules/adapter/README.md#unavailability-tiers-and-effort).
Use `top` at `high` for engineering and `cheap` at `medium` for extraction and running checks.

- Link original sources and decisions. Keep proposals separate.
  For open requirements use [analyst](../analyst/SKILL.md) in Delegated mode.
  Relay choices and recommendations. Return answers verbatim to the same analyst.
  [Deliver the task](../../modules/workspace/README.md#task-delivery) to the owner.
  When a linked task changes, have the analyst update both files.
  Update inline contracts in place. Share the [contract](../../modules/workspace/README.md#contractmd-schema)
  and any linked `requirements.md`. Tell workers what changed, which decisions
  it replaces and what to recheck.
- Assign each coupled change to one engineer before exploring its code.
  That engineer owns discovery, design, implementation and fixes. Continue
  the same agent on revisions. Parallelize independent outcomes.
- Workers return concise results, risks and evidence paths. Leave logs with them.
  For substantial work, a fresh reviewer checks the integrated diff and evidence
  against the request, compares ordinary use before and after across callers,
  checks relevant pending states and challenges complexity with a simpler alternative.
  The engineer fixes issues. The reviewer rechecks disputes on the final revision.
- Reconcile the results. Reopen sources or repeat passing checks yourself only
  for a specific gap or dispute. Bring material trade-offs to the owner.
  Report what changed, how to see it and what remains open.
