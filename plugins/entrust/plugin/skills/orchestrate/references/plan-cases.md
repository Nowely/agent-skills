# Plan cases

The coordinator reads a section of this page when the plan needs its case.

When to read each section:

- [Larger teams and profiles](#larger-teams-and-profiles): when the work needs more than the default team, or a
  profile other than balanced.
- [Usage windows](#usage-windows): when the host reports a usage window.
- [Model fit](#model-fit-and-estimates): for a role/model pairing without comparable evidence, and for every batch.
- [A bulk row](#a-bulk-row): when independent units fan out.
- [An experiment](#an-experiment-on-these-rules): when the user asks to measure a rule or a composition.

## Larger teams and profiles

Beyond the default team, a comparison or a design takes 2 to 4 agents, and complex work 5 or more, launched in
batches, all within the orchestrate page's running-at-once bound. The profiles guide allocation:

| Profile | Allocation |
|---|---|
| balanced (default) | the default team, with scouts as needed |
| speed | For bounded, recoverable work with a proven model/task pairing: one scout per independent unit and a targeted check. If the pairing is unproven, keep its pilot and state that this limits the speed gain. Keep the [default team](../SKILL.md#the-default-team)'s minimum and any further review the consequences warrant. |
| quality | Independent reviewers on the same material when distinct perspectives can change the decision, and a separate judge for consequential disagreement. |

## Usage windows

Keep native host facts, adapter status and the plan's allowed-route policy separate. Preserve each usage
window's account/route/model scope, source and observation time; do not sum overlapping windows or infer remaining
calls from a percentage. Account windows include the coordinator and workers/proxies using that account, but do not
give per-model call counts. Missing telemetry is `unknown`; age an observation against the current time and treat
stale data as stale, never unlimited. At the configured near-limit threshold (default 99% used), hold large work
when its estimate is unknown; use a different model for quota savings only when authorized and its task fit and
quota savings are evidenced.

## Model fit and estimates

For a role/model pairing without comparable evidence, define the acceptance rule and pilot representative work.
Compare the same inputs with a verifiable reference; check omissions, incorrect results and usefulness. If no
reference can be established, report the limit; use a different model as reference only when authorized. Expand
when the rule passes: give the remaining independent units to agents that run side by side within the running
bound, each external one with its own proxy, unless usage rather than time is the limit. A continuation of the
pilot carries them one batch after another ([measured](../../claude/references/incidents.md#batches-in-turn)).
Estimate batches from comparable runs, including a rerun margin. When an agent's tokens per unit exceed three
times the pilot's median per unit, pause that batch and review its remaining scope with the user: an agent
given twelve units may spend up to 36 times a one-unit pilot. Count tokens, not a priced cost: the total an
external agent's report records (`tokenUsage` for Codex, `usage` for OpenCode and Claude). For a native agent, count input units (pages, files). An approval given before the pause, a pre-approved team included, does not lift it unless it
names this limit.

## A bulk row

Define independent units and a fixed return shape. A verdict describes the subject, not a broken
input path. Keep a shared prerequisite's execution and a shared tool with one owner; return a tool's defect to
it, never patch a copy. Supply the evidence to every dependent brief. The pilot covers each class of input. Announce the unit count and how it was derived. Use a bulk launcher only when its
scale improves throughput or cost under the model-fit rule, and within actual host limits. A unanimous
tally is read as the orchestrate page's [Verification](results.md#after-the-verifier) says.

## An experiment on these rules

When the user asks to measure one of these rules or a composition rather than to finish a task, the
plan is a protocol written before any agent: a hypothesis that can be false; arms, one of them the
comparator the hypothesis needs; material with its ground truth or acceptance check, frozen before any
arm sees it; metrics, with n and an interval where n is under fifty; the user, or a judge the user names,
reading the returns by letter with each model's name removed; and a budget with a stop
rule. Arms get the same brief except the composition and never see each other's returns. Record a
failed arm with its reason; never rerun it for a better number. Write the metrics and a conclusion that
names n, what stayed unmeasured and the confounds; the user's verdict decides, and neither is rewritten.
A directional
comparison by reading (the diff, core invariants, stated confidence; no harness or full suite unless ordered) is not a
behavioural benchmark, which has a cap on setup time and attempts.
