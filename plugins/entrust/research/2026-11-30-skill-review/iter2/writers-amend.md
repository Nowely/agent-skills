# Amendments to design-v1.md for the writers (after the plan critic P2; decisions.md item 27)

These override `iter2/design-v1.md` where they differ. P2's full return: `iter2/p2/return.md`.

1. **Order.** Step 2 is R alone and short: the four exports of `review.mjs` the design names (`laneOf`, `edgesOf`,
   `routeMatrix` and the actor vocabulary), and `check` reading `citations` from a `ground.json`; plus the label keys
   that are not `p.*` with the `report.mjs` lines that ask for them, and the reworded values. `citationsOf` in
   `ground.mjs` moves to step 3. T starts at once, beside step 2.
2. **labels.mjs.** R owns it in step 2. From step 3 every `p.*` key is P's (P may add keys for its aria-labels and
   titles); R adds no `p.*` key after step 2. Each writer runs all three review suites (`review-report`,
   `review-page`, `review-page-browser`) and names which of `review-report.test.mjs:817` (catalogs complete) and
   `:1242` (report-data.md names every accepted word) wait for the others; at step 4 review-report passes whole.
3. **The reword "test" → "run"** also covers `p.flow.tested-of`, `read-note` and `untested-note` (labels.mjs:225,
   229-230; `tested-of` shows on every route row, runtime.js:842), and the asserts at `review-report.test.mjs:506` and
   `review-page-browser.test.mjs:1586-1587`. No `p.flow.*` value in either catalog says test or тест.
4. **Cut now:** the matrix in `document.mjs` and "Cited by" on the Diff panel. The matrix is on Summary only; "Cited by"
   only in the step panel and "Found by script".
5. **Edges have one owner:** `edgesOf` and the matrix's `back` must not re-derive what `flowEdges` (runtime.js:628)
   derives; either one function serves both, or a test asserts they agree on every route of the fixtures.
6. **A record with no `actor`** renders and prints as before, except the reworded words: a test asserts it on the
   themed fixture (lanes false, matrix null).
7. **No version bump** in this iteration.
8. **Repository state.** Write in `/home/user/agent-skills` (branch `claude/intelligent-babbage-ittjpz`); do not commit,
   the coordinator commits by theme. Do not touch `plugins/entrust/research/`, rnd, orchestrate or terse. A run that
   needs the reviewed state of rnd uses the worktree `/tmp/entrust/agent-skills/run-f9457f71c265/wt-08ee1d4`.
   Never write into `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/`: a regression render of v0's record runs on a
   copy.
