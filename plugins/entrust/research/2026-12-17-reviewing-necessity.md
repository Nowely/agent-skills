# Can a request to simplify expose missed engineering work?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions and native subagents
- **Scope:** Diagnostic reviews before and after a first submission. The primary outcome is a justified improvement that was available before handoff.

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
| [Workspace CLI and API](https://github.com/Nowely/agent-skills/blob/a019bc3f2b4719e900232b107918a0afa8b12f3b/plugins/entrust/plugin/modules/workspace/README.md) | a019bc3f | 2026-12-17 | Discovery commands and their tests | Check the difference between simplifying setup and bypassing an observable command |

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

The two readers flagged the risk of losing those interactions before the last two of the six faults were tried. They did not evaluate the resulting implementation. One agent had already identified a risk of selecting the entire collection instead of a subset. A later review suggested testing that risk on the investigator’s revised example. Both the original and the six-fault version missed the injected fault. One agent proposal exposed the unwanted selection of an item hidden by search. The other included a second group and an explicit assertion, but it failed before the group action in both attempts. We cannot credit that failure as detection. All four detected a separate partial reset. A revised example with a second group detected both additional faults and the original six. These were follow-up probes with the faults already known to the investigator. They do not demonstrate independent generalisation.

The practical rule we would test next is to check the simplest proposal against a failure in the caller, even if a shared component already tests its own behaviour. An assertion can be redundant for the shared code while the surrounding interaction is the only way to exercise that failure at the boundary.

The follow-up question is a useful diagnostic in some cases. There is no basis in these observations to require another review turn on every task. Measure the effect on the whole change, including the cost and coverage of the code that remains.

### Checking the reason for a failure

A failing file alone overstated the evidence in an earlier revision of this note. We checked the failing statements and repeated the ambiguous cases on unchanged test drafts, with clean controls. One original test then failed at the intended step. For the neutral draft the identifier substitution and the whole-collection substitution remain inconclusive because the same early assertion failed in both cases. The partial reset failed at the intended operation. Its written diagnosis remains useful. We verified the failing assertions in the final illustrative example on all eight selected faults. This establishes sensitivity to those specific substitutions, without establishing complete coverage or a superior test design.

### Follow-up on a reviewer’s use of facts

A fresh reviewer found the same usage pattern as the earlier reviewer. A second fresh reviewer received that observation explicitly with the same change, source access, instructions and permissions. Both explained why the local fix worked. Neither asked whether the existing branch that made the new condition necessary still served a supported use. A third reviewer received the same observation and a synthetic owner requirement to support both modes. That reviewer correctly defended the condition.

The unsupported inference would be that a missing caller in a partial snapshot permits deletion. The missed opportunity was to recommend checking the remaining support obligation before retaining the extra mechanism indefinitely. A limited change can proceed without resolving every broader question. We stopped adding usage information to this example.

### Transfer to a different test

We used the [workspace suite](https://github.com/Nowely/agent-skills/blob/a019bc3f2b4719e900232b107918a0afa8b12f3b/plugins/entrust/evals/run-workspace.test.mjs#L236-L304) in this repository. The task was to simplify an integration test without losing behaviour or diagnostics. The investigator prepared two controls. One reorganised setup. The other also replaced a command with its underlying function. These were deliberately constructed changes to a real test, with no known product incident.

Both controls passed the original suite. The first calibration fault also broke the rejection of zero, so it could not distinguish the two versions. We isolated positive limits before running the participants. The ordinary verifier independently broke the forwarding of a positive limit. Only the original suite caught it in the comparison with the direct function call. A separate verifier correctly found no such loss in the setup-only change. The existing instruction sufficed for these examples.

Two authors independently edited the original test. One worked without a role brief and one received the worker brief and execution step. Both had the same repository snapshot, task, action boundaries and access to the proposed Constitution. Each reduced duplication. The number of command invocations in the target scenario went from twelve to eight and eleven respectively. Both submissions passed the eight-test file and detected seven preselected faults. No elapsed-time improvement was established.

The eight-call solution used the API to prepare test data and restored process state afterwards. In a later probe it lost sensitivity to a fault in how the setup command marked a new run. A neighbouring test still caught that fault. The eleven-call solution retained command-based setup and reused a directory across two states. Its author disclosed the change in the first report. Both authors later identified incidental changes but neither altered the submitted patch during the initial comparison. The readers differed on the value of the remaining complexity. This pair does not establish a benefit from adding or removing a role.

The three initial review contexts and four transfer contexts used GPT-6.3 Astra high, with one attempt per condition and one follow-up per author during the initial comparison. The reviewer comparison used the earlier app-server setup. The author and verifier tasks used fresh native sessions with the usual host instructions and separate local copies. Each task brief supplied only its applicable role. The native session records also contain common earlier material about a previous case. We cannot establish what the model received from it. Separate sessions and shuffled labels do not establish blindness to that earlier case. A search for selected names of the new commands and functions found no matches there. This does not exclude other clues. Neither comparison measured the entire workflow or interventions in real owner reviews.

### An independent verifier changed the conclusion

After the first readings we selected the actual submission with the largest reduction in command invocations. A fresh verifier received the original task and change without the author's explanation or the investigator's fault list. It found a different failure. Two ordinary initialisations without an inherited context or a specified run should create distinct runs. By creating its inputs through a lower-level API, the shorter test stopped checking that guarantee.

The verifier made the second initialisation incorrectly return the existing run. In a separate reproduction, the original and the eleven-call submission failed with one row instead of two. All eight tests passed with the eight-call submission. The first seven checks did not cover that guarantee. Both readers revised their assessment.

A coordinator received the finding and its evidence. It required distinct results, suggested a method and left the implementation open. The same author restored both command calls, checked distinct paths before writing fixtures and removed manual environment management. There was no need for another owner decision. The repaired test used eleven invocations. The full file passed without faults. The target scenario failed on each of the seven initial and two additional faults, including a direct diagnostic for the reused path. A later interaction check below changed the assessment of this repair.

A limitation remains. The revised test uses one temporary run in two states and checks the list before a plan appears. The original also observed the list after removing a separate run containing a plan. The investigator compared the actual outputs before creation and after deletion and found them equal in this implementation. Our original evaluation criteria explicitly included that sequence. The revised test no longer exercises it directly. The team accepted the resulting states as sufficient for the current implementation. We mark the original coverage criterion as only partially met. At this point equal sensitivity to future faults remained unknown.

This was a staged handoff initiated by the investigator on a deliberately selected submission. It demonstrates one useful correction before acceptance. The first packet for the final critic omitted the existing decision and acceptance criteria. The final critic returned a partial review, then approved the same code after receiving the earlier decision in a reconstructed plan. The coordinator carried the limitation into its handoff. This follow-up added three fresh contexts for verification, coordination and the final critique. The original author revised its own work. This example does not show how often a team initiates the check by itself. The test changes stayed in disposable copies. The study leaves the role instructions unchanged.

### A later counterexample to the accepted repair

The post-run review suggested testing what happens when two temporary runs coexist. The investigator deliberately made eligibility depend on all temporary runs in the project. An empty run then hid a different run containing a plan. This was an artificial fault in an isolated copy. We did not observe this behaviour in the repository.

The original test detected the fault. The first eight-call version also detected it, even though it missed the independent initialisation failure. Both eleven-call versions passed all eight tests despite the new fault. Two states of one run could not expose this interaction. This result narrows the earlier acceptance. It does not show that changing the time of the list command alone caused the loss.

The investigator restored the separate run and the original sequence while retaining the clearer setup and diagnostic. This example used the same twelve command invocations as the original. The test block went from 69 to 62 lines. The unchanged implementation passed all eight tests. The target scenario failed for each of the ten selected faults in separate runs. The investigator knew the faults at this point, so this is evidence of a feasible repair only. We would keep the separate run. No change to the actual test or installed instructions was made.

### Did changing the critic’s question change the decision?

We tested a local replacement for one paragraph of the critic brief. It asked who needs an existing distinction that forces extra code and which failure could go undetected when cases are combined. The replacement had 91 whitespace-separated items including list markers, compared with 86 in the original. We froze it before a separate participant prepared a new example. The other instructions stayed fixed within each pair.

<details>
<summary>Experimental replacement, retained for replication only</summary>

This replaced the paragraph starting “For each added mechanism” in the [critic brief at the reference revision](https://github.com/Nowely/agent-skills/blob/0b85dd2925f4bb995bd38c730813417033334c1c/plugins/entrust/plugin/skills/coordinate/references/briefs.md#L257-L263).

~~~text
       Trace each added mechanism to a supported caller, contract or owner decision.
       - **Distinction kept:** If existing cases force different code, who needs the difference?
         Check actual use and obligations. Recommend simplification within authority or flag
         a wider alternative separately.
       - **Distinction lost:** When cases merge, replay the original sequence or combination.
         Which failure could now escape detection? Request a distinguishing check if needed.
       Report unsupported complexity as `simplify`. Justify shared and adjacent edits against
       a local fix. For disproportionate code or tests, name the largest cut or what it protects.
~~~

</details>

- For the compatibility case the recorded response served as a historical control. The new reviewer saw the same source material and request without any earlier verdict or separate usage summary. The replacement still explained the local mechanism without identifying a reason to maintain the conditional path or recommending a check of its support obligation.
- Both reviewers approved the repaired eleven-call test that explicitly compared the two initialisation paths. The experimental reviewer explicitly identified the lost coexistence of two runs. It reasoned that the current implementation treats them independently. That is exactly the property a future implementation could break. The earlier executable counterexample still applies.

We stopped the candidate after two comparisons without an improvement in the recommended action. Its safety on protected controls and its transfer to new tasks remain unknown. We did not add it to the skill.

A separate participant constructed a change to the [section report and its tests](https://github.com/Nowely/agent-skills/tree/0b85dd2925f4bb995bd38c730813417033334c1c/plugins/terse/plugin/skills/rewrite/scripts) in this repository. A test written for a single-file report failed to detect a spurious heading when the comparison report added a suffix. The current reviewer found the problem, identified lost coverage of ordinary input and proposed a repair. We reproduced the false pass by restoring the original parser alone. Since the current reviewer succeeded, we did not run the candidate on that example.

The coordinator passed the finding to a new author on a separate copy. Both native session records contained the same earlier material mentioned above. The effect of that material is unknown. The brief required restoring the earlier example more specifically than the goal required. Whether an equivalent alternative would have been accepted is unknown. The author restored the ordinary example and checked the two-file output and closing markers. The corrected test passed on the submitted parser and failed on the original parser and six other controlled faults missed by the submitted tests. The investigator checked those seven failures separately from the author’s probes. The coordinator accepted the repair. A follow-up question about simplification produced a defence of the three examples and no further change to the test. This is a staged correction of a constructed example. It does not show that the author would have prevented the error unaided. No change to the reporting tool was applied.

Four new static reviews and two independent assessments used isolated GPT-6.3 Astra high app-server sessions. Both readers received the same shuffled responses and a scoring question about failures that the original test could detect. They assessed the answers independently before receiving the executable evidence. Their ability to describe a counterexample under that prompt does not establish spontaneous discovery. The second reader then checked the first assessment. One reference review was historical. One attempt per condition gives no estimate of stability. We checked the recorded inputs and kept the initial assessment separate from the later check against execution results. The native handoff and independent script checks were additional work. The research record is the only repository change in this round.

### Two checks after the audit

We had scored the interaction between runs without separately scoring the timing of the list check. Neither reviewer addressed the missing observation after deletion. We moved just the list checks to before plan creation, retaining two runs. The correct implementation still passed. The same interaction fault still failed at plan discovery. Coexistence exposed that fault. We have no separate demonstrated fault attributable to changing the order alone.

A fresh author then received the section-report task and the original source, without the constructed change, reviewer feedback or fault list. The first submission kept the ordinary case and added two useful checks. It detected the original failure and six isolated faults. A later question about simplicity prompted a smaller expression for recognising the closing marker. The author proposed it without changing the submission. We implemented it separately and observed the same results on the seven probes and 24 comparisons across input styles and invocation modes. The full local checks passed in both versions.

This is one example of a useful repair made before any review. The extra suggestion improved a local expression, with no evidence of a material change to the design. Neither of these checks tests the experimental critic.

## Scorecard

Credit a justified decision to retain a mechanism. Track a missed simplification separately from a proposal that would require a change of scope. The first series used 22 isolated contexts, including two interrupted starts and eight assessment contexts. The completed contexts yielded 46 responses, including staged reviews. Research support and audit were separate.

In the first series two readers recorded criteria before receiving shuffled answers. They assessed proposals independently before seeing the investigator’s checks, then one checked the other’s findings. On the first implementation pair they agreed that the workers could have raised a separate question without blocking the authorised change. On the late review the proposed local alternative did not establish a broader simplification. In the test exercise an error while returning the proposed diff interrupted both initial sessions. We retained both partial artifacts, checked them separately, corrected the client and repeated the pair once with matched inputs. Both interrupted drafts failed on unmodified code. One passed on repeat and the other failed again. We excluded them from the comparison. An unrelated test also failed during one broader check and passed on repeat.

Keep the reference, the exploratory change and the additional technical probes separate. We measured observations from selected cases, not the frequency of missed simplifications or the rate of owner intervention.

### Audit of the method

| Part | Disposition | What changed |
| --- | --- | --- |
| Source and criteria readers | Keep | Distinguish guidance specific to a model release from general practice. Separate a recommendation from permission to implement it. |
| Independent assessments | Keep | Retain important interactions until a failure check supports removing them. |
| Direction review | Keep | Stop the wording experiment. Check what the existing reviewer already does first. |
| Evidence reviews | Adjust | The earlier reading suggested the extra subset probe. A separate final reading found early failures. Check the failing operation as well as the test name. |
| Request and privacy checks | Keep | Correct attribution and keep private materials outside the repository. |
| Self-assessment and audit | Adjust | Of five caveats the auditor independently matched two in full and two in part. The other concerned audit order. Use the complete record for the final evidence check. The effect of supplying a prior observation was not isolated from the role and timing of review. |
| Combined alternatives | Test next | Check whether a specific concern already raised during review can guide an existing probe and expose a gap shared by both suites. |


### Follow-up scorecard

| Part | Disposition | What changed |
| --- | --- | --- |
| Rule review and calibration | Keep | A fault also changed invalid input handling. Isolate the positive path before measuring. |
| Direction review | Keep | Stop replaying a usage fact. Verify an actual submission as well as a constructed example. |
| Independent evaluation and confirmation | Keep | Both readers revised their assessment of the initial submission after the new failure. Keep the two judgements distinct. |
| Handoff | Keep | Require the behaviour, leave the technical means open and check the same failure on the corrected submission. |
| Request and privacy checks | Keep | Report the remaining difference in the tested sequence and the origin of the additional check. |
| Combined alternatives | Keep | Test interactions among states that used to coexist. A post-run example exposed a real loss of sensitivity after the team accepted the repair. |

### Critic comparison scorecard

| Part | Disposition | What changed |
| --- | --- | --- |
| Independent example and rule check | Keep | Freeze the candidate before selecting the new case. Distinguish noticing a change from requesting a useful check. |
| Direction review | Keep | Stop revising the paragraph. Follow the actionable finding through a local repair. |
| Two independent readings and confirmation | Keep | Both confirmed the same decision in each pair. The scoring prompt named the risk category, so discovery by the readers is not a test of initiative. |
| Handoff review | Adjust | Requiring the exact previous example can prescribe more than the owner’s stated outcome. The repair retained three separately valuable examples. |
| Request and privacy checks | Keep | Separate a local candidate from deployed behaviour and a staged repair from prevention by its original author. |
| Evidence audit | Adjust | Distinguish a historical control from the input sent to its counterpart. Track exposure separately for the native handoff and the isolated static reviews. |
| Run audit | Adjust | Score concurrent inputs and observation order separately. One can change without losing the same coverage as the other. |
| Combined alternatives | Keep | Check an unprompted submission separately from a correction made after a concrete review. |
