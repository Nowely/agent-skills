# Acceptance: skill review and comparison

The [historical whole-skill review](../iter3/review-corrected.html) stays at `rnd@08ee1d47`. This follow-up compares
two actual revisions of `rnd` and rechecks the affected `Change` route. `rnd` was the review target; this follow-up
did not edit its instructions or scripts.

| Report | What it shows |
|---|---|
| [Full Change phase graph](change-graph/) | A public-source projection of the archived `rnd@08ee1d47` route. Download the standalone HTML and open it locally for all five phases, 27 actions and 40 transitions. |
| [Real revisions](comparison/review.html#summary/route1) | `ca5dd728` → `5ef63690`: the authorization rule is preserved, while four details of the old export-validation reference are no longer explicit in the `rnd` route. The step labels are the same. |
| [Seeded removal](comparison/seeded/review.html#summary/route1) | The same obligation is shown as lost with the old quotation and the area searched after the change, without a change to the step labels. |
| [Reviewed route](map/review.html#summary/route1) | Four readers received the [assembled map](map/map-before-directions.md) before reading the sources. The final map shows tested script exits separately from branches read in the instructions. |
| [CLI mismatch](script-contract/review.html#decisions/f1) | A deliberately misspelled flag is a review finding with [real CLI output](script-contract/cli.txt), not a change to `rnd`. |
| [Decision rehearsal](decision-rehearsal/review.html#summary/r2) | The next report shows a fulfilled requirement linked to the [actual browser export](decision-rehearsal/export.json), generated from a scripted comment. |

Two independent readers marked the outcomes without the expected answer. The comparison rows are their reconciled
readings of steps 6–7. The validator checks revision-specific source addresses and quotations; it cannot judge
meaning or exhaustiveness. The real pair and the seeded copy each have 20 displayed rows covering the selected
passage and relevant obligations from its old cross-reference. The removal is only in the control copy.

## What this checks

- **K1:** the repository skill checks, `rnd` format check, and review report and page checks passed.
- **K2:** all 505 Markdown lines in the archived diff have an explained block, including 70 blocks for `SKILL.md`.
  The three other Markdown files and the script have identical blobs at `5ef63690`. The new reports review the
  actual changed passage there. A separate fact inventory of every unit on that head was not made.
- **K3:** the report shows the bad `--disposition` call with the supported spelling `--dispositions`. The script
  returned exit 2 with usage; the valid format invocation returned 0. No automatic check of arbitrary script
  contracts is claimed.
- **K4:** Chromium opened the archived whole-skill map, actor lanes, matrix, links, prose and `check.mjs` summary.
  The new reports opened the comparison and the focused map, with no page errors.
- **K5:** the selected route has independently checked outcomes on the real pair and the seeded removal is visible
  beside the route. This covers the passages named in the records.
- **K6:** the [four direction readings](map/directions.md) started with a frozen map. They required no change to the
  reviewed skill. `skill-check` ran all 24 cases; the report cites specific assertions for the CLI exit branches.
- **K7:** a review-page export and the next report were rehearsed with a scripted comment on the existing revision
  pair. The JSON carried the selected quote, its path, side and line, and the next Summary showed the resulting
  requirement as fulfilled. No real owner decision was used or applied to `rnd`. This is a demonstration of the
  record-to-record workflow, not an owner-approved edit.
- **K8:** earlier iterations and their surviving evidence remain in the archive. This is a single focused follow-up;
  it does not reconstruct missing historical process records.
- **K9:** the [published acceptance criteria](../goal-1.md) are unchanged; the request reader distinguished complete
  outcomes from the limited scope of the current pair and route.

The earlier iterations and the original acceptance criteria remain in the [research record](../PLAN.md).

## Check on the saved phase graph

The [phase graph](change-graph/) covers the archived `Change` route. Chromium opened its owner wait, retry,
evidence and step deep link, and verified the vertical layout at 390 px with no page errors. Rebuilding the
saved HTML produced the same bytes. This projection does not add a new citation search or a review run.

The CLI regressions cover a typo on a conditional flag instruction and ignore options inside shell comments.
The standalone script view distinguishes the format check from the gate when supplied the reviewed checkout.
These checks do not extend to arbitrary parsers. The [whole-skill comparison](whole-skill.md) records the source
scope of the later revision pair; it is separate from the historical phase graph.

The retained files from the earlier incomplete privacy pass were read in this follow-up. Some inherited
attributions could not be cleared for republication, so the new graph uses public source evidence and the
technical route structure only. This does not reconstruct missing historical process records.

## Reproduce the pages

From the repository root, render a report using its saved record and patch; pass the repository to resolve linked
source lines at the exact commits. The comparison's seeded copy is uncommitted and gets its new-side quotes from
the saved patch.

```sh
review=plugins/entrust/plugin/skills/review/scripts/report.mjs
results=plugins/entrust/research/2026-11-30-skill-review/iter4
node "$review" check "$results/change-graph/review.json" .
node "$review" render "$results/change-graph/review.json" . > /dev/null
node "$review" check "$results/comparison/review.json" .
node "$review" render "$results/comparison/review.json" .
node "$review" render "$results/comparison/seeded/review.json" .
node "$review" render "$results/map/review.json" .
node "$review" render "$results/script-contract/review.json"
node "$review" render "$results/decision-rehearsal/review.json"
```
