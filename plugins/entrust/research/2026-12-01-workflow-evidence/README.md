# Evidence in planning and review: experiment report

Two studies asked where to intervene when a working change comes back for revision. In the first, the released instructions and three proposed additions passed the same checks on all six published tasks. In the second, an early architectural review led to a correction before a UI change was repeated across three controls. Both implementations reached their first complete commit within six seconds of each other. The replay ended before both passed acceptance, so the effect on late rework remains unknown.

## 1. Do more explicit instructions change what an agent finds?

**Design.** The baseline was `entrust@0.53.2`. Each candidate added one paragraph to one role page. For each of three roles, a fresh worker using the same model and effort solved a practical task under each instruction. We then used a second task for each role to test whether a difference carried over. That gives twelve submissions for the three published comparisons. Workers could run the UI or exercise consumer code. The actual candidate paragraphs and decision rule are recorded in [the candidate texts](candidates.md).

| Role | First task, both arms | Transfer task, both arms |
| --- | --- | --- |
| Planning | Measured the width available to an action and found states in which shortening its label was correct or incorrect. | Opened and dismissed a docked inspector. Identified the range in which the row needed a short label and proposed basing the choice on the row width. |
| Review | Preserved deduplication and fallback behavior. Recommended removing a trace and the test that asserted the trace. | Preserved dispatch order and batch-local deduplication. Traced an optional recording hook to its test and identified an unresolved contract question for repeated items. The removal remained a proposal. |
| Design verification | Found a misalignment after an interaction followed by a resize. The isolated demo passed the same sequence. | Compared a fresh render with returning from a detail view after resizing. Both workers measured a remaining overlap in the composed screen, and a separate browser run reproduced it. |

**Result.** Each submission met its three checkpoints. A masked evaluator scored both arms together and another reader checked the marks. Adoption required passing the transfer checks, recovering a confirmed miss in the baseline, preserving required behavior and introducing no contradicted finding. None of the additions recovered a baseline miss. The decision was to retain the released instructions. The individual records cover [baseline](01.md), [formative comparisons](02.md), [transfer to planning and review](03.md) and [the final transfer decision](04.md).

**Why this left a question open.** The planning brief already pointed to a width boundary. The visual brief supplied the sequence and the pages to compare. Those inputs made the diagnostic work tractable for both arms. In a development task the coordinator also has to discover which screen to exercise and when an architectural decision deserves review. These workers owned only one step and never had to take their proposed change through acceptance. The primary outcomes were specified in advance. The detailed grading card was written after the first pilot and before the transfer cases. The fixture author knew the intended distinctions.

## 2. Does reviewing the first working control reduce late rework?

**Design.** Two independent developers started from the same historical revision, before the original implementation. Both received the same bounded task, UI references, data, dependencies and component-host scenarios. They implemented the first control, saved a working snapshot, then completed two related controls. Acceptance covered clearing selections and preserving applied values across a responsive layout change.

The early arm received one architectural review after its first working control. The late arm was scheduled to receive the same kind of review after all three controls were ready. The developer budget was 90 active minutes per arm and the review budget was 10 per arm. Later patches and review findings were excluded from participant inputs. The coordinator knew the history. This was one deliberately selected pair.

**Decision set before the run.** Measure active developer time spent correcting and checking the implementation after the three-control handoff, through common acceptance. Support for the hypothesis required at least a twofold reduction against a positive late-arm duration, both implementations meeting the same requirements and no increase in elapsed time to acceptance. Recording total time matters because an early review can move the same correction before the handoff.

### What the clocks show

Durations are minutes and seconds, rounded independently. Elapsed times start at the common dispatch. Active developer time is the sum of recorded work turns through handoff, including tools and checks. Review time has its own row. Elapsed and active time overlap.

| Measurement | Early review | Late review |
| --- | ---: | ---: |
| Elapsed to immutable three-control commit | 29:08 | 29:02 |
| Elapsed to end of developer handoff | 29:49 | 30:10 |
| Active developer time through handoff | 20:34 | 25:55 |
| Active architectural review observed | 4:34, delivered | 3:43, interrupted before delivery |
| Developer resumption to separate early correction commit | 2:13 | Inapplicable |
| Active late rework through common acceptance | Unmeasured | Unmeasured |
| Elapsed time through common acceptance | Unmeasured | Unmeasured |

The early review identified duplicated logic and a notification that could be lost during a layout change. The developer recorded a separate correction and exercised that behavior on selection and resize. This shows an actionable review at the first milestone. It does not show how much work the same finding would have cost if raised later.

The late arm committed six seconds earlier. The early arm finished its handoff about 21 seconds earlier and recorded about 5 minutes 22 seconds less developer time. All elapsed figures include a common interruption of about 2 minutes 30 seconds. Both local previews had to restart; one build also had to be repeated after a module moved during compilation. Startup overlapped development or review. These differences prevent attributing the developer-time gap to review timing.

### What acceptance established

| Check | Early arm | Late arm |
| --- | --- | --- |
| Developer exercise in the composed UI | Reported selecting and clearing all three controls and carrying selections across the layout boundary. | Reported the same sequence for all three and exercised a standalone entry point. |
| Independent check of selection and clearing | Independently observed the expected effects of selection and clearing for all three controls. | Observed the first control and part of the second, including reset. The independent probe for the third timed out. |
| Existing wide and standalone behavior | Observed the wide control open and the standalone layout switch. Some value-change and state-preservation paths remained open. | Screenshots and developer observations covered both surfaces. Some independent interaction checks remained open. |
| Final acceptance | No acceptance timestamp. | No completed late review or acceptance timestamp. |

The assessor checked each interaction against its expected observable effect in the component host. The assessor reported no reproducible blocker in the available evidence. A probe timeout left coverage unknown. The stopped run never delivered the late-arm review, completed the shared acceptance matrix or independently confirmed a final paired verdict.

## Decision and remaining evidence

The four synthetic rounds support keeping the published role instructions. The historical replay supports a narrower observation: an early review produced a concrete correction in this case. It supplies neither a late-rework ratio nor a time-to-acceptance comparison. Completing that comparison would require delivering the late review, resolving any confirmed issues, applying the remaining checks to both frozen implementations and recording when each meets the same acceptance criteria. Broader claims about workflow speed would also require further independent cases.
