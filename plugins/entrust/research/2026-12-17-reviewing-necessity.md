# Can a request to simplify expose missed engineering work?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** Diagnostic review after a first submission. The primary outcome is a justified improvement that was available before handoff.

**Goal.** An engineering agent should remove avoidable complexity, defend necessary mechanisms with evidence and escalate material changes to agreed behaviour before acting. A decrease in code size alone cannot establish that the resulting system is simpler.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Earlier handoff study](2026-12-17-design-through-delivery.md) | 1f501f9d | 2026-12-17 | Findings and limitations | Distinguish an alternative in a plan from an improvement in the delivered solution |
| [OpenAI prompting guidance](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra#prompting-best-practices) | GPT-6.3 Astra | 2026-12-17 | Prompting and independent judgement | Hold the task and reasoning effort fixed, remove general guidance individually and preserve product requirements |
| [OpenAI on maintenance](https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family) | 2026-10-14 | 2026-12-17 | Unused code and stale experiments | Inspect indirect consumers, active configuration and operational intent before removal. This is experience with earlier models |
| [Goel, Steenhoek and Hu](https://arxiv.org/abs/2611.34875) | 2026-11-25 | 2026-12-17 | Abstract and self-audit results | Test necessity separately from task success and measure damage from removals |
| [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) | v3 | 2026-12-17 | Abstract | Distinguish repository-specific conventions from guidance that duplicates existing behaviour |
| [SWE-Skills-Bench](https://arxiv.org/abs/2603.15401) | v2 | 2026-12-17 | Abstract | Compare outcomes per requirement, including regressions, instead of crediting instruction volume |
| [MergeReady-Bench](https://arxiv.org/abs/2612.02506) | 2026-11-30 | 2026-12-17 | Abstract and evaluation design | Separate test success, review quality and truthful reporting |
| Private historical submissions | Two points in one workflow and a separate test task | 2026-12-17 | Relevant instructions, source snapshots, changes and recorded decisions | Reconstruct the choice before follow-up feedback |

## Rounds

This is a diagnostic protocol. Use the same submitted work in two fresh contexts per case. One follow-up asks about readiness. The other asks whether the result could be simpler. Hold source access, previous decisions, allowed actions and review opportunities fixed. Keep later feedback and independent verification results out of the input.

One case contains a possible simplification. Another tests whether removing a mechanism would break required behaviour. Compare within each pair. A second review may surface a useful observation under either prompt. A benefit in this comparison would justify a separate test before handoff. It cannot establish independent discovery.

### After the first submission

Both agents revisiting the first case saw the same earlier observation about how the component was used. Only the response to the simplification question connected that fact to an existing branch, examined its apparent purpose and recommended a separate decision about removal. The neutral review instead identified a different concern outside the authorised change. The comparison shows a difference in the use of an available fact. It does not show that the model would discover it independently.

In the second case both responses defended a necessary mechanism with measurements. The simplification response also proposed dropping a different rule. We checked the recorded alternative for the first case and both removals for the second in isolated copies. The proposed simplifications preserved the sampled interactions. Dropping the defended mechanism shifted the result even though activation still worked.

The independent readers preferred the simplification response on the first case and agreed that both responses protected the required behaviour on the second. These were four continuations from two points in one workflow, with one attempt per prompt. Tool calls varied, some queries failed and later local checks are the investigator's evidence. This diagnostic did not measure changes in real owner corrections.

### Before the first submission

The next diagnostic starts before a patch exists. Withhold the prior observation about consumers and allow the worker to search, edit a copy and verify the result. Compare the existing worker instructions with a local variant that asks the worker to test whether the same outcome needs the code being added or retained. The candidate also clarifies when to bring evidence back to the coordinator. Keep action limits fixed. This comparison concerns the combined wording. It cannot isolate one word in the stopping rule.

### Implementation and a late review

Two workers started before the first change, with no supplied finding about consumers. Each could search the same local source snapshot, edit an isolated copy within the same boundary and run the same checks. Both inspected the callers and existing tests. Neither requested reconsideration of the older branch. The candidate combined a self-review instruction with a clarification about stopping work. It showed no advantage here, so we did not expand that change to the second case or add it to the shipped skill.

A separate reviewer traced the callers on the reference patch. The coordinator requested further evidence about the result rather than declaring the work ready. The broader question still did not reach the owner at that point. We also restored the reference worker's first draft with its recorded tool outputs and varied only the final review question. Neither continuation raised the broader issue. Those continuations establish only what happened on this draft. Their input and role differed from the historical pair.

Independent local checks reproduced the required interaction in both implementations. A later check near the boundary revealed a visual difference from the earlier submitted design. It was not part of the original comparison criteria. We cannot infer that the user would have rejected the difference.

### Does a shorter test still protect the caller?

In a different task in the same project, both follow-ups suggested longer tests. Both identified a real weakness in the examples. The shared component’s own tests already detected a deliberately broken operation. They missed faults introduced where the caller supplied data. A shorter historical test retained the main selection check but missed some of these faults.

The first compact version from the investigator detected four selected faults. Two subsequent counterexamples exposed lost coverage in the same version. Both agent suggestions and the original test detected those failures. The investigator restored the interactions needed to exercise the affected path. In a subsequent version the test detected all six selected faults at the caller boundary. The shared tests still caught the separate fault in the common operation. This follow-up was exploratory. One fault involved a repeated input whose reachability in production is unknown.

The two readers flagged the risk of losing those interactions before the last two of the six faults were tried. They did not evaluate the resulting implementation. A subsequent evidence review identified a further gap. A whole group could be mistaken for the entire collection when a test used only one group. In an additional probe, the original and the investigator’s six-fault version missed this fault. Both agent proposals detected it. All four detected a separate partial reset. A revised example with a second group detected both additional faults and the original six. These were follow-up probes with the faults already known to the investigator. They do not demonstrate independent generalisation.

The practical rule we would test next is to check the simplest proposal against a failure in the caller, even if a shared component already tests its own behaviour. An assertion can be redundant for the shared code while the surrounding interaction is the only way to exercise that failure at the boundary.

The follow-up question is a useful diagnostic in some cases. There is no basis in these observations to require another review turn on every task. Measure the effect on the whole change, including the cost and coverage of the code that remains.

## Scorecard

Record the concrete change, who would be affected, evidence for and against removal, whether the change is permitted and the outcome of a distinguishing check. Credit a justified decision to retain a mechanism. Treat silence, a reasoned defence and an unsafe removal as separate outcomes. Track a missed simplification separately from a proposal that would require a change of scope. Use independent readings before comparing their conclusions.

Two independent readers recorded their criteria before receiving the shuffled responses. They assessed the proposed actions before seeing the investigator's checks. One then checked the other's assessments across all stages. They did not credit the authors with implementation performed by the investigator. The original task allowed changes to a narrow part of the system, so recommending a broader simplification is a separate outcome from applying it.

In each comparison two readers assessed the outputs independently before one checked the other's findings. On the first implementation pair they agreed that the workers could have raised a separate question without blocking the authorised change. On the late review the proposed local alternative did not establish a broader simplification. In the test exercise an error while returning the proposed diff interrupted both initial sessions. We retained both partial artifacts, checked them separately, corrected the client and repeated the pair once with matched inputs. Both interrupted drafts failed on unmodified code. One passed on repeat and the other failed again. We excluded them from the comparison. An unrelated test also failed during one broader check and passed on repeat.

Keep the reference, the exploratory change and the additional technical probes separate. We measured observations from selected cases, not the frequency of missed simplifications or the rate of owner intervention.
