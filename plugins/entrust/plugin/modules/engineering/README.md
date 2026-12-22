# Engineering decisions

## Design

Start the plan with your recommendation and why. Before editing, show the outcome on **one input**.

| Path | Basis |
| --- | --- |
| Today | Trace what the current code actually does. |
| Proposed | What changes for the user or caller? |
| Alternative | Compare the simplest viable path. For a disputed mechanism compare extension with removal. |

Record owners and writers, impact on existing calls, changes in steps or requests, and what each option costs or loses. Preserve confirmed requirements and distinguish them from proposals, speculative precautions and unknowns. Choose between equivalent methods yourself. Ask about priorities only when they change the outcome. Share the original comparison inline or link the plan (e.g. `design.md`).

Before extending or handing off the first working change, compare the cumulative diff, including new files, with the plan. Check representation parity (one normalized input shared across serialization, validation, diffing and caching), trace sibling observers or subscribers on post-write state, and verify type safety and existing tests stayed intact. If a second structural fix is needed or an assumption fails, redesign cleanly from the settled spec instead of patching over a flawed skeleton.

## Review

Review against the cumulative diff from base (except in an explicit baseline continuation) without treating author rationale as proof. Compare ordinary use before and after across affected callers. Challenge added complexity with a simpler path. Trace—and run where tooling allows—each applicable case to its observable outcome.

| Risk | Case |
| --- | --- |
| Pending work | Act or reverse before completion, then let the response arrive. |
| Refresh | Start with loaded data and edits, fail the refresh, retry. What survives? |
| Interface change | Check the updated call and an unchanged caller with its original arguments. |
| Mode switch | Go A → B → A. Check visibility, availability and the next action. |
| Representation parity | Feed equivalent inputs carrying unnormalized or draft scaffolding (e.g. an empty editor row) through serialization, validation, diffing and caching. Do all paths agree? |
| Sibling effects & aggregate flags | After a write or reset, trace sibling observers, subscribers or auto-selectors on edge and single-option states; check the underlying conditions behind aggregate external flags rather than assuming one failure cause. |
| Types, ownership & tests | Run real type checks on the touched scope; flag weakened types or casts, duplicated state across layers, and modified existing tests that could mask regressions. |

For each relevant risk, trace a failing input or event order through the fixture to the assertion that would fail. If the test cannot expose it, name the first point that masks it. Use the base for preserved behavior and confirmed requirements for new behavior, never the candidate itself.
