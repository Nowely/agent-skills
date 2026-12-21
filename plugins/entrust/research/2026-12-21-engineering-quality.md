# Can an engineering workflow improve the first patch and the next change?

- **Date:** 2026-12-21
- **Status:** Proposed. No new engineering trials or skill changes.
- **Models & Host:** Prior work used Codex with GPT-6.3 Astra high for engineering and GPT-6.1 Terra medium for selected evidence checks. Proposed roles below.

## Decision

Can changing how an engineer chooses a design reduce the work required of callers and future maintainers? The primary outcome is removing a specific need to keep two independent pieces of code in sync. Record correctness separately. A broken caller, weaker test coverage or a new required correction rules out adoption.

## What we learned from earlier patches

- In the [earlier comparison](2026-12-20-orchestration-and-engineering-judgment.md), 12 trials could distinguish a pagination failure but could not rank two representations of a selection. In a separate four-patch comparison, two judges agreed on readiness and preferred different designs.
- In [four archived patches](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7901450379), every application supplied a help link. Two implementations also used its presence to permit submission, one for each way of storing the selection. Determine whether the caller really owns the destination and whether availability must depend on it. The code shows coupling. It does not show a user-visible failure. No common later requirement was verified as unseen by all four authors.
- [Two verification instructions](2026-12-20-orchestrate-transition-checks.md) each found one of three targets. [A later design and review exercise](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7893527954) missed both selected catalog interactions. Neither result measures the quality of new code written with a linked task.

## Hypotheses and cheapest discriminating checks

| Hypothesis | Vary one thing | Evidence against it |
| --- | --- | --- |
| H11. Following a value before choosing a design avoids unnecessary coordination. | Compare ordinary implementation with an engineer tracing one value from its writer to the ordinary caller and a second consumer before the first edit. | Both solutions require the same coordination, or the work moves into a caller or adapter. |
| H12. Losing a product constraint during handoff causes a required correction. | Compare source → visible task → received input → patch. For a missing outcome, restore only that condition. For failed delivery, restore access to the unchanged task. | The condition was received intact, or restoring it leaves the same defect. |
| H13. A design with fewer decisions to coordinate is easier to change. | Give fresh maintainers one identical, withheld clarification on both frozen submissions. | Both need the same independent updates, the change breaks a protected case or a shortcut drops useful coverage. |
| [H10](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7901357437). An observation of the original behavior improves a migration decision. | Where preservation is agreed, compare the same review with and without one or two pre-edit observations while an operation is pending. | The observation changes no decision, endorses an existing defect or cannot specify the new operation. |

## Run order

