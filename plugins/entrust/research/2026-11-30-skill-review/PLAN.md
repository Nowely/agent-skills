# Plan and state of the run (kept current by the coordinator)

The living plan of this run, updated at each phase and committed, so that another session can take it over. The
record of what happened is in [decisions.md](decisions.md) (committed up to iteration 1) and the files it names; this
page says where the run stands and what comes next. Times are UTC.

## The run in one paragraph

Develop `entrust:review` so it can review an agent skill: units of meaning with an explanation, the skill's flows
(who acts on each step: the user, the session, an agent, a script), scripts by meaning, links to the repository's
records, several agents by direction, and an interactive page; and, last, meaning-preserving rewrites. Run under
`entrust:rnd` (route Change of `review`) and `entrust:orchestrate` (the coordinator writes plans and briefs only;
agents do the work). Owner's terms, by item of [messages.md](messages.md): at most three iterations (item 14); one
review run per version of the skill, with its time and tokens (item 14); after each iteration rnd's reflection and the
critic of direction (item 11); a PR and research records (items 11, 16, 17); goal and acceptance criteria written down
([goal-3.md](goal-3.md), item 12); this page (item 18). The owner was away; the session decided by root `DECISIONS.md`
D4, with an outside critic on each choice.

## Fixed for every version

- Material: rnd at `08ee1d4` as an all-added change, [v0/rnd.diff](v0/rnd.diff); task files [v0/task/](v0/task/).
- Protocol and measure: [v0/run.md](v0/run.md) (frozen before v0; the measure section frozen before any v1 writer,
  by digest of `iter2/design-v1.md` and `iter2/measure/`).
- One review run per version: reviewer on Fable, behavior, necessity and design helpers on Opus, tests helper on
  Sonnet, critic on Fable, verifier on Sonnet; then one reviewer turn for gaps, outside the run's totals.

## State

| When | Phase | State | Where |
|---|---|---|---|
| 11-29 | plans 1–4, architect's plans v1–v3 | done | [plan-4.md](plan-4.md), [fable-plan/](fable-plan/) |
| 11-30 00:10 | architecture critic A1, plan critic P0 | done | [a1/](a1/), [p0/](p0/) |
| 11-30 00:26–01:25 | iteration 1: review v0 run on rnd | done | [iter1/review/](iter1/review/) |
| 11-30 01:25–01:50 | gaps, mock-ups, verifier, auditor, critic of direction | done | [iter1/](iter1/), [scorecard.md](scorecard.md) |
| 11-30 ~02:00–06:13 | quota exhausted; resumed after the reset | — | decisions.md item 21 (next commit) |
| 11-30 06:20 | iteration 1 record and ISSUES committed, privacy-read; draft PR | done | PR [#128](https://github.com/Nowely/agent-skills/pull/128) |
| 11-30 06:15 | iteration 2 design (v1) by the architect | done, not yet committed | `iter2/design-v1.md` (run directory) |
| 11-30 06:15–06:35 | plan critic P2 on iteration 2: change, five objections applied | done | `iter2/p2/`, `iter2/writers-amend.md` (run directory) |
| 11-30 06:35 | the run's repository pinned: a worktree at `08ee1d4` outside the repository; protocol and goal amended | done | `v0/run.md`, `goal-3.md` amendments (run directory) |
| 11-30 06:40–07:40 | writers T (text), R (interface, then citations), P (page: Lanes, matrix, citations) | done | commits 39ffd0e, db9c30c, 33eca36, dd42092 |
| 11-30 07:40–07:55 | fresh reader F1, gate (exit 0, 22 moved, 1 retired on the owner's word), dispositions reader R2, plan critic's second read P2b and one round of answers | done | commits a119616, 89aa996 |
| 11-30 07:55 | verifier V2: K2.1–K2.4 hold | done | `iter2/v2/` (run directory) |
| 11-30 08:01 | one review run of review v1 on rnd (v1 extracted at 89aa996, the worktree at 08ee1d4) | running | `iter2/review/` (run directory) |

## Next, in order

Iteration 2 — review v1 (card: the run directory's `card.md`, section "Iteration 2"):

1. Apply P2's objections to the card and the design; commit `iter2/design-v1.md` and the measure after a privacy read.
2. Copy of `review` at `08ee1d4` as the gate's base (`git show 08ee1d4:plugins/entrust/plugin/skills/review/...`).
3. Writer R (Opus) lands the interface alone: `actor` on a route step; `laneOf`, `edgesOf`, `routeMatrix` in
   `review.mjs`; label keys; the `citations` shape of `ground.json`.
4. Writers T (Opus: `SKILL.md` link, `references/skill.md`, `report-data.md`, CHANGELOG Unreleased), R (Opus:
   `review.mjs`, `ground.mjs`, `report.mjs`, `labels.mjs`, `evals/review-report.test.mjs`) and P (Opus: `page.mjs`,
   `page/runtime.js`, `page.css`, `document.mjs`, `page/README.md`, `evals/review-page*.test.mjs`), no shared file.
5. Checks: rnd's `check.mjs` on `review` with `--installed plugins/entrust/plugin`; `node scripts/skills.test.mjs`; the
   review suites; v0's record rendered under v1 unchanged; fresh reader F1 (Fable); gate against the base with
   dispositions, R2 (Sonnet) if any; P2's second read (Opus); verifier V2 (Sonnet).
6. Commit v1 (one theme per commit), then one review run of v1 on the material by `v0/run.md`; its gaps turn; the
   measure by `iter2/measure/measure.mjs`; metrics.
7. Reflection: request reader (Fable), `answers.md`, auditor (Sonnet), critic of direction (Fable), scorecard.
8. Privacy read (Opus), commit the iteration's record, version bump of entrust as its own commit, PR updated.

Iteration 3 — review v2, if the owner's limit allows: meaning-preserving rewrites (facts of a unit and their fate
between revisions), which A1 deferred until a trial showed rnd's gate misses lost facts; v0 showed it (a changed value
in a code span answered `moved`, a changed constant in a script, a typo-tolerated value).

## How to take over

1. Read this page, [README.md](README.md), [decisions.md](decisions.md), [card.md](card.md), [goal-3.md](goal-3.md)
   and [v0/run.md](v0/run.md).
2. The coordinator's run directory is `/tmp/entrust/agent-skills/run-f9457f71c265/` (private: the owner's words
   verbatim, briefs, agents' returns not yet committed). If it is gone, everything committed here is enough to go on;
   what was only there is named in the state table as "run directory".
3. Run as orchestrate's coordinator under rnd; name agents and models before launching; keep this page current.

## Open for the owner

- The nine questions of the v0 review, on its page ([iter1/review/response.md](iter1/review/response.md)).
- Whether the owner's answers on a review page count as their word for `retired` in rnd's gate (the architect's
  question; not needed before iteration 3).
