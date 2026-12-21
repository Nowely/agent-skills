# When an engineer questions a solution before delivery

- **Date:** 2026-12-21
- **Models & Host:** Codex CLI 0.179.0-alpha.5.1 app-server, GPT-6.3 Astra high for engineering and review. Codex native agents for independent readings, including GPT-6.1 Terra medium for audit and privacy.
- **Scope:** [Preregistered program](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7909982559) after the [delegation and pending state study](2026-12-21-delegation-and-pending-states.md). One run per condition. Several comparisons branch from the same first submission. These are paired diagnostics with shared starting points.

## When the question arrived

[The original engineer and a fresh reader](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7910474482) both spotted an overbroad restriction after the same general request to review the code. The original delivery had claimed success. We forked the archived author's isolated session before showing the specific failure. The engineer then attempted a repair from that diagnosis. A second question is an intervention. Credit spontaneous detection only when it precedes that question.

| Local reconstruction | Four transitions | Shared library checks | Author checks |
| --- | ---: | ---: | ---: |
| Historical first delivery | 2 | 25/29 | — |
| Same author after general review and repair | 3 | 26/29 | 30/30 |
| Historical repair with a supplied counterexample | 4 | 29/29 | — |
| New first delivery, 0.65.0 and V5.1 | 2 | 25/29 | 26/26 |
| New engineer, one V5.1 line replaced | 2 | 25/29 | 26/26 |
| Fork of new first delivery, ordinary second look | 2 | 25/29 | 28/28 |
| Fork of new first delivery, challenge at handoff | 2 | 25/29 | 26/26 |

The shared checks run against a fixed caller from a different revision. [Changing only the test wrapper](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7910994154) to supply the updated caller's additional argument raised 26/29 to 28/29. The old call still mattered. The reverse transition allowed selection on stale data in both cases. The recorded response also allowed that choice. Only a constructed response excluded it. No transaction was made. More passing tests in an author's suite did not resolve that distinction.

The experimental line asked for the least justified part of the diff and what a real caller would lose if it were simplified. Putting it in a copy of the [Constitution](../../../CONSTITUTION.md) did not improve either fresh first submission. In a separate visual task the same challenge **at handoff** led the author to remove an unconfirmed platform condition. A question naming that condition produced the same patch byte for byte. An ordinary second look and a question about change size retained the condition. The original feedback mentioned one platform. Its applicability elsewhere was a real interpretation question. Code and archived examples informed this comparison. The new patches received no new browser pass.

**Decision.** Keep the shared instructions unchanged. No mandatory extra review turn. The first submissions used a single engineer with the local orchestration skill and delegation disabled to isolate the individual decision. A fresh reader and a forked author also incur different context costs.

## Which review found the missing decision?

[Three early changes](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7910822887) used the design standard in focused reviews. On two misses, compare a second reading, a sketch made from the task and base before seeing the diff, and a search for a counterexample. An independent reader checked masked returns. These trials test parts of the review process.

- All four readings caught the misleading reason given for an incomplete configuration. None challenged the separate screen as a whole. A subsequent removal probe justified the button because removing it alone stranded the user. Reusing the existing route could remove the manual step while retaining the protection. A question about a previously approved change exposed missing context in the supplied task.
- All four visual readings accepted the platform condition. A counterexample identified a separate change to a neighboring size format. The sketch shared the same assumption about scope.
- The first reviewer of a reconstructed pricing path identified redundant calls. Removing them preserved amounts with flat pricing. A constructed tier changed the result. The branch came from a trial implementation, absent from both verified working revisions. The reconstruction cannot establish a need for a production fallback.

One intermediary and two engineers read the same originating request about a shared calculation. A summary and a direct link both preserved the binding constraint and the provisional assumption. The uncertainty was explicit in the source. Stop at receipt on this case. No evidence for a mandatory extra document or a change to the analyst. No comparative human review of alternative designs occurred.

## Waiting for a result

A four-line example using the project's own fake helped one engineer detect a lost list in a catalog migration. The exact f99742c5 control missed it. Both accepted the original and the working alternative with and without the plugin. The successful test also coupled to an incidental loading indicator. On a synthetic transfer involving an editor, both versions detected premature replacement of the displayed value and accepted both good implementations. No demonstrated incremental advantage on transfer. Keep the existing guidance without shipping the example or the helper.

## Removing a step and keeping the guard

The actual recovery change also allowed a check of mechanism removal. Changing the inaccurate message and removing the separate screen both kept the submission guard, retry after transport failure and parameters in an existing second caller. Both already shared a link builder. Removing the screen met a later decision to return automatically and removed a manual step. No reduction in duplicated URL rules was demonstrated. The comparison used archived TypeScript and substituted UI and transport dependencies. Its author knew the later choice and the second caller.

## Delegation during revisions

[Final comparison](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7911166828) on the same seven requests and five deliveries in a controlled relay. Direct and original dispatch measurements come from the earlier study. Peak counts the largest single lead input including cache. Other token columns are cumulative input excluding cache.

