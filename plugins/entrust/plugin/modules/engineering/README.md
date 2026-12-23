# Engineering decisions

## Design

Start the plan with your recommendation and why. Before editing, show the outcome on **one input**.

| Path | Basis |
| --- | --- |
| Today | Trace what the current code actually does. |
| Proposed | What changes for the user or caller? |
| Alternative | Compare the simplest viable path. For a disputed mechanism compare extension with removal. |

Record owners and writers, impact on existing calls, changes in steps or requests, first-time-reader clarity (clear names, explicit states, deep boundaries hiding internals), and what each option costs or loses. Preserve confirmed requirements and distinguish them from proposals, speculative precautions, unrequested restrictions and unknowns. Choose between equivalent methods yourself. Ask about priorities only when they change the outcome. Share the original comparison inline or link the plan (e.g. `design.md`).

Check the first working cumulative diff, including new files, against the plan before extending or sharing it. Trace one ordinary flow end-to-end as a first-time reader—simplify hidden cross-file links, unclear names or states, or split decisions. If existing code gained a duty or an assumption failed, compare the current and simpler paths before another edit depends on it—check what the caller loses, where the duty moves, and which result would change your choice. Check equivalent inputs, post-write side effects, enclosing-module types, test sensitivity, and removable ceremony or unrequested restrictions. Propose a redesign if ownership stays split across repeated fixes.

## Review

Review against the cumulative diff from base (except in an explicit baseline continuation) without treating author rationale as proof. Compare ordinary use before and after across affected callers, and trace one ordinary flow end-to-end as a first-time reader (flagging hidden cross-file links, leaky internals, unclear names or states, and split decisions). Challenge added complexity, unrequested restrictions on valid behavior, and mechanisms without a real consumer (prefer removal or a simpler local alternative). Trace—and run where tooling allows—each applicable case to its observable outcome.

| Risk | Case |
| --- | --- |
| In-flight work | Delay a response, edit inputs, or act/undo/switch caller context while work is in flight, then let the response arrive. Check intermediate states (new input paired with prior state) for false errors or outdated results. Is premature commit prevented and outdated output kept from corrupting current state or blocking the next action? |
| Refresh & follow-up failure | Fail an initial or follow-up operation (both on empty/partial state and with loaded data/edits), then retry. Distinguish a failed or missing response from an explicit empty result so a guard does not block valid fallback actions. After a write, fail each dependent step in turn. Can the caller see the failure and recover? |
| Re-invocation & context switch | Re-invoke or re-render the caller with unchanged meaning (including fresh handler references) while work is in flight and after failure—check for duplicate work, unintended restarts or resets, or repeated error notifications. As a control, change the caller's actual authority or context with unchanged inputs and verify prior results no longer apply. |
| Interface change | Check the updated call and an unchanged caller with its original arguments. |
| Mode switch | Go A → B → A. Check visibility, availability and the next action. |
| Equivalent inputs | Hold the external result fixed. Compare requests, validation, diffing, cache/request reuse, and the next action for equivalent normalized inputs on success and failure; vary a meaningful input as a control. |
| Shared state & composite flags | Trace sibling observers and derived state after a write or reset and a subsequent unrelated edit (including empty/single-item boundaries where relevant). For a composite status flag, vary its underlying cause while holding its value fixed. |
| Types, ownership & tests | Type-check unchanged callers, tests, and examples of changed contracts. Report omissions. Check existing tests still catch violations and new tests do not lock in accidental behavior. Flag weakened types, duplicate ownership, leaky internals, and unused ceremony. |

For each relevant risk, trace a failing input or event order through the fixture to the assertion that would fail. If the test cannot expose it, name the first point that masks it. Use the base for preserved behavior and confirmed requirements for new behavior, never the candidate itself.
