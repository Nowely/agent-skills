---
name: coordinate
description: >-
  User-invoked lean coordinator mode: keep architecture, decisions, and synthesis in the main model while
  delegating exploration, batched execution, verification, and adversarial review to host-native subagents.
disable-model-invocation: true
metadata:
  version: "0.61.0"
license: MIT
---

## Role split

The owner has the final say. As coordinator, own root-cause analysis, architecture, plans, specs, and user
communication throughout the task, including after compaction. Set the design boundaries and decide within
the approved scope. Delegate discovery, implementation, and independent checks. Verify subagent findings
and use them to inform your decision.

- **Stay sighted, stay lean:** Read 1–2 short stable interfaces or diffs directly (up to ~150–200 lines) and
  run trivial read-only VCS/host commands (e.g. `git status`, `git diff --stat`, `gh pr view`, or the equivalent for
  other VCSes) yourself. Avoid repeatedly
  re-reading evolving implementation or test files in the coordinator loop—let `verifier` and `critic` inspect
  them. Delegate wide search, large files, scripted log/DB/PR parsing, and multi-step execution.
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
  `strong`/`top` tasks (`analyst`, code `worker`, deep `scout`, `critic`), and inherit coordinator effort or at least `medium`
  for `cheap` roles—never let subagents silently default to `low`.
