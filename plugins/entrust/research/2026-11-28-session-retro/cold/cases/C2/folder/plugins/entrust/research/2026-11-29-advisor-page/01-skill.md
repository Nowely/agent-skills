---
name: advisor
description: >-
  Runs one requested standing advisor for independent, evidence-based counsel
  through material decisions in the current task.
disable-model-invocation: true
metadata:
  version: "0.52.1"
license: MIT
---

The user asked for an advisor. That request authorizes one advisor for the current task, launched now and asked
about every material decision until the task's decisions are made. It authorizes no edits and no other agent.

## The model and the route

1. Use the model the user named. Otherwise the advisor is the host's top-tier model
   ([Claude Code](../claude/references/models.md), [Codex](../codex/references/models.md)) through native
   delegation: propose it or ask the user, unless they delegated the choice.
2. A named model the host does not run natively goes through the adapter that lists it, as
   [orchestrate's rule for other providers](../orchestrate/SKILL.md#other-providers) says.
3. If the chosen model is unavailable, offer supported alternatives and wait, unless an authorized fallback
   already covers them ([orchestrate's plan reference](../orchestrate/references/plan.md#composition)).
4. Show the scope, the route and the exact model in one line, then launch. Do not ask again before each
   question.

## Each question

- Before you ask, write down your own provisional decision where the advisor cannot read it. Leave it out of
  the question.
- Ask one question at a time: the decision, the facts and sources that bear on it, what is uncertain, and the
  constraints.
- The answer gives a recommendation, the reasons that decide it with each premise marked checked or assumed,
  one alternative, and what evidence would change it. A check the advisor cannot make is marked unknown, with
  the check named.
- After the answer, write down whether your decision changed and why.
- Continue the same thread for the next decision. There is no question count and no cap.

## What the advisor is not

- It does not edit the repository, delegate work or judge an outcome it advised on. A result the advice shaped
  goes to an independent reviewer.
- A consultation grants no implementation authority. Return findings, a recommendation and open checks before
  you propose implementation; use existing authority or obtain it before edits.

## Ending

Stop when the task's decisions are made or the user says "no advisor"; "ask the advisor" resumes the same
thread. The final synthesis states what the advice changed and the checks still open; leave out turn counts,
token totals, unused routes and private-note paths unless they change what the user should do.

For an external route, follow the adapter's model, effort, continuation and report protocol, including its
output schema. Keep transport details out of the user-facing plan.
