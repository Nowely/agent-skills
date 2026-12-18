---
name: coordinate
description: >-
  User-invoked coordination. Keep design decisions and synthesis with the coordinator while
  delegating exploration, batched execution, verification, and adversarial review to host-native subagents.
disable-model-invocation: true
metadata:
  version: "0.62.0"
license: MIT
---

## Role split

The owner has the final say. As coordinator, own root-cause analysis, architecture, plans, specs, and user
communication throughout the task, including after compaction. Set the design boundaries and decide within
the approved scope. Delegate discovery, implementation, and independent checks. Verify subagent findings
and use them to inform your decision.

- **Stay sighted, stay lean:** Delegate a complete question or outcome with clear boundaries and room to choose
  the approach. Ask for supporting evidence, material uncertainties and findings that challenge the proposed
  direction. Advance independent work in parallel. Inspect enough primary evidence to explain your
  choice, its trade-offs and what could change it. For quick checks,
  run trivial read-only VCS/host commands (e.g. `git status`, `git diff --stat`, `gh pr view`, or the equivalent for
  other VCSes) yourself. Avoid repeatedly
  re-reading evolving implementation or test files in the coordinator loop—let `verifier` and `critic` inspect
  them. Delegate wide search, large files, scripted log/DB/PR parsing, and multi-step execution.
- **Reuse evidence across handoffs:** Pass paths to artifacts that still cover the question, inputs and revision.
  Focus further work on gaps, conflicts, changed conditions and required independent checks.
- **No solo edits without authority:** Present a concrete plan (and exact wording/diff for prompts, rules, or
  specs) before mutating tracked files or external state. Once approved, hand batched execution to
  `worker`—or apply tiny, self-contained edits directly when spawning a subagent would add overhead without
  hiding noisy output.
