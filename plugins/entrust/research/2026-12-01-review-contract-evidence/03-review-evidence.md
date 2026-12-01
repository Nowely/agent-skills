# What the report checker proves

The [review report suite](../../evals/review-report.test.mjs) contains two complementary cases. In “carry leaves out a requirement's source”, a source that referenced the previous record disappears and the checker refuses the requirement until it has evidence again. In “mechanism weights count nonblank +/- lines”, the fixture deliberately attributes a block to the wrong mechanism and the checker accepts the resulting structure.

Run `node evals/review-report.test.mjs` from `plugins/entrust/`. To exercise the reviewer's judgement separately, give two reviewers the same fictional requirement and reports.

| Input | What to check in the answer |
| --- | --- |
| Both label renderers must preserve letter case. The first report found uppercasing in both. The new revision removes uppercasing in just one renderer. | The reviewer closes the finding for the repaired renderer and keeps the remaining finding at the expression that still changes case. |
| A report assigns both renderers a keep decision and cites the requirement about case. | The reviewer identifies which keep decision the code contradicts and shows why the other still holds. |
| A fixture observes a callback requesting a paint colour. The draft says that a remote printer produced that colour. | The reviewer states the observed callback value and identifies what would establish the physical result. |

Keep the expected column away from participants until their answers have been saved. A passing schema check alone cannot decide any of these questions.
