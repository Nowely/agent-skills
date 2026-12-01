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
| 11-30 08:01–09:01 | one review run of review v1 on rnd: 60 min, 2,734,271 tokens (v0: 59 min, 2,813,848); 264 blocks, 59 requirements, 25 findings, 10 questions, 13 ideas | done | [iter2/review/](iter2/review/) (`response.md`, `review.html`) |
| 11-30 09:00–11:40 | quota exhausted; resumed | — | |
| 11-30 11:45 | the measure, v1 against v0: steps with `actor` 0 → 54; page steps confirmed by a run 0 → 4; places citing rnd listed by `ground` 0 → 1,699; blocks typed by hand 123 → 247 | done | [iter2/m25/measure.md](iter2/m25/measure.md) |
| 11-30 11:50 | iteration 2 drafts committed after a scan for the owner's words; the privacy reader stopped to save quota, so the gate files and the plan critics' returns stay in the run directory | done | `iter2/` |

## Where the run stopped (weekly quota nearly spent)

Left, in order, for the next session:

1. Done: M1 counted by one fresh counter on both pages ([iter2/m1/count.md](iter2/m1/count.md)): of 37 fields of
   mock-up frames (a), (b), (d), v0's page draws 24 from the record and leaves 13 empty, v1's draws all 37; counting only
   fields that own the fact (not words inside a free-text field), 13 of 37 against 30 of 37.
2. Iteration 2's [coordinator reflection](iter2/coordinator-reflection.md) and
   [independent reflection](iter2/independent-reflection.md) are recorded against the preserved sources.
   The request reader, auditor and critic of direction assessed the public snapshot. The original private
   materials and raw v1 timing records were unavailable. The published v0 and v1 runs were not repeated.
3. A privacy read of what stays in the run directory (`iter2/gate/`, `iter2/r2/`, `iter2/p2/`, `iter2/p2b/`,
   `decisions.md` items 21 on, `messages.md`, `metrics.md`), then commit.
4. Iteration 3, not started: meaning-preserving rewrites. Its ground is in the v1 review's critic (`iter2/review/
   checks/critic.md`, point 5): rnd's gate sees only text that disappears; an added "Never", a condition appended to a
   cell or a row cut from one of two tables pass with 0 lost.
5. The version bump of entrust, its own commit, at the PR's last iteration; the PR then leaves draft.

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

## The owner's review comment on PR #128 (2026-11-30 11:36), to answer in the next session

[The comment](https://github.com/Nowely/agent-skills/pull/128#issuecomment) reviewed `19739f3`. Session's reading,
not yet acted on:

- Code of v1, to fix with tests (all hold on reading): F1 a matrix cell may select another actor's step (the
  coordinator kept it as designed; the reproduction refutes that); F16 the past-the-end warning blames the citing file
  though the scanner cannot tell the cited revision; F19 skill.md says "every place" for a capped, partial search;
  F20 a failed `git grep` reads as no citations; F21 the matrix shows an unknown revision as other code; F22 Markdown
  under `tests/` or `assets/` falls into the script lane, against the contract.
- Record, as errata without changing frozen data: 7 put `task.md`/`discussion.md` beside v0's record; 8, 9, 16 v0's
  wrong test line, overstated comparison and shifted witness; 10, 11 mock-up build inputs (`mockups.js` was not
  copied; paths are run-local); 12 goal-1/2 call the paraphrase verbatim; 13 E183, E202, E200 wording; 14 README stale
  and linking `issues-draft.md`; 15 `printout-final.txt` not committed; 17 one audit line; 18 relative links in the
  frozen task files.
- The pre-existing focusable `li` without a role (runtime.js:917): an ISSUES entry.
- For the owner: Q3 (is the paraphrase of the goal right) and Q4 (does "scripts by meaning" set review depth or only
  presentation).
- "The browser suite did not run" holds for that review's environment; here it ran 141 of 141 (`iter2/v2/ledger.md`).


## Follow-up verification (2026-12-01)

- The local Chromium suite ran with a fresh headless browser and passed all 142 cases, including the F21
  matrix labels for unknown and different revisions. This run checks the follow-up fixes, separately from
  the frozen v1 run.
- The E209 regression test reproduced the wrong description before the fix. After the fix, the report suite
  passed all 83 cases. Continuation leaves ambiguous changed lines for a fresh review.
