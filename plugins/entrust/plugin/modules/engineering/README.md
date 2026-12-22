# Engineering decisions

## Design

Start the plan with your recommendation and why. Before editing, show the outcome on **one input**.

| Path | Basis |
| --- | --- |
| Today | Trace what the current code actually does. |
| Proposed | What changes for the user or caller? |
| Alternative | Compare the simplest viable path. For a disputed mechanism compare extension with removal. |

Record owners and writers, impact on existing calls, changes in steps or requests, and what each option costs or loses. Preserve confirmed requirements and distinguish them from proposals, speculative precautions and unknowns. Choose between equivalent methods yourself. Ask about priorities only when they change the outcome. Share the original comparison inline or link the plan (e.g. `design.md`).

Check the first working cumulative diff, including new files, against the plan before extending or sharing it. If existing code gained a duty or an assumption failed, compare the simpler path on the same case. Check equivalent inputs, post-write sibling effects, enclosing-module types, and test sensitivity. Propose a redesign if ownership stays split across repeated fixes.

## Review

Review against the cumulative diff from base (except in an explicit baseline continuation) without treating author rationale as proof. Compare ordinary use before and after across affected callers. Challenge added complexity with a simpler path. Trace—and run where tooling allows—each applicable case to its observable outcome.

| Risk | Case |
| --- | --- |
| Pending work | Act or reverse before completion, then let the response arrive. |
| Refresh & follow-up failure | Start with loaded data and edits, fail the refresh, retry. When an action triggers more than one async call or a post-write re-fetch, fail call #2 after call #1 commits—what survives, and are error and retry visible? |
| Interface change | Check the updated call and an unchanged caller with its original arguments. |
| Mode switch | Go A → B → A. Check visibility, availability and the next action. |
| Equivalent inputs | Hold the external result fixed. Compare requests, validation, diffing, cache reuse, and the next action for equivalent normalized inputs on both a passing and a failing/conflict case; vary a meaningful input as a control. |
| Shared state & aggregate flags | After a write or reset, trace sibling observers or subscribers on edge and single-option states; check which underlying condition produced an aggregate result. |
| Types, ownership & tests | Type-check changed contracts with unchanged callers (tests, examples, stories). Report omissions. Flag weaker types, duplicate ownership, and lost test sensitivity. |

For each relevant risk, trace a failing input or event order through the fixture to the assertion that would fail. If the test cannot expose it, name the first point that masks it. Use the base for preserved behavior and confirmed requirements for new behavior, never the candidate itself.
