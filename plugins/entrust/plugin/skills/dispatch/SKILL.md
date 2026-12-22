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

- For open requirements use [analyst](../analyst/SKILL.md) in Delegated mode.
  Relay choices and recommendations. Return answers verbatim to the same analyst.
  [Deliver the task](../../modules/workspace/README.md#task-delivery) to the owner.
  When a linked task changes, have the analyst update both files.
  For linked `requirements.md`, [build the assignment](../../modules/workspace/README.md#assigning-linked-tasks)
  with `node "<workspace-dir>/run.mjs" handoff --run <run> [--notes <file>]`.
  Send its path as the task. Put proposed methods only in optional notes.
  Otherwise link original sources and decisions, and separate proposals.
  Update and share inline [contracts](../../modules/workspace/README.md#contractmd-schema) in place.
  On revisions identify changes, superseded decisions and what to recheck.
- Assign each coupled change to one engineer before exploring its code.
  That engineer owns discovery, design, implementation and fixes. Continue
  the same agent on revisions. Parallelize independent outcomes.
  For changes to shared or disputed boundaries, user steps or state transitions,
  have the engineer follow the [design comparison](../../modules/engineering/README.md#design)
  through the first working diff. Send the section or a path they can open.
  Relay their options and rationale intact.
- Workers return concise results, risks and evidence paths. Leave logs with them.
  For substantial work, have one fresh reviewer apply the
  [review cases](../../modules/engineering/README.md#review)
  to the request, integrated diff and evidence. Send the section or a path they can open.
  The engineer fixes issues. The reviewer rechecks disputes on the final revision.
- Reconcile the results. Reopen sources or repeat passing checks yourself only
  for a specific gap or dispute. Bring material trade-offs to the owner.
  Report what changed, how to see it and what remains open.
