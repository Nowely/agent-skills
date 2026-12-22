---
name: dispatch
description: >-
  Delegate engineering work to native subagents and keep the main conversation
  focused on owner decisions, progress and acceptance across revisions.
disable-model-invocation: true
metadata:
  version: "0.67.0"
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
  Use [task delivery](../../modules/workspace/README.md#task-delivery) for owners and workers.
  When a linked task changes, have the analyst update both files.
  For linked tasks, send the [contract](../../modules/workspace/README.md#contractmd-schema)
  and its `requirements.md` by reference. Update and share inline contracts in place.
  Share original decisions and verified sources; omit rejected ideas, target diff sizes, unrequested implementation hints and unapproved precautions. Keep any owner-supplied proposed methods separate as advice.
  On revisions identify changes, superseded decisions and what to recheck.
- Once requirements settle, assign each coupled change to one fresh engineer
  without exploring its code in the main thread first. That engineer owns
  code discovery, design, implementation and localized fixes; reset to a
  fresh engineer from the settled spec and discovered edge cases if
  discovery accumulates rejected branches or a second structural rework is
  needed. Parallelize independent outcomes.
  For changes to shared or disputed boundaries, user steps or state transitions,
  have the engineer follow the [design comparison](../../modules/engineering/README.md#design)
  through the first working diff. Send the section or a path they can open.
  Relay their options and rationale intact.
- Workers return concise results, risks and evidence paths. Leave logs with them.
  For substantial work, have one fresh reviewer apply the
  [review cases](../../modules/engineering/README.md#review)
  to the request, cumulative integrated diff and evidence. Send the section or a path they can open.
  The engineer fixes issues; after structural rework, use a fresh reviewer on the final cumulative diff.
- Reconcile the results. Reopen sources or repeat passing checks yourself only
  for a specific gap or dispute. Bring material trade-offs to the owner.
  Report what changed, how to see it and what remains open.
