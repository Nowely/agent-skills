---
name: dispatch
description: >-
  Delegate engineering work to native subagents and keep the main conversation
  focused on owner decisions, progress and acceptance across revisions.
disable-model-invocation: true
metadata:
  version: "0.68.0"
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
  When a linked task changes, have the same analyst update both files before dependent work proceeds.
  For linked tasks, send the [contract](../../modules/workspace/README.md#contractmd-schema)
  and its `requirements.md` by reference. Update and share inline contracts in place.
  Share original decisions, verified sources/facts, and explicit constraints in scope; omit rejected methods, unapproved size targets, unsolicited hints, and leading nudges. Keep any owner-supplied proposed methods separate as advice.
  On revisions identify changes, superseded decisions and what to recheck.
- Once requirements settle, assign each coupled change to one fresh engineer
  before exploring its code yourself. They own discovery, design, implementation
  and fixes. If a rejected assumption still drives the result or repeated
  structural rework stalls progress, show its effect and offer a fresh handoff
  with owner agreement. Parallelize independent outcomes.
  For changes to shared or disputed boundaries, user steps or state transitions,
  have the engineer follow the [design comparison](../../modules/engineering/README.md#design)
  through the first working diff. Send the section or a path they can open.
  Relay their options and rationale intact. When a disputed architectural fork warrants isolated experiments before locking in the approach, use [architect](../architect/SKILL.md) in Delegated mode (opt-in within team agreement; the implementing engineer keeps ownership of the code).
- Workers return concise results, risks and evidence paths. Leave logs with them.
  For substantial work, have one fresh reviewer apply the
  [review cases](../../modules/engineering/README.md#review)
  to the request, cumulative integrated diff and evidence. Send the section or a path they can open.
  The engineer fixes issues. On the final revision, have the reviewer recheck disputes.
  After structural rework, use a fresh reviewer for both the cumulative diff and disputes.
- Reconcile the results. Reopen sources or repeat passing checks yourself only
  for a specific gap or dispute. Bring material trade-offs to the owner.
  Report what changed, how to see it and what remains open.
