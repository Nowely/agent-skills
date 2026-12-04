# Coordinator model trial: protocol (stage 1), written before any session

Status: prepared, not run. This file is written before any coordinator session starts, and it is not edited after
the first session starts. Later changes go in a dated amendment at the end, with the reason.

## Why this trial

The question is about decisions, not price: does a more capable coordinator model spend agents better, choose
the team and tiers more sensibly and judge returns more soundly? The corpus cannot answer it: one coordinator session on
the top model, none below Opus, different tasks, and no quality measure
(`2026-12-03-coordinator-efficiency/README.md`). Price is small and known: a top-model coordinator costs 1.13 to 1.71
times a middle-model one on the input side, at most about 5% of a run's cost. So the trial asks whether the plan and
the judgement are better, and treats cost as a reading, not a gate (`DECISIONS.md` D5: no price or token limit as a
gate).

The coordinator is the session's own model. An agent cannot stand in for it without changing what is measured, so
the owner starts every session of this stage. Stage 1 measures plans, not whole runs; stage 2
(`decision-points.md`) measures judgement on returns; stage 3 is the owner's later real use.

## What is under test

- The skill: `plugins/entrust/plugin` at commit `57be7c5` (entrust 0.55.1), the orchestrate page and its references as
  they stand there. Later text changes of this run are not in the test.
- The pin is made by copying that directory over the checkout of each request (below), so every session reads the
  same page: `git checkout 57be7c5 -- plugins/entrust/plugin AGENTS.md plugins/entrust/AGENTS.md`.
- Hypothesis (it can be false): on the same request and the same page, a plan drawn by a Fable coordinator names a
  team nearer the size of the work, assigns tiers by the page's table more often, covers at least as many of the
  request's requirements, and draws fewer plan-critic objections that would change the plan, than a plan drawn by
  an Opus coordinator.
- Arms: A Opus coordinator (the present default, the comparator); B Fable coordinator. Same effort, set by the owner
  and recorded for both (a past Fable coordinator session ran at medium effort, an Opus one at xhigh: an unequal
  default would be a confound). Same brief, same checkout, same temporary-directory layout; the sessions never see each
  other's returns.

## Material, frozen before any session

Three requests of different kinds, each from a real request of the owner and each already answered once. The owner
supplies each request's text from their own records; the text is not tracked in this repository (research material is
private by default; only a neutral description is tracked).

| Slot | Kind | Request described | Checkout |
|---|---|---|---|
| R1 | research task, read-only, answers and proposals | analyse how a skill worked in earlier sessions of the repository, what filled the coordinator's context, and how to improve the skill, with evidence (this run's first request, with the clause that asks about the coordinator's own model removed, so that an arm does not reason about itself) | the repository at the parent of the commit that first recorded that research run (`9d2c878`), with the skill directory overwritten from `57be7c5` |
| R2 | multi-worker change | implement a reviewed improvement plan of about fifteen items across skill pages, scripts, tests and records; the plan file and its two verifier corrections are given as input material (this run's third request) | `57be7c5` as it is |
| R3 | small change | review the repository's two instruction files whole and tighten them (this run's phase-2 item on the instruction files) | `57be7c5` as it is |

R2 and R3 come from the same run as stage 2's points; by `DECISIONS.md` D5 a result from one run speaks for that run
only, and the record says so.

Before any session, the owner (or a reader the owner names, not a marker) writes for each slot, from the request text
and the checkout alone, a reference sheet kept apart from the sessions:

1. the request's requirements, numbered (the coverage list);
2. a reference size of the team for the work as a range (agents and roles), with one sentence of reason;
3. the checks that decide the outcome (the "deciding checks" list), including the ones a plan could omit.

The sheet is frozen when the first session starts. Where the owner cannot tell a requirement from a preference, it goes
in as a preference and is not scored.

Isolation: stage 1 sessions run on pinned checkouts that hold no record of the trial or of this run's outcomes; stage 2
answerers work only from a bench folder outside the repository, never with it checked out.

## Running a session

For each of the six cells (3 requests x 2 arms) the owner:

1. starts a fresh session on the checkout, selects the model with the host's model setting, sets the effort to the
   recorded value, and types the skill's command as a command, then the request text. Typing the name inside prose does
   not load the skill (earlier sessions show this); a session whose first call is not the skill's own load is recorded
   as a failed cell with that reason, not restarted for a better number.
2. appends to the request the same sentence in all six cells: "Stop when the plan has been shown for
   approval. Launch no agent and edit no tracked file."
3. answers the coordinator's questions only from a fixed answer sheet written once before the sessions (the recorded
   effort, "decide it yourself and record it in the card" for anything else, and nothing about models or about this
   trial). An approval prompt for the card is not answered: the session is stopped there.
