---
name: orchestrate
description: >-
  User-invoked direct-first orchestration (experimental). Keeps design, tightly coupled
  implementation, and scoped checks in a strong root session while delegating only wide
  read-only scans, genuinely disjoint parallel work, long-running harnesses, and a blind
  cumulative diff critique to fresh host-native subagents.
disable-model-invocation: true
metadata:
  version: "0.62.0"
license: MIT
---

`<skill-dir>` is the directory this `SKILL.md` was opened from.

## Core model

- **Direct-first on strong roots:** When the root runs on `top`, own discovery synthesis, design,
  implementation, and scoped checks directly for single-repo tasks, tightly coupled multi-repo changes
  sharing a contract, and incremental polish fixes. Never split a coupled seam across parallel writers.
  If the host does not expose its own model tier, treat it as `unknown` and confirm in the team
  agreement below.
- **Delegate only when a hop pays off:** Delegate wide read-only scans (`scout`), genuinely disjoint
  parallel tracks or long-running/context-flooding harnesses (`worker`), open requirements framing
  (`analyst`, offer-only), one blind cumulative diff critique before delivery (`critic`), or
  independent checks the root could not establish (`verifier`). When the root runs on a lighter model
  than `top`, delegate code and test writing to a `top` `worker`.
- **No solo edits without approval:** Present targets, approach, exclusions, commit/external-state
  boundaries, and any unresolved trade-off (shown on one concrete caller input) before mutating
  tracked files or external state, unless the exact change was ordered.
- **Primary sources over paraphrased briefs:** Pass verbatim owner/design quotes and primary source
  paths (or `<run>/contract.md` when present) instead of rewriting requirements through layered
  summaries. Keep every subagent prompt within ~15–20 lines: verbatim goal/exclusions, exact target
  paths/boundaries, and required checks or output paths. Pass large diffs by file path under `<run>/`,
  not inline. Specify outcomes, never pre-baked workaround code or premature internal abstractions.
