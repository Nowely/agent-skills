# How the analyst handoff experiments changed the decision

- **Date:** 2026-12-20
- **Models & Host:** Native Codex sessions. Session metadata records GPT-6.3 Astra at high effort for the analyst runs. Participants included model readers and judges. Narrow preparation and checks also used GPT-6.1 Terra at medium effort.
- **Scope:** The experiments leading to the [release comparison](2026-12-20-analyst-handoff.md). The question was how to deliver a usable task while preserving the evidence and decisions in the shared contract.

## Sources

| Source | Revision | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Original analyst](https://github.com/Nowely/agent-skills/blob/70876dd8e0a4a954421770f2845fbff5bed22c3b/plugins/entrust/plugin/skills/analyst/SKILL.md) and [candidate](https://github.com/Nowely/agent-skills/blob/87573b7a5670e51c4bb21255949a5c6af2ab32db/plugins/entrust/plugin/skills/analyst/SKILL.md) | 70876dd8 and 87573b7a | 2026-12-20 | Both instructions | Establish the actual change and distinguish it from experimental baselines |
| Two private task histories | Archived before development | 2026-12-20 | Selected messages and source extracts | Distinguish evidence available at first contact from decisions made later |
| Development records | Nine series, 2026-12-19 to 2026-12-20 | 2026-12-20 | Public-facing turns, rosters, selected drafts, comparisons and exclusions | Reconstruct the sequence and identify rejected interventions |
| Blinded assessment records | Separate frozen comparisons | 2026-12-20 | Item scores, assignment keys, handoff and preference marks | Recalculate the main results within each comparison |

## Rounds

The original delegated workflow could return a round of questions while a usable requirement was buried in the contract. In one replay, a reader correctly identified a required check at submission. The analyst recorded it internally and omitted it from the message for the owner. More investigation alone could not fix that loss.

The counts below refer to recorded analyst starts with saved first responses. They include controls, repeats and two documented replacements. Separate follow-up counts cover 44 replies to scripted owner updates across the last three studies. Counting the starts as independent tasks would inflate the sample.

| Study | Starts | What changed and what we learned |
| --- | ---: | --- |
| First draft | 16 | Three revisions moved the draft into the contract and separated decisions from missing facts. The third became the 1,079-word working baseline. Its early selection preceded the full pilot verdict. |
| Scope | 6 | The baseline and five more variants faced a hard case. None of the five cleared the pilot, so the planned ten-case comparison was deferred. |
| Role boundaries | 3 | A narrower role removed a speculative expansion but also dropped behaviour. One of two concurrent readers found a submission check that the final reply lost. |
| Evidence and questions | 9 | Six hypotheses tested source tracing, scope and the need for a decision. A delivery condition was still missing. One exposed attempt was replaced before grading. |
| First scoring study | 51 | After reassessing 35 earlier outputs, ten variants ran on three probes, with one replacement. A frozen comparison on ten cases scored 99.25 versus 99.00 for the working baseline, short of the two-point margin. |
| Twenty-way study | 100 | Twenty conditions on three probes and four conditions on ten fresh cases. The 676-word research variant scored 97.50. It failed the comparative and duty-preservation requirements for adoption. |
| Handoff study | 53 | Ten variants on three probes, one repeat on all three, and ten new paired cases. The challenger won eight reading comparisons but yielded eight usable tasks against the research variant's nine. |
| Workflow study | 16 | Four workflows on four cases. A single author required no confirmed content corrections and used the least active time. |
| Consolidation | 40 | Ten archive starts and thirty synthetic starts. The 800-word candidate retained the cross-screen condition missed by both controls in one case. The [release record](2026-12-20-analyst-handoff.md) gives the checks and limits. |

We changed the measurement when a high general score hid the effort needed to find a rule. The same early draft received 24/25 for reading inside the general rubric and 16/25 in a separate retrieval exercise. The latter used the task with notes closed, omitting questions and exclusions. Both readings remain part of the record.

## Scorecard

| Part | Model | Question | Supported observation | Consequence |
| --- | --- | --- | --- | --- |
| Source reconstruction | Astra high | Which findings were available to the first author? | A previously known condition disappeared from the draft. Other constraints came from later owner choices. | Evaluate the first answer using only contemporary evidence. |
| Paired readings | Astra high | Would a reader choose the more complete answer? | Both readers sometimes preferred an answer with an important omission. | Check readiness against sources separately. |
| Recount | Terra medium and independent local arithmetic | Do the reported means survive joining scores to labels? | The primary means and the final preference counts were reproduced. | Preserve the original and position-balanced panels separately. |
| Direction review | Astra high | Does an extra author earn a permanent place? | Editing helped individual drafts, but no workflow beat zero required edits in the standalone pilot. | Keep one author and use targeted lookup only. |

These observations motivated a delivery contract. They do not measure actual editing time, establish how often a failure occurs, or validate a new process for modeling all state transitions. Raw session records stay outside the repository.
