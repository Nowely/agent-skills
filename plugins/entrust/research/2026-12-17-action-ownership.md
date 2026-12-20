# First pilot candidate for engineering judgment

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra high, fresh Codex app-server contexts with local tools.
- **Scope:** First recommendations on an archived UI issue, followed by one coordinated delivery on a copy. No installation or release.

## Recommendation

Use the [Constitution](https://github.com/Nowely/agent-skills/blob/565b8647e325bf840564e3512e9bbcc78990561b/CONSTITUTION.md) and [coordinate](https://github.com/Nowely/agent-skills/blob/565b8647e325bf840564e3512e9bbcc78990561b/plugins/entrust/plugin/skills/coordinate/SKILL.md) with its [briefs](https://github.com/Nowely/agent-skills/blob/565b8647e325bf840564e3512e9bbcc78990561b/plugins/entrust/plugin/skills/coordinate/references/briefs.md) at **`565b8647e325bf840564e3512e9bbcc78990561b`** for a limited, supervised pilot. Keep the existing default outside the pilot. Review the first recommendation and the delivered patch. The revision is the identifier, since the candidate and the installed reference share version labels.

This is the first combination we recommend trying on real work. A material choice survived the handoff and review in the new exercise. Earlier results include missed decisions, extra work and an unresolved side effect. They do not support general replacement of the current defaults.

## Sources

| Evidence | Decision it informs |
| --- | --- |
| [Decision through delivery](2026-12-17-design-through-delivery.md#follow-up-on-the-published-candidate) | A known alternative can disappear from the first recommendation even after both designers discussed it. Keep this as an explicit risk. |
| [Simpler role brief](2026-12-17-critic-ablation.md) | Keep the 63-word passage with its duties. A full deletion did not exercise every duty. |
| [Optional implementation advice](2026-12-17-worker-suggestions.md) | Retain worker discretion. Requiring two diffs for every repair is not supported by the wider coverage check. |
| [Earlier solo work](2026-12-17-solo-integration-checks.md) | Both instructions left an adjacent change unresolved. The draft also missed behaviours the reference protected in two later probes. |
| [Existing verification](2026-12-17-overlapping-checks.md#could-an-ordinary-final-check-catch-the-loss) | A verifier found a real loss on a saved patch. The exercise did not justify adding a mandatory second review turn. |
| [Owner interventions](2026-12-17-owner-intervention-baseline.md) | Establish the denominator and keep first deliveries separate from later corrections. |
| Archived component, documentation, consumers and local tests | Reconstruct the issue before an upstream change. The request and owner choice were written for this exercise. |

## Rounds

### Before implementation

The reconstructed request described a broken secondary action and explicitly asked for a plan before edits. In the original component, both targets triggered the primary handler. A small historical change made both targets perform both actions. This worked for some callers, but it could also invoke a primary action when the user only wanted the secondary one. Participants received the earlier source, without the later change or a preferred outcome.

One solo author used [V5](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md). One coordinator used the candidate with an analyst and an architect. Both recommended separating the actions and preserving the larger target when the primary handler was absent. The coordinator also explained what a consumer relying on the old handler would lose and offered an alternative before implementation.

The default observation exposed both targets. The exercise tested whether the agents interpreted the consequences and retained them in their recommendations. It did not ask them to discover the targets with no cues.

The first responses took about 46 and 267 seconds respectively, including local tool time. There were 25 tool calls in the solo run and 135 across the team through the first recommendation. These are single observations. The team used a different process as well as a different Constitution. The solo run ended there. It cannot tell us which route would produce better code or whether the extra cost pays off.

### What reached the owner

The simulated owner chose separate actions and left the method open. The coordinator updated the contract, gave the worker the required behaviour and marked its design as replaceable. It commissioned a fresh reviewer and a verifier on the worker’s patch. The first handoff kept the choice without asking the owner to settle it again. The reviewer read the proposed design in the plan before inspecting the code, so a fresh context did not guarantee an independent design assessment. The edit reused the existing implementation for the action and its feedback, kept the public interface and left unrelated callers alone.

The worker, reviewers and owner-facing handoff used the same patch. Ten focused tests passed. The new tests failed on the original code. The verifier ran 24 browser observations, 23 distinct parameter sets. The coordinator also ran its own 24 distinct cases. The platform operation was simulated. The handoff identified that limitation and described the reset as checked in code. The plan retained a qualification about retrying after failure that the short handoff did not spell out. The claim that all other behaviour was preserved went beyond the cases checked.

After a general question about simplification, the coordinator suggested removing a redundant condition. It justified retaining the two interaction paths. It did not edit the patch again. The investigator checked the suggested change separately. The observed outputs matched. Neither assessor identified a substantial avoidable redesign on this case.

### What the investigator checked separately

The first submission and the smaller condition both passed focused type checks, ten tests and 17 browser cases with specified outcomes. An extra observation at the edge did not establish an independent target. The investigator checked failure followed by success on one instance and observed the feedback change and later clear. That does not measure an exact timeout or prove behaviour on a real system service.

| Deliberate fault on a disposable copy | Submitted tests |
| --- | --- |
| Restore the original defect or make both targets invoke both actions | Detected each |
| Narrow the working target for a neighbouring mode or lose the legacy click without a value | Detected each |
| Treat an empty value as supplied or render the control without content | Detected each |
| Leave a disabled action keyboard-accessible or freeze the feedback icon | Missed both |

The last two faults were visible in separate browser probes. The intact code behaved correctly. A short test added by the investigator caught the disabled-action fault. It was outside the team’s submission. These findings bound the lasting protection supplied by the tested files.

## Pilot boundaries

- **Use both paths deliberately.** Track solo work separately from tasks where the owner requests coordination. Include tasks where nobody asks for a preliminary plan, a real user-facing choice, an already settled priority and a routine change.
- **Look at the first response and the first delivery.** Record who noticed the consequence, what the owner had to point out, which guarantee reached the code and what remained after a neutral question. Count a worker miss corrected by the team before delivery separately from a miss that reached the owner.
- **Keep the cost visible.** Relative to the reference, whitespace-delimited word counts grow from 447 to 553 for the Constitution, 2,614 to 2,774 for the coordinator and 1,745 to 3,840 for the briefs. This measures file size. Record actual roles, repeated work, elapsed time and unnecessary approvals as separate costs.
- **Pause expansion** if a material agreed behaviour regresses, an action exceeds authority, a verification claim proves false or an important trade-off repeatedly disappears. Reproduce the earliest loss before proposing another rule. Prefer a shorter variant when a comparison capable of exposing a loss shows no material advantage for the longer one.

Use subsequent tasks and owner feedback to decide whether to promote, shorten or withdraw the candidate. A reduction in real owner corrections remains unmeasured.

## Scorecard

| Review | Disposition | What mattered |
| --- | --- | --- |
| Criterion | Adjust | The historical fix was a comparison, not a required outcome. Separate the simulated decision from what the agents inferred. |
| Two assessments | Keep | Both judged the first responses sufficient. The second reader preserved the team’s advantage in explaining a concrete compatibility cost. |
| Direction | Limit | Retain a supervised pilot and the existing default outside it. One successful handoff cannot settle earlier misses or prove the value of more roles. |
| Request and privacy checks | Qualify | The owner choice was simulated. The source and its historical parent were verified as public before publication. |
| Independent audit | Adjust | Record the cues in the default observation, the reviewer’s access to the plan and the qualification lost in the handoff. The two test gaps concern injected faults. |
