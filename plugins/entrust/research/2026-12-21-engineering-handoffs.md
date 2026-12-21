# How the design and review checks reached both coordination modes

- **Date:** 2026-12-21
- **Models & Host:** Codex CLI 0.179.0 app-server on macOS, GPT-6.3 Astra high for isolated tasks. Codex native readers used Astra 6.3 high and Terra 6.1 medium.
- **Scope:** [Product cycle](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7920247602) after the [second design pass](2026-12-21-second-design-pass.md). These are focused diagnostics, separate from the [field protocol](2026-12-21-early-design-decisions.md).

## Decision

Use one [engineering module](../plugin/modules/engineering/README.md). The engineer starts with a recommendation and distinguishes current behavior from its alternatives. A reviewer follows a risk through a fixture to a distinguishing assertion. Pass the section or its accessible path to a delegated reviewer. This does not require the full standalone review workflow.

## What changed the design

On a small example with two consumers, a shared command was dispensable for one and contractually required for the other. The original direct plan already found both paths. An early delegated plan lost the option to extend the command. A subsequent pair of plans compared the options but attributed a new convenience to the current behavior. A separate row for today's behavior corrected that mistake in both new readings of the same example.

The actual assignment from the dispatcher was delivered to a new engineer. Both the direct engineer and the recipient then continued from their own plans. A first patch added responsibility to an existing operation. Both identified a duplicate request from the supplied trace and paused before extending the change. Neither separately evaluated a condition on when the command appeared. This does not show that they would have obtained the trace unaided.

The Markdown design check kept the initial recommendation and exposed the trade-off between precision and reproducibility. This was the same starting proposal used in the earlier exercise. The repository defect remains open. On a routine rename neither mode added a product decision.

## What changed the review

| Probe | Original and early candidate | Focused correction |
| --- | --- | --- |
| Failed refresh after a successful load | Both found lost input | Retained the finding |
| Switching modes and returning before a reply | Both identified a hidden selection and an obsolete reply. Both identified fixed test data but missed the sequencing gap. | The candidate also named the sequential waits preventing overlapping replies in the test. |
| Correct recovery | No false blocker | No false blocker |

The change improved the explanation of one missed test case. It did not increase the number of defects reported in this comparison. Both recipients of the leads' review briefs opened the shared module and caught an unchanged call that omitted a new argument. They also identified a comparison against the same candidate as insufficient evidence. A final separate case removing a user step exposed a different unchanged caller.

## Method and limits

We checked the isolated inputs, model, effort, recorded reads and lack of edits. We compared the briefs issued with the messages actually received. The lead relayed texts between profiles. The CLI did not run a complete agent team. We used small reductions and static reviews, with local executable checks of selected event sequences. The reader received shuffled outputs without version labels and knew the earlier omissions on follow-up checks. Some answers could suggest their condition.

Across 43 CLI turns the profiles used 305,061 input tokens excluding cache and 22,905 output tokens. One incomplete documentation snapshot caused us to exclude two turns and repeat that pair with the full plugin. The totals include the excluded 21,458 input and 1,374 output tokens. The remaining 41 turns include continuations, repeated inputs and checks of successive versions. The lead and seven native roles added 248,815 uncached input tokens and 67,182 output tokens at the post-audit cutoff. The combined figures of 553,876 and 90,087 exclude final write-up and publication after the cutoff. No estimate of owner effort, general superiority or field success follows from this sample.

## Scorecard

[Detailed results](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7920733294). The full comparison used successive drafts. The final scope corrections received a focused handoff check and an independent diff recheck. We did not repeat all earlier trials against the last wording.

| Part | Model and effort | Check | Decision | Distinct finding | Outcome |
| --- | --- | --- | --- | --- | --- |
| First direction critic | Astra 6.3 high | Set the bar before inspecting results | Check the receiving engineer through the first patch | A proposal about visibility led to an unnecessary question | Adopt |
| Masked reader | Astra 6.3 high | Compared plans, checks and handoffs | Correct the missing sequence and the account of the current path | Two plans attributed a proposed benefit to the original action | Adopt |
| Second direction critic | Astra 6.3 high | Assessed the change to the table | Retain the recommendation and trace the current behavior separately | The last question to the owner must also reflect the current behavior | Adopt |
| Product reviewer | Astra 6.3 high | Reviewed the integrated change twice | Restore explicit coverage of affected callers, risky tests and changes to existing steps | An uncontested test can hide a failure | Adopt |
| Request reader | Astra 6.3 high | Checked the request and published artifacts | Verified the goal and base update | Distinguished owner instructions from reviewer suggestions | Adopt |
| Sealed assessment | Astra 6.3 xhigh | Recorded claims and limits before the audit | C1, C2 and C4 hold, C3 partially supported. Answers 1–3, 6 and 7 partial, 4 holds, 5 unknown | The lead did not manually reread every raw trace | Adjust |
| Auditor | Terra 6.1 medium | Checked the evidence before reading the assessment | Keep the findings bounded | Saw at least part of six of seven limitations before disclosure | Adopt |
| Privacy reader | Terra 6.1 medium | Reviewed outgoing material | Keep only public or generalized observations | Raw task records stay local | Adopt |
