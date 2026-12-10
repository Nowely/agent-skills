# The plan

When to read each section:

- [The card](#the-card) and [composition](#composition): for every plan.
- [Approvals agreed once](#approvals-agreed-once): the standing rows the plan lists.
- [Showing the card](#showing-the-card) and [at approval](#at-approval): at steps 2 and 3.
- [Plan cases](plan-cases.md): larger teams and profiles, usage windows, model fit and estimates, a bulk row and an
  experiment on these rules, each when its case arises.
- [Environment and worktrees](launch.md#environment-and-worktrees) and [skills per invocation](../../../modules/adapter/README.md#skills-per-invocation): at launch.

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
  confirmed. Where the host cannot apply effort, show the session's as the upper bound; report `unknown` at the launch check (step 6's comparison of the launches with the card). A provider ID only when it disambiguates, a route only when it differs from the host's native one.
- Bounds: state what may be read, what may be changed or written and where, and applicable worktree, network,
  shell and tool restrictions. Give read and write permissions separate items when both apply; put the card link
  with temporary writes. For an action outside the requested permissions, say that approval must come before execution.
- Checks: who verifies what and which evidence decides; only when the plan has an external route, or a usage window
  is near its limit: the adapter status's source and freshness, the OpenCode catalogue's source and settle state (Desktop's list is display only), the quota windows and the exact launch validation.

Show worker concurrency only when it affects parallel work; count nested workers by the host's rules.

`card.mjs` writes the card file in fixed sections: Request (verbatim, later additions dated), Standing words, Plan
(approved, amendments dated), Stages (name, state, completion criterion; a dropped stage has a reason), Launches
(id, role, tier, effort, brief, return, state, size), Materials, Decisions (with reasons). The Work point's completion
criteria become the Stages rows, added with `add stage` after `init`.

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
writes; a split the user asked for waits until its shared interface is settled on the card; who verifies is the orchestrate page's [Verification](launch.md#verification). Apply its
[model and effort defaults](../SKILL.md#capacity-and-models), and leave cost estimates off the card.

Honour requested models, routes, exclusions and team size. A tier does not select a model or authorize a fallback: an
unavailable model or unsupported effort goes to the user with the available alternatives, unless the approved
plan names that fallback. A setting is inherited only when the runtime resolves it and the approved plan covers
that exact allocation; otherwise it is `unknown` and needs a decision before launch. Existing authorization covers
continuations within its scope.

Take host identity, native model and effort choices, delegation features and read-only usage windows from the
active runtime; do not serialize them into a status-script input or infer them from another CLI, and a missing
fact stays `unknown`. An adapter owns its provider's model lookup, launch parameters and runtime metadata;
native delegation needs no external adapter merely because a model has the same vendor.

## Approvals agreed once

- Invoking the skill approves the verifier, the plan critic (strong tier, both reads), the final reader and one cheap read-only scout before the plan.
- The card approves its standing rows, which carry over to a new request: cheap read-only roles, any role on the cheap tier that edits nothing (scout, readers, verifier, measurer, privacy
  reader, replacement), continuations in scope, a ceiling in agents; phase reports name each launch.
- Always the user's word: a stronger model not on the card, another provider, rights or network, commits and
  publication, past the ceiling, the three-times-pilot pause, dropping a required role, a new milestone.

## Showing the card

Show it in full once, for approval; as
changed rows only, when the user must approve a change; and when asked. Every other message is a phase report
(step 6), never the card.
Wait for approval unless the user already authorised that scope and allocation. A model, route, scope or right
outside the card and its [standing rows](#approvals-agreed-once) needs a new decision;
commits and publication need their own authority.

## At approval

The coordinator writes the user's request verbatim to `<scope>/request.txt` before `init`, with each message the
user sends before approval, and after `init` runs `card.mjs add request` for each later message of the user,
verbatim, as it comes.