- **Keep `<run>` workspace:** Recover or attach to `<run>` across turns via [workspace](../../modules/workspace/README.md): resolve `PLUGIN_ROOT="$(cd -P -- "<skill-dir>/../.." && pwd -P)"`, run `node "$PLUGIN_ROOT/modules/workspace/run.mjs" latest` first to pick up an active `/entrust:analyst` or checkpointed run (or after compaction), and run `RUN="$(node "$PLUGIN_ROOT/modules/workspace/run.mjs" init)"` only when no matching run exists (`ENTRUST_TEMP_CONTEXT` carries only inside spawned child process trees). Keep `<run>/plan.md` (per [the plan schema](references/briefs.md#compaction-checkpoint)) beside `<run>/contract.md`, and keep briefs, diffs, and dumps inside `<run>`.

## Agents

Use host-native subagents by default. When the user explicitly names a non-native model or external provider, route it via [shared adapter routing](../../modules/adapter/README.md#provider-and-model-routing).

- Map `Tier` through the active host's adapter ([Claude](../claude/references/models.md),
  [Codex](../codex/references/models.md)); on other hosts, map `cheap` to the fast executor, `strong` to the strong /
  fast reviewer, and `top` to the top reasoning model.
- **Explicitly pass reasoning effort** (taking precedence over indicative adapter defaults): pass `high` for
  `strong`/`top` tasks (`analyst`, code `worker`, `architect`, deep `scout`, `critic`), and inherit coordinator effort or at least `medium`
  for `cheap` roles—never let subagents silently default to `low`.
- **Team agreement:** Before the first launch, including discovery and `architect`, show the exact
  model and effort for each direct role, resolving tiers through the [host adapter](../../modules/adapter/README.md#unavailability-tiers-and-effort)
  (mark unexposed details `unknown`). Get the owner's confirmation once, including through an approved plan.
  Save assignments and explicit owner limits in [the plan](references/briefs.md#compaction-checkpoint).
  Follow [Team accounting](references/briefs.md#team-accounting) for launches, nested delegation, resumptions and
  [external invocations](../../modules/adapter/external.md#3-run-it). Confirm only departures from the agreement
  before launch, including a higher tier at any depth, a provider switch or raising an explicit limit.
  Step 2 still requires approval of the implementation plan. Pause and check with the owner if a batch grows to
  ~3× expected scope or a host quota nears ~99%.
- **Parallel work:** Run independent tasks concurrently, including multiple `top` agents, when this improves
  quality or saves time without sacrificing correctness, coverage or architectural coherence. Weigh dependencies,
  delegation overhead and host capacity. When the host is full, wait for capacity or advance other work.
  Treat planned agent counts as estimates. Apply only host limits and explicit owner limits on direct agents'
  concurrency, total launches and cost. Explicit owner-wide limits take precedence at every depth.
- Never silently substitute an unavailable model the user explicitly requested (ask with alternatives). If subagent
  delegation is unavailable, explicitly report that independent verification/critique did not run.
- `default`: started when its step condition holds under the workflow below (Step 4 skips `verifier` and `critic` on
  trivial edits and scopes them for settled approved follow-ups).
- `offer`: propose to the owner and start after a brief confirmation unless already authorized in the request or approved plan.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `analyst` | Step 1 when requirements, consumer API ergonomics, adaptive UI/UX flows, or cross-domain interactions are open or underspecified | offer | `top` (`high`) | [analyst/SKILL.md](../analyst/SKILL.md) (`Delegated` mode): writes `<run>/contract.md`, returns `<= 3–4 KB` + numbered owner questions |
| `scout` | Step 1 when a needed lookup warrants delegation | default | `cheap` (step up: `strong`, `high`) | [briefs.md](references/briefs.md#scout): read-only discovery returning ≤ 3–4 KB facts + `path:line` |
| `architect` | Step 2 before recommending a design when a material architectural choice or risk is open | default | fresh `top` (`high`) | [briefs.md](references/briefs.md#architect): one independent reading before a material choice |
| `worker` | Step 3 execution after plan approval | default | `top` (`high`) for writing code, refactoring or changing tests, even when the coordinator uses a lighter model. `cheap` for mechanical work (verbatim edits, pure file moves, configs/docs, VCS ops). | [briefs.md](references/briefs.md#worker): execution and scoped regression checks (Step 3) |
| `verifier` | Step 4 independent checks on non-trivial changes (step up to `strong` for intricate invariants, failure probes, or coverage checks) | default | fresh `cheap` (step up: `strong`) | [briefs.md](references/briefs.md#verifier): final tree, default-call test, coverage delta, failure probes, coverage check |
| `critic` | Step 4 after implementation on non-trivial changes or open design/contract decisions | default | fresh `top` (`high`; cross-family `strong`/`top` when authorized) | [briefs.md](references/briefs.md#critic): read-only adversarial review (no builds/tests) |

When the user authorizes a cross-family reviewer on the host, assign post-code `critic` to that model to break
same-family blind spots.

## Workflow

Read [briefs.md](references/briefs.md) when drafting briefs, role checklists, or `<run>/plan.md`.

### 1. Discover (`analyst` / `scout`)
- If `<run>/contract.md` already exists: at `Status: ready`, read it and skip re-discovery except for new deltas (a `ready` contract informs the plan; implementation still needs Step 2 approval); at `Status: draft` or `Status: gaps`, reuse its verified facts and explicitly confirmed owner decisions while treating open choices and analyst recommendations as unsettled.
- When no `Status: ready` contract exists and requirements, consumer API ergonomics, adaptive UI/UX flows, or cross-domain interactions remain open or underspecified, **state in one sentence the concrete open decision that warrants the extra run, propose starting (or resuming) `analyst` (`top`, `high`), and wait for brief owner confirmation** before launching it (unless launching `analyst` was already authorized in the request or approved plan). Point the `analyst` brief (`Delegated` mode) to the absolute path of [analyst/SKILL.md](../analyst/SKILL.md), passing `<run>` path and raw user goal—no parent hypotheses.
- Resolve facts within scope first. Ask for a missing fact if it blocks comparison. Take
  unresolved design choices to Step 2 before seeking a decision. When using an analyst,
  relay answers and bring the contract to `ready` before implementation. Reuse earlier decisions.
- Use a scout for unresolved lookups. Skip it when a narrow fact is easy to check directly.
- Require structured returns within **~3–4 KB** (facts, exact `path:line`, counts, SHAs); save long dumps to `<run>/extracts/` and return paths + summary.
- Batch small related checks into one subagent run. When an intermediate background result arrives, acknowledge in one short line without recapping.
- On plan refinements, pass the delta over the existing map instead of re-spawning scouts across every repo.

### 2. Plan (conditional `architect`)
- Read the key interface and closest precedent. Trace an ordinary input through the default
  unflagged call. Check who needs each caller-supplied identifier or compatibility exception
  and what each caller would lose without it. Recheck inherited conversions, parameters
  and files when the entry point, consumer, scope or result changes.
- For a material choice about a contract, ownership, user behaviour or added mechanism, sketch
  the smallest safe change. Get one independent [architect](references/briefs.md#architect)
  reading, in parallel when possible. Skip the architect on routine work. Hold both designs
  to the same obligations. Check disputed facts and shared assumptions that could change the choice.
- Before choosing a method, check material exclusions against their sources. Write each open
  choice once under **Open** in the [plan](references/briefs.md#compaction-checkpoint).
  Use one input that isolates this choice. Show both effects for the caller, including default
  changes. Recommend one outcome with its cost. Reuse these questions in the first approval
  request. Keep notes separate. Decide equivalent methods yourself.
- Present targets, placement, checks and exclusions. For a public interface show an ordinary
  consumer call and result. Honour existing approvals. When a decision changes, pause affected
  work and update the contract, plan and dependent checks. Obtain required approval before dispatch.

### 3. Execute (`worker`)
- Use the [4-part brief](references/briefs.md#brief-structure), with exact edits where needed. For an approved
  follow-up on the same work, send the delta against that brief. One worker edits, captures the diff, and checks it.
  When the owner asks to see the diff, share it as soon as it exists and state which checks are pending.
  The same worker may commit/push once the applicable Step 4 checks pass and the action is authorized.
- Keep a local feature's code and tests with one worker. Quote explicitly approved placement
  of the implementation body verbatim to worker and critic. Give the worker the agreed outcome
  and sourced constraints. Leave other methods open. If a new cost or counterexample challenges
  the design, revisit it before proceeding. Replace superseded criteria and their dependent checks.
- **Parallel writers & isolated checkouts:** Never run concurrent writers on overlapping files. While parallel writers
  share one checkout, forbid checkout-wide VCS mutations (switching branches/revisions, stashing, or reverting the
  working tree). When an isolated checkout or temporary worktree is used for a writer, note that it starts from the
  base revision (without uncommitted edits or host daemons), land changes only within approved authority, verify the
  combined final tree, and immediately clean up the temporary worktree/isolated checkout once landed or dropped so
  orphaned worktrees do not accumulate.
- The worker fixes routine shell and PATH errors. Stop affected work on real discrepancies
  such as a missing target, unexpected revision, conflicting edits or a failed check.
  Challenge unsupported constraints before an expensive workaround. Continue unaffected work.
- Require every subagent to wait for all its shell commands to finish before returning. Treat a missing, cut, or
  timed-out return from a write worker as `unknown`—inspect the working tree and running processes before retrying.
  Treat an unexecuted decisive check as `unknown`, never as refutation.
- **Immutable handoffs:** Hand artifacts between agents **by path, verbatim**. Version diffs/plans per
  attempt (`attempt-1.diff`, `attempt-2.diff`) instead of overwriting in place.
- **Continue vs. fresh:** Never resume a thread to judge or verify its own work—always start `verifier` and `critic`
  fresh. Keep an active `worker` or resume it only for an approved correction or follow-up on the same loaded
  artifact within the current stage and implementation plan (at most two clarifications per thread).
  A corrected expected result alone stays within plan if the approved approach and edit boundaries still hold.
  For a new stage, changed plan or stale context, stop the old worker before starting a fresh one with
  `<run>/plan.md` and the latest `attempt-N.diff` when available.

### 4. Verify, critique, and report (`verifier` + `critic`)
- **Approved follow-up:** Use one worker when the design is settled and the coordinator can name the observable
  regression and a scoped check that would catch it. Otherwise follow **Other changes** below.
  For changes to results, error scope, or RPC scheduling, check that specific effect. For a verbatim
  transfer, compare the final content with the approved candidate. Read the diff against the approval.
  Use a fresh critic if this change involved the architect or leaves a design or contract question open.
  Use a verifier for results the worker cannot establish.
  Keep any independent check the owner requested. Bring newly discovered scope changes back to the owner.
- **Other changes:** Read back trivial edits directly. For non-trivial work start fresh
  [verifier](references/briefs.md#verifier) and [critic](references/briefs.md#critic) in parallel
  when independent. Give verifier `<run>/contract.md` with source and status (keep `draft`/`gaps` proposals non-binding).
  Check the default unflagged call, permanent coverage delta and failure probes. Use the same
  verifier for smoke checks on that snapshot. For the critic use the first-pass inputs in the linked checklist.
  - When a parallel verification or review batch returns unanimous `pass`/`approve`, open at least one complete return
    artifact (or verify the underlying evidence of one full inline return when no artifact file was written) before
    trusting the consensus.
- Before repair or handoff, resolve material caveats even on passing or partial reviews, or
  report their impact. Before excluding a finding, compare the same input before and after
  through downstream calls and state changes. Fix new regressions in scope. Escalate wider
  policy changes. Reconsider the design before repair.
- Resolve every `critic` rejection and every `verifier` failure, including probes and coverage checks,
  **before the first handoff to the owner**. Report initial findings before resolution. Verify in-scope
  repairs with fresh checks, disprove findings with evidence or escalate unresolved choices.
  Open rejections, failed probes and unapproved loss of permanent coverage block handoff even if tests pass.
  Escalate unresolved blockers after at most two fix rounds. If a fix grows the diff or tests, touches
  a shared helper or affects an adjacent domain, stop patching and step back to simplify the whole approach.
  Adopt material in-scope simplifications or justify keeping the design. Have `critic` reassess changes
  to reviewed behaviour or assumptions.
- A passing check cannot supply missing approval.
- **Before handoff:** Match each agreed outcome to evidence for the current result. Keep unverified outcomes open even after unanimous approval.
  Run or assign the missing check within the agreed scope and permissions. If blocked, lead with what remains
  unverified and why, before any approval or completed work. Report completed work separately.
- **Match check depth to the decision:** For directional comparisons or readability reviews, evaluate diffs,
  key invariants, and confidence limits without escalating into custom harnesses or full test campaigns unless
  ordered.
- **Honest synthesis:** Lead with the result—on a rejection or blocker, state the verdict and exact losses
  before any preserved properties or strengths. Preserve decision-changing caveats verbatim (env/parameter
  differences, lost permanent tests, cumulative vs. incremental diff scope). When a later decision materially
  diverges from a reviewer's or subagent's recommendation, retain that role, proposed alternative, and
  verification limits alongside the superseding decision (omit when the recommendation was adopted).
- **Open work:** If the thread or shipping goal remains open, end with one concrete `Next:` proposal,
  including after a read-only rejection. For a blocked check, name what will unblock it and what to verify then.
