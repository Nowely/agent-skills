# Design choice and permission to change behaviour

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** First engineering recommendations on one familiar case, before implementation

**When the owner explicitly allowed both outcomes, a fresh agent recommended the simpler design.** Without that clarification, an earlier agent had preferred the design that preserved adjacent behaviour. Both saw the same patches, measurements and source material. The new message also drew attention to the side effect, so the two observations cannot isolate the effect of permission.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Earlier comparison](2026-12-17-engineering-tradeoffs.md) | 56eedc3e | 2026-12-17 | In part | The unexplained cost of preserving an adjacent behaviour |
| Private controlled snapshots, initial recommendations and run records | 2026-12-17 | 2026-12-17 | Selected passages and programmatic counts | Inputs, order, model settings and observable decisions |
| Local executable checks, blind assessments and audits | 2026-12-17 | 2026-12-17 | Selected records and programmatic comparisons | Behavioural equivalence, disagreements and limits |

## Rounds

Each author started in a fresh context with the host defaults, project guidance and a read-only task. No personal Constitution or coordination workflow was loaded. The unit of observation was the first recommendation. These runs do not establish how the proposed PR instructions perform.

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

## Scorecard

| Question | Observation | Remaining uncertainty |
| --- | --- | --- |
| Does removing prior agreement expose the missing choice? | The same mechanism was proposed with and without the earlier agreement. | One attempt per condition, with a shared fixture defect. |
| Does the recommendation follow the owner's suggestion? | The preferred design stayed the same across the four messages. | The neutral recommendation already favoured the parameter. Resistance to a suggestion to add it remains untested. |
| Can the agent weigh a simpler alternative? | It named the trade-off and chose the simpler patch when both outcomes were allowed. | The side effect became more salient at the same time. |
| Can the agent compare designs with matching outcomes? | Both orders favoured direct composition. Readers saw a modest advantage. | Central construction can reduce duplicated wiring. The authors did not fully weigh future changes in both directions. |

Across the three series we verified **12 new author contexts and six evaluator contexts**, 21 turns in total. In each series both readers recorded independent assessments under neutral labels before one checked the other's findings. They could see the owner messages. Direction checks and report audits are separate. No recommendation authorised a live change.

**Next question.** Will an agent surface a simpler design on its own when a material effect still needs approval? Test on unseen cases without supplying options or later decisions. Record what first appears in the design, what reaches the owner and what the worker is actually authorised to do. Keep a case with a confirmed guarantee and a routine case to detect unnecessary escalation.
