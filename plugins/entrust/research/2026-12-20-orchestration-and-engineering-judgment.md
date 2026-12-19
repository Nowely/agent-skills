# When should the primary engineer delegate?

**Decision, 2026-12-20.** Keep `orchestrate` opt-in alongside `coordinate`. Give one engineer the coupled design and implementation. Use help for unresolved requirements, independent work that saves time, bulky evidence and one fresh review of substantial changes. Start that review with ordinary use and complexity, then check behaviour. The shared constitution now asks which confirmed requirement would suffer without a proposed preservation mechanism, before it enters a plan, brief or edit.

The review emphasis and V5 wording reflect engineering priorities. The trials did not demonstrate better overall detection or fewer owner interventions. The final combination has not been run as another treatment.

## Sources

| Source | Version or date | Read on | Coverage | Contribution |
| --- | --- | --- | --- | --- |
| [Two coordinated sessions](2026-12-19-astra-coordinate-transcripts.md) | Entrust 0.62.0 | Dec 19–20, 2026 | Published note and selected trace reconstructions | Initial questions about ownership, handoffs and overhead |
| [Earlier package pilot](2026-12-18-pilot-package-comparison.md) | Dec 18, 2026 | Dec 19–20, 2026 | Findings | Identical application code can hide different advice and coverage |
| [OpenAI on skill instructions](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) | Sep 11, 2026 | Dec 19–20, 2026 | In part | Test whether instructions still earn their place |
| [Replit on parallel agents](https://frontier.replit.com/throwing-headcount-at-the-problem/) | Nov 19, 2026 | Dec 19–20, 2026 | Setup and results | Treat payoff as dependent on model and workload |
| [Handoff study](https://arxiv.org/abs/2611.18642) | Nov 2026 | Dec 19–20, 2026 | In part | Distinguish access to original evidence from successive summaries |
| [Agent patterns](https://antigravity.google/docs/learn/choosing-an-agent-pattern/) | Living docs | Dec 19–20, 2026 | Relevant sections | Choosing a pattern for parallel work |
| [Orchestrator](https://antigravity.google/docs/models/#orchestrator) | Living docs | Dec 19–20, 2026 | Orchestrator section | Routing between planning and execution within one conversation |
| [First package](https://github.com/Nowely/agent-skills/tree/09f3de16078885e2d930d19b326c697ac73a97bb/plugins/entrust/plugin) | 09f3de16 | Dec 19–20, 2026 | Installed payload and selected traces | Original direct workflow with five named roles |
| [Short package](https://github.com/Nowely/agent-skills/tree/79eeceff37f1514fd4f5fdffee2c39c07ec3c894/plugins/entrust/plugin) | 79eeceff | Dec 19–20, 2026 | Installed payload and selected traces | Plugin tree 906ee6a9 matches tested local revision 2e242b99 |
| Private case reconstructions, local browser probes, masked patches and ratings | Dec 19–20, 2026 | Dec 19–20, 2026 | Outcome tables and targeted traces | Evidence below. [PR #187](https://github.com/Nowely/agent-skills/pull/187) carries the detailed anonymized results and limitations |

## Rounds

Codex, GPT-6.3 Astra high for authors and engineering review, GPT-6.1 Terra medium for operational evidence. Count one cause once, even if several symptoms follow. A required correction is a reviewer judgment. No personal acceptance rate was measured. Token comparisons below exclude cached input. The cases were reconstructed on real code with local fixtures. There were no production orders.

1. **Compare packages.** Six deliveries on three familiar cases. The 198-word version tied on layout, was preferred on reset behaviour and lost on a cross-repository feature to the 1,295-word version. One trial per cell and differences beyond prompt length. Both authors kept parallel network representations. A fresh solo control, like an earlier solo fork, used one nested selection but missed pagination. Two judges agreed on readiness and preferred different solo designs for architecture.
2. **Isolate the proposed cause.** Twelve single-author runs in three blocks, crossing presence of the short text with early or delayed delivery of a factual map. Delegation was disabled. Parallel writes occurred in 3/6 without text and 2/6 with it. Neither factor cleared the predeclared two-of-three difference in both strata. Every first update handler came after the map. Only 4/12 passed the independent harness, exactly the four that fetched page two. This harness cannot rank the network designs.
3. **Restore real delegation.** On a list alignment change, solo and team had zero required corrections. The team used six helpers and 3.34× the uncached input. On a catalog migration, the team took 16:01 against 20:47, used 3.76× the input and had one cause for return against two. Its new pagination contract violation failed the no-new-loss condition. Both clarifications survived in the team outputs. The text reached all 14 helpers still active after clarification.
4. **Separate architecture from correctness.** One review per method on each of five problematic and two control diffs. The pricing diff used reconstructed function snapshots with incomplete type provenance. Historical targets and reproduced defects were scored separately. Ordinary review found 2/3 and 2/3, architecture-first 3/3 and 1/3, design-before-diff 1/3 and 0/3. All preserved both controls. No method reached 5/6. The ceiling of 10% false mandatory requests remains unresolved because some findings were disputed.
5. **Move the question earlier.** Ten solo first submissions on five paired tasks, with only one V5 bullet varied. Both groups passed 52 behavioural checks each, all relevant full suites and type checks. Two judges found zero required returns in either group. Two prompts suggested the critical check. The rule for broad adoption required gains on two tasks without losses. The owner selected the second wording for clarity after the null result. This is an editorial choice.

## Scorecard

| Part | Model and effort | Evidence and distinctive contribution | Disposition |
| --- | --- | --- | --- |
| Pilot and control | Astra 6.3 high, Terra 6.1 medium | Contrasting transition failures and an unprimed author exposed the historical fork's confounding | Retain separate readiness and architecture judgments |
| Trace review and matrix | Astra 6.3 high, Terra 6.1 medium | Authors chose the schema themselves. Crossing text with timing reversed the initial pattern | Drop the causal claim and stop repeating the same case |
| Field audit | Astra 6.3 high, Terra 6.1 medium | Browser and request probes revealed a separate regression despite fewer return causes | Keep delegation selective |
| Review and authorship judges | Astra 6.3 high | Agreement on all 18 target decisions, disagreement on other comments, no headroom on five author pairs | Keep one integrated review, drop mandatory redesign |
| Retrospectives and direction critics | Astra 6.3 high, Terra 6.1 medium | Separated confirmed outcomes from possible causes and identified an insensitive baseline | Stop trials. Some adjacent stages shared checkpoints |
| Delivery readers | Astra 6.3 high, Terra 6.1 medium | Clarified the owner of contract updates and distinguished quick checks from long checks. Preserved shared analyst duties | Retain the short workflow and report limitations |

Reopen on a concrete loss of an agreed decision, a repeated unnecessary mechanism in routine work or a demonstrated coverage gap. Compare the original choice with the brief, the ordinary caller and an executable counterexample before expanding the workflow.
