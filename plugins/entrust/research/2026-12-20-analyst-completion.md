# When the analyst can finish the draft

- **Date:** 2026-12-20
- **Models & Host:** Native Codex worker contexts recorded GPT-6.3 Astra high for analysts and judgment roles, GPT-6.1 Terra medium for narrow checks.
- **Scope:** First replies, open decisions and local reconstruction of delegated answers. No implementation trial or new coordinator session.

## Sources

| Source | Version | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Analyst](../plugin/skills/analyst/SKILL.md), invocation, workspace and adapter rules | eda5015 | 2026-12-20 | Whole skill, relevant caller and module sections | Existing completion and relay duties |
| [Earlier experiments](2026-12-20-analyst-experiments.md) and [handoff record](2026-12-20-analyst-handoff.md) | d7dbb996 | 2026-12-20 | Study notes, selected archived packets and answers | Reuse failure examples and distinguish earlier readings from tests of this revision |
| [Discussion](https://github.com/Nowely/agent-skills/pull/190) and [behavioral modeling proposal](https://github.com/Nowely/agent-skills/pull/188#issuecomment-7876542160) | 2026-12-20 | 2026-12-20 | Four comments and the original proposal | Choose one transition probe and a stop rule |
| Local test inputs | 2026-12-20 | 2026-12-20 | Two frozen UI packets, a settled CLI task and one new panel example | Distinguish scope, readability, completion and a real choice |

## Rounds

This was a diagnostic pilot. We used eight new first replies across four tasks, with three earlier replies for context. The comparison material from the earlier study came from its 800-word candidate. Each new reply used a fresh context. We checked the worker's copy of the skill and the returned artifacts. We did not rerun the ten-case study or attempt to infer population rates.

1. **Relay.** Count status, path and references in the return budget. When replacing the draft with a pointer frees enough space, the questions can stay in the message. Two archived handoffs reconstructed to the original 7,533 and 10,795 bytes. The local interface test rejected copies missing either the exact draft location or the condition on replacing questions. It checks instruction text. It cannot establish that either parent shows the owner the draft.
2. **Scope.** We tried tying observations to required outcomes and changing how the writer rereads the draft. The configuration reply asked whether to confirm a reset based on another workflow. The review reply asked whether to extend a reset to earlier selections. Its separate question about other processors had a plausible data-loss concern. We reverted both edits. The second and third configuration replies each returned an exact draft reference and inline questions.
3. **Completion.** Separate the settled path from unresolved requirements. In a fully specified command-line task, the analyst returned the output contract without asking for approval of the wording. In the design review, it covered both reset controls without asking to expand the reset. In the configuration task it still promised narrow-screen availability without evidence. The open network question was partly a missing backend fact. Do not infer a general improvement in scope or brevity.

The panel probe combined resizing, concurrent requests, failure and retry. Both the initial skill and the third iteration kept the latest request authoritative, preserved state across resizing and asked about the unresolved decision on leaving the page. We stopped there. No mandatory transition table was added.

**What reached the branch.** A preservation check questioned whether a new test for when to pause would silently drop a real choice. We restored the original confirmed-scenario question and the explicit pause for open requirements. Skipping wording confirmation applies only when required facts and choices are settled. Implementation still needs the applicable approval. The resulting instruction has 824 words, the same count as the PR starting point. Only the design-review task was run again on that exact text. It returned a ready draft with both reset controls, the intended direction of the size change and no question about earlier selections.

| Task | Earlier saved answer | Second iteration | Third iteration | After restoring pause conditions |
| --- | ---: | ---: | ---: | ---: |
| Configuration | 441 | 591 | 563 | — |
| Design review | 189 | 259 | 123 | 117 |
| Command output | 165 | — | 146 | — |

These are approximate visible word counts, including questions, with notes closed. We removed delivery metadata and link destinations, then counted word tokens with internal dots or hyphens retained. For new delegated replies we resolved the draft reference and appended substantive text from the return. The earlier saved answers used the same task inputs. This is a within-task reading aid, not a quality score. Both new configuration replies were longer than the archived one. The new network section combined several acceptance conditions with transport details. The new panel task had no earlier saved answer.

**Limits.** Cases are familiar or constructed. One generation per snapshot and task cannot separate a prompt effect from sampling. A longer draft can preserve more obligations. The main open problem is recognizing when a limitation of the current UI merits a question. Testing whether these requirements lead to fewer code defects remains separate work.

An independent reader compared labeled replies without the version key, first with supporting details folded. The final review draft was the easiest to use as written. The reader preferred the second configuration draft for locating network conditions, but the third described validation on order more precisely. These mixed results argue against picking a winner on length. A hidden panel warrants checking reachability. The sources did not commit to making the selection available at narrow widths. We distinguish flagging that risk from committing to a new requirement.

## Scorecard

| Part | Model | Question | Supported finding | Distinct contribution | Disposition |
| --- | --- | --- | --- | --- | --- |
| Direction | Astra high | What would change a decision? | Earlier scores did not settle scope | Stop the modeling trial if the baseline already captures the transition | Adopt |
| Preservation | Terra medium | Did the completion change preserve pauses? | The initial condition differed from the old wording | Restore the confirmed scenario and the open-requirements pause. Limit the exception to settled work | Adjust |
| Independent comparison | Astra high | Can a reader locate the conditions? | The shortest review response retained both reset controls | Different configuration replies won on lookup and precision | Adopt |
| Request and evidence check | Astra high | Which claims are supported by the replies? | The word counts reproduced. Only the design review ran on the final wording | Separate the earlier examples, the initial PR and the final text. This reader did not check execution logs | Adjust |
| Self-assessment | Primary agent | What could bias the interpretation? | Three of four state statements supported, one partial. Answers 3 and 7 supported, 1, 2, 4, 5 and 6 partial | No measurement of owner editing time and no general efficacy claim | Adjust |
| Audit | Terra medium | Do the record and limits match? | Eight analyst sessions. Five support sessions by the audit, with privacy remaining | Checked local reconstruction separately from real parent delivery. The roster alone does not establish concurrency | Adopt |
| Privacy | Terra medium | Is the public summary safe to share? | Only aggregate observations and constructed examples are included | Private source packets and traces stay local | Retain |

## Follow-up · What belongs in the draft?

**Sources.** On 2026-12-20 we read the analyst at `c072c02d`, the shared workspace schema, the [review](https://github.com/Nowely/agent-skills/pull/190#issuecomment-7877680232) and the two archived UI packets used above. We reused the third configuration reply, which preceded restoration of the pause wording, and the final design-review reply. Only the latter is an exact baseline for this revision.

**One trial.** We kept the six sections and 824 words. The variant instructed analysts to keep observations in verified facts and distinguish risks, missing facts, recommendations and owner decisions. For a promise inferred from the sources, the analyst had to identify a confirmed scenario that would fail without it. Two fresh Codex analysts ran once each. One independent critic read the pairs before seeing the version key. All three used GPT-6.3 Astra high.

| Task | Saved reply | Trial reply | What changed |
| --- | ---: | ---: | --- |
| Configuration | 563 | 275 | The hidden panel stayed a verification item. The draft also lost the expected outcome when reopening a saved configuration link. |
| Design review | 117 | 174 | Both reset controls remained. The trial asked whether the reset should apply to other processors and paused for an answer. |

Counts use the visible-word method above. The new configuration reply separated a backend question from product decisions. Its visible draft matched the contract with notes folded. The return contained a path to the file but omitted three detail blocks without identifying their precise location. This failed the relay check. No coordinator ran.

**Independent reading.** Before seeing the key, the critic preferred both saved replies for handoff. The shorter configuration response was easier to scan but omitted details that we later verified were in the contract. The existing link path was documented. Preserving the new fields on that path was an inferred acceptance condition in our check. The critic considered the effect on other processors worth noting but questioned whether it should block the review draft.

**Decision.** Keep the current instruction. The trial left both a possible scope extension and continuity of an existing flow in follow-up. It also narrowed which open decisions the owner would see. Two replies cannot establish causation. No implementation was tested.
