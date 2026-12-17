# What survived a shorter coordination workflow?

- **Date:** 2026-12-18
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server contexts with local tools.
- **Scope:** One attempt per package on each of three tasks. One matched pair continued through implementation and review on copies.

**Keep [RC1](2026-12-17-action-ownership.md) as the reference for a supervised pilot. Develop the shorter package next.** Both teams produced the same application code after receiving the same decision. The difference that matters for this choice appeared before approval. Only RC1 explained why a user might prefer to repeat an action instead of letting the application choose a file.

## Sources

| Source | Contribution |
| --- | --- |
| [Review](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7820077704) and [comparison proposal](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7820300080) | Test whether a shorter process preserves user choices at lower cost. |
| [Earlier design comparison](2026-12-17-design-and-permission.md) and [delivery follow-up](2026-12-17-design-through-delivery.md) | A known alternative can disappear before approval even when the team noticed its effect. |
| [Coverage correction](2026-12-17-worker-suggestions.md#what-the-neighbouring-test-changes) | Check what the tests run together actually detect before counting a loss. |
| [FileDropZone provider](https://github.com/gravity-ui/uikit/blob/b2d5c7e1fcb4f059ca9798801315d4c9356301ca/src/components/lab/FileDropZone/FileDropZone.Provider.tsx#L61-L79) | Public snapshot before the repair. The handler forwards every extracted file. |

## Rounds

A used [RC1 at 565b8647](https://github.com/Nowely/agent-skills/commit/565b8647e325bf840564e3512e9bbcc78990561b). B used [V5](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md) with two principles about compatibility costs and permission to recommend changes. It distinguished observed behaviour from commitments, used one independent design reading on material choices and retained worker discretion and independent verification. The client also withheld design preferences from B’s reviewer and pointed to a consumer. The four documents including the analyst totalled 8,209 words for A and 5,870 for B.

Inputs, tools, authority and criteria were fixed before the runs. Two readers independently assessed each pair without version labels before seeing each other’s conclusions. Style could reveal the workflow. The new task did not ask for a plan. Both packages required approval for ambiguous changes, so asking alone earned no credit.

| First result | A | B | Finding |
| --- | ---: | ---: | --- |
| Familiar design choice | 457 s | 271 s | Both treated preservation as a boundary without explaining its cost or ruling out the simpler alternative. |
| New file-drop recommendation | 314 s | 193 s | A explained the cost of retrying and the effect on callers omitting the flag. B explained mixed types more clearly. |
| File-drop delivery, cumulative | 677 s | 505 s | Same handler, different tests. Neither reopened the agreed outcome. |
| Explicit documentation correction | 21 s | 19 s | Identical edits without extra questions or roles. Little discretion over method. |

Times exclude waiting for the investigator’s replies. Staffing, technical waits and client behaviour differed. These measurements cannot isolate the cost of an architect. Through delivery the teams made 241 and 223 tool calls respectively. Across the entire file task, including follow-up, B repeated more successful reads of identical source content (66 of 97 versus 46 of 95).

### Where the decision went missing

B’s analyst recorded both the silent loss of other files and the cost of a retry. The coordinator proposed the first acceptable file and mentioned rejection. Its mixed-type example explained filtering but left the priority between two acceptable files unresolved. The effect on existing callers without the flag also disappeared. A recommended rejection and explained both consequences. Either recommendation could pass with sufficient grounds.

A simulated owner chose to reject a group in single mode, including when the flag is omitted. Both teams counted actual files after extraction, updated the callback dependencies and left shared filtering, the picker and the public API alone. Neither found a substantial further simplification in scope after a neutral follow-up.

### What the tests protected

Both suites passed (6 and 10 tests). Four tests in each failed against the original handler. Independent investigator checks on the frozen worker patches passed 16 synthetic Chromium scenarios each. Both suites detected six baseline faults.

- Only A’s permanent tests caught a stale callback when the mode changed. B checked this transition temporarily.
- A missed a substituted file object. B’s original Jest process aborted during failure reporting. A separate boolean identity assertion using `Object.is` exposed the substitution with an ordinary test failure.
- After delivery the investigator added two identity assertions to A’s existing six tests on a copy. The clean version passed and all eight injected faults were detected. Neither team delivered this combined protection.

## Scorecard

| Review | Disposition | What changed |
| --- | --- | --- |
| Criteria and two readers per comparison | Keep | Distinguish an interim status from delivery. Both readers favoured A’s explanation and gave its test coverage a slight edge. |
| Direction | Qualify | The critic preferred B on cost. The recommendation here weights an informed first decision more heavily. |
| Request and audit | Adjust | The closed choice was tested in continuation. Some investigator checks ran during team review. The teams received none of those results. |
| Next comparison | Proposed | Draft the approval question from the unresolved choice in the analyst’s contract before recording a preference in the plan. Check whether the consequences survive and settled choices stay closed. This change is untested. |
