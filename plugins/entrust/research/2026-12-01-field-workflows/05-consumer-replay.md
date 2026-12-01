# Does an explicit reuse instruction speed up the second delivery?

Keep the existing workflow. In both tasks, participants using the ordinary instructions reused their own test on the second revision. Asking them explicitly to preserve a repeatable scenario did not halve the time to deliver and verify both revisions.

Four fresh Terra sessions at medium effort each checked two successive revisions of a prebuilt application against recorded API responses in Chromium. Each pair had the same releases, data, locale, viewport sizes and tools. Both conditions kept their workspace and conversation. Only the candidate received an instruction to save and rerun the scenario. An independent Terra reader graded the eight handoffs against the same four criteria per delivery: the observed screen and record, evidence of the loaded version, comparable screenshots, and a handoff stating the result and its limits.

| Task | Workflow | First delivery (s) | Second delivery (s) | Elapsed through review (s) | Criteria verified (first / second) |
|---|---|---:|---:|---:|---|
| Catalogue | Ordinary | 220.3 | 143.0 | 410.6 | 4 of 4 / 4 of 4 |
| Catalogue | Explicit reuse | 341.4 | 118.2 | 521.8 | 4 of 4 / 4 of 4 |
| Order form | Ordinary | 239.3 | 78.0 | 385.0 | 3 of 4 / 3 of 4 |
| Order form | Explicit reuse | 400.4 | 105.0 | 587.4 | 3 of 4 / 3 of 4 |

The first two timing columns measure the participant. Elapsed time also includes setup and the wait for the reviewer's decision. The predeclared threshold was half the ordinary workflow's full cycle time on **both** tasks, with all criteria verified. On the catalogue, explicit reuse saved 24.8 seconds on the second delivery after costing 121.1 seconds on the first. On the form, both workflows recorded the right object, value and screenshots but omitted the browser pathname from both evidence packets. The reviewer left the route criterion unverified.

These two offline cases support leaving reuse optional. They do not measure rebuilding the application, signing in to a live deployment or publishing evidence to a review system. The [single-field edit experiment](README.md#single-field-edit-retain-the-opt-in-route) remains the evidence for the one workflow change retained in this PR.
