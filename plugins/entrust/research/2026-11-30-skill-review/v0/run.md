# The review run protocol, frozen before v0 runs (2026-11-30)

Written before the first measured run, as `plugins/entrust/plugin/skills/rnd/references/research.md` asks (record before
the measured runs). Versions v1 and v2 reuse this file and change only the review skill's path and `<out>`.
The comparison across versions is exploratory: n = 1 per version, and rnd is both the material and a page the
versions may be shaped on.

## Material

- The skill `plugins/entrust/plugin/skills/rnd/` at `08ee1d4`, as an all-added change from the empty tree:
  `git diff $(git hash-object -t tree /dev/null) 08ee1d4 -- plugins/entrust/plugin/skills/rnd`.
- Frozen diff: `v0/rnd.diff`, sha256 `dc866aad6f1aedf15b30e009f3e59b5136e12669a6789e931b1dab8b94adf758`; every
  version's `review.json` carries this digest.
- The task: `v0/task/task.md` and `v0/task/discussion.md`, frozen before U1 starts, the same for every version.
- The repository at `08ee1d4` is readable; `plugins/entrust/ISSUES.md` holds rnd's known defects (an answer clue,
  readable to every version alike).

## Review's seven choices, as taken

| Choice | Taken |
|---|---|
| Mode | multi: the reviewer coordinates, four direction helpers (behavior, necessity, design, tests) on its briefs |
| Where | a subagent this session conducts |
| Checking agents | a critic and a verifier, no independent target. Deviation: review offers all three or none (`review/SKILL.md`, "Plan"); the target is dropped for cost, and the same for every version |
| Result | the full record and its page |
| Full record | staged self-review, no comparison reader |
| Agents | reviewer Fable; behavior, necessity, design helpers Opus; tests helper Sonnet; critic Fable; verifier Sonnet; all started by the conducting session; effort not passed |
| Scope and limits | read the repository at `08ee1d4`; run `report.mjs` and read-only git; write only `<out>`; no repository edits; nothing posted |

The reviewer's brief is the review skill's path, this plan (`iter1/u1-plan.md` for v0), the task files and `<out>`.
No review directions, expected findings, report schema or experiment-specific instruction enters it
(`plugins/entrust/evals/review/protocol.md:42-43`). The helpers' briefs are the reviewer's, unedited.

## Metrics, per version

- Per agent turn: tokens, duration and tool uses as the host reports them, each marked raw; whether a continued
  agent's figure is cumulative is settled on the reviewer's first continuation and noted here.
- The run: wall time from the reviewer's start to the final `render`; tokens summed over the reviewer's turns, the
  helpers, the critic and the verifier.
- The record: block count; `check` exit and warning count; findings, questions and ideas counted.
- Outside the run's totals: the gap list (one continuation of the reviewer after the run closes), the prototype
  agent (G1), the orchestrate verifier, the reflection.

## Gaps, after the run closes

The reviewer is continued once with one question: what of rnd it tried to hold that the record, `check`, `ground`
or the page could not express, each with the field or command, its output and the place; written to `gaps.md` by
category (units finer than a heading; flows of steps, agents and the user; scripts by meaning; links), each category
a gap with a place or shown held by a named field.

## Frozen task files

- `v0/task/task.md` sha256 8971cc4ac1b7b2db26235bb170658450b206e9644520c8cdb5674915c1fa3af5
- `v0/task/discussion.md` sha256 30f9fb543e3d5ec4dcec05823ff6c46f2e22a18850cc6ae2240ba2ea860dadbd

## v0 run log

- U1 launched 2026-11-30T00:26Z.
- 00:26-~00:45 U1 turn 1: scaffold exit 0, 58 blocks; divided to 122 blocks, 45 requirements; four helper briefs.
- Amendment before any helper ran, for every version alike: running rnd's `scripts/check.mjs` and the suites that
  read rnd (`node scripts/skills.test.mjs`, `node plugins/entrust/evals/skill-check.test.mjs`) is in scope, writing
  only under `<out>` or a directory made with `mktemp -d`. Reason: U1 asked; without it every claim about the script
  stays `read` (review/SKILL.md: a read-through is never an executed check).
- 00:38 H1-H4 started; returns by ~00:57 (H3 last of the timed ones).
- 01:00 U1 continued with the four returns (turn 2).
- U1 turn 2 returned: draft saved, check exit 0 with 1 warning, printout 696 lines; C1 and V1 start.
- Settled: a continued agent's figures are per turn, not cumulative: U1 turn 2 reports 28 tool uses against 29 in turn 1. Tokens per turn include re-reading the agent's own earlier context.
- 01:12 C1 and V1 started; both back by 01:20. U1 continued (turn 3) to reconcile and render.
- U1 turn 3 returned done: check exit 0 (1 answered warning), render exit 0, review.html 1.2 MB; 126 blocks, 45 requirements, 18 findings, 9 questions, 12 ideas; 8 challenges accepted, 1 to the owner. Run closed.
- v0 totals: wall 00:26 → 01:25 = 59 min; 9 agent turns (U1 ×3, H1–H4, C1, V1); 2,813,848 tokens, 107.5 agent-minutes (metrics.md
  "1 (run)" rows).
