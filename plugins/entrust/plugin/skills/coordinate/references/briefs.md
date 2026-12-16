# Briefs, checklists, and checkpoint

[`target`](#target) · [`verifier`](#verifier) · [`critic`](#critic) · [Team accounting](#team-accounting) · [Compaction checkpoint](#compaction-checkpoint)

## Brief structure

Write non-trivial briefs to `<run>/brief-<role>-<n>.md` and send a short launch prompt pointing to that file.
Separate every implementation or review brief into four labeled blocks—never blend coordinator speculation
into the user's request block:

1. **Goal & verbatim decisions** — the actual user problem and source-attributed decisions (naming the target
   object each quote governs; omit relay boilerplate). For a short approval, cite the proposal and its author.
   Deliver a material owner correction in their words to every affected role, including the worker, verifier
   and critic. Pause affected active agents. If an external worker cannot receive a correction directly,
   [stop it and verify it stopped](../../../modules/adapter/external.md#7-stop-an-agent). A relay acknowledgement
   alone proves neither delivery nor termination. Update the contract and plan before the next handoff.
   Update reachable agents directly. Stop and replace workers on a plan change per [Step 3](../SKILL.md#3-execute-worker).
   Check partial changes before the next authorized [continuation](../../../modules/adapter/external.md#6-continue-an-agent) or replacement.
   Include the correction in that invocation and all subsequent affected briefs.
   Identify what it replaces, preserve its scope and put the observable result in Verification & return.
   When passing on a restriction, name its source, who it binds and which action it limits. Apply it only to those roles and actions.
2. **Contract & placement** — use two fields:
   - **Required:** Cite the owner decision or contract source for each requirement.
     When input or scope changes, recheck which cases the cited contract or owner decision covers. Keep
     the agreed outcome or call budget Required for those cases and raise any conflict. If covering an
     additional case needs a new mechanism, keep the direct design for that case and keep the extension
     outside the worker’s authority until the owner chooses it. Before implementation, show the owner both
     outcomes on an input the affected caller can produce, or state that the benefit is hypothetical.
     Include the consumer,
     **default unflagged call** and expected call/perf budget, exact target files and approved placement
     (never downgrade it to an optional new file), verbatim edits where applicable, and explicit exclusions
     (including dropped legacy options after a pivot). For a public interface, reference the approved
     plan’s consumer example, including its expected observable result.
   - **Proposed:** Name the coordinator’s implementation choices. The worker may replace them while
     preserving the required behavior.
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
   Before sending the brief, trace each assigned outcome from its source to a check written as
   **condition → action → expected observable result**. Preserve when the result must hold.
   When revising a brief, replace the superseded instruction. Compare the outgoing brief with the approved
   scope and the previous checks for lost outcomes or newly assigned work.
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
- Rules: prefer `read`/`edit` over brittle regex/sed scripts; fix own shell/PATH mistakes silently; stop and
  report only on real target discrepancies (missing file/anchor, dirty VCS, unexpected SHA, failing test).
- When sharing a checkout with parallel writers, never run checkout-wide VCS mutations (branch/revision switch,
  stash, revert); if assigned an isolated checkout/worktree, report its path and leave landing and temporary
  worktree cleanup to the coordinator.
- Save `attempt-<n>.diff` (including new untracked files) and report both incremental and cumulative diff
  scope.

### `target`
- Inputs: raw user goal, verbatim owner decisions (`<run>/contract.md` when present, preserving `Status` and provenance), project instructions, and the **pre-change base codebase only**—never the worker's diff, coordinator implementation proposals, or worker commentary.
- Read the base from an isolated snapshot (a separate checkout or reads at the base revision), never from the worker's working tree.
- Strictly read-only on repository files; run no builds or tests.
- Sketch the cleanest solution to this task in `<= 2–3 KB`, written to `<run>/target.md` (return only the path):
  1. Natural owner units, what each owns and reuses from existing code or contracts (one owner per rule, boundaries hiding decisions, fewest concepts, no speculative generality).
  2. Minimal mechanisms required and what existing APIs or contracts already supply—plus what would actually break without any kept compatibility exception.
  3. Key invariants and failure modes the implementation must preserve.
  4. Requirements read from the task vs assumed.

### `verifier`
- Inputs: raw user goal, `<run>/contract.md` when present (preserving `Status` and provenance: verified facts may inform checks of existing behavior and verbatim owner-confirmed decisions are binding; never enforce open choices or analyst recommendations from a `draft`/`gaps` contract as required), final tree path, required checks—no worker commentary.
- Compare each check with the source decision. If it could pass while the required behaviour fails, identify the missed case. Check it within scope or return the gap as `unknown`.
- Run the applicable checks scoped in the brief (mark non-applicable items `N/A` with reason; never expand
  past the agreed check depth):
  1. Inventory of **tracked and untracked** changes (VCS status and diff against base, e.g. `git status --short` + `git diff`, or the equivalent for other VCSes).
  2. For executable changes, the **default unflagged call** first, asserting behavior and key invariants/counts.
  3. Required test/typecheck/lint/read-back suite (pass the resolved `modules/workspace/capture-check.mjs` path and `--ledger <run>/ledgers/<id>.jsonl` per [workspace](../../../modules/workspace/README.md#capturing-command-checks) so verbose output lands in `<run>/checks/`).
  4. Test-coverage delta: explicitly list any permanent test or assertion deleted, trimmed, or replaced with a
     temporary mock.
  5. **Failure probes (executable changes):** Write and run `1–2` temporary probes derived from the contract's failure semantics and the riskiest changed branch (partial or combined failures, boundaries, state transitions). Take each expected result from the contract or an owner decision. If the source is silent, report the observed behaviour as `unknown` with the question for the owner instead of failing it. Run probes in temporary tests or an isolated copy, clean up, and report inputs, commands, and observed outputs. A probe that contradicts its source blocks `pass`.
  6. **Coverage check when tests are removed, moved, merged, or replaced by cheaper tests:** In an isolated copy, inject `1–2` faults into the behaviour the original tests covered and run both the original and the new suite. A fault the original suite detects and the new suite misses blocks `pass` unless the owner approved that loss. Clean up the copy before returning.

### `critic`
- Inputs: the user’s goal and decisions from their words or a separate source, independent of the worker brief.
  Pre-code: proposed plan and 1–2 key interfaces.
  Post-code: a fixed full tracked/untracked diff, its size, 1–2 closest siblings, and `<run>/target.md` when produced in Step 3. For a public interface, include an actual or proposed call at the real consumer.
  Give the critic the coordinator's material design assumptions and their cited sources separately from owner decisions.
  Challenge those assumptions. Omit worker rationalizations. Read the supplied material only; run no builds or tests. If any required input
  is missing or truncated, return `partial` naming what was skipped—never `approve`. Otherwise review in
  **two steps—zoom out BEFORE reading line-by-line**—and state a verdict (`approve` | `simplify` | `reject`):
  - **Step 1 — Direction & Human Review (zoomed out):**
    1. **Diff budget, blast radius & independent alternative:** When `<run>/target.md` is provided, treat it as one independent alternative, not a specification. For each mechanism, layer, ownership split, or exception the diff adds beyond it, name the supported caller, contract, or owner decision that needs it. Report those without such a source as `simplify` findings; do not report a divergence that a cited need justifies. Why is every file outside the target domain or any shared helper touched?
       Can adjacent-domain/shared edits be reverted and solved locally? If the implementation or tests seem
       disproportionate to the task, identify the most significant such section before returning `approve`.
       State what can be removed while preserving behavior, or which specific behavior or test coverage
       requires keeping it.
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
- **Decisions:** <bullet per approved decision + source, linking to contract.md when present>
- **Team:** <approved model and effort per direct role, explicit owner limits with scope and usage, if any>
- **Active:** <role and handle per running direct agent, or none>
- **History:** <role and handle per completed direct launch, or none>
- **Outcomes:** <per outcome that can fail separately: decision → action and expected result → assigned check or blocker → evidence and status>
- **Stage:** discover | plan | execute | verify | done
- **Artifacts:** <paths to attempt-N.diff, target.md, verifier/critic returns, dumps>
- **Open:** <unresolved gaps and decisions needed from the owner>
```