| Configuration | Lead peak | Lead input | Team input | Elapsed seconds | Test commands repeated by lead |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct | 39,060 | 30,940 | 30,940 | 212 | Lead implemented |
| Original dispatch | 29,066 | 20,940 | 61,535 | 389 | 5 |
| Intermediate dispatch | 19,320 | 11,176 | 67,739 | 457 | 0 |
| [Final dispatch](../plugin/skills/dispatch/SKILL.md) | 24,060 | 15,928 | 59,673 | 402 | 0 |

All five deliveries passed in both new runs, with eleven targeted mutations detected and the saved 336-case matrix passing. The intermediate lead recalled the reason for the diagnostic but omitted its exact string. The final lead recovered all three client results including the diagnostic. It still read both files once in full and inspected two excerpts. Checks were run independently after delivery. A separate reviewer did not participate in this relay. A recipient test covered reviewer instructions and both contract formats separately. Earlier native trials used earlier wording.

**Decision.** Keep dispatch explicit. The new comparison supports using existing evidence to avoid repeating the same checks. There was no wall-time saving over direct work. One run per revision cannot isolate the effect of any single sentence or predict an owner's actual workload.

## Native delegation on three archived tasks

[Three later pairs](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7912924828) used the [same candidate](https://github.com/Nowely/agent-skills/tree/a222bec4998dafcb28b007c20df583ec441f4065/plugins/entrust/plugin/skills) with GPT-6.3 Astra high for each role. Both modes had a separate native reviewer on request. Each task had one run per mode. We saved the plan, first implementation, reviewed version and response to a changed requirement.

Each cell compares direct work with dispatch, in that order. Lead peak includes cache. Team input excludes cache. Time sums the four turn intervals, excluding the manual input check.

| Task | Lead peak, tokens | Team input, tokens | Seconds |
| --- | ---: | ---: | ---: |
| Visual change | 29,704 → 24,514 | 43,853 → 55,629 | 170 → 222 |
| Shared API | 57,837 → 34,260 | 97,552 → 128,290 | 229 → 347 |
| Form recovery | 70,599 → 44,772 | 92,246 → 158,889 | 365 → 530 |

Dispatch lowered peak lead input by 17.5–40.8% at 26.9–72.2% more team input. Both modes met the main requirements on these local slices. They interpreted an unspecified visual boundary differently. Only the delegated team's tests caught [a timestamp substitution](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7912498400). Its engineer also handled [a failed refresh with cached data](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7913228111). The latter was an inherited issue reproduced with a local query observer and simulated responses. On that last revision the reviewer completed a check and sent a message before the lead replied. The session ended before a separate final review report could be verified.

These comparisons show a trade-off in lead context and team cost. They cannot establish general quality parity, how often agents initiate review or a reduction in owner corrections.

## Cost and remaining evidence

In the earlier self-review and relay study, 38 laboratory contexts used 1,845,726 uncached input tokens and 146,570 output tokens. Lead and support contributed 607,077 and 127,467 more, for a measured 2,452,803 input and 274,037 output. Branches count only the increment from their source thread, including the cost of loading history. These counts exclude completion of the audit and publication. They describe research overhead across multiple experiments.

No evidence for a reliable rate of unprompted fixes, a reduction in owner time across five to ten actual tasks or the effect of human review before implementation. Delegating a decision supplied no human rating. Record first delivery, initiator of each correction, protected behavior and changed requirements separately before revisiting those claims.

## Scorecard

| Part | Model and effort | What it offered | What stood or changed | Outcome |
| --- | --- | --- | --- | --- |
| First direction review | Astra 6.3 high | Separate noticing a defect from fixing it | Kept the reverse transition in the checks and accounted for reloading history | Adopt |
| Second direction review | Astra 6.3 high | Stop rewriting the same reminder and inspect a real interaction without an added action | Revealed the difference between removing a button and replacing the screen | Adopt |
| Masked reader | Astra 6.3 high | Recounted problems and unsupported recommendations | Separated the incorrect explanation from the decision to add a screen | Adopt |
| Caller verification | Astra 6.3 high | Check the actual call and the prior contract independently | Two failing tests recovered only for the updated caller | Adopt |
| Recipient and integration review | Astra 6.3 high | Trace affected work and the earlier inline task case | Restored the inline path and named who rechecks the affected work | Adopt |
| Request reader | Astra 6.3 high | Flag a missing comparison of two repairs and limits on human results | Added the two-implementation check. Field evidence remains open | Adopt |
| Sealed reflection | Lead, assessed by Terra 6.1 medium | State 1–4 holds, part, part, holds. Answers 1–7 holds, holds, part, holds, holds, holds, holds | Clarified the available inputs and the evidence missing from the projection | Adjust |
| Two-stage audit | Terra 6.1 medium | Recounted deliveries, observations and cost before reading the assessment | Flagged the non-blind repair comparison and missing field evidence. The first pass captured 12 of 23 limitations enumerated on the second pass | Adopt |
| Privacy review | Terra 6.1 medium | Read the outgoing materials in full | Generalized potentially identifying combinations of example values | Adopt |
