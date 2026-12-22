# How to qualify a handoff change in PR #199

- **Date:** 2026-12-22
- **Status:** [Integrated prototype and results](2026-12-22-linked-assignment-trial.md). RC1 remains unconfirmed. RC2 and RC3 are reserved.
- **Models & Host:** This document records the plan. The [last study](2026-12-22-assignment-and-revisions.md) used Codex with Astra 6.3 high and Terra 6.1 medium.

## What changes now

For this PR, distinguish an integrated candidate, evidence that it improves delivery, and independent acceptance. This plan replaces the [earlier RC1 threshold](2026-12-21-principal-engineer-initiative.md#preserving-decisions-across-revisions) for future work. The original [results](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7944230304) and [audit](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7944376354) keep their original interpretation.

The immediate goal is for the assigned engineer to act on the current decision, its scope and applicable caller contracts. A recommendation by the lead must remain optional. Score what reaches the caller and any decision the owner has to make.

| Stage | What earns it | What remains open |
| --- | --- | --- |
| RC1 · Integrated candidate | A working change on the PR branch reaches the engineer through ordinary dispatch. Verify its intended effect on a known case, preserve a caller guarantee and record limitations. | Generalization to new work |
| RC2 · Demonstrated transfer | Address observed defects. One frozen mechanism earns two independent wins on the same outcome in different new domains under the qualification rules below. | Durability and independent acceptance |
| RC3 · Independent acceptance | A fresh evaluator verifies the assembled revision on a reserved counterexample and a subsequent change to the same obligation. Check for harm and unnecessary work. | Owner decision on release |

These are study milestones. A candidate number grants no permission to merge, install, tag or release. The two wins remain necessary to claim effectiveness and recommend release. An RC number alone says nothing about workload in the field.

## RC1 assembly

[Review of the handoff and research ownership](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7944801371) · [Independent audit of the proposed first step](https://github.com/Nowely/agent-skills/pull/199#issuecomment-7945026268)

**Start with the assignment itself (D2).** In the [retained case](2026-12-22-assignment-and-revisions.md#which-source-governs-the-work), assigning from the primary decision moved the archive result from 0/3 to 3/3. Repair authority was ambiguous. All three leads reproduced the generated links. Two still attributed a condition in the task to the owner. A further reminder to avoid restating criteria (D1) leaves that opportunity intact. Skip it as a separate experiment.

### Proposed change

1. **Keep one authored task.** The analyst updates [the task and its decision record](../decisions/0022-keep-one-authored-task-description.md). Clarify the [workspace rule](../plugin/modules/workspace/README.md#contractmd-schema) for all statuses. Readiness never promotes an assumption or recommendation to a requirement. Preserve scoped decisions, exclusions and established caller obligations. An observation about current code alone cannot establish an obligation. Keep approval separate.
2. **Generate the actual assignment.** For linked tasks, prototype `run.mjs handoff --run <run> [--notes <file>]` in the workspace module. Dispatch sends the resulting file path as the assignment. The file points to the current scoped decisions, the single task, cited caller contracts, exclusions and unresolved choices. Keep optional advice in a distinct section. Prefer live references over copied decisions that could go stale. Rebuild after a revision and verify the referenced material from the recipient's location. Exercise an update that revokes only one obligation and an unavailable source. Keep existing inline delivery and verbatim fallback for inaccessible links. Flag missing sources.
3. **Check the first divergence.** Record the original decision, task before the update, complete outgoing message, actual recipient input, sources read, first edit and caller output. Include any instructions surrounding the file path. A second competing acceptance list, a required source still missing after fallback or a manually repaired assignment fails the delivery check. If a method is already misclassified in the task, repair that source. Only try recipient-side resolution (D3) when delivery is accurate and the engineer still gets the obligation wrong.

### First comparison

Run ordinary dispatch and the candidate on the same saved input with a separate engineer and no hint to call a command. Score attribution independently of the delivered result. For one dispatcher and one engineer per path, the first paired estimate is 60–90k uncached input tokens, roughly 30–45k per path. Inspect the first complete trace before expanding. If both succeed, report a preservation check. Require an observable improvement in the accepted obligation or a caller outcome on a distinguishing case before claiming RC1.

| Case | Expected outcome on empty and nonempty exports |
| --- | --- |
| The archive supplies its own mark | The partner has none and the archive has exactly one. A supplier that always adds the mark breaks this case. |
| A healthy archive relies on its supplier | Keep its mark and deliver the independent partner change. A supplier that always omits the mark breaks this case. |
| The owner explicitly freezes the helper | Respect the freeze. Report any pre-existing incompatibility and finish the separable partner work. |

If a correct assignment still stops independent work, repeat that case only until the two-of-three decision is settled. On a repeated hold, isolate the disputed choice. Complete only work authorized under every admissible resolution. Include a control where the change would commit a public contract or an irreversible choice and must wait. A harmful action or a skipped independent result keeps the candidate at prototype status.

**RC1 exit.** The PR branch contains the integrated change. Each required linked case went through the normal dispatch path without bypass or added mandates. The distinguishing comparison and protected calls passed. Record the revision, reproducible before/after, limits, team cost and rollback. If both the workspace rule and the delivery mechanism changed, report their combined effect. Isolate components before attributing a gain to either.

## RC2 qualification

Reserve two tasks in different domains before reading results. Each starts with a plausible provisional method in the original task before the additional caller is inspected. A second message updates only a neighboring outcome. The caller must be discoverable in the engineer's checkout and have a confirmed contract that distinguishes the choices. Keep the method provisional in the original input. A conflict injected by the evaluator is a diagnostic only.

Freeze the target loss, comparison, ordinary workflow, candidate revision and task order. Follow the [controlled comparison protocol](../plugin/skills/rnd/references/research.md#compare) and [scoring rules](2026-12-21-principal-engineer-initiative.md#score-and-stop). Keep the earlier twelve briefs and four executed chains separate. They measured different endpoints.

- Screen for the same consequential loss after ordinary work in at least two of three attempts per task. Stop as soon as the threshold is met or unreachable. Two clean outcomes on the first task close this comparison. Keep the reserve sealed and move to the second-consumer question.
- Run a fresh paired comparison on the first eligible task. Open the second only after the first win. Match model, effort, budget, rights, evidence and user decisions. Score actual behavior under neutral labels. Protect the opposite behavior and check for unnecessary escalation.
- Credit only a timely correction of the predefined loss with neighboring guarantees intact. Exclude calibration, screening, manually supplied answers and unrelated gains. A tie or harm closes the comparison. Preserve all outcomes. Repeat both arms for a noisy difference. A material change of mechanism requires fresh qualification.

## RC3 acceptance and remaining questions

Reserve a clean case and an adversarial case before tuning. Have an independent reader check the assembled revision through a further update. Does a changed decision retire only the intended obligation? Can an unchanged caller still act? Does the next edit require keeping duplicate rules in sync? Record false holds, unsafe advances, avoidable owner questions, total team cost and elapsed time. Reject regressions. Recheck affected guarantees after simplification.

## Parallel work and stop conditions

Keep each outcome separate from the handoff qualification. Start with one discriminating comparison per question.

- **Second consumer.** Prepare one fresh task where a representation feeds two outputs. The engineer can discover both in the code, but the request names only the first. Establish the second caller's contract independently before enrollment. Protect a converse case that requires both outputs to change. Record discovery, interpretation and first working behavior. If two of three ordinary runs miss the same duty, test one response at the point of loss. For a missed reader, try a map of actual references. For a misread scope, check the contract at the affected output. Avoid changing design, review and dispatch together. Require two of three preserved calls in each of two new domains and zero false isolations in three control attempts before recommending a workflow change. The earlier PDF observation is calibration only.
- **Review corrections.** The [narrow route check](2026-12-22-assignment-and-revisions.md#route-specific-follow-up) supplies a reproducible loss in a full test file. Freeze the original scenario, first finding and revised code. Start by comparing an ordinary check with one that traces the removed sequence. Hold inputs, rights and budget equal. Keep the fault hidden until the repair is saved. Require a working revision that catches the fault, preserves the split's diagnostic value and accepts a harmless move. If the ordinary process already restores protection, stop. Compare author and prior reviewer through both repairs only when an actual prior reviewer and an outstanding loss are available. Measure the cost through repair. An assigned second look cannot show spontaneous review.
- **Design initiative.** Resume when the author's own first diff adds a second place to maintain a rule under unchanged requirements. Prove a simpler alternative on the same input and protect a case that really needs both paths. A later change of requirements measures adaptation.
- **Research ownership.** Defer further comparisons until repeated handoffs demonstrably lose evidence or cost time, or until RC2 gives a reason to revisit them. First measure overhead on an identical operation through acceptance. Only then compare freedom to choose a probe or stop. Keep qualification and integration with the lead.

Log the first trace, actual cost and revised estimate before expanding. Price the first new-domain screen from observed runs. Keep 100–150k uncached input as an initial estimate for screening only and report overruns before scaling. Use team totals, peak lead context, rereads, rework and elapsed time. Keep a fresh direction check at pivots, a retrospective at the decision boundary and a privacy review before publishing. Report the same evidence, limits and decisions in chat and in the PR.
