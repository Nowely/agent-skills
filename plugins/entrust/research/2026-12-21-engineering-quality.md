# Can an engineering workflow improve the first patch and the next change?

- **Date:** 2026-12-21
- **Status:** Pilot closed. The protocol below preceded the [results](#pilot-results-2026-12-21). This pilot led to no skill change. [Further work](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7905526989) has its own criteria.
- **Models & Host:** Prior work used Codex with GPT-6.3 Astra high for engineering and GPT-6.1 Terra medium for selected evidence checks. Roles for this pilot appear below.

## Decision

Can changing how an engineer chooses a design reduce the work required of callers and future maintainers? The primary outcome is removing a specific need to keep two independent pieces of code in sync. Record correctness separately. A broken caller, weaker test coverage or a new required correction rules out adoption.

## What we learned from earlier patches

- In the [earlier comparison](2026-12-20-orchestration-and-engineering-judgment.md), 12 trials could distinguish a pagination failure but could not rank two representations of a selection. In a separate four-patch comparison, two judges agreed on readiness and preferred different designs.
- In [four archived patches](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7901450379), every application supplied a help link. Two implementations also used its presence to permit submission, one for each way of storing the selection. Determine whether the caller really owns the destination and whether availability must depend on it. The code shows coupling. It does not show a user-visible failure. No common later requirement was verified as unseen by all four authors.
- [Two verification instructions](2026-12-20-orchestrate-transition-checks.md) each found one of three targets. [A later design and review exercise](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7893527954) missed both selected catalog interactions. Neither result measures the quality of new code written with a linked task.

## Hypotheses and cheapest discriminating checks

| Hypothesis | Vary one thing | Evidence against it |
| --- | --- | --- |
| H11-struct. A source map changes the first design. | Compare ordinary planning with a checked four-field record tied to real code before editing. | Both solutions require the same coordination, or the work moves into a caller or adapter. |
| H12. Losing a product constraint during handoff causes a required correction. | Compare source → visible task → received input → patch. For a missing outcome, restore only that condition. For failed delivery, restore access to the unchanged task. | The condition was received intact, or restoring it leaves the same defect. |
| H13. A design with fewer decisions to coordinate is easier to change. | Give fresh maintainers one identical, withheld clarification on both frozen submissions. | Both need the same independent updates, the change breaks a protected case or a shortcut drops useful coverage. |
| [H10](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7901357437). An observation of the original behavior improves a migration decision. | Where preservation is agreed, compare the same review with and without one or two pre-edit observations while an operation is pending. | The observation changes no decision, endorses an existing defect or cannot specify the new operation. |

## Run order

1. **Calibrate on existing code.** Use the four patches to distinguish presentation from eligibility. What else would have to change if the destination of the help link changed? Use a known good case where the application must build a context-dependent route. If the scoring rule also rejects that responsibility, repair the rule before the pilot.
2. **Locate the first loss.** Find a small authorized task with a prior correction, a working neighboring consumer and a reproducible snapshot. Compare the analyst's result with what the engineer received. Give both authors the same frozen requirements file. Confirm receipt from actual reads. If something went missing, isolate the first broken handoff before any comparison. A transcript can establish receipt. Claim a code effect only from changed code. If the requirement arrived intact, keep the task fixed.
3. **Screen the case (H14).** Reproduce the prior failure on an archived snapshot before allocating authors. Do not select a losing A as the control. If a separate author is needed for screening, exclude that work from the scored pair. A historical screen saves a new screening run and avoids conditioning the comparison on one author's mistake.
4. **Freeze the change (H15).** Privately lock the ordinary call, suspected redundant obligation, protected case, scoring key and two possible clarifications. Select one before either author begins. The chosen change must exercise the same obligation. Never switch to the alternative after seeing code.
5. **Run one H11-struct pair.** Randomize fresh engineers on identical sources, [Entrust 0.65.0](https://github.com/Nowely/agent-skills/tree/a38c1daa4cec1475cb032a90cdc940bda2b1e515/plugins/entrust/plugin), Constitution V5.1, approved task, permissions and tools. Both plan before editing. A plans normally. B uses the planning turn for a machine-readable record of one value, its producers, its consumers and which decisions can change separately. Allow multiple writers. Check the record against the source before product edits. No architecture hint or extra review. Save both patches with tests before reviewer feedback.
6. **Test maintenance on usable patches.** Freeze first-patch judgments. Run H13 even on a tie if the later change can distinguish the designs. Give one fresh maintainer per patch the same clarification without author rationale. Before editing, each predicts what must change. Compare their predictions with the actual edits and missed dependencies. Use a genuine later decision where available. Label any constructed change and limit conclusions to that scenario. If either patch is unusable, record the defect and leave maintenance unscored.
7. **Confirm or stop.** A clear architecture win warrants a proposed second pair on a different component with a different natural owner. Reverse launch order. Keep known cases out of transfer. Stop the comparison on a new loss, a ceiling across the relevant checks, two unchanged decisions or the limit. Reconsider other open goals separately.

**H10 stays separate.** Compare visible rows and sorting while the new response is pending. The original implementation issued no continuation in the recorded case. For a continuing request, check the token against its original parameters. Cancellation may prevent continuation. Score a detection only for the exact trigger, effect and justified expected behavior. Reject a false mandatory change on a preserved case. Revisit permanent automation after two independent live occurrences or a release or installation failure under [the guardrail policy](../../../decisions/0005-prefer-pareto-guardrails-over-exhaustive-enforcement.md).

**H16. Diagnostic control for the catalog.** One patch mutated a shared array in place. Another removed the mutation and changed the empty result from an array to an absent value. To isolate mutation, vary only that write and check a pending continuation plus the empty result at the caller. This can explain a defect without attributing it to a skill.

## Score the code

A fresh reviewer sees the task, source, masked patches in random order and focused checks. Withhold plans, author explanations, assignments, cost and the follow-up until the initial judgment is recorded. For each required correction, cite a location, affected caller, counterexample and smallest correction. Count a common cause once. An unsupported preference stays open.

| Observe | Record before and after |
| --- | --- |
| First submission | Show the ordinary call and a second consumer. Identify each independent write or caller decision that must agree with another. Show how a one-sided change could yield a wrong value. Derived views of one authoritative value count once. |
| Follow-up | Compare the actual edits, callers that had to change, stale paths and protected behavior. Trace any displaced complexity into helpers and adapters. |
| Behavior | One distinguishing path and a neighboring control. Preserve permanent coverage. Use existing traces when sufficient. Run the affected path when execution decides. |
| Cost | Active time, wall time, uncached input and output for the lead and team separately, plus real owner corrections where available. |

**Does the design require the work?** For each alleged extra edit, the reviewer must name the consumer that would break without it and check whether changing the existing source of truth alone suffices. Exclude incidental duplication introduced by the maintainer. If the distinction is unclear, record it as unknown.

**Adoption rule.** Inspect unnecessary extension points in the first patch, merged presentation and domain responsibilities, hidden branches in helpers and any lost edge cases. Keep justified adapters and independent state lifetimes. The variant must remove the preselected burden without moving it or introducing a new loss. H13 must exercise that same obligation and show fewer independent changes for the same result. A tie on the first reading can be resolved by H13. A tie on the relevant follow-up calls the apparent H11 advantage into question. A different follow-up leaves it untested. In both cases withhold transfer. Report correctness gains separately. Require the same architecture gain on a second task before proposing a skill change.

After scoring, verify that each plan preceded edits and whether the same behavior is observable in A. The record establishes compliance only. The comparison estimates the effect of this planning procedure, including the prompt and format. It cannot isolate the effect of formatting. Do not ship a new form on a tie.

## Frozen pilot budget and record

Use a focused slice with two real consumers and a fast check. Five to ten files is a guide. Preserve the relevant paths. The [catalog exercise](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7893527954) alone used 267,900 uncached input tokens and would exceed this pilot. The H11/H13 ceiling on Codex was 90 minutes elapsed and 200,000 uncached input tokens, stopping at the first limit.

| Work | Uncached input reserved |
| --- | ---: |
| Two isolated authors, up to 20 active minutes each | 2 × 45,000 |
| Two maintainers if needed, up to 10 active minutes each | 2 × 20,000 |
| One masked reviewer | 25,000 |
| Preparation, coordination, direction check, retrospective and privacy | 45,000 |

Use GPT-6.3 Astra high for engineering and judgment, GPT-6.1 Terra medium for extraction, audit and privacy. The participant ceiling is 155,000. Track operational work separately within the 200,000 total. Unused participant capacity may cover overhead after the relevant role finishes. Protect equal author budgets and the remaining review and maintenance allocations. Narrow the task before launch if necessary. Reserve time for review before assigning follow-ups. Report unfinished comparisons as inconclusive. Include the H12 receipt check and any bounded H16 diagnostic in the total. Estimate separate H10 trials and a transfer pair before expansion.

Verify actual model, effort, version, isolation and received inputs before scaling. Record the lead's intended next action before fresh direction criticism. At each stop, review open goals and the cheapest useful alternative. Finish with separate request reading, two-stage retrospective and privacy review. Publish the ordinary call before and after, decisive code changes, protected case, costs, disagreements and unresolved questions. Keep raw material private.

## Pilot results, 2026-12-21

**Decision.** Stop H11-struct. Keep the existing workflow. The ordinary author already proposed a common parser. Recording ownership made one planning step observable but showed no architectural advantage. H13 has one unfinished submission. I proposed a reminder before checking whether an ordinary engineer already traced ownership. That made observability look like an improvement. No permanent form, new instruction or transfer trial follows from this result.

**Screen and setup.** We reproduced the [mistyped heading in #160](https://github.com/Nowely/agent-skills/issues/160) using the [pre-fix scripts](https://github.com/Nowely/agent-skills/tree/143f9bf00f04bfa59de62629cc07e0593f86cdc8/scripts). Both the repository checker and the release commands accepted the wrong heading. The generated notes lost the second bullet. A dirty test repository initially made verification fail even for valid input. We fixed the fixture and repeated the controls before either author started.

Two isolated Codex authors read the same reconstructed task, V5.1 and Entrust 0.65.0. The task covered rejection before writing, valid earlier releases and fenced examples in the introduction. B supplied four JSON fields with seven checked source locations in place of a free-form first plan. We saved each response outside the editable project and checked it before allowing the first product edit. This tests the isolated planning procedure. No installed skill changed.

| Observation | A, ordinary plan | B, source map |
| --- | --- | --- |
| First submission | Shared parser, separate version-prefix lookup | Same design, shared read helper for two commands |
| Functional outcome | Four paths rejected the typo at line 9, valid controls passed, 9/9 release tests | Same |
| Predicted follow-up | Update validation and lookup | Update validation and lookup |
| Maintenance | Stopped after edits at 20,024 uncached input tokens, before submission | Completed at 17,779 |
| Independent checks on files left on disk | 10/10 release tests, follow-up checks passed | Same |

**What distinguished the designs?** We chose bracketed historical versions before work began, withholding the other candidate, a version prefix. Writers of new headings still had to use the old format. In both first patches the parser could accept a new title while a separate prefix check would miss the release. Both maintainers used one version reader in the two places. The masked reviewer found no difference in necessary coordination. Normalizing within either parser might also suffice if consumers accept a normalized title. Do not equate edited sites with minimum required edits. The reviewer judged the available code. Passing checks on an interrupted snapshot do not complete H13.

**Separate diagnostic (H16).** In the [archived catalog](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7902045339), removing a filter from a copy instead of the original array preserved both continuation requests' original filter. The caller still received an empty array. Both orders reproduced the result with identical settled fixture output. This isolates a mutation on one local path. It establishes no benefit from the planning intervention.

The five comparison contexts consumed 114,750 uncached input tokens and 25,340 output tokens. Charges use the last cumulative reading per context, excluding the lead and separate assessment work. The maintenance cap was enforced on reported updates and overshot by 24 tokens. Narrow tests ran against local fixtures. There was no full marketplace run on the historical slice, real release, live owner acceptance or independent transfer task.

**Budget breach.** At the first audit checkpoint measured input including coordination reached 209,724 uncached tokens against the 200,000 ceiling. Of those, 94,974 were outside the five comparison contexts. The first audit alone accounted for 20,829 at that reading. The lead checked usage after the pass instead of bounding what the auditor could read. Trials stopped. The [later reading after CI and reporting](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7902186576) reached 221,811, including 107,061 outside the five contexts. These limits applied only to the initial pilot. Do not infer savings. For a strict cap, bound the evidence packet before delegation and reserve capacity for closeout.

## Scorecard

| Part | Evidence and decision |
| --- | --- |
| Direction critics, Astra high | Screen on a real failure. We used historical evidence to avoid selecting only failed controls. The second critic supported stopping without transfer. |
| Masked reviewer, Astra high | Judged first patches before seeing the change. The two designs required equivalent coordination under the same title semantics. |
| Request reader, Astra high | Asked why a reminder was proposed. The ordinary plan exposed the mistaken assumption. Publication was pending at review time. |
| Auditor, Terra medium | Confirmed five usage counts and test outcomes. One prior finding overlapped the sealed answers, the interrupted submission. Did not independently verify operational costs. |
| Sealed answers | State claims 1, 2 and 4 held, 3 was partial. Reflections 2 and 4 were partial, the others held. The budget overrun was detected after sealing. |
| Privacy, Terra medium | Keep study artifacts outside the repository. Publish distilled observations only. |
