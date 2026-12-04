# The plan

When to read each section:

- [The card](#the-card) and [composition](#composition): for every plan.
- [Larger teams and profiles](#larger-teams-and-profiles): when the work needs more than the default team, or a
  profile other than balanced.
- [Usage windows](#usage-windows): when the host reports a usage window.
- [Model fit](#model-fit-and-estimates): for a role/model pairing without comparable evidence, and for every batch.
- [Environment and worktrees](#environment-and-worktrees): when an agent works in a worktree or outside the
  coordinator's working directory.
- [A bulk row](#a-bulk-row): when independent units fan out.
- [An experiment](#an-experiment-on-these-rules): when the user asks to measure a rule or a composition.
- [Skills per invocation](#skills-per-invocation): when the user asks for an invocation without skills.

## The card

Start the card in the user's language with one sentence on its goal. Use short bold labels for peer sections.
Number the main steps. A single brief point may follow its section label on the same line.
Where several points are independent, give them separate list items. Group related points and nest supporting details beneath their
parent. When a point has several distinct details or questions, give each its own subitem. Put any approval condition
beside the action it governs. Start each action with
a specific verb in the natural form for the language (the infinitive in Russian). State each condition and verification
criterion once. Number agents separately, one per line, with model and effort before one short role name from its
skill's catalogue. Add a brief task only when needed to make its responsibility clear. Order models from weaker to stronger within a family's
stated tiers; do not invent an order across families. The display order does not set launch order. Name conditional
agents and their condition separately from those running, so the count stays clear.
Use the balanced profile by default without naming it; name speed or quality only when it materially changes the
allocation, with the approval that selects it. When approval is needed, ask for it without a separate heading.
Include the information below; its labels are not required section names:

- Work: deliverables, ownership, interfaces and completion criteria.
- Team: the coordinator's role and each agent's role, one model display name and policy coverage in one place;
  always the verifier and the plan critic before several workers; its [standing rows](#approvals-agreed-once). Name the architecture critic and its trigger when
  it runs; name the conditional second read when it can be required within the planned work, with its condition.
  Name a role the user explicitly dropped as dropped at the user's word. Do not restate the coordinator's model or
  call it unknown. Show each agent's and continuation's concrete effort under the orchestration policy, not
  `inherited`. If the inherited value is unknown, propose a concrete effort for approval without presenting it as
  confirmed. Where the host cannot apply effort, show the session's as the upper bound; report `unknown` at the launch check. A provider ID only when it disambiguates, a route only when it differs from the host's native one.
- Bounds: state what may be read, what may be changed or written and where, and applicable worktree, network,
  shell and tool restrictions. Give read and write permissions separate items when both apply; put the card link
  with temporary writes. For an action outside the requested permissions, say that approval must come before execution.
- Checks: who verifies what and which evidence decides; only when the plan has an external route, or a usage window
  is near its limit: the adapter status's source and freshness, the OpenCode catalogue's source and settle state (Desktop's list is display only), the quota windows and the exact launch validation.

Show worker concurrency only when it affects parallel work; count nested workers by the host's rules.

`card.mjs` writes the card file in fixed sections: Request (verbatim, later additions dated), Standing words, Plan
(approved, amendments dated), Stages (name, state, completion criterion; a dropped stage has a reason), Launches
(id, role, tier, effort, brief, return, state, size), Materials, Decisions (with reasons). The Work point's completion
criteria become the Stages rows at `init`.

A plan to check a CSV export might use these fragments.

> **Investigation**
>
> 1. Trace how the export orders its columns.
>    - Where is the default order defined?
>    - Which settings can override it?
>
> **Team**
>
> 1. **Terra `high`** — `worker`
> 2. **Terra `high`** — `verifier`
>
> **Boundaries**
>
> - Read the exporter and existing fixtures.
> - Write sample exports only to the temporary run directory.
> - Ask for approval before regenerating a tracked fixture.

## Composition

Allocate by the work, not to fill a team size: the smallest team that meets the work and its verification.
For a mechanical edit (the request fixes the value; the read-back is the whole check; the old value is restorable;
nothing else is triggered), the [default team](../SKILL.md#the-default-team) names an owner-selected exception.
Give each deliverable one owner, keep dependent execution together, and settle shared interfaces before parallel
writes; who verifies is the orchestrate page's [Verification](../SKILL.md#verification). Apply its
[model and effort defaults](../SKILL.md#capacity-and-models), and leave cost estimates off the card.

Honour requested models, routes and exclusions. A tier does not select a model or authorize a fallback: an
unavailable model or unsupported effort goes to the user with the available alternatives, unless the approved
plan names that fallback. A setting is inherited only when the runtime resolves it and the approved plan covers
that exact allocation; otherwise it is `unknown` and needs a decision before launch. Existing authorization covers
continuations within its scope.

Take host identity, native model and effort choices, delegation features and read-only usage windows from the
active runtime; do not serialize them into a status-script input or infer them from another CLI, and a missing
fact stays `unknown`. An adapter owns its provider's model lookup, launch parameters and runtime metadata;
native delegation needs no external adapter merely because a model has the same vendor.

## Approvals agreed once

- Invoking the skill approves the verifier, the plan critic (strong tier, both reads) and the final reader.
- The card approves its standing rows, which carry over to a new request: cheap read-only roles, any role on the cheap tier that edits nothing (scout, readers, verifier, measurer, privacy
  reader, replacement), continuations in scope, a ceiling in agents; phase reports name each launch.
- Always the user's word: a stronger model not on the card, another provider, rights or network, commits and
  publication, past the ceiling, the three-times-pilot pause, dropping a required role, a new milestone.

## Larger teams and profiles

Beyond the default team, a comparison or a design takes 2 to 4 agents, and complex work 5 or more, launched in
batches, all within the orchestrate page's alive-at-once bound. The profiles guide allocation:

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
when the rule passes: give the remaining independent units to agents that run side by side within the alive
bound, each external one with its own proxy, unless usage rather than time is the limit. A continuation of the
pilot carries them one batch after another ([measured](../../claude/references/incidents.md#batches-in-turn)).
Estimate batches from comparable runs, including a rerun margin. When an agent's tokens per unit exceed three
times the pilot's median per unit, pause that batch and review its remaining scope with the user: an agent
given twelve units may spend up to 36 times a one-unit pilot. Count tokens, not a priced cost: the total an
external agent's report records (`tokenUsage` for Codex, `usage` for OpenCode and Claude). For a native agent, count input units (pages, files). An approval given before the pause, a pre-approved team included, does not lift it unless it
names this limit.

## Environment and worktrees

Check required commands, dependencies, writable roots and services in the agent's actual working
directory. A fresh worktree normally starts from a committed revision and lacks uncommitted files,
ignored dependencies and live daemons. Confirm the runtime's base and transfer mechanism; do not
use such a tree to verify live edits it cannot see. Testing uncommitted work requires an explicit
snapshot or access to that work, without implying authority to commit it.

## A bulk row

Define independent units and a fixed return shape. A verdict describes the subject, not a broken
input path. Keep a shared prerequisite's execution and a shared tool with one owner; return a tool's defect to
it, never patch a copy. Supply the evidence to every dependent brief. The pilot covers each class of input. Announce the unit count and how it was derived. Use a bulk launcher only when its
scale improves throughput or cost under the model-fit rule, and within actual host limits. A unanimous
tally is read as the orchestrate page's [Verification](../SKILL.md#verification) says.

## An experiment on these rules

When the user asks to measure one of these rules or a composition rather than to finish a task, the
plan is a protocol written before any agent: a hypothesis that can be false; arms, one of them the
comparator the hypothesis needs; material with its ground truth or acceptance check, frozen before any
arm sees it; metrics, with n and an interval where n is under fifty; the user, or a judge the user names,
reading the returns by letter with each model's name removed; and a budget with a stop
rule. Arms get the same brief except the composition and never see each other's returns. Record a
failed arm with its reason; never rerun it for a better number. Write the metrics and a conclusion that
names n, what stayed unmeasured and the confounds; the user's verdict decides, and neither is rewritten.

## Skills per invocation

Workers use the skills their runtime makes available by default, subject to the adapter's documented limits.
If the user asks for an invocation without skills, put “Do not use skills in this invocation” in that
worker's brief. For a task-wide request, include it in every affected launch and continuation without asking
again; for a single invocation, do not carry it to another. An invocation with no such instruction uses the
ordinary settings. The coordinator carries the user's scope in the conversation; no skills mode is stored.

This is an instruction, not removal from the runtime's catalogue or a file-access restriction. A resumed
thread may still contain skills read earlier. If the user needs a history without them, start a new context
without inherited history: omit `RESUME:` for an external worker, and select the host's no-history fork for
a native worker when available ([Codex](../../codex/references/models.md#native-history)). If the host cannot
provide it, report the limitation. Claude's `SAFE_MODE` also suppresses other configuration and approvals, so choose it only when that broader
mode is explicitly requested.
