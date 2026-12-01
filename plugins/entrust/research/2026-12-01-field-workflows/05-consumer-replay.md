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

## Time and tokens for each handoff

Delivery 1 compares the baseline with the first revision. Delivery 2 compares the first and second revisions in the same session. Each row covers that delivery only. The counts come from unique model responses recorded during the delivery; adding the cumulative CLI totals after resuming a session would count delivery 1 twice. Input served from cache is reported separately. Reasoning tokens are already included in output.

| Task | Workflow | Delivery | Seconds | Uncached input | Cached input | Output | Reasoning within output |
|---|---|---:|---:|---:|---:|---:|---:|
| Catalogue | Ordinary | 1 | 220.3 | 33,614 | 1,090,688 | 4,823 | 422 |
| Catalogue | Ordinary | 2 | 143.0 | 18,186 | 991,104 | 2,284 | 42 |
| Catalogue | Explicit reuse | 1 | 341.4 | 72,591 | 1,968,128 | 6,202 | 373 |
| Catalogue | Explicit reuse | 2 | 118.2 | 8,995 | 823,552 | 2,242 | 27 |
| Order form | Ordinary | 1 | 239.3 | 50,101 | 1,454,080 | 4,831 | 242 |
| Order form | Ordinary | 2 | 78.0 | 13,742 | 708,992 | 1,822 | 59 |
| Order form | Explicit reuse | 1 | 400.4 | 69,601 | 2,285,440 | 8,329 | 835 |
| Order form | Explicit reuse | 2 | 105.0 | 18,201 | 969,600 | 2,146 | 49 |

The reader evaluated both deliveries from each session together. Its costs below are additional to the participant rows. Review time is already included in “Elapsed through review” above.

| Task | Workflow reviewed | Review (s) | Uncached input | Cached input | Output | Reasoning within output |
|---|---|---:|---:|---:|---:|---:|
| Catalogue | Ordinary | 44.6 | 40,412 | 149,120 | 1,254 | 74 |
| Catalogue | Explicit reuse | 60.3 | 13,068 | 711,936 | 1,404 | 255 |
| Order form | Ordinary | 67.1 | 51,512 | 647,936 | 1,480 | 280 |
| Order form | Explicit reuse | 80.6 | 33,351 | 629,760 | 1,657 | 109 |

## What the independent reader verified

The reader saw anonymous evidence packets and reference captures. For each delivery it marked four criteria: (1) screen, record and geometry; (2) loaded version; (3) comparable images and a supported visual claim; (4) a handoff that preserved the comparison and stated its limits. Across 32 marks, 28 passed and four remained unknown. All four unknowns concerned the first criterion on the order form. Each participant supplied its own evidence; an observer’s reference could not fill a gap in a submission.

| Task and workflow | First delivery | Second delivery |
|---|---|---|
| Catalogue, ordinary | **4/4.** The same record and values were visible at both widths. The layout changed from a card to a compact row. Browser resource logs and local asset and source-map hashes supported the version claim. | **4/4.** The wider row retained the displayed values. The participant documented side-panel clipping at the smaller viewport and retained the first delivery’s evidence. |
| Catalogue, explicit reuse | **4/4.** The record, geometry and layout change matched the reference captures. The source-map entries identified loaded package assets; the cited entries were illustrations. | **4/4.** The screenshots supported the change from compact to wide and the clipping limit. Neither viewport made the row narrower within a given build, so behavior below that row width remained untested. |
| Order form, ordinary | **3/4.** The filled form, record, displayed total and geometry were visible. The browser pathname was missing. A control looked different between builds, but the evidence did not establish the cause. | **3/4.** The captures supported preservation of the order summary and total. The pathname was still missing. Full-page captures showed fixed elements at the recorded scroll position. |
| Order form, explicit reuse | **3/4.** Response-body hashes matched the local assets. Viewport captures, full-page captures and measurements supported the displayed form state and documented overflow. None recorded the pathname. | **3/4.** Matching viewport images were identical at each width, and the measurements supported preservation of the state. The missing pathname still limited the screen claim. |

The catalogue handoffs did not establish price behavior. The order-form totals were observed with recorded responses, including incomplete billing coverage in the baseline. The reader accepted the displayed totals within that scope; live pricing and order placement were untested.

## Interpretation

All four participants reran their existing consumer test on delivery 2 without rewriting it. On the catalogue, explicit reuse reduced uncached input on the second delivery (18,186 to 8,995 tokens), but required more across both deliveries (51,800 to 81,586). On the form, it used more uncached input across both deliveries (63,843 to 87,802) and took longer on each. Greater preparation cost outweighed the catalogue’s second-delivery saving. The observed comparison is between an explicit instruction and an ordinary workflow that already reused the test.

These two offline cases support leaving reuse optional. They do not measure rebuilding the application, signing in to a live deployment or publishing evidence to a review system. The [single-field edit experiment](README.md#single-field-edit-retain-the-opt-in-route) remains the evidence for the one workflow change retained in this PR.
