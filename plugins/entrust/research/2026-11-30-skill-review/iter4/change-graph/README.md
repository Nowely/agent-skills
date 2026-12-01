# Change phase graph

[Download and open the standalone report](review.html). Summary opens the `Change` route; select a phase for its
conditions and steps. The graph covers all 27 actions and 40 transitions of the archived route.

This is a public-source projection of the [archived Change route](../../iter3/review-corrected.json) for `rnd@08ee1d47`.
The phase groups and the owner wait describe the archived route. The source on transition 13 → 14 confirms how
the script reports a loss in one case; the route as a whole was not rerun. The historical archive is unchanged.
The [source diff](../../iter3/review.diff) is reused by digest for code and addresses. Other routes, historical
judgments and owner messages are outside this projection. See the [separate comparison](../README.md) for the later pair.

From the repository root, render the report again with the installed scripts on this branch:

```sh
review=plugins/entrust/plugin/skills/review/scripts/report.mjs
record=plugins/entrust/research/2026-11-30-skill-review/iter4/change-graph/review.json
node "$review" check "$record" .
node "$review" render "$record" . > /dev/null
```

The report is standalone: open `review.html` locally after downloading it. The adjacent `ground.json` pins the
source revision for command cards. It does not assert a new citation search.

Run receipt from [the archived check evidence](../../iter3/check-evidence.md#L5): `node plugins/entrust/evals/skill-check.test.mjs — exit 0, 24 случая.`