1. **Calibrate on existing code.** Use the four patches to distinguish presentation from eligibility. What else would have to change if the destination of the help link changed? Use a known good case where the application must build a context-dependent route. If the scoring rule also rejects that responsibility, repair the rule before the pilot.
2. **Locate the first loss.** Find a small authorized task with a prior correction, a working neighboring consumer and a reproducible snapshot. Compare the analyst's result with what the engineer received. If something went missing, use H12 to check the first broken handoff on the same input. A transcript can establish receipt. Claim a code effect only from changed code. If the requirement arrived intact, keep the task fixed.
3. **Run one H11 pair.** Freeze the same snapshot, [workflow revision](https://github.com/Nowely/agent-skills/tree/d5984fd45729b8803f1961b16fafabb8dda52345/plugins/entrust/plugin), approved task, permissions and tools. Privately record the ordinary call, one suspected redundant obligation, a protected case, the later change and the scoring key. Randomize assignment to fresh engineers. Both use the same orchestration and analyst output. Only the variant replaces part of the planning step with the instruction “Before editing, follow one value through its writers and two consumers. Identify what must stay consistent when it changes.” Neither sees a preferred design, historical solution or grading key. Save the first patches with tests before reviewer feedback.
4. **Test maintenance on usable patches.** Freeze first-patch judgments. Run H13 even on a tie if the later change can distinguish the designs. Give one fresh maintainer per patch the same clarification without author rationale. Before editing, each predicts what must change. Compare their predictions with the actual edits and missed dependencies. Use a genuine later decision where available. Label any constructed change and limit conclusions to that scenario. If either patch is unusable, record the defect and leave maintenance unscored.
5. **Confirm or stop.** A clear architecture win warrants a proposed second pair on a different component with a different natural owner. Reverse launch order. Keep known cases out of transfer. Stop the comparison on a new loss, a ceiling across the relevant checks, two unchanged decisions or the limit. Reconsider other open goals separately.

**H10 stays separate.** Compare visible rows and sorting while the new response is pending. The original implementation issued no continuation in the recorded case. For a continuing request, check the token against its original parameters. Cancellation may prevent continuation. Score a detection only for the exact trigger, effect and justified expected behavior. Reject a false mandatory change on a preserved case. Revisit permanent automation after two independent live occurrences or a release or installation failure under [the guardrail policy](../../../decisions/0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md).

**Diagnostic control for the catalog.** One patch mutated a shared array in place. Another removed the mutation and changed the empty result from an array to an absent value. To isolate mutation, vary only that write and check a pending continuation plus the empty result at the caller. This can explain a defect without attributing it to a skill.

## Score the code

A fresh reviewer sees the task, source, masked patches in random order and focused checks. Withhold author explanations, assignments, cost and the follow-up until the initial judgment is recorded. For each required correction, cite a location, affected caller, counterexample and smallest correction. Count a common cause once. An unsupported preference stays open.

| Observe | Record before and after |
| --- | --- |
| First submission | Show the ordinary call and a second consumer. Identify each independent write or caller decision that must agree with another. Show how a one-sided change could yield a wrong value. Derived views of one authoritative value count once. |
| Follow-up | Compare the actual edits, callers that had to change, stale paths and protected behavior. Trace any displaced complexity into helpers and adapters. |
| Behavior | One distinguishing path and a neighboring control. Preserve permanent coverage. Use existing traces when sufficient. Run the affected path when execution decides. |
| Cost | Active time, wall time, uncached input and output for the lead and team separately, plus real owner corrections where available. |

**Does the design require the work?** For each alleged extra edit, the reviewer must name the consumer that would break without it and check whether changing the existing source of truth alone suffices. Exclude incidental duplication introduced by the maintainer. If the distinction is unclear, record it as unknown.

**Adoption rule.** The variant must remove the preselected burden without moving it or introducing a new loss. H13 must exercise that same obligation and show fewer independent changes for the same result. A tie on the first reading can be resolved by H13. A tie on the relevant follow-up calls the apparent H11 advantage into question. A different follow-up leaves it untested. In both cases withhold transfer. Report correctness gains separately. Require the same architecture gain on a second task before proposing a skill change.

After code scoring, check whether each author actually traced a value before editing. If both did, the pair informs the value of prompting. The technique's effect remains unresolved. Silence in a transcript does not prove omission.

## Proposed budget and record

Use a small task that fits prior cost estimates. The [catalog exercise](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7893527954) alone used 267,900 uncached input tokens and would exceed this pilot. Proposed H11/H13 ceiling on Codex is 90 minutes elapsed and 200,000 uncached input tokens, stopping at the first limit.

| Work | Uncached input reserved |
| --- | ---: |
| Two isolated authors, up to 20 active minutes each | 2 × 45,000 |
| Two maintainers if needed, up to 10 active minutes each | 2 × 20,000 |
| One masked reviewer | 25,000 |
| Preparation, coordination, direction check, retrospective and privacy | 45,000 |

Use GPT-6.3 Astra high for engineering and judgment, GPT-6.1 Terra medium for extraction, audit and privacy. Protect equal author budgets and the review allocation. Narrow the task before launch if necessary. Reserve time for review before assigning follow-ups. Report unfinished comparisons as inconclusive. This cap excludes separate H12 and H10 trials and the transfer pair. Estimate and agree those separately if warranted.

Verify actual model, effort, version, isolation and received inputs before scaling. Record the lead's intended next action before fresh direction criticism. At each stop, review open goals and the cheapest useful alternative. Finish with separate request reading, two-stage retrospective and privacy review. Publish the ordinary call before and after, decisive code changes, protected case, costs, disagreements and unresolved questions. Keep raw material private.
