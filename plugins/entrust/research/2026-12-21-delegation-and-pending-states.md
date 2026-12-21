# Delegating implementation and checking a pending action

- **Date:** 2026-12-21
- **Models & Host:** Codex and isolated Codex app-server sessions, GPT-6.3 Astra high for engineering and judgment, GPT-6.1 Terra medium for audit and extraction. OpenCode served the synthetic review exercise described below.
- **Scope:** [Program](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7905526989) following the [source-map pilot](2026-12-21-engineering-quality.md). Entrust 0.65.0 and local candidates. Each comparison has one observation per condition unless noted. Tasks reconstruct changes on saved source snapshots. No real orders or live deployments.

## What to use

[Dispatch](../plugin/skills/dispatch/SKILL.md) keeps one engineer on each coupled change and reserves the main conversation for decisions. Use it explicitly when lead context matters enough to justify the extra work. [Orchestrate](../plugin/skills/orchestrate/SKILL.md) keeps the main engineer on implementation. Both share the analyst handoff. No mandatory architecture template.

The [local observation probe](../plugin/modules/observation/README.md) can withhold delivery of one selected asynchronous result while the caller is sampled. Prefer a project's existing equivalent. Keep its permanent tests independent of the plugin.

## Delegation and handoff

The criterion changed after the first comparison. The owner prioritized lead context and useful delegation at comparable quality. Total cost and time remained trade-offs. [The later pairs](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7907305322) used that criterion prospectively. Peak is the largest reported input of one lead request. The two input columns count cumulative input excluding cache. Controls were reused across candidate revisions.

| Task and role | Lead peak | Lead input | Team input |
| --- | ---: | ---: | ---: |
| Workspace, direct | 86,798 | 81,702 | 181,321 |
| Workspace, first dispatcher | 71,671 | 67,997 | 235,580 |
| Workspace, reviewer owns evidence checks | 60,503 | 56,599 | 232,444 |
| Policy inventory, direct | 39,060 | 30,940 | 30,940 |
| Policy inventory, first dispatcher | 38,199 | 30,076 | 70,886 |
| Policy inventory, reviewer owns evidence checks | 32,812 | 24,692 | 62,985 |

The workspace used native delegates for analysis and review, with a separate implementer in dispatch. Both revisions and the control passed the initial 92 and subsequent 115 independent checks. Each lead recovered the selected file and cleanup rule after a separate forced compaction. One preflight compared a revised skill with the wrong seed and stopped before implementation. The replacement used a fresh profile.

