# ADR-0022: Keep one authored task description

- **Status:** Accepted
- **Date:** 2026-12-20
- **Scope:** analyst, orchestrate, workspace, review, design-to-code
- **Stands at:** [Workspace contract](../plugin/modules/workspace/README.md#contractmd-schema), [analyst](../plugin/skills/analyst/SKILL.md), [orchestrate](../plugin/skills/orchestrate/SKILL.md)

## Context & Motivation

Drafting a second description in chat can change a requirement while the internal record stays intact. The working contract also contains evidence, unresolved proposals and earlier decisions that need not travel with a task.

## Decision

The analyst updates one `requirements.md` in the run workspace. The contract points to it and owns the status and decision history. Consumers follow the link with the contract. The lead links the document for the owner, relays open choices and routes changes back to the analyst. Existing inline contracts keep their previous update path. If delegation is unavailable and direct work is authorized, the lead uses the analyst role in the same run. Explicit requests for inline text and inaccessible files use the authored wording.

## Rejected Alternatives

- Linking the whole contract exposes working notes and makes the recipient extract the task.
- Maintaining a separate copy of the task inside the contract introduces another edit on every revision.
- A permanent export script adds another transformation before a second consumer has shown a need for it.

## Evidence

In the [handoff study](../research/2026-12-20-delivery-retrospective.md) a lead rephrased an available draft and a detail disappeared. A shared document preserved that detail on one replay. Shorter replies and better decisions are separate questions.

The [candidate checks](../research/2026-12-20-release-candidate-checks.md) restored all 18 local references across three copied tasks. When the owner could not open the file, the chat reply preserved the visible wording but omitted folded sources.

## Revisit When

Reconsider if recipients repeatedly cannot reach the linked document, a copied contract loses the task, or owners still need to reconcile conflicting descriptions.
