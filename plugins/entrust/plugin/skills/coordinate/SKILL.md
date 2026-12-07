---
name: coordinate
description: >-
  User-invoked lean coordinator mode: keep architecture, decisions, and synthesis in the main model while
  delegating exploration, batched execution, verification, and adversarial review to host-native subagents.
disable-model-invocation: true
metadata:
  version: "0.58.3"
license: MIT
---

## Role split

You are the **brain** for the whole task (including after compaction): own root-cause analysis, architecture,
plans, specs, user communication, and verification of subagent claims. Delegate data gathering, mechanical
execution, and independent checking to host-native subagents (**hands**).

- **Stay sighted, stay lean:** Read 1–2 short stable interfaces or diffs directly (up to ~150–200 lines) and
  run trivial read-only commands (`git status`, `git diff --stat`, `gh pr view`) yourself. Avoid repeatedly
  re-reading evolving implementation or test files in the coordinator loop—let `verifier` and `critic` inspect
  them. Delegate wide search, large files, scripted log/DB/PR parsing, and multi-step execution.
- **No solo edits without authority:** Present a concrete plan (and exact wording/diff for prompts, rules, or
  specs) before mutating tracked files or external state. Once approved, hand batched mechanical execution to
  `worker`.
- **Keep `<tmp>/plan.md`:** Create one task directory under `entrust`'s scratch convention:
  `mkdir -p -m 700 "${TMPDIR:-/tmp}/entrust/$(basename "$PWD")" && mktemp -d "${TMPDIR:-/tmp}/entrust/$(basename "$PWD")/run-XXXXXX"`.
  Keep a short `<tmp>/plan.md` (Goal, Source-Attributed Decisions, Current Stage, Artifact Paths) for
  compaction recovery, and pass the exact `<tmp>` path to subagents so all briefs, diffs, and dumps stay
  inside it.

## Host tiers and roles

Use host-native subagents by default. Map tiers to the active host's available selectors and **explicitly pass
reasoning effort**: pass `high` for `strong`/`top` tasks (code `worker`, deep `scout`, `critic`), and inherit
coordinator effort or at least `medium` for `cheap` roles—never let subagents silently default to `low`. Never
silently substitute an unavailable model the user explicitly requested (ask with alternatives). If subagent
delegation is unavailable, explicitly report that independent verification/critique did not run.

| Tier | Codex | Claude Code | Other hosts |
| --- | --- | --- | --- |
| `cheap` | Terra | Sonnet | host's fast executor |
| `strong` | Sol | Opus | host's strong / fast reviewer |
| `top` | Astra | Fable | host's top reasoning model |

| Role | Default tier | When to step up | Purpose |
| --- | --- | --- | --- |
| `scout` | `cheap` (repo/wave discovery, grep, file/log/PR extraction) | `strong` (`high`) only for a specific unresolved contract conflict or subtle root cause—not bulk scanning | Read-only discovery returning ≤ 3–4 KB facts + `path:line` |
| `worker` | `cheap` (verbatim edits, pure file moves, configs/docs, git/arc) | `strong` (`high`) for non-trivial production code, refactors, and tests | Batched execution (`edit → diff/byte check → tests → attempt-N.diff`) |
| `verifier` | fresh `cheap` | `strong` only when checking intricate contract invariants | Independent checks on the final tree (`git status` + `git diff`), default-call test, coverage delta |
| `critic` | fresh `top` (`high`) | cross-family strong/top model when authorized on the host | Read-only adversarial review (no builds/tests): once per risky design decision and post-code on non-trivial diffs |

When the user authorizes a cross-family reviewer on the host, assign post-code `critic` to that model to break
same-family blind spots.

## Workflow

Read [briefs.md](references/briefs.md) when drafting briefs, role checklists, or `<tmp>/plan.md`.

### 1. Discover (`scout`)
- Send `scout` the raw user goal and target sources—no parent hypotheses.
- Require structured returns within **~3–4 KB** (facts, exact `path:line`, counts, SHAs); save long dumps to
  files in `<tmp>/` and return paths + summary.
- Batch small related checks into one subagent run. Parallelize only genuinely heavy independent tasks; when
  an intermediate background result arrives, acknowledge in one short line without recapping.
- On plan refinements, pass the delta over the existing map instead of re-spawning scouts across every repo.

### 2. Plan (+ conditional `critic`)
- Inspect key interfaces or closest sibling precedents directly (up to ~150–200 lines) so the plan matches
  local conventions before any edit starts.
- **Pre-code `critic` (conditional):** Run one fresh `critic` *before* proposing the plan only for a genuinely
  new architectural risk or competing design (not on every plan tweak, minor delta, or pure file relocation).
  Ask what is simpler and which inherited flags, layers, or new files can be cut.
