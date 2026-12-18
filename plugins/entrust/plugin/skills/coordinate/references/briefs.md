# Briefs, checklists, and checkpoint

[`architect`](#architect) · [`verifier`](#verifier) · [`critic`](#critic) · [Team accounting](#team-accounting) · [Compaction checkpoint](#compaction-checkpoint)

## Brief structure

Write non-trivial briefs to `<run>/brief-<role>-<n>.md` and send a short launch prompt pointing to that file.
Except for the independent critic’s first pass below, separate each implementation or review brief into four labeled blocks—never blend coordinator speculation
into the user's request block:

1. **Goal & verbatim decisions** — the actual user problem and source-attributed decisions (naming the target
   object each quote governs; omit relay boilerplate). For a short approval, cite the proposal and its author.
   Deliver a material owner correction in their words to every affected role, including any active
   architect. Pause affected active agents. If an external worker cannot receive a correction directly,
   [stop it and verify it stopped](../../../modules/adapter/external.md#7-stop-an-agent). A relay acknowledgement
   alone proves neither delivery nor termination. Update the contract and plan before the next handoff.
   Update reachable agents directly. Stop and replace workers on a plan change per [Step 3](../SKILL.md#3-execute-worker).
   Check partial changes before the next authorized [continuation](../../../modules/adapter/external.md#6-continue-an-agent) or replacement.
   Include the correction in that invocation and all subsequent affected briefs.
   Identify what it replaces, preserve its scope and put the observable result in Verification & return.
   When passing on a restriction, name its source, who it binds and which action it limits. Apply it only to those roles and actions.
2. **Contract & placement** — use two fields:
   - **Required:** Cite the decision or contract for each obligation. For a method constraint,
     name the approved outcome that fails without it or the explicit instruction fixing it;
     put unconfirmed assumptions in **Check-only hypotheses**.
     When input or scope changes, recheck which cases the cited contract or owner decision covers. Keep
     the agreed outcome or call budget Required for those cases and raise any conflict. If covering an
     additional case needs a new mechanism, keep that extension outside the worker's authority
     until approved. Show both outcomes on an input the caller can produce or mark the
     benefit hypothetical. Record any unresolved priority under **Open**.
     Include the consumer,
     **default unflagged call** and expected call/perf budget, exact target files and approved placement
     (never downgrade it to an optional new file), verbatim edits where applicable, and explicit exclusions
     (including dropped legacy options after a pivot). For a public interface, reference the approved
     plan’s consumer example, including its expected observable result.
   - **Proposed:** Give the worker optional methods separately. The worker may replace them
     while preserving the agreed outcome and explicitly approved placement.
3. **Check-only hypotheses** — open risks or questions explicitly tagged *observe and report only*: never put
   implementation instructions in this block, and never implement defensive fallbacks, retries, or isolation
   paths without a separate approved change.
4. **Verification & return** — required checks, paths under `<run>/` for temporary outputs and artifacts
   (versioned per attempt, e.g. `attempt-1.diff`), and the return budget below.
   Ask the worker and any assigned critic to read the public entry point top to bottom. Before first handoff,
   read it yourself and trace one ordinary input through its helpers. Can a reviewer name the domain steps and
   see where external calls happen? If that takes tracing loops, promise states, or how rows match inputs,
   identify the mixed responsibilities and ask the worker for a clearer separation. Justify intermediate
   representations by the operations that need them.
   Trace each check to a sourced outcome and its trigger. Withdraw checks based solely on a
   superseded instruction. Preserve independently required checks.
   After a correction, check the result against the owner's concern. Explain any work that moved or remains.

## Return contract

Require every subagent to wait for all shell commands to complete and return **≤ 3–4 KB** in plain Markdown:

- **Status:** `done` | `partial` | `blocked` (never mark an early-stopped run without a full check `done`; an unexecuted decisive check is `unknown`, not refutation).
- **Result:** 1-sentence conclusion + concise factual bullets with exact `path:line`, SHAs, and counts.
- **Checks / Delta:** commands run with exit codes, env/parameter differences from the target scenario, and
  any permanent assertions removed or demoted.
- **Artifacts:** paths to saved full outputs/diffs under `<run>/` (filter/aggregate large logs before
  printing).
- **Open:** unverified gaps, risks, or blockers.

## Role checklists

### `scout`
- Inputs: raw goal, paths/sources, exact questions—no coordinator hypotheses.
- Output: verified facts, `path:line` citations, sibling conventions, and saved raw extracts under `<run>/`.
  For a public API, trace a real caller from input to its use of the result. Include a contrasting caller or
  failure only when it changes a design decision.

### `worker`
- Follow [Step 3](../SKILL.md#3-execute-worker) for the brief, diff, checks, and authorized commit/push.
- Prefer `read`/`edit` over brittle regex/sed scripts. Fix routine execution errors yourself.
  Pause on target discrepancies or failed checks. Challenge an unsupported constraint with
  evidence and a better option before a workaround.
- When sharing a checkout with parallel writers, never run checkout-wide VCS mutations (branch/revision switch,
  stash, revert); if assigned an isolated checkout/worktree, report its path and leave landing and temporary
  worktree cleanup to the coordinator.
- Save `attempt-<n>.diff` (including new untracked files) and report both incremental and cumulative diff
  scope.

### `architect`
Work from the original goal, owner decisions, sourced facts and the pre-change baseline in a
fresh context without proposed methods. Independently trace the cause and find the simplest
coherent design under confirmed obligations. Check the costliest assumption against a real
caller. If a local change wins, say why. Return the trade-off and what could reverse your
choice in `<run>/architect.md`. Read only. No builds, code changes or mandatory debate.

### `verifier`
- Inputs: raw user goal, `<run>/contract.md` when present (preserving `Status` and provenance: verified facts may inform checks of existing behavior and verbatim owner-confirmed decisions are binding; never enforce open choices or analyst recommendations from a `draft`/`gaps` contract as required), final tree path, required checks—no worker commentary.
- Check each outcome against its source. If a check can pass despite a violation, test the
  missing case within scope or mark it `unknown`. For a suspect condition or dependency, use
  a probe below to isolate its effect for the caller. If only a temporary check catches a
  regression, report the gap and the smallest permanent check that would catch it.
- Run the applicable checks scoped in the brief (mark non-applicable items `N/A` with reason; never expand
  past the agreed check depth):
  1. Inventory of **tracked and untracked** changes (VCS status and diff against base, e.g. `git status --short` + `git diff`, or the equivalent for other VCSes).
  2. For executable changes, the **default unflagged call** first, asserting behavior and key invariants/counts.
  3. Required test/typecheck/lint/read-back suite (pass the resolved `modules/workspace/capture-check.mjs` path and `--ledger <run>/ledgers/<id>.jsonl` per [workspace](../../../modules/workspace/README.md#capturing-command-checks) so verbose output lands in `<run>/checks/`).
  4. Test-coverage delta: explicitly list any permanent test or assertion deleted, trimmed, or replaced with a
     temporary mock.
  5. **Failure probes (executable changes):** Write and run `1–2` temporary probes derived from the contract's failure semantics and the riskiest changed branch (partial or combined failures, boundaries, state transitions). Take each expected result from the contract or an owner decision. If the source is silent, report the observed behaviour as `unknown` with the question for the owner instead of failing it. Run probes in temporary tests or an isolated copy, clean up, and report inputs, commands, and observed outputs. A probe that contradicts its source blocks `pass`.
  6. **Coverage check when tests are removed, moved, merged, or replaced by cheaper tests:** In an isolated copy, inject `1–2` faults into the behaviour the original tests covered and run both the original and the new suite. Include neighbouring checks that actually run together. A fault the original combined suite detects and the revised suite misses blocks `pass` unless the owner approved that loss. Clean up the copy before returning.

### `critic`
- Start fresh with the goal, the current **Decisions** and **Outcomes** from `<run>/plan.md`,
  confirmed exclusions and sourced caller observations. Keep observations separate from
  obligations. Supply the public entry point, consumer example, 1–2 closest siblings and full
  tracked/untracked diff with size. Phrase each outcome as observable caller behaviour—never
  an internal mechanism—with its input, expected result and timing. Record design advice
  separately at the source. Send the
  entries verbatim. Withhold proposals,
  the full plan and contract, author rationale and `architect.md` from the brief, history and
  attachments until the critic records a verdict. Read only. No builds or tests. Return
  `partial` for conflicting or missing required inputs, naming what is missing. Otherwise
  return `approve`, `simplify` or `reject`.
  - **Step 1 — Direction & Human Review (zoomed out):**
    1. **Architecture and blast radius:** First trace the agreed scenario through the actual change.
       Which unit owns each rule? What breaks if a mechanism is removed? Where would the next change land?
       Which counterexample would invalidate the approved design? Reopen that decision if the evidence warrants it.
       Identify which supported caller, contract or owner decision requires
       each added mechanism, layer, ownership split or exception. Accept justified differences.
       Report unsupported complexity as `simplify`. Justify each shared helper or out-of-domain edit
       against a local fix. If code or tests seem disproportionate, flag the biggest concern before `approve`.
       State a safe cut or the specific behaviour or test coverage that requires keeping it.
    2. **Human readability & deletion:** Would a senior engineer recoil at chains of local wrapper types,
       custom Result wrappers over native JS/TS primitives (`Promise.allSettled`), runtime guards duplicating
       TypeScript contracts, `?: never` gymnastics, parallel index arrays, closures hoisted after `return`,
       or dummy adapter calls? Does every new file, parameter, or wrapper beat extending the closest sibling
       or a direct re-export/alias? Tie the verdict to an observable result from the reviewed path.
       When the goal is to reduce repeated work, trace the ordinary consumer call and identify what runs
       once per batch, per group, and per item, including preparation before the network call.
       When there is a material simpler option, name it and the behavior it preserves or loses.
  - **Step 2 — Correctness & Ratchet Breaker (line-level):**
    3. **Default call & real bugs:** Does the simplest unflagged call achieve the primary goal directly? Check
       reused helpers on actual input variants, real runtime/type hazards, unapproved hypothesis workarounds,
       and lost permanent test coverage.
       Before requesting a fix that changes a caller-visible result, give the input, the expected result
       and the owner decision or contract that establishes it. If the plan chose among plausible outcomes
       and the source leaves that choice open, bring the example to the owner before changing code or tests.
    4. **Break the complexity ratchet:** For every bug found in new code, recommend *deleting or simplifying*
       the construct that caused it before proposing an additive patch and more tests.

## Team accounting

- Reuse existing team approval within its scope across launches, stages and resumptions, even if the coordinator changes.
- Record each direct agent's role and handle in `<run>/plan.md` before the next launch, even in parallel.
  Move finished agents from **Active** to **History** to free their slots and retain launch history for reporting.
  Only an explicit total budget is cumulative. Update its usage before the next launch.
- Nested delegation follows the invoked skill's own limits. Pass explicit owner-wide limits to delegates
  and count their usage against each limit. If capacity is unclear, they read directly.
- On resumption, reconcile **Active**, **History** and any explicit budget usage with this task's host history.
  Query only this task's agents or status-only capacity data. Resolve any unclear allowance before launching.
- For [external agents](../../../modules/adapter/external.md#3-run-it), account for each new invocation and any new relay. Reattaching to the same invocation does not launch it again.

## Compaction checkpoint

Keep one short current snapshot in `<run>/plan.md`. Replace affected entries at stage boundaries and before
switching tasks. Keep prior attempts in separate artifacts. On resumption, recover the [workspace](../../../modules/workspace/README.md#checkpoints-and-recovery),
reconcile the [team](../SKILL.md#agents) and check open outcomes against the latest owner decisions.
Carry unaffected work forward. Reopen a check if a later change invalidated its evidence.

```markdown
# Plan — <task>
- **Goal:** <1 sentence>
- **Decisions:** <confirmed choices, exclusions and obligations with sources, including approved placement>
- **Team:** <approved model and effort per direct role, explicit owner limits with scope and usage, if any>
- **Active:** <role and handle per running direct agent, or none>
- **History:** <role and handle per completed direct launch, or none>
- **Outcomes:** <per decision, input and trigger → observable caller result and timing (no internal mechanism) → check → evidence and status>
- **Stage:** discover | plan | execute | verify | done
- **Artifacts:** <paths to attempt-N.diff, verifier/critic returns, dumps>
- **Open:** <owner-facing questions with both effects on one diverging input and a recommendation, then separate unresolved checks>
```
