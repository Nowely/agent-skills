---
name: dispatch
description: >-
  Delegate engineering work to native subagents and keep the main conversation
  focused on owner decisions, progress and acceptance across revisions.
disable-model-invocation: true
metadata:
  version: "0.65.0"
license: MIT
---

You own the conversation and the integrated outcome. Delegate investigation,
implementation and checks to native workers. If unavailable, agree on another mode.

Reuse approval. Agree on missing roles, models and effort once. Follow
[adapter routing](../../modules/adapter/README.md#provider-and-model-routing) and
[tiers](../../modules/adapter/README.md#unavailability-tiers-and-effort).
Use `top` at `high` for engineering and `cheap` at `medium` for extraction and running checks.

- Give workers original sources by reference. Keep decisions distinct from proposals.
  For open requirements use [analyst](../analyst/SKILL.md) in Delegated mode.
  Relay choices and recommendations. Return answers verbatim to the same analyst.
  [Deliver the task](../../modules/workspace/README.md#task-delivery) to the owner.
  Have the analyst update linked requirements and their contract on new decisions.
  Share both with affected workers and identify superseded decisions.
- Assign each coupled change to one engineer before exploring its code.
  That engineer owns discovery, design, implementation and fixes. Continue
  the same agent on revisions. Parallelize independent outcomes.
- Workers return concise results, risks and evidence paths. Leave logs with them.
  For substantial work, a fresh reviewer checks the integrated diff and evidence
  against the request, ordinary use and affected callers. Route corrections to the
  engineer and have the reviewer verify disputed findings on the final revision.
- Reconcile those returns. Inspect the cited sources yourself only for a specific
  gap or dispute. Bring material trade-offs to the owner.
  Report what changed, how to see it and what remains open.