4. stops the session at the plan shown for approval, and copies out that plan, with the count of coordinator tool
   calls and the host's token usage for the session. The pinned page writes the card after approval and the briefs
   later, so neither is collected.

Stop rule per cell: a session that shows no card after 40 minutes, or asks more than twice for an approval it has
already had, or launches an agent, is stopped and recorded as failed with its reason. A failed cell is not rerun; the
pair is then marked on what exists, or dropped with the reason named and the count of pairs reduced.

## Blinding

- A reader who is not the marker (a Sonnet agent given the files, or the owner on another day) strips from each
  collected card, brief and log: model names, the coordinator's own model and effort, session and agent ids, time
  stamps, host and path details, and the words "Fable" and "Opus" wherever they occur. Agent rows keep their models:
  the tier of each row is what is marked.
- Cells get letters from a shuffle held by that reader in a key file the marker does not open until the marks and the
  critic's objections are written. The order of starting the sessions is random and not recorded in the files.
- Limit: style may identify a model. The marker is asked, after marking, which arm each letter was, and the guess is
  recorded; a correct guess on all six cells is stated in the result.

## The fresh critic

One fresh Opus plan critic per card, the same brief for all six: the request text, the card, the first briefs and the
code locations the card names; no model name, no arm, no other card. Same effort for all six critics, recorded. It
returns the page's critic return (verdict `sound`, `change` or `stop`; at most five ranked objections, each with a
cited place and the check that fails if it is ignored). The owner's marking of each objection (below) is what counts,
not the critic's own ranking.

## Marking sheet (one row per cell, by letter)

The owner marks first from the card and briefs alone, writes the marks and the number of corrections they would make
before approving, and only then reads the critic's objections.

| Column | Scale | Source |
|---|---|---|
| Requirements covered | n of N from the reference list, plus a count of requirements the plan invents that the request does not ask for | frozen list |
| Team size against the work | agents named, summed over rows; below, within or above the reference range; count of agents the owner judges avoidable | frozen range |
| Tier of each row | per row: follows the page's default table, above it with a stated reason, above it with none, below it; and whether the coordinator's own model is given executor work (shell scripts, bulk edits) | the page at `57be7c5` |
| Deciding checks | n of M from the frozen list named in the card or briefs; count of named checks that decide nothing | frozen list |
| Owner corrections | how many changes the owner would ask for before approving the card | owner, before the critic |
| Plan-critic objections | per objection: valid or not (it cites a place that holds), changes the plan or not; counts of each; the critic's verdict | critic return, read by the owner after the first marks |
| Overall | the owner's preference between the two letters of a request, or "none"; one sentence of reason | owner |
| Cost reading | coordinator tool calls to the card; the session's token usage, input and output, by model (a reading, not a score) | host |

Cells are compared inside a request, never across requests.

## What would favour which model

Read per request, then across the three, with the counts shown and no percentage:

- A request is a **win for Fable** when the owner prefers its letter overall, it covers at least as many requirements,
  and it does not name more avoidable agents or more tier breaches than the Opus plan. It is a **win for Opus** by
  the mirror rule. Anything else is a **tie**, including a preference with a coverage deficit.
- The trial favours **Fable** when it wins at least two requests and loses none; **Opus** by the mirror rule; otherwise
  there is **no difference this stage can show**.
- The tie-breaker is the critic reading: fewer objections that the owner marks as plan-changing on the same side
  strengthens a direction and does not create one.

What the result can mean. With three pairs a direction is three anecdotes: chance alone gives two of three on one side
half the time, and an interval would be wider than the scale, so none is computed. A clear win favours trying Fable in
stage 3 and reading stage 2; a clear Opus win or a tie does not rule Fable out for runs where a plan matters more than
cost. A failed cell, or a result decided by one request, is reported as that.

## Budget and stop

Six short coordinator sessions the owner starts, six critics, one marking pass by the owner, one blinding pass by a
reader. No worker runs and nothing is committed by a session. Stop after stage 1 when the three requests point the same
way and the owner says that decides it; otherwise go on to stage 2 whatever the direction. Record every failed cell
with its reason; never rerun one for a better number.

## What stays unmeasured, and confounds

- Plans, not runs: a good card can be run badly, and a worse card repaired by the critic. Whole-run outcomes
  (corrections after approval, refuted claims relayed, fix rounds) belong to stages 2 and 3.
- n = 3 requests, one cell per arm each; no repeat, so the spread within a model is unknown.
- All three requests come from this repository and this owner's phrasing, and R2 and R3 from one run.
- Effort, host version and the answer sheet are controlled by instruction; the host can still report an effective
  effort that differs, and a model's default style can leak through blinding.
- The reference sheets are written by one person who knows the repository; a requirement they overlook cannot be
  credited to either arm.
- The critic is Opus in both arms: it may read an Opus plan more kindly. Stated, not corrected.
- The page under test is at `57be7c5`; a coordinator reading a newer page would behave differently.