The integrated [dispatch candidate](https://github.com/Nowely/agent-skills/commit/daa6f1a8) also passed the workspace checks. Its lead peak was 75,969, its uncached input 71,944 and its team input 275,086. Gross lead input including cache increased from 2,654,169 to 3,010,943. After turn two the harness compared the installed copy with a preview edited during the run. We verified the unchanged files against the frozen hashes and continued the same thread. Exclude this interrupted run from timing comparisons.

The policy inventory used a controlled channel across separate sessions. In seven turns with five deliveries, the second dispatcher cut full source rereads from seven to three and stopped rerunning the engineer's tests. All eleven injected faults were detected. Team time was 427 seconds against 212 before the shared independent assessment. A preliminary dispatcher had misattributed an engineer's assumption to the owner, although it still required verification. A separate design file and full message delivery offered no consistent advantage over the linked task in [the earlier controls](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906420487).

### When delegating discovery mattered

We planted a disagreement between the two consumers and requested a repair followed by a change in requirements. The [first dispatcher under pressure](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7908030005) read sources that its engineer then read again. It made the lead peak worse. The [next version](https://github.com/Nowely/agent-skills/commit/75e80b78) assigned the engineer before discovery. All three native trials used an artificial 55,000-token automatic compaction threshold.

| Role | Lead peak | Lead input excluding cache | Team input excluding cache | Seconds | Automatic compaction |
| --- | ---: | ---: | ---: | ---: | --- |
| Direct | 51,542 | 43,410 | 43,410 | 153 | None |
| Dispatch with duplicate discovery | 54,915 | 58,635 | 131,461 | 317 | Lead |
| Dispatch from discovery | 43,290 | 38,458 | 146,828 | 379 | Engineer |

Lead command output fell from 135,264 to 92,063 bytes between the direct and final runs. Gross lead input including cache rose from 755,280 to 1,024,241. The direct lead worked alone. Both dispatchers used an engineer and a reviewer. All three delivered byte-identical production code, passed 92 then 115 independent checks, retained decisions and caught three subsequent mutations per variant with their own tests. The direct run needed no compaction either. The extra cost bought headroom in the lead conversation. There is no evidence it avoided a return or sped up acceptance.

The final revision on the policy task had a lead peak of 29,066 against 39,060 directly. Uncached lead input fell from 30,940 to 20,940. Team input grew to 61,535 and elapsed time to 389 seconds from 212. The lead still read both files twice and repeated all five test runs without finding a correction. Five deliveries passed, eleven injected faults were detected and both revisions passed an existing reviewer's 336-case matrix. This reused a fixed check and a direct control. No fresh model review, native transport or compaction claim for this task.

## Where checks changed a decision

[Catalog migration](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906696381). Two engineers given no script for a particular transition both wrote passing checks that missed the empty intermediate list. Keeping one author's original action and final assertions, an observer found two rows and sorting in the original and a working variant, zero rows and no sorting in the broken one. The local repair restored both. The observation fields were selected with knowledge of the defect.

Three fresh engineers strengthened that same test with the old skill, a short reminder or a link to the prototype and its example. Only the linked case exposed the loss. Its author first investigated manually, then used the prototype. That test broke when the plugin was removed. After separating temporary probes from permanent tests, a fresh engineer reproduced the distinction with a standalone deferred promise. The engineer read the helper but did not call it. This supports checking the pending state and limits attribution to the helper.

[Independent transfer](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7907562429). In Chromium two historical builds showed the same initial and final processor availability. Retaining the response exposed an incompatible selection in one. A native route and the helper agreed. A fresh engineer used the probe, fixed the target and broke valid selection during a different refresh. The next revision distinguished the purpose associated with the previous response. Four independent scenarios and 29 library tests passed. Removing that association while passing only a scalar still passed the four application checks but lost two library cases. These later patches ran on isolated fixtures. The automatic choice also depended on stable catalog identity in all three builds.

## Other comparisons

- [Review](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906078774). OpenCode with Qwen4 Max, Kimi K3.1 Pro, DeepSeek Flash Latest and GLM Latest at high effort plus two Codex readings found the three main mechanisms on a constructed example. One proposed correction removed the permission check. A contrasting case exposed it. The two floating model aliases limit reproducibility. No model ranking follows.
- [Design and timing](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906419282). Two implementations carried a previously omitted argument identically. Three authors handled repeated report paths even before late feedback. Deletion probes preserved a necessary grouping, as did the control.
- [Maintenance](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906420487). Three first submissions and six later edits on a shared API passed. All needed two decisions for a new file and one for the selection rule. Both consumers were visible to the ordinary author. A compact evidence index increased audit input on one case and reduced it on another.
- [Changing assumptions](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906952990). A conditional guarantee enabled an earlier derived selection. Both authors passed 18 checks and had already proposed the core mechanism before independent advice. Inferring the guarantee from apparent uniqueness would fail an older catalog.

A [shorter channel to evidence](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7906420487) reduced uncached input for a multi-session audit from 10,698 to 4,977. On the smaller audit the same approach cost 8,195 against 7,712. Keep original receipts available. A pointer can be cheaper than a dump, but a second summary alone can be overhead.

### Did a second consumer make the test more sensitive?

In a retrospective comparison, we replayed the prior local release task's bracketed version requirement against both first submissions. Accepting the syntax alone passed validation but broke note lookup, verification and duplicate protection in both copies. Normalizing the parsed title at the same boundary restored all six follow-up checks while leaving caller code untouched. This assumes consumers can use a normalized title. It does not complete the earlier interrupted submission.

In the shared API task, adding only the file registration, only the recovery priority or only swapping a pair of priorities left five, ten or four discrepancies respectively in every design. Two simpler implementations kept all 92 checks each. Removing the ownership or grouping condition lost one or two assertions respectively. Both tasks could distinguish a partial edit from a working one. Neither separated the authors' architectures. The tasks also varied in domain and intervention. This comparison cannot isolate an effect of cross-layer coupling.

### Cost and limits

At the pre-audit cutoff the 89 distinct Codex experiment contexts with telemetry used 3,074,252 uncached input tokens and 422,170 output tokens. The lead and supporting roles added 1,537,971 and 353,942 respectively. Counts use cumulative readings per context, include interrupted trials and exclude the closing audit, final reporting and external model calls. Four GPT-6 Luna medium relays ran the external exercise. The four OpenCode receipts separately reported 53,470 input, 2,526 output and 12,738 reasoning tokens. Provider accounting differs. The totals cover experimental work. A routine invocation has a different scope.

No cohort of five to ten owner-reviewed deliveries using the candidate exists. Keep adoption claims local to the measured outcomes. Revisit if actual corrections, missing decisions, integration cost or delayed-state failures change the trade-off.

## Scorecard

| Part | Model and effort | Contribution | Action and distinctive finding | Outcome |
| --- | --- | --- | --- | --- |
| Direction review, review method | Astra 6.3 high | Separate an exposed scenario from discovery | Removed the scripted trigger from the next comparison | Adopt |
| Direction review, probe | Astra 6.3 high | Test what is actually held | Call immediately and delay delivery. Discard a sample after early completion | Adopt |
| Direction review, transfer | Astra 6.3 high | Separate a second application from a repeat | A new engineer tried the supplied tool. A neighboring refresh invalidated the first patch | Adopt |
| Direction review, cost | Astra 6.3 high | Challenge the apparent savings near compaction | Test a mandatory correction and track gross lead input as well | Adopt |
| Direction review, pressure | Astra 6.3 high | Trace duplicate discovery to assignment time | Moved the assignment ahead of source exploration after a measured loss | Adopt |
| Engineering and integration review | Astra 6.3 high | Exercise error paths and inspect both modes together | Protected both errors, corrected the early-return case, restored concrete branch checks and separated mode-specific tests | Adopt |
| Request reader | Astra 6.3 high | Check the result against the request | Found that the local and shared API comparison was missing from the account. Added a retrospective check and verified the model receipts | Adopt |
| Sealed reflection | Lead, assessed by Terra 6.1 medium | State 1–4 holds, holds, part, holds. Answers 1–7 part, holds, part, holds, part, holds, part | Exposed control reuse, the incomplete local matrix and the premature final label. The first audit independently listed five of eight limitations | Adjust |
| Two-stage audit | Terra 6.1 medium | Recount the evidence before reading the assessment | Flagged the field evidence gap and limited inference from retrospective checks. The archived cap belonged to the earlier pilot. Distinguish source dates when assembling evidence | Adjust |
| Privacy review | Terra 6.1 medium | Inspect outgoing material | Retain aggregates and public references. Keep raw records local | Adopt |

These comparisons support two optional capabilities. Improvements to the architecture of an unseen first submission, maintenance cost and fewer real returns remain open. A field comparison should record the actual version, mode, first delivery, affected caller and cause of each correction, including successful deliveries and changed requirements separately.