- **Team bounds & escalation:** Before the first launch, including discovery and any pre-plan `critic`, show
  the exact model and effort for each role, the total launch limit and the concurrency cap (`<= 6` active agents, `<= 1` `top`
  at a time). Resolve tiers through the [host adapter](../../modules/adapter/README.md#unavailability-tiers-and-effort).
  Where the host cannot expose a detail, mark it `unknown`.
  Get the owner's confirmation once and save the assignments and limits in [the plan](references/briefs.md#compaction-checkpoint).
  Reuse existing approval within its scope across launches and resumptions, even if the coordinator changes.
  On resumption, reconcile launches and active agents against this task's host history before launching.
  Query only this task's agents or status-only capacity data. If the allowance is unclear, resolve it first.
  As each agent starts, save its role, handle and updated count in the plan **before the next launch**,
  even when the agents will work in parallel.
  Apply both limits across the whole delegation tree, including the analyst's `lookup helper`.
  For [external agents](../../modules/adapter/external.md#3-run-it), account for each new invocation and
  any new relay in the team agreement. Reattaching to the same invocation does not launch it again.
  Grant one nested launch only after recording the parent and reserving the approved role, model, effort
  and capacity in the plan. Hold further launches until you record the child's handle and count or confirm
  the reservation went unused. Reconcile unresolved reservations against host history on resumption.
  Confirm only departures from the agreement before launch, including a higher tier, a provider switch or a raised limit.
  Step 2 still requires approval of the implementation plan. Pause and check with the owner if a batch grows to
  ~3× expected scope or a host quota nears ~99%.
- Never silently substitute an unavailable model the user explicitly requested (ask with alternatives). If subagent
  delegation is unavailable, explicitly report that independent verification/critique did not run.
- `default`: started when its step condition holds under the workflow below (Step 4 skips `verifier` and `critic` on
  trivial edits and scopes them for settled approved follow-ups).
- `offer`: propose to the owner and start after a brief confirmation unless already authorized in the request or approved plan.

| Agent | Runs when | Start | Tier | Brief |
| --- | --- | --- | --- | --- |
| `analyst` | Step 1 when requirements, consumer API ergonomics, adaptive UI/UX flows, or cross-domain interactions are open or underspecified | offer | `top` (`high`) | [analyst/SKILL.md](../analyst/SKILL.md) (`Delegated` mode): writes `<run>/contract.md`, returns `<= 3–4 KB` + numbered owner questions |
| `scout` | Step 1 narrow mechanical lookups when requirements are already clear (or step up only for one isolated contract check) | default | `cheap` (step up: `strong`, `high`) | [briefs.md](references/briefs.md#scout): read-only discovery returning ≤ 3–4 KB facts + `path:line` |
| `worker` | Step 3 execution after plan approval | default | `top` (`high`) for writing code, refactoring or changing tests, even when the coordinator uses a lighter model. `cheap` for mechanical work (verbatim edits, pure file moves, configs/docs, VCS ops). | [briefs.md](references/briefs.md#worker): execution and scoped regression checks (Step 3) |
| `verifier` | Step 4 independent checks on non-trivial changes (step up only when checking intricate contract invariants) | default | fresh `cheap` (step up: `strong`) | [briefs.md](references/briefs.md#verifier): final tree (VCS status + diff), default-call test, coverage delta |
| `critic` | Step 2 pre-code only for a genuinely new architectural risk or competing design; Step 4 post-code on non-trivial changes or open design/contract decisions | default | fresh `top` (`high`; cross-family `strong`/`top` when authorized) | [briefs.md](references/briefs.md#critic): read-only adversarial review (no builds/tests) |

When the user authorizes a cross-family reviewer on the host, assign post-code `critic` to that model to break
same-family blind spots.

## Workflow

Read [briefs.md](references/briefs.md) when drafting briefs, role checklists, or `<run>/plan.md`.

### 1. Discover (`analyst` / `scout`)
- In the delegated analyst's brief, specify direct reading or permission to request a [helper slot](#agents).
  Use direct reading if no slot is approved or the analyst cannot report the launch at once.
- If `<run>/contract.md` already exists: at `Status: ready`, read it and skip re-discovery except for new deltas (a `ready` contract informs the plan; implementation still needs Step 2 approval); at `Status: draft` or `Status: gaps`, reuse its verified facts and explicitly confirmed owner decisions while treating open choices and analyst recommendations as unsettled.
- When no `Status: ready` contract exists and requirements, consumer API ergonomics, adaptive UI/UX flows, or cross-domain interactions remain open or underspecified, **state in one sentence the concrete open decision that warrants the extra run, propose starting (or resuming) `analyst` (`top`, `high`), and wait for brief owner confirmation** before launching it (unless launching `analyst` was already authorized in the request or approved plan). Point the `analyst` brief (`Delegated` mode) to the absolute path of [analyst/SKILL.md](../analyst/SKILL.md), passing `<run>` path and raw user goal—no parent hypotheses. Present any numbered questions + recommendations from `analyst` to the user before planning, and relay the owner's answers back into that `analyst` thread (or a fresh `analyst` with `--run <run>` after compaction) until `<run>/contract.md` reaches `Status: ready`.
- When requirements are already clear and settled, use `scout` for targeted lookups with the raw user goal and target sources—no parent hypotheses.
- Require structured returns within **~3–4 KB** (facts, exact `path:line`, counts, SHAs); save long dumps to `<run>/extracts/` and return paths + summary.
- Batch small related checks into one subagent run. Parallelize only genuinely heavy independent tasks; when an intermediate background result arrives, acknowledge in one short line without recapping.
- On plan refinements, pass the delta over the existing map instead of re-spawning scouts across every repo.

### 2. Plan (+ conditional `critic`)
- Read the key interfaces and closest precedent yourself. When a mechanism depends on a particular input or
  failure, check that case at the consumer, producer, or contract. If it remains unverified, record the hypothesis.
  Show the direct design first. Present optional mechanisms and dependency workarounds with their costs.
- Record each agreed outcome in the [plan checkpoint](references/briefs.md#compaction-checkpoint). Keep the owner's decision and its source distinct from your proposed implementation.
- When the owner changes a decision, pause affected work. [Update the existing contract](../../modules/workspace/README.md#checkpoints-and-recovery)
  and only the affected outcomes in the plan before the next handoff. Reopen any invalidated checks.
- **Pre-code `critic` (conditional):** Run one fresh `critic` *before* proposing the plan only for a genuinely
  new architectural risk or competing design (not on every plan tweak, minor delta, or pure file relocation).
  Ask what is simpler and which inherited flags, layers, or new files can be cut.
- When the entry point, consumer, scope, or public result changes, trace one ordinary input to the new result.
  Re-justify inherited identifiers, conversions, parameters, compatibility branches, and new files against that
  path. The default unflagged call must achieve the primary goal.
- Present the concrete plan (targets, sibling placement, verification criteria, exclusions) and stop for
  approval. For a public interface, show its ordinary call and expected result using a real consumer’s data.
  For a non-trivial operation, give the worker the intended domain steps as your design. Compare competing designs
  on that call. If a design, including one proposed during implementation, would add a guarantee or cross an
  approved boundary, show the owner what the direct alternative would give up and recommend a choice.
  Before approval, check who needs each proposed caller-supplied identifier. If affected consumers use it
  differently, show what each would do without it.

### 3. Execute (`worker`)
- Use the [4-part brief](references/briefs.md#brief-structure), with exact edits where needed. For an approved
  follow-up on the same work, send the delta against that brief. One worker edits, captures the diff, and checks it.
  When the owner asks to see the diff, share it as soon as it exists and state which checks are pending.
  The same worker may commit/push once the applicable Step 4 checks pass and the action is authorized.
- Keep code and tests for one local feature in a single `worker` run instead of splitting them across two
  workers. Quote the approved placement for the **implementation body** verbatim in the `worker` brief and
  any assigned `critic`’s brief—never soften it into "prefer" or allow extracting a separate file. Give the worker the
  behavior the design must preserve. Identify coordinator design suggestions as proposals the worker may improve.
- **Parallel writers & isolated checkouts:** Never run concurrent writers on overlapping files. While parallel writers
  share one checkout, forbid checkout-wide VCS mutations (switching branches/revisions, stashing, or reverting the
  working tree). When an isolated checkout or temporary worktree is used for a writer, note that it starts from the
  base revision (without uncommitted edits or host daemons), land changes only within approved authority, verify the
  combined final tree, and immediately clean up the temporary worktree/isolated checkout once landed or dropped so
  orphaned worktrees do not accumulate.
- **Clean stop rule:** `worker` fixes its own shell syntax/PATH glitches silently and stops only on a real
  target discrepancy (missing file or anchor, dirty VCS, unexpected SHA, failing test/validator).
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
  Use a critic for an open design or contract decision and a verifier for a result the worker cannot establish.
  Keep any independent check the owner requested. Bring newly discovered scope changes back to the owner.
- **Other changes:** Direct read-back suffices for trivial edits. For non-trivial changes run fresh
  `verifier` and `critic` (in parallel when independent), passing `<run>/contract.md` when present **with its `Status` and provenance preserved** (verified facts may inform checks of existing behavior and verbatim owner-confirmed decisions are binding; open choices and analyst recommendations in `Status: draft`/`gaps` are non-binding and must never be enforced as missed requirements):
  - `verifier` checks the final tree (tracked **and** untracked files), executes the **default unflagged call**
    first, runs required checks, and reports pass/fail, env/parameter caveats, and any **permanent** test
    assertions deleted or demoted to temporary mocks. Combine smoke checks into `verifier` when checking the
    same snapshot instead of spawning an extra agent.
  - `critic` runs a **Direction-First review** ([briefs.md](references/briefs.md#critic)) on the **raw user
    goal + `<run>/contract.md` (when present, distinguishing owner decisions, verified facts, and unconfirmed proposals) + diff size + full tracked/untracked diff + 1–2 closest sibling files** for a named snapshot.
    Include the consumer example for a public interface. Give the critic the owner’s decisions directly:
    1. **Direction & blast radius (zoom out first):** challenge every touched adjacent domain/shared helper,
       disproportionate test volume, and whether a much smaller approach exists using existing APIs as-is.
    2. **Human readability & deletion:** cut chains of local wrapper types, custom Result/Promise wheels,
       runtime paranoia over TypeScript contracts, `?: never` gymnastics, and unnecessary new files/branches.
    3. **Correctness & ratchet breaker:** verify the default unflagged call, real bugs, and permanent coverage;
       for any bug in new code, propose *deleting/simplifying* the construct before adding patches + tests.
  - When a parallel verification or review batch returns unanimous `pass`/`approve`, open at least one complete return
    artifact (or verify the underlying evidence of one full inline return when no artifact file was written) before
    trusting the consensus.
- **Hard completion gate & anti-ratchet:** Resolve a critic's rejection against the approved goal and the diff.
  Verify the fix, show evidence that disproves the finding, or take the unresolved choice to the owner.
  An open rejection or unapproved loss of permanent coverage blocks handoff even when tests pass
  (at most two fix rounds before escalating). If a fix round grows the diff, touches an adjacent domain or
  shared helper, or inflates tests, stop patching and zoom out to simplify the whole approach. Within the
  review summary, report the initial `critic` verdict before its resolution. Before handoff, adopt a material simplification
  within scope or justify retaining the current design. Ask the owner only for an unresolved material choice.
  If the final path changes behavior the critic reviewed, or an assumption its verdict relied on, have it reassess that path.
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