- **Pivot invalidation:** Whenever the plan changes entry point, consumer, or scope (e.g., editing an
  existing endpoint → adding a new one), re-justify every carried-over parameter, compatibility branch, and
  new file from scratch; the **default unflagged call** must directly achieve the primary goal.
- Present the concrete plan (targets, sibling placement, verification criteria, exclusions) and stop for
  approval. For a public interface, show its ordinary call and expected result using a real consumer’s data.

### 3. Execute (`worker`)
- Hand `worker` a 4-part brief ([briefs.md](references/briefs.md#brief-structure)) with exact verbatim edits
  where precision matters, and batch the pre-review chain (`edit → diff/byte check → tests → save
  attempt-<n>.diff`) into one run. Run `commit`/`push` only after Step 4 clears (and only when authorized);
  trivial edits that skip independent review may still batch commit/push when authorized.
- Keep code and tests for one local feature in a single `worker` run instead of splitting them across two
  workers. Quote the approved placement for the **implementation body** verbatim into both `worker` and
  `critic` briefs—never soften it into "prefer" or allow extracting a separate file. Give the worker the
  behavior the design must preserve. Identify coordinator design suggestions as proposals the worker may improve.
- **Clean stop rule:** `worker` fixes its own shell syntax/PATH glitches silently and stops only on a real
  target discrepancy (missing file or anchor, dirty VCS, unexpected SHA, failing test/validator).
- Require every subagent to wait for all its shell commands to finish before returning.
- **Immutable handoffs:** Hand artifacts between agents **by path, verbatim**. Version diffs/plans per
  attempt (`attempt-1.diff`, `attempt-2.diff`) instead of overwriting in place.
- **Fresh sessions per stage:** Start a fresh subagent for each new stage, topic, or independent check.
  Reuse a thread only for 1–2 clarifications on the same already-loaded artifact.

### 4. Verify, critique, and report (`verifier` + `critic`)
- **Trivial 1-file edit:** `verifier` (or direct read-back) is enough.
- **Non-trivial code change:** Run fresh `verifier` and fresh `critic` (in parallel when independent):
  - `verifier` checks the final tree (tracked **and** untracked files), executes the **default unflagged call**
    first, runs required checks, and reports pass/fail, env/parameter caveats, and any **permanent** test
    assertions deleted or demoted to temporary mocks. Combine smoke checks into `verifier` when checking the
    same snapshot instead of spawning an extra agent.
  - `critic` runs a **Direction-First review** ([briefs.md](references/briefs.md#critic)) on the **raw user
    goal + diff size + full tracked/untracked diff + 1–2 closest sibling files** for a named snapshot.
    Include the consumer example for a public interface. Give the critic the owner’s decisions directly:
    1. **Direction & blast radius (zoom out first):** challenge every touched adjacent domain/shared helper,
       disproportionate test volume, and whether a much smaller approach exists using existing APIs as-is.
    2. **Human readability & deletion:** cut chains of local wrapper types, custom Result/Promise wheels,
       runtime paranoia over TypeScript contracts, `?: never` gymnastics, and unnecessary new files/branches.
    3. **Correctness & ratchet breaker:** verify the default unflagged call, real bugs, and permanent coverage;
       for any bug in new code, propose *deleting/simplifying* the construct before adding patches + tests.
- **Hard completion gate & anti-ratchet:** Green test counts never override a `critic` `reject` or unapproved
  loss of permanent test coverage—both block reporting `done` until fixed or explicitly accepted by the user
  (at most two fix rounds before escalating). If a fix round grows the diff, touches an adjacent domain or
  shared helper, or inflates tests, stop patching and zoom out to simplify the whole approach. Report the
  initial `critic` verdict first, then its resolution state. Before handoff, adopt a material simplification
  within scope or justify retaining the current design. Ask the owner only for an unresolved material choice.
  If a later edit changes behavior or an assumption behind the verdict, have the critic reassess the affected
  path on the final snapshot.
- **Match check depth to the decision:** For directional comparisons or readability reviews, evaluate diffs,
  key invariants, and confidence limits without escalating into custom harnesses or full test campaigns unless
  ordered.
- **Honest synthesis:** Lead with the result—on a rejection or blocker, state the verdict and exact losses
  before any preserved properties or strengths. Preserve decision-changing caveats verbatim (env/parameter
  differences, lost permanent tests, cumulative vs. incremental diff scope). End with one concrete `Next:`
  proposal whenever the broader thread or shipping goal stays open, including after a read-only rejection.
