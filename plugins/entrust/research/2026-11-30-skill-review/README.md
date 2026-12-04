# Developing the `review` skill so it can review a skill (2026-11-30)

A development run of `entrust:review`, led by [`entrust:rnd`](../../plugin/skills/rnd/SKILL.md) and
`entrust:orchestrate`. This page is the index of the run: seven iterations, four of them one whole review run of a
version of `review` on rnd (v0 to v3: iterations 1, 2, 3 and 5), iteration 4 a focused follow-up, iteration 6 a change of
`review` with no run, and iteration 7, the last of this PR, a change of how a continuation carries a skill's blocks and
one timed continuation of review on rnd (28 min 15 s, against about 58 for the whole v3 review). The run's state and
what is left are in [PLAN.md](PLAN.md); PR #142 is a draft, kept so by the owner's word.

After merging #143, this run's entrust decisions D24–D29 are D26–D31 and its issues E218–E221 are E230–E233; its E217,
the same entry as main's E216, takes E216. After merging #144, which took E230–E242 for its own, E230–E233 are
E243–E246. Frozen records (messages.md, returns, iteration folders) keep the old numbers.

## Every version's review

One review run per version of `review` (the owner's item 14 in [messages.md](messages.md)). The run's current state
and next steps are in [PLAN.md](PLAN.md). Wall time runs from the reviewer's start to the final `render`. Tokens are
the sum of the reviewer's turns, the four direction helpers, the critic and the verifier, as the host reported them
per agent turn in [metrics.md](metrics.md); setup, gap lists, measures and reflection are outside these totals.

| Version | `review` at | Material | Run's folder | Page | Wall time | Tokens |
|---|---|---|---|---|---|---|
| v0 | `08ee1d4`, unchanged: the live tree at that commit, which the orchestrate verifier found at HEAD with no change ([iter1/v1o/](iter1/v1o/)) | rnd at `08ee1d4` as an all-added change, [v0/rnd.diff](v0/rnd.diff) (sha256 `dc866aad…`) | [iter1/review/](iter1/review/) | [review.html](iter1/review/review.html) | 59 min, from the run log in [v0/run.md](v0/run.md) (the auditor could confirm only file times) | 2,813,848 over 9 turns, metrics.md "v0 run total"; complete |
| v1 | `89aa996`, extracted with `git archive` ([iter2/u1-plan-v1.md](iter2/u1-plan-v1.md)) | the same diff as v0 | [iter2/review/](iter2/review/) | [review.html](iter2/review/review.html) | 60 min (08:01 to 09:01), metrics.md "v1 run total" and the PLAN.md state table; the coordinator's v1 run log is not in this folder, and it gives the reviewer's launch as 07:59, two minutes before the start it counts from | 2,734,271 over 9 turns, metrics.md "v1 run total"; complete |
| v2 | not recorded in the archive; its own later checks used the renderer at `6d734e63` ([iter3/README.md](iter3/README.md)) | the same diff as v0, byte-identical | [iter3/](iter3/README.md) | [review-corrected.html](iter3/review-corrected.html), rendered from the corrected record; the measured page is not in the archive | unavailable | unavailable: "Full time and token records … were not available" ([iter3/README.md](iter3/README.md)) |
| v3 | `10eab2f` on `claude/skill-review-mapping`, the verified commit ([iter5/run/run.md](iter5/run/run.md), "The review skill") | rnd at `9d2c878` as an all-added change, [iter5/review/review.diff](iter5/review/review.diff) (sha256 `571baa96…`) | [iter5/review/](iter5/review/) | [review.html](iter5/review/review.html); the owner's chat answers written as its export, [decisions-0df2d5ad9b.json](iter5/review/decisions-0df2d5ad9b.json), by `report.mjs export` from [chat-answers.json](iter5/review/chat-answers.json) | about 58 min without the pause on a usage limit, from the run log's times in [iter5/run/run.md](iter5/run/run.md), the pause's bound approximate | 2,252,026 over 9 turns, a lower bound: the critic's and verifier's turns stopped by the limit reported no figures; the run log's total, equal to the sum of metrics.md's nine "5 (run)" rows (metrics.md has no derived v3 row) |
| v4, as iteration 6 ended | `claude/skill-review-mapping` after iteration 6, from `8b8ba17` ([PLAN.md](PLAN.md), "Iteration 6") | none: no review run, by the owner's item 39 (real use comes in another PR and version); checked instead by the suites, rnd's gate with a dispositions reader, and a verifier | none | none | no run | no run |
| v4, the continuation, the version this PR ends on | `7a7c9d9` on `claude/skill-review-mapping`, with the carry rule of `1ff22e1` ([PLAN.md](PLAN.md), "Iteration 7") | rnd at `7a7c9d9` as an all-added change, continuing the v3 record of rnd at `9d2c878` and the owner's export of its answers; the frozen diff has 1058 lines in 5 files | [iter7/review/](iter7/review/) | [iter7/review/review.html](iter7/review/review.html) | 28 min 15 s, from the reviewer's start to its final `render`, no pause | 976,132 over 4 agent turns (the reviewer's two, the critic's, the verifier's), no direction helpers; v3's figure is at least 2,252,026, so at most 43% of it |

v0, v1 and v2 reviewed the same frozen diff; v3 reviewed a later rnd with a different record (meanings in blocks), so
its figures compare with theirs only roughly. The continuation is a different kind of run (one reviewer, 37 of 88 blocks carried unread), so its wall time and tokens compare with v3's as the cost of an update, not as a second measure of the same review. [iter4/](iter4/README.md) is a focused follow-up on one passage, not a
version's review.

## What the run asks

The owner's goal, from [request.md](request.md) item 1 (an English paraphrase): develop the review skill so it can
evaluate a skill and steer its development; reuse some ideas from one of the owner's own projects (a breakdown of each
text by meaning, an explanation of it, a flow); show it in an interactive report. The aim is to see visually how a
skill works, what its flow and texts are, to influence its development more deterministically, and to allow
meaning-preserving rewrites of texts. The precursor references are the terse skill and review itself.

Later messages add the weight on the visual side (item 5), links and scripts in the flows, scripts understood by their
meaning (item 7), and the owner's word on this run (item 14: the PR and research records go ahead; show the review results of each version at the end; record time and tokens). The saved English paraphrase of those messages is in
[request.md](request.md); the criteria the coordinator wrote from them are [goal-1.md](goal-1.md),
[goal-2.md](goal-2.md) and [goal-3.md](goal-3.md).

## How it is built

- **Iterations.** Each iteration is one review run of the current `review` version on the skill `rnd` at `08ee1d4`,
  taken as an all-added change from the empty tree. Iteration 1 is v0, the `review` skill unchanged. Iteration 2 changes
  `review` (v1) and runs it on the same material, so the two reviews are comparable (n = 1 per version, exploratory).
- **Frozen before v0 ran.** [v0/run.md](v0/run.md) holds the material (the diff `v0/rnd.diff`, its sha256), the
  frozen task files [v0/task/task.md](v0/task/task.md) and [v0/task/discussion.md](v0/task/discussion.md) with their
  digests, review's seven choices as taken (one deviation: no independent target agent, for cost), the metrics per
  version, and the log of the run. Versions v1 and v2 reuse it and change only the skill's path.
- **Planning before the run.** An architect (Fable) wrote three plan versions with sketches ([fable-plan/](fable-plan/));
  an architecture critic ([a1/return.md](a1/return.md), Fable) and a plan critic ([p0/return.md](p0/return.md), Opus)
  each returned objections that the card took ([card.md](card.md), [decisions.md](decisions.md) items 12 and 13); a
  scout (Sonnet) read external references ([x1/sources.md](x1/sources.md)).
- **After each iteration.** rnd's reflection: an answers file, an auditor (Sonnet) and the critic of direction (Fable),
  then the scorecard.
- **Figures.** Tokens, durations and tool uses are as the host reported them per agent turn, in
  [metrics.md](metrics.md); a continued agent's figures are per turn.

## Iteration 1: v0 reviews rnd

**Run.** From [v0/run.md](v0/run.md) and [metrics.md](metrics.md): the reviewer (Fable), four direction helpers
(behavior, necessity, design: Opus; tests: Sonnet), a critic (Fable) and a verifier (Sonnet). Wall time 59 minutes
(00:26 to 01:25; the auditor could confirm only the file times: `au1/return.md`, table 5), 9 agent turns of 7 agents
(the reviewer in 3 turns), 2,813,848 tokens, 6450.8 agent-seconds (107.5 agent-minutes). Outside the run's totals, in
metrics.md: the gap list, one more turn of the reviewer (467,752 tokens, 421.9 s); the page screenshots and mock-ups,
one Opus worker (352,183 tokens, 1109.5 s); the orchestrate verifier (115,153 tokens, 78.7 s); the auditor
(107,174 tokens, 96.3 s); the critic of direction (166,195 tokens, 220.6 s).

**Record.** From [iter1/review/review.json](iter1/review/review.json) and
[iter1/review/response.md](iter1/review/response.md): 126 blocks, 45 requirements, 18 findings, 9 questions to the
owner, 12 ideas; 16 challenges in review.json (the count is the auditor's, `au1/return.md` table 5; `v0/run.md` gives 8 accepted and 1 to the owner). Findings by evidence in review.json: 11 `ran`, 4 `judgment`, 3 `read`;
by direction: behavior 7, design 5, necessity 3, tests 3. `check` exit 0 with one answered warning, `render` exit 0.

**Verdict.** The recommendation is "fix in place" (`response.md`): no blocking defect; one of the owner's words
unmet (a question on past experience in reflection), one by text (one condition to a line in steps 2 and 8), two in
doubt. In the review's own words, the gate of `check.mjs` accepts in two places what the script knows itself, which
the review ran.

**What the findings are.** The 11 `ran` findings all sit in `check.mjs` or its suite; the CD1 critic counts them in
[iter1/cd1/return.md](iter1/cd1/return.md) and reads this as the review working as a code review on the one script.
They were entered in [ISSUES.md](../../ISSUES.md); the original draft is not in this archive.

**Where to look.** The interactive page is [iter1/review/review.html](iter1/review/review.html) (one file, offline);
its ten screenshots are `iter1/g1/shots/r01` to `r10`. The mock-ups of the views the gap list says the page lacks
([iter1/review/gaps.md](iter1/review/gaps.md)) are [iter1/g1/mockups.html](iter1/g1/mockups.html), six frames (a to f)
in light and dark in `iter1/g1/shots/m-*.png`; [iter1/g1/notes.md](iter1/g1/notes.md) says what each frame shows,
its data source and what is empty. The mock-ups are labelled as such: their flows are the worker's reading of rnd,
not the review's output.

**Pictures.** The screenshots were taken at 2880 px wide and are downscaled here to at most 1440 px, in PNG with a
reduced palette (the stage was kept under 8 MB); `m-e-*` are further reduced to 960 px.

## What the reflection said

- **Auditor** ([iter1/au1/return.md](iter1/au1/return.md)): on the owner's instructions, 10 covered, 9 part, 2 missing
  (determinism, breaking text without changing meaning), 1 unknown, and the pull request still ahead; on the coordinator's
  answers file, 5 hold and 5 part; two figures recounted (145 quote fields in review.json, 16 inventory rows and 49
  decisions). About 54 percent of the spend went to a review of rnd's text against an owner whose weight is on the visual side.
- **Critic of direction** ([iter1/cd1/return.md](iter1/cd1/return.md)): the value of v0 came from code directions on
  the one script and from inputs made outside review (the task files, the ledger as an answer clue); as a view of a
  skill v0 gave a description per block and nothing of the flow, agents, sessions or links, and the gap question named
  its categories beforehand. Five hypotheses, top two: who acts on a route step (lanes and matrix derived from routes)
  and recorded sessions as a confirmation (`confirmedBy`).
- **Scorecard** ([scorecard.md](scorecard.md)): the answers file, the auditor and the critic of direction each
  marked `adopt`.

## What iteration 2 takes

From [decisions.md](decisions.md) items 18 and 19:

- from the auditor: the trial shows the gate misses lost facts (a code span, a limit in a script, a typo-tolerant
  `xhigh` to `high`), which is the condition the architecture critic set for designing fact fates; the visual views
  exist only as mock-ups, so v1 must carry real views. Meaning-preserving rewrites and determinism are not covered yet.
- from the critic of direction: 1 one actor per route step with lanes and matrix derived, 2 recorded sessions through
  `confirmedBy`, 3 reverse links found by script, 4 freeze the v1-against-v0 measure first, taken under the owner's
  standing word; 5 (a blind walk) not taken. The auditor's meaning-preserving rewrites go to iteration 3.
- at that iteration, still open: the owner's decision on the nine questions of the review, and the draft pull request.

## Corrections and archive limits

[Errata](errata.md) corrects historical claims without changing the frozen records and lists reconstructed inputs and unavailable artifacts. The original owner words behind the goals were not independently available: [request.md](request.md) is an English paraphrase, and the descriptions of goal 1 and 2 as verbatim are inaccurate.

## Files

| Path | What |
|---|---|
| [PLAN.md](PLAN.md) | The living plan and state of the run, kept current so another session can take it over. |
| [request.md](request.md) | An English paraphrase of the owner's messages. |
| [messages.md](messages.md) | The owner's messages with the coordinator's relays between them, and what was promised outside the plan. |
| [plan-1.md](plan-1.md), [plan-2.md](plan-2.md), [plan-3.md](plan-3.md), [plan-4.md](plan-4.md) | The coordinator's plans shown to the owner; plan 4 is the card shown for approval. |
| [card.md](card.md) | The approved card, with the changes after the two critics. |
| [goal-1.md](goal-1.md), [goal-2.md](goal-2.md), [goal-3.md](goal-3.md) | The goal and acceptance criteria, whole, per iteration, and as amended after the architecture critic. |
| [decisions.md](decisions.md) | The decision log, items 1 to 19, committed with iteration 1; later decisions are in [PLAN.md](PLAN.md) by iteration, and the owner's words in [messages.md](messages.md), items 1 to 48 and the messages left out of the list. |
| [metrics.md](metrics.md) | Tokens, duration and tool uses per agent turn, raw and derived. |
| [scorecard.md](scorecard.md) | Each reflection part and its outcome, iteration 1. |
| [../../ISSUES.md](../../ISSUES.md) | Ledger entries from the review; the historical draft is not in this archive. |
| [fable-plan/](fable-plan/) | The architect's three plans ([plan.md](fable-plan/plan.md), [plan-v2.md](fable-plan/plan-v2.md), [plan-v3.md](fable-plan/plan-v3.md)), their sketch pages (`sketches*.html`) and 13 sketch PNGs. |
| [a1/return.md](a1/return.md) | The architecture critic's return. |
| [p0/return.md](p0/return.md) | The plan critic's return. |
| [x1/sources.md](x1/sources.md) | The scout's table of 22 external references. |
| [v0/run.md](v0/run.md) | The review run protocol frozen before v0 ran, with the run log. |
| [v0/rnd.diff](v0/rnd.diff) | The frozen diff: rnd at `08ee1d4` as an all-added change. |
| [v0/task/task.md](v0/task/task.md), [v0/task/discussion.md](v0/task/discussion.md) | The frozen task files the reviewer reads. |
| [iter1/u1-plan.md](iter1/u1-plan.md) | The review plan the reviewer was given. |
| [iter1/gaps-question.md](iter1/gaps-question.md) | The one question that produced the gap list. |
| [iter1/answers.md](iter1/answers.md) | The coordinator's answers about the iteration's state, written without opening a file. |
| [iter1/review/review.json](iter1/review/review.json), [review.html](iter1/review/review.html), [review.diff](iter1/review/review.diff) | The review record, its page, and the diff it was made from. |
| [iter1/review/response.md](iter1/review/response.md), [printout.txt](iter1/review/printout.txt) | The reviewer's response to the owner (in Russian) and the pre-critic draft printout; the final printout is absent. |
| [iter1/review/gaps.md](iter1/review/gaps.md) | What the record and page could not express, by category. |
| [iter1/review/ground.json](iter1/review/ground.json), [comparisons.json](iter1/review/comparisons.json), [comparison/](iter1/review/comparison/) | The script's list of places, and the comparison of structure, paths and decisions. |
| [iter1/review/helpers/](iter1/review/helpers/) | The four direction helpers' briefs and returns, the common brief and the reviewer's leads. |
| [iter1/review/critic/](iter1/review/critic/), [verifier/](iter1/review/verifier/) | The critic's return, and the verifier's return with its two quote-checking scripts. |
| [iter1/review/logs/](iter1/review/logs/) | The reviewer's runs and mutants, and the render and comparison error logs. |
| [iter1/g1/](iter1/g1/) | The worker's notes, the mock-ups page with its build and screenshot scripts and stylesheet, and `shots/` (10 page screenshots, 12 mock-up screenshots). |
| [iter1/v1o/](iter1/v1o/) | The orchestrate verifier's ledger and its Playwright script. |
| [iter1/au1/return.md](iter1/au1/return.md), [iter1/cd1/return.md](iter1/cd1/return.md) | The auditor's and the critic of direction's returns. |
