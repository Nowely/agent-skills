# Briefs, checklists, and checkpoint

[`architect`](#architect) · [Design comparison](#design-comparison) · [Owner decisions](#owner-decisions) · [Costly constraints](#costly-constraints) · [`verifier`](#verifier) · [`critic`](#critic) · [Team accounting](#team-accounting) · [Compaction checkpoint](#compaction-checkpoint)

## Brief structure

Write non-trivial briefs to `<run>/brief-<role>-<n>.md` and send a short launch prompt pointing to that file.
Separate every implementation or review brief into four labeled blocks—never blend coordinator speculation
into the user's request block:

1. **Goal & verbatim decisions** — the actual user problem and source-attributed decisions (naming the target
   object each quote governs; omit relay boilerplate). For a short approval, cite the proposal and its author.
   Deliver a material owner correction in their words to every affected role, including the architect,
   worker, verifier and critic. Pause affected active agents. If an external worker cannot receive a correction directly,
   [stop it and verify it stopped](../../../modules/adapter/external.md#7-stop-an-agent). A relay acknowledgement
   alone proves neither delivery nor termination. Update the contract and plan before the next handoff.
   Update reachable agents directly. Stop and replace workers on a plan change per [Step 3](../SKILL.md#3-execute-worker).
   Check partial changes before the next authorized [continuation](../../../modules/adapter/external.md#6-continue-an-agent) or replacement.
   Include the correction in that invocation and all subsequent affected briefs.
   Identify what it replaces, preserve its scope and put the observable result in Verification & return.
   When passing on a restriction, name its source, who it binds and which action it limits. Apply it only to those roles and actions.
2. **Contract & placement** — use two fields:
   - **Required:** Cite the owner decision or contract source for each requirement.
     For a dependency of a supported caller, cite the caller and what would break. An observed
     behaviour alone does not establish a requirement to preserve it.
     When input or scope changes, recheck which cases the cited contract or owner decision covers. Keep
     the agreed outcome or call budget Required for those cases and raise any conflict. If covering an
     additional case needs a new mechanism, keep the direct design for that case and keep the extension
     outside the worker’s authority until the owner chooses it. Before implementation, show the owner both
     outcomes on an input the affected caller can produce, or state that the benefit is hypothetical.
     Include the consumer,
     **default unflagged call** and expected call/perf budget (mark an unspecified budget unknown),
     exact target files and approved placement
     (never downgrade it to an optional new file), verbatim edits where applicable, and explicit exclusions
     (including dropped legacy options after a pivot). For a public interface, reference the approved
     plan’s consumer example, including its expected observable result.
   - **Proposed:** Name the coordinator’s implementation choices. The worker may replace them while
     preserving the required behavior. If a different method alone would trigger rework, cite the source
     requiring that method under **Required**. Approval of an outcome alone fixes neither the suggested
     method nor an example location. Honour every explicitly approved placement.
     Mark each precaution you inferred as a **coordinator assumption** here and under **Design**
     in `plan.md`. Name what it protects and what evidence would change it. If relaxing it could
     affect a supported caller, put the dependency under **Check-only hypotheses** and verify it
     before changing that behaviour. Investigation does not expand the worker’s authority.
     If confirmed, record the requirement and its source in the plan and under **Required** in
     subsequent briefs. A status update alone stays within the plan when the approved approach
     and edit boundaries still hold.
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
   Match checks to their purpose before dispatch.

   - **Acceptance:** For each assigned outcome, trace its source in Required to **condition → action →
     expected observable result**, including when it must hold. Check the reverse across the brief.
     For each result that would trigger rework, which sourced requirement would it violate on that input?
   - **Comparison:** If a precaution lacks that basis, replace the pass condition with **input → outcomes
     to compare → consequence to report**. Require evidence. Do not authorize a behaviour change.
   - **Revision:** Replace each superseded instruction in the plan and the next brief. In a delta, name
     the old criterion, its scope and what replaces it. Explicitly withdraw checks that relied on it alone,
     including those inherited by reference. Keep independently required checks. Compare the new brief
     with the approved scope and previous checks for lost outcomes or newly assigned work.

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

### `architect`

**Independent pass.** Use this brief instead of the implementation brief. Start without inherited discussion.
Give the raw goal, verbatim owner decisions, project instructions, verified facts with sources and open questions.
From `contract.md` pass only those parts with their status and provenance. Withhold recommendations, the
coordinator's draft, worker commentary and diff. Read the pre-change base from an isolated snapshot or at
the base revision, never from the worker's working tree. Change no repository files and run no builds or tests.

Separate open questions from the analyst's proposed answers. Share those answers only after both
designs are written. Preserve the owner's own options and constraints throughout.
If the inputs cannot be isolated, return `partial` and state what was exposed.

For each pass, put the [return contract](#return-contract) in the file. Reply only with its path
so the coordinator can finish the corresponding draft independently.

**Diagnosis only.** Write a short diagnosis in `<run>/extracts/architect-diagnosis.md`. State the
required outcome and what might prevent it. Trace the behaviour or constraint to its source. Separate
requirements from assumptions. Name an observation that would disprove your explanation or a check
for an unknown cause. Stop before proposing solutions.

**Design.** When the coordinator returns, compare the explanations in their questions with your
diagnosis before sketching. Check any material shared premise against the sources yourself.
If it fails, reframe the problem. Flag remaining disagreements in your concise sketch
(at most 3 KB) in `<run>/architect.md`.

- Start from the original goal. If an unconfirmed constraint adds complexity, compare the simplest
  design without it on one supported input, even if it would need approval. In the sketch show the
  user and action, what they would lose, what code disappears and which obligation would make that
  loss a defect. If the priority could change the choice and has no source, leave it open.
  Keep confirmed guarantees. Show distinct viable designs or explain what ruled the others out.
  Consider minimal change, reuse, a single natural owner or a different boundary. Renaming or rearranging a solution adds no alternative.
- For each, show the ordinary call or user action, what each unit owns and reuses, and when this option
  would win. Prefer the fewest concepts. What would actually break without each flag, layer, new file or
  compatibility exception? Cut mechanisms that serve no supported need. If support is unclear,
  leave the choice open and name the evidence needed to settle it.
- Recommend one approach. Separate requirements from assumptions. Name the key invariants and failure
  modes, and an observation that would overturn the recommendation.

### Design comparison

1. **Diagnose independently.** Before reading the architect’s diagnosis, record yours in `plan.md`,
   separate from approved decisions. State the outcome, what might prevent it, which constraints are
   assumptions and what would disprove your explanation. For an unknown cause, name a check.
2. **Check shared assumptions.** Compare diagnoses first. If they differ, look for evidence that
   distinguishes them. Even if you agree, ask whether both rely on an unverified assumption that
   could change the choice or make a mechanism unnecessary. If so, check the most consequential one
   against a contract, a caller or an observation. Distinguish current behaviour from a requirement
   to preserve it. If the premise fails, reframe the problem and revisit any inherited options. If it
   remains open, name the smallest check or owner decision that would settle it.
3. **Design independently.** Send the same architect verified facts with sources. Frame each explanation and shared premise as an open question.
   Withhold your preferred solution. For an unconfirmed constraint, trace who depends on it and what keeping it
   costs. The architect checks what relaxing it would change. Each independently recommends the
   design they would maintain. Draft in parallel. Keep proposals conditional on unresolved premises.
   If a precaution adds complexity, each includes one comparison in their own draft.

   | One supported input | Compared outcomes | Grounds for rejection |
   | --- | --- | --- |
   | User and action | What changes for them without the constraint? What code disappears? | Cost to preserve the outcome and the requirement that justifies it, or the open priority |

   Before opening `architect.md`, record your proposal in `plan.md` separately from approved decisions.
   Once both drafts are ready, exchange proposals and 1–2 key interfaces. Keep the originals.
4. **Challenge each other.** Start with the result each would reject. If both rely on the same
   unconfirmed restriction, vary only that assumption. Keep all other constraints fixed.
   Compare the missing alternative or rule it out with evidence.
   Include viable alternatives from the analyst and their consequences.
   Use the same real input and constraints for every option under each assumption. Each participant
   gives the strongest case for each alternative, a weakness of their own design and evidence that would
   change their recommendation. Weigh behaviour, ownership, consistency, compatibility, readability,
   cost of the next change and how failures will be detected.
5. **Resolve material objections.** Send the disputed claim, its basis and its consequence to the
   architect. Get their reply and answer their objection. Allow at most two exchanges, fewer when
   positions repeat. Then check the disputed premise at its source or record it as open with the check
   or owner decision that would settle it. Route requirement gaps through Step 1, reusing the analyst when engaged.
6. **Decide.** The coordinator decides within scope. For each material objection, adopt the change,
   combine proposals or cite evidence that refutes it. A preference alone cannot settle the dispute.
   If a decisive check is pending, name it and keep the choice open. [Check who decides](#owner-decisions).
   Record the choice, decisive evidence, rejected alternative, remaining dissent, what would reopen it
   and a distinguishing acceptance check in `plan.md`. Keep proposals separate from owner decisions.
   Give the worker the agreed constraints and checks. Keep `architect.md` private from the worker.

### Owner decisions

For each material choice keep confirmed guarantees fixed. Where permission is open, which outcome would you recommend
if either were allowed? Record why under Design. Compare the strongest viable alternative on the same
real input. What changes for a supported user or caller, and which code becomes unnecessary?

- If both preserve the agreed outcomes and differ only in implementation, choose the simpler design
  within scope. Leave equivalent options out of the owner's decision.
- When the outcomes differ, record in `plan.md` which requirement or owner decision sets the priority.
  If none does and the priority could change your choice, mark it open even if the team agrees.
  A side effect alone does not establish a requirement to prevent it.
- Run available checks within scope before asking the owner. If every answer leads to the same
  material outcome within scope, decide yourself.
- Carry each unresolved material trade-off and proposed scope change from **Design** into
  **Owner choices** in `plan.md` and use that draft in the approval request. Keep the same affected
  users and outcomes unless evidence rules out the original choice.
  Show what each option changes, what justifies the recommended option’s cost and when the alternative wins.
  If preservation adds complexity, name what it protects. Separate facts from predictions. Ask about each
  independent scope change separately. If the preferred design needs permission, recommend it before
  assigning the affected implementation. Make clear how each owner decision changes the work.

### Costly constraints

When a constraint adds complexity or puts usability, consistency or supported behaviour at risk,
trace it to an owner decision, a contract or a supported consumer. Your earlier plan or brief alone
is insufficient evidence, even if it labels the constraint `Required`.

Compare the direct solution without the constraint on the same input. Trace the effect in the code.
Permission to investigate does not authorize a change in behaviour.

Preserve confirmed guarantees throughout. If a confirmed need justifies the cost, explain the
trade-off without asking for the same approval again.

**Given the evidence now, which design would you choose?** Compare viable options against those
guarantees before authorizing more implementation. Exclude options that violate a confirmed guarantee.
Use the first applicable row.

| Finding | Next action |
| --- | --- |
| A material consequence is unclear or a missing fact could change the choice | Check it in isolation or ask the worker for that check alone. Say how the result would change the decision. Decide before assigning the repair. |
| A material priority remains open, or the simpler or preferred viable design changes agreed behaviour or scope | Pause only the affected work. [Show the owner](#owner-decisions) what each option changes and recommend one before proceeding. |
| The approach or an assumption changes within approved bounds | Correct the plan and [revise the brief](#brief-structure), replacing superseded assumptions and checks. Proceed within scope. |
| The current design still wins | Explain why and fix any defect. |

### `verifier`
- Inputs: raw user goal, `<run>/contract.md` when present (preserving `Status` and provenance: verified facts may inform checks of existing behavior and verbatim owner-confirmed decisions are binding; never enforce open choices or analyst recommendations from a `draft`/`gaps` contract as required), final tree path, required checks—no worker commentary.
- Compare each check with the source decision. If it could pass while the required behaviour fails,
  identify the missed case. Check it within scope or return the gap as `unknown`. For a suspect condition,
  use one of the failure probes below to isolate it in the consumer's actual context. Would the test
  still pass if that part of the condition were removed?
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
  Supply a fixed full tracked/untracked diff, its size and 1–2 closest siblings. For a public interface,
  include an actual or proposed call at the real consumer.
  Include the decision, acceptance check and conditions for revisiting it from `plan.md`.
  Give the critic the coordinator's material design assumptions and their cited sources separately from owner decisions.
  Challenge those assumptions. Omit worker rationalizations. Read the supplied material only; run no builds or tests. If any required input
  is missing or truncated, return `partial` naming what was skipped—never `approve`. Otherwise review in
  **two steps—zoom out BEFORE reading line-by-line**—and state a verdict (`approve` | `simplify` | `reject`):
  - **Step 1 — Direction & Human Review (zoomed out):**
    1. **Architecture and blast radius:** First trace the agreed scenario through the actual change.
       Which unit owns each rule? What breaks if a mechanism is removed? Where would the next change land?
       Which counterexample would invalidate the approved design? Reopen that decision if the evidence warrants it.
       Then read the current `<run>/architect.md` when provided. Its alternatives are proposals.
       Judge the implementation against the agreed behaviour and the evidence behind the decision.
       For each added mechanism, layer, ownership split or exception, identify the supported caller,
       contract or owner decision that needs it. Report unsupported complexity as `simplify`. Accept
       justified differences. Why is every file outside the target domain or any shared helper touched?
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
- **Diagnosis:** <for design comparisons, outcome, possible cause, what would disprove it, shared assumptions checked and evidence>
- **Design:** <when needed, proposal → choice and grounds, alternatives, dissent, revisit condition and check>
  - **Coordinator assumption:** <if any, precaution → what it protects → evidence that would reopen it>
- **Owner choices:** <material consequences for the same users as in Design → source settling the priority or draft for the owner>
  - <if open, recommendation and why → cost vs. alternative → what the owner needs to decide>
- **Team:** <approved model and effort per direct role, explicit owner limits with scope and usage, if any>
- **Active:** <role and handle per running direct agent, or none>
- **History:** <role and handle per completed direct launch, or none>
- **Outcomes:** <per independently testable outcome, approved decision or contract source → action and expected result → assigned check or blocker → evidence and status. Compare unsourced precautions under Design instead.>
- **Stage:** discover | plan | execute | verify | done
- **Artifacts:** <paths to attempt-N.diff, architect.md when used, verifier/critic returns, dumps>
- **Open:** <unresolved gaps and decisions needed from the owner>
```
