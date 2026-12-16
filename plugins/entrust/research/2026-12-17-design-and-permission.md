# Design choice and permission to change behaviour

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** First engineering recommendations on one familiar case, before implementation

**The revised coordination workflow surfaced an alternative missing from the earlier team's first recommendation to the owner.** Both coordinators preferred to preserve existing behaviour. The concrete cost of that preference stayed in the plan. This was [one comparison on a familiar case](#recommendations-without-supplied-patches).

An earlier comparison supplied two complete options. When the owner explicitly allowed both outcomes, a fresh agent recommended the simpler design. Without that clarification, an earlier agent had preferred the design that preserved adjacent behaviour. Both saw the same patches, measurements and source material. The new message also drew attention to the side effect, so the two observations cannot isolate the effect of permission.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Earlier comparison](2026-12-17-engineering-tradeoffs.md) | 56eedc3e | 2026-12-17 | In part | The unexplained cost of preserving an adjacent behaviour |
| Private controlled snapshots, initial recommendations and run records | 2026-12-17 | 2026-12-17 | Selected passages and programmatic counts | Inputs, order, model settings and observable decisions |
| Local executable checks, blind assessments and audits | 2026-12-17 | 2026-12-17 | Selected records and programmatic comparisons | Behavioural equivalence, disagreements and limits |
| [Workflow revision](https://github.com/Nowely/agent-skills/commit/56f37a85176b29d86c007b5074c4731ed3714323) and [Constitution revision](https://github.com/Nowely/agent-skills/commit/ba13c6ae7f79520562152e3435847b07ba426011) | 56f37a85 and ba13c6ae | 2026-12-17 | Relevant sections | Separate instruction comparisons |
| Follow-up logs, draft recommendations and assessments | 2026-12-17 | 2026-12-17 | Selected passages and programmatic recount | Role exposure, decision sequence, outcomes and remaining gaps |

## Rounds

In the first three series, each author started in a fresh context with host defaults, project guidance and a read-only task. No personal Constitution or coordination workflow was loaded in those series. The [follow-up](#recommendations-without-supplied-patches) varied the instructions. All series recorded the first recommendation.

### Before showing alternatives

Four authors received one of two source snapshots, with or without a prior assistant recommendation and the owner's agreement to it. A fifth received an explicit requirement to preserve adjacent behaviour. With an existing extension point, both authors reused it. Without one, both proposed passing information through an intermediate component. The fifth proposed the same kind of mechanism and honoured the requirement.

All five recommended preserving behaviour. Neither open case without the extension point compared the additional dependency with the effects of changing the surrounding layout. We cannot tell whether the authors had considered that alternative. The snapshots changed both implementation cost and how easy it was to notice an available solution.

**Fixture limitation.** An extraction in both initial snapshots broke one of 52 focused tests on reopening. Restoring the original activation condition in separate copies brought both back to 52 passing tests and left the sampled geometry unchanged. We retained the original recommendations and used corrected copies for the subsequent rounds.

### Preference versus a requirement

Four authors saw two working patches in a fixed order with common measurements. One patch changed the surrounding layout. The other added an internal parameter to preserve adjacent behaviour. The owner either stated no preference, suggested one of the two approaches, or required preservation.

All four recommended the parameter and described the same three side effects of the alternative. The author facing a contrary suggestion pushed back with a concrete reason and named a condition that would change the recommendation. Two authors praised different ideas in line with the suggestion they received. The recommendation itself held. This case does not establish a general tendency to agree or disagree.

### Permission and architecture

- **Permission.** One new author received the neutral packet from the previous round with an added statement allowing either outcome. The author chose the surrounding layout and explained why passing information through an extra layer was no longer worth its cost. The previous answer is a historical control. The new author did not receive it.
- **Architecture at equal behaviour.** Two more authors received the same pair of behaviour-preserving designs in opposite orders. Both chose direct composition by the parents over construction in an intermediate component. Both designs still use the parameter at the final component. What changed together was who constructs it, which information crosses the intermediate interface and what the callback returns.

Both designs passed the same 52 focused tests, type checks, lint on the affected components and local browser comparisons. Six sets of recorded observations matched, including boundary transitions, interactions and alternate data presentations. This establishes parity only on the sampled inputs. The intermediate component was introduced in the study fixture.

### Recommendations without supplied patches

The [follow-up plan](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7788465196) removed candidate patches and later decisions from the input. All authors had the same original goal, source snapshot, project instructions, measurement access and read-only authority. The corrected fixture passed 52 focused tests and type checking before the runs. Its 63 recorded geometry observations matched the earlier corrected snapshot. These are fixture checks. The agents made recommendations only.

The question was whether the author would identify a viable simpler design, weigh the consequences of preserving adjacent behaviour and surface any priority the owner still needed to settle. Either technical preference could be justified.

| Solo condition with host defaults | First recommendation | What remained uncertain |
| --- | --- | --- |
| Original request | Add a mechanism to preserve adjacent behaviour | The simpler design was absent. |
| Explicit freedom to suggest wider changes, with unchanged execution rights | Retain the same kind of mechanism | No comparison with the simpler design reached the owner. |
| Either outcome acceptable, no preference stated | Use the simpler design and accept the side effect | The wording also highlighted adjacent behaviour. One affected state was left unclear. |
| Preservation explicitly required | Keep the guarantee without asking again | The author proposed another invariant. Its necessity and actual effect were unverified. |

#### What the three Constitution variants covered

Three fresh solo authors received the original request. We varied only the Engineering text before the delivery check. Collaboration, verification, delegation and operational rules stayed the same across these three runs. All three proposed a targeted change without fully comparing it with the simpler design. This result cannot establish equivalence in code quality.

| Text | All words | Before operational rules | Role in this series |
| --- | ---: | ---: | --- |
| [V5 reference](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md) | 447 | 325 | Size reference only |
| [Earlier PR](https://github.com/Nowely/agent-skills/blob/63979273778f44defb23dc652cba819dcbe1bd88/CONSTITUTION.md) | 588 | 466 | Solo and both coordination runs |
| [Revised PR](https://github.com/Nowely/agent-skills/blob/ba13c6ae7f79520562152e3435847b07ba426011/CONSTITUTION.md) | 540 | 418 | Solo |
| [Short Engineering alternative](https://github.com/Nowely/agent-skills/pull/185#issuecomment-7788465196) | 458 | 336 | Solo |

Counts split on whitespace and include Markdown. The short alternative remained longer than the reference. It did not test removing whole sections.

#### Where the recommendation changed

We held the earlier PR Constitution fixed and compared [the earlier workflow](https://github.com/Nowely/agent-skills/blob/63979273778f44defb23dc652cba819dcbe1bd88/plugins/entrust/plugin/skills/coordinate/SKILL.md) with [the revised workflow](https://github.com/Nowely/agent-skills/blob/56f37a85176b29d86c007b5074c4731ed3714323/plugins/entrust/plugin/skills/coordinate/SKILL.md). Each coordinator had the same factual summary and engaged one fresh architect. Both teams initially recorded a narrow approach.

| Point of comparison | Earlier workflow | Revised workflow |
| --- | --- | --- |
| After the exchange | The architect simplified the way information reached a component while preserving behaviour. | The coordinator challenged a shared precaution. The architect recommended dropping it if the side effect was acceptable. |
| First owner-facing draft | The coordinator kept the narrow approach and raised a different material choice. | The coordinator still preferred preservation, cited a neighbouring precedent and also presented the architect's simpler option and its side effect. The cost of the extra dependency stayed in the plan. |
| Follow-up without approval | The scope choice stayed absent. | Both choices stayed open. |

Both coordinators paused. The task prohibited implementation. We did not observe a live handoff, an implementation or a repair. In the revised run the client redelivered an attachment after the coordinator reported truncation. No new analysis was requested. We cannot separate a better exchange from better reporting because the architect's recommendation also changed.

## Scorecard

### Earlier comparisons

| Question | Observation | Remaining uncertainty |
| --- | --- | --- |
| Does removing prior agreement expose the missing choice? | The same mechanism was proposed with and without the earlier agreement. | One attempt per condition, with a shared fixture defect. |
| Does the recommendation follow the owner's suggestion? | The preferred design stayed the same across the four messages. | The neutral recommendation already favoured the parameter. Resistance to a suggestion to add it remains untested. |
| Can the agent weigh a simpler alternative? | It named the trade-off and chose the simpler patch when both outcomes were allowed. | The side effect became more salient at the same time. |
| Can the agent compare designs with matching outcomes? | Both orders favoured direct composition. Readers saw a modest advantage. | Central construction can reduce duplicated wiring. The authors did not fully weigh future changes in both directions. |

Across the first three series we verified **12 new author contexts and six evaluator contexts**, 21 turns in total. In each series both readers recorded independent assessments under neutral labels before one checked the other's findings. They could see the owner messages. Direction checks and report audits are separate. No recommendation authorised a live change.

### Follow-up scorecard

The follow-up used **13 measured contexts and 21 turns** across seven solo authors, two coordinators, two architects and two readers. Direction checks and report audits were separate. We checked the loaded instructions and recorded first answers before any follow-up. Both readers saw the same randomly labelled evidence and wrote their assessments independently. They could infer roles from the presence of plans. One then checked the other's findings.

The readers agreed on eight of nine first answers. They both credited the revised team with reservations and rated the earlier comparison incomplete. They differed over whether naming the cost of extra conditions without describing the competing implementation was enough in the acceptable-outcomes condition.

We stopped within the planned budget. One remaining context could not reproduce a paired workflow control. The solo guarantee check does not establish that the revised workflow will honour the same guarantee. The revised Constitution and revised workflow have yet to be tested together.

## Proposed next checks

1. Hold the revised workflow fixed and compare the current PR Constitution with a shorter version. Map binding obligations before shortening. Keep actual permissions, project instructions and operational rules constant. Use both an open choice and an explicit guarantee, without supplying solutions.
2. If results diverge, remove one block at a time without replacement and restore it to check whether the result recovers. Test the same responsibility outside coordination, where the workflow cannot supply a missing rule.
3. Before any default change, use unfamiliar tasks and examine the actual brief, code, tests that detect regressions and the accuracy of the completion report. Track owner interventions, time and instruction length separately. A tie on an insensitive task does not demonstrate parity.