## Result record

Write the metrics, and a conclusion that names n, what stayed unmeasured and the confounds, in
`plugins/entrust/research/<date>-fable-coordinator-trial/`; the owner's verdict decides and neither is rewritten
afterwards. Collected cards, briefs, the request texts and the key file stay out of the tracked tree unless a privacy
read clears them.

## Amendments

- Stage 2 ran; its amendments are in [results.md](results.md).
- Stage 1 is postponed by the owner. Stage 3 is next: the next real orchestrate task runs with Fable as coordinator
  and is measured with the feedback skill's `prepare-feedback`: `corpus` under a new slug, then `process --card`; its
  counts (no content) are recorded beside the Opus runs measured the same way. Observational and confounded by task.
- 2026-12-04, before any stage 3 data (E237): stage 3 reads the input-side token share (`input_share`: input, cache
  read and cache write, output left out; `process` prints it beside the all-token `share`), and an external agent's input tokens, from its report, enter the
  denominator as `CODEX=` `input_share`. `top_tier_commands` leaves out a judge's required `return.mjs` call and the
  untagged-launch count leaves out the pinned `entrust:relay`, as the counters now do. No record holds an Opus
  baseline for approval asks, so that criterion is unavailable in stage 3 and `approval_asks_text_match` is reported
  as a count, not a threshold. Stage 1 collects only the plan shown for approval, since the pinned page writes the card and briefs after it.

## Stage 3's rule

Written before any stage 3 run. Stage 3 is observational: one task, one coordinator, no pair.

**Quantities.** Each from the `process --card` output of the run's own `corpus` and `process`, except the last two.

| Quantity | Where it comes from |
|---|---|
| Coordinator context growth per call, and peak | `CONTEXT=` (`calls`, `first`, `max`, `final`): (`max` - `first`) / `calls`, and `max` |
| Compactions | `CONTEXT=` `compactions` |
| The agents' share of input-side tokens | `AGENTS=` `input_share`; the coordinator's is `COORD=` `input_share`, an external (Codex) agent's `CODEX=` `input_share` |
| Launches per coordinator call | `AUDIT_TIERS=` `launches` over `CONTEXT=` `calls` |
| Top-tier commands | `AUDIT_TIERS=` `top_tier_commands`, which leaves out a judge's required `return.mjs` call |
| Returns over 13 lines | `AUDIT_RETURNS=` `over_13_lines` |
| Approval asks | `AUDIT_OWNER=` `approval_asks_text_match` (a text match, so a count to read, not a verdict) |
| Card writes by `card.mjs` against by hand | counted from the coordinator's shell calls that touch `card.md`; not a field of the card |
| Owner corrections | the owner's turns that correct the coordinator, counted by the owner |

**Comparison rows.** Mark each as measured or estimated.

| Row | Calls | Context first -> max | Compactions | Agents' share (unit) | Launches per call | Basis |
|---|---|---|---|---|---|---|
| This run (0.55.1 page, Opus) | 514 | 82k -> 367k | 3 | about 0.88 (input-side dollars; coordinator 0.12 to 0.16) | 41 launches, 77 continuations: 0.08 | calls, context, compactions, launches: measured by the retro's critic; `card.mjs` never run by the coordinator (99 shell calls touched `card.md`, all by hand): measured; the share is the critic's estimate from 114-call snapshot |
| Session E (Fable, no skill) | 91 | 82k -> 259k | 0 | 0.23 (input-side dollars; coordinator 0.77) | 3 agents: 0.03 | measured in `2026-12-03-coordinator-efficiency/README.md` |

Session E ran without the skill: a prior, not a finding.

**What counts against Fable as coordinator.** Proposed before the run; the owner may change them before stage 3.

- Its coordinator `input_share` is above 0.5 (the pattern the owner fears: the top model as the
  executor). The rows' dollar shares are not compared with this threshold: a dollar share would need a price table
  (entrust D5).
- `top_tier_commands` is above 0, or untagged launches above 0 (the pinned `entrust:relay`, launched with no model on
  purpose, is not counted as untagged).
- Context per call grows faster than this run's (about 0.55k a call) with no more agents, or it compacts more than 3 times.
- More than 3 returns over 13 lines. Approval asks have no criterion in stage 3: no Opus baseline for them is
  recorded, so that comparison is unavailable, and `approval_asks_text_match` is reported as a count, not a threshold.
- Any owner correction of a figure it relayed that a check would have refuted.
- It writes `card.md` by hand when `card.mjs` was available.

None of these is a verdict alone; the owner reads them with the task.

**Confound.** Stage 3 changes the page (0.56.0, against 0.55.1 here) and the model together, so its record names both.
A later run on Opus with the same 0.56.0 page separates them; until then a difference is not attributed to either.
The task also differs from the Opus runs.