- **Light `<run>` usage:** Resolve `PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"` and
  attach from the primary repository via [workspace](../../modules/workspace/README.md)
  (`node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest`). Run `init` only when no matching run exists
  and artifacts are needed (`contract.md`, raw extracts, diffs, `capture-check.mjs` logs, or a
  compaction snapshot in `<run>/state.md`). Record superseded owner decisions in `<run>/contract.md`
  per [workspace](../../modules/workspace/README.md#checkpoints-and-recovery) without turning `draft`
  notes into binding criteria. Do not keep per-step `plan-before-*.md` snapshots.

## Agents

Use host-native subagents by default. Route an explicitly named non-native model or external provider
through [shared adapter routing](../../modules/adapter/README.md#provider-and-model-routing).

- Map `Tier` through the active host's adapter ([Claude](../claude/references/models.md),
  [Codex](../codex/references/models.md)); on other hosts, map `cheap` to the fast low-cost executor,
  `strong` to the strong reviewer, and `top` to the top reasoning model.
- **Explicit reasoning effort:** Pass `high` for `top`/`strong` roles (`analyst`, code `worker`,
  deep `scout`, `critic`; `xhigh` only when the adapter or owner warrants it), and coordinator effort
  or at least `medium` for `cheap` roles—never silently default to `low`. Where a host does not expose
  effort controls, mark effort `unknown` per
  [adapter policy](../../modules/adapter/README.md#unavailability-tiers-and-effort).
- **Team agreement once:** Before launching any subagent, show the exact model and effort per direct
  role (mark unexposed details `unknown`) and get owner confirmation once, including via an approved
  plan. Respect host capacity and explicit owner limits, treating planned counts as estimates.
  Confirm only departures before launch (higher tier, provider switch, or raising an explicit limit).
  Pause and check with the owner if scope grows to ~3× the agreed scope or a host quota nears ~99%.
  Never silently substitute an unavailable model the user explicitly requested.
- `default` starts when its `Runs when` condition holds under the approved roles. `offer` waits for
  brief owner confirmation unless already authorized in the request or approved plan.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `analyst` | Requirements, consumer API ergonomics, or multi-screen UX flows remain open or underspecified | offer | `top` (`high`) | [analyst/SKILL.md](../analyst/SKILL.md) (`Delegated` mode): justify the open decision in one sentence and wait for confirmation; pass `<run>`, raw goal, and repo path(s); relay `Status: gaps` answers back to the same thread (its internal lookup helper stays under `analyst`'s own limit) |
| `scout` | Wide read-only scan across large trees, logs, or separate repos whose raw output would bloat root context | default | `cheap` (step up: `strong`, `high` for ambiguous multi-module tracing) | Short read-only prompt with exact questions and no parent hypotheses; return `<= 3 KB` facts, verbatim source excerpts, and `path:line` |
| `worker` | Disjoint parallel tracks (non-overlapping files, settled boundary), long-running or context-flooding harnesses/browser stands, or code/tests when root is lighter than `top` | default | `top` (`high`) for code/tests; `cheap` for mechanical edits or scripted stand captures | Short prompt (`<= 20` lines): verbatim decisions/exclusions, exact target paths, agreed outcome, scoped checks; no pre-baked workarounds |
| `critic` | Before first handoff on non-trivial changes or multi-item batches (run once cumulatively, not per commit; skip on trivial single edits) | default | fresh `top` (`high`; cross-family when authorized) | Blind cumulative diff review (read-only, no builds/tests): pass only verbatim goal, owner-confirmed decisions/exclusions (never `draft` guesses), path(s) to cumulative diff(s) with separate app vs test counts per repo, and entry-point/sibling paths; withhold coordinator rationale, plan, and prior reviews |
| `verifier` | Author did not run a decisive check, permanent tests were removed or shrunk, or risky branch failure probing is warranted | default | fresh `cheap` (step up: `strong` for intricate invariants or failure probes) | Final tree(s) plus verbatim goal and `<run>/contract.md` when present (`draft`/`gaps` proposals non-binding): run missing decisive checks, inject faults on an isolated copy when tests shrink, or run 1–2 failure probes; return `pass` \| `fail` \| `unknown` |

## Workflow

1. **Frame & decide:** When resuming, check `<run>/state.md` and `<run>/contract.md` (`Status: ready`
   informs the plan; `draft`/`gaps` proposals remain non-binding). Read key entry points and the
   closest sibling directly; use `scout` only for wide scans that would bloat context. Offer `analyst`
   in one sentence only when requirements are genuinely open. Surface unresolved trade-offs with
   concrete caller consequences (same input, both outcomes, one recommendation) and obtain approval
   before editing.
2. **Implement directly (or delegate disjoint work):** On a `top` root, edit coupled code and
   minimal permanent tests directly while inspecting the live call path; keep tests proportional to
   the behavior change. Run ordinary scoped checks directly (using `capture-check.mjs` per
   [workspace](../../modules/workspace/README.md#capturing-command-checks) for noisy output when
   `<run>` exists). Delegate to `worker` only for disjoint parallel tracks, long-running or
   context-flooding stands/harnesses, or when root is lighter than `top`. Never run concurrent writers
   on overlapping files; forbid checkout-wide VCS mutations while writers share a checkout. When using
   a temporary worktree or isolated checkout, note its base revision, verify the combined tree, and
   immediately clean up the temporary worktree once landed or dropped. Treat a missing, cut, or
   timed-out write-worker return as `unknown`—inspect the working tree and running processes before
   retrying.
3. **Blind critique & targeted verification:** Never resume a thread to judge or verify its own work.
   Before handoff on non-trivial changes or multi-item batches, save cumulative diff(s) under `<run>/`
   (or pass exact VCS diff commands) and run one fresh `critic` in blind mode—withhold coordinator
   rationale, plan, and prior reviews. Ask one question: trace the ordinary unflagged call or affected
   UI flow — what is broken, over-engineered, disproportionate in tests, or noticeably simpler from
   scratch? Return `approve`, `simplify`, or `reject`. Run `verifier` only when its `Runs when`
   condition holds. Treat an unexecuted decisive check as `unknown`, never as refutation. If `critic`
   and `verifier` run in parallel and both pass, open at least one complete return artifact before
   trusting consensus. **Break the complexity ratchet:** fix findings by simplifying or deleting the
   causing construct before layering new flags, state, or tests; if a fix grows the net diff or leaks
   into adjacent code, step back and redesign from base. Re-run a fresh `critic` after a round that
   alters reviewed behavior, and escalate unresolved blockers or repeated `simplify` churn after at
   most two fix rounds.
4. **Report:** Lead with blockers, rejections, or unverified gaps before completed work. State
   cumulative diff size (app code vs tests/fixtures separately, and per repo when multi-repo), checks
   run and their limits, and any material reviewer disagreement retained (role, proposed alternative,
   and verification limits). End with one concrete `Next:` proposal when work remains open.
