# Engineering decisions

## Design

Start the plan with your recommendation and why. Before editing, show the outcome on **one input**.

| Path | Basis |
| --- | --- |
| Today | Trace what the current code actually does. |
| Proposed | What changes for the user or caller? |
| Alternative | Compare the simplest viable path. For a disputed mechanism compare extension with removal. |

Record owners and writers, impact on existing calls, changes in steps or requests, and what each option costs or loses. Preserve confirmed requirements and distinguish them from proposals and unknowns. Choose between equivalent methods yourself. Ask about priorities only when they change the outcome. Share the original comparison inline or link the plan (e.g. `design.md`).

Before extending or handing off the first working change, compare the cumulative diff, including new files, with the plan. Use traces for hidden effects. Revisit the choice if existing code gained a duty or an assumption failed.

## Review

Compare ordinary use before and after across affected callers. Challenge added complexity with a simpler path. Trace each applicable case to its observable outcome.

| Risk | Case |
| --- | --- |
| Pending work | Act or reverse before completion, then let the response arrive. |
| Refresh | Start with loaded data and edits, fail the refresh, retry. What survives? |
| Interface change | Check the updated call and an unchanged caller with its original arguments. |
| Mode switch | Go A → B → A. Check visibility, availability and the next action. |

For each relevant risk, trace a failing input or event order through the fixture to the assertion that would fail. If the test cannot expose it, name the first point that masks it. Use the base for preserved behavior and confirmed requirements for new behavior, never the candidate itself.
