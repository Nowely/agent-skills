# Engineering decisions

## Design

Start the plan with your recommendation and why. Before editing, show the outcome on **one input**.

| Path | Basis |
| --- | --- |
| Today | Trace what the current code actually does. |
| Proposed | What changes for the user or caller? |
| Alternative | Compare the simplest viable path. For a disputed mechanism compare extension with removal. |

Record owners and writers, impact on existing calls, changes in steps or requests, and what each option costs or loses. Preserve confirmed requirements and distinguish them from proposals, inferred precautions and unknowns. Choose between equivalent methods yourself. Ask about priorities only when they change the outcome. Share the original comparison inline or link the plan (e.g. `design.md`).

Before extending or handing off the first working change, compare the cumulative diff, including new files, with the plan. Check representation parity (one normalized input feeding request building, validation, diffing and caching), trace sibling hooks or subscribers on post-write state, and verify type safety and existing tests stayed intact. If a second structural fix is needed or an assumption fails, redesign cleanly from the settled spec instead of patching over a flawed skeleton.

## Review

Review the cumulative diff from base—never delta-only—in a fresh context with no author rationale treated as proof. Compare ordinary use before and after across affected callers. Challenge added complexity with a simpler path. Trace—and run where tooling allows—each applicable case to its observable outcome.

| Risk | Case |
| --- | --- |
| Pending work | Act or reverse before completion, then let the response arrive. |
| Refresh | Start with loaded data and edits, fail the refresh, retry. What survives? |
| Interface change | Check the updated call and an unchanged caller with its original arguments. |
| Mode switch | Go A → B → A. Check visibility, availability and the next action. |
| Representation parity | Feed equivalent inputs with editor scaffolding (such as an empty row or unnormalized shape) through request building, validation, diffing and caching. Do all paths agree? |
| Sibling effects & coarse flags | After a write or reset, trace sibling hooks, auto-selectors and subscribers on single-option and edge states; decompose coarse external flags instead of assuming one failure cause. |
| Types, ownership & tests | Run real type checks on the touched scope; flag weakened generics or casts, duplicated state across layers, and modified existing tests that could mask regressions. |

For each relevant risk, trace a failing input or event order through the fixture to the assertion that would fail. If the test cannot expose it, name the first point that masks it. Use the base for preserved behavior and confirmed requirements for new behavior, never the candidate itself.
