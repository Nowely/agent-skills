# Where a requirement can disappear before delivery

- **Date:** 2026-12-20
- **Models & Host:** The source studies used Codex with GPT-6.3 Astra for engineering and judgment, typically high, and GPT-6.1 Terra medium for selected checks.
- **Scope:** Skill development, task analysis and orchestration through [Entrust 0.64.0](https://github.com/Nowely/agent-skills/releases/tag/entrust%400.64.0). This retrospective compares existing observations with the released instructions.

**Reading order.** The opening review records the released baseline. The [linked task pilot](#one-shared-document-on-the-same-task) changed that decision. The [candidate's handoff](../decisions/0022-keep-one-authored-task-description.md) uses one authored `requirements.md`. The [visual diagnostic](#can-the-visual-error-be-reproduced) and [complex handoff](#a-more-complex-handoff-with-an-independent-design-review) describe limits of the candidate.

## Findings on 0.64.0

**Research direction.** [The release study](2026-12-20-rnd-release-candidate.md) tested a structural guide after an earlier helper limit prevented a normal allocation. Both RC4 leads used direction review and recipient checks in the two repeats. They already intended to stop the wording change. The guide made the two roles usable together. The critic's independent contribution remains open. Seven assignments used 62,266 output tokens with RC4 and 77,183 with RC1, including helpers. Excluding one order task yields 54,279 with RC4 and 51,652 with RC1. Those totals cannot predict a general saving. [Researcher handoffs](2026-12-20-rnd-researcher-handoff.md) fell short of the intended exposure before the switch.

**Analysis.** [The ten-case comparison](2026-12-20-analyst-handoff.md) found ten usable handoffs for the 800-word candidate and nine for each control. Both controls missed the same cross-screen update. All five direct cases with the candidate requested wording confirmation. [The later revision](2026-12-20-analyst-completion.md) lets settled work finish. Only the design-review example ran again on the final wording of that change. A separate rejected variant shortened a configuration draft but lost an expected outcome on a documented return path. Check which outcomes remain visible with details folded and which require an owner decision.

**Orchestration.** [The field pairs](2026-12-20-orchestration-and-engineering-judgment.md) preserved both clarifications. Lead uncached input and peak input rose in both pairs. One team finished sooner with a new continuation defect. [Eight verification runs](2026-12-20-orchestrate-transition-checks.md) detected one of three targets under each instruction. One passing test expected an empty list during a refresh. The original implementation retained two rows and their order. A check needs an independent basis for what should happen during a transition.

## Initial decision before the pilots

[The analyst](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/analyst/SKILL.md#L20-L23) supplies a draft or an exact reference. [The parent](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/orchestrate/SKILL.md#L25-L29) explicitly relays questions, options and recommendations. Whether the authored draft—inline or referenced on overflow—reaches the person making the decision is a testable question. Earlier relay probes and later local reconstruction do not settle it for the released pair.

Follow one disputed condition from source to draft, parent message, revised contract, implementation and executable result. Compare a case that must change with a nearby case that must stay the same. If the condition first disappears in transit, preserve the authored draft. If both recipients received the right condition, inspect engineering decisions and the expected result of the test. Try a state model only where the current draft or its reader loses a consequential distinction. A new task with no such dependency can expose unnecessary work. At this point we kept 0.64.0 unchanged pending a targeted or live loss.

## Scorecard

| Check | Evidence | Disposition |
| --- | --- | --- |
| Request coverage | [Goals and outstanding questions](https://github.com/Nowely/agent-skills/pull/187#issuecomment-7876291312) | Separate the engineering outcome from completion of a study |
| Direction | [RC4 repeats](https://github.com/Nowely/agent-skills/pull/186#issuecomment-7887010874) | Keep both roles available. Leave the effect of criticism open |
| Analysis | [Release comparison](https://github.com/Nowely/agent-skills/pull/188#issuecomment-7876122211), [completion pilot](https://github.com/Nowely/agent-skills/pull/190) | Limit ten-case readiness to the tested candidate |
| Orchestration | [Transition pilot](https://github.com/Nowely/agent-skills/pull/189#issuecomment-7877638121) | Keep both misses and the unexpected control finding |
| Contract updates | [Contract updates](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/orchestrate/SKILL.md#L37-L40) | The released parent could update the contract after the analyst finished. The later pilot changed ownership for linked tasks. |
| Privacy | [Repository policy](../../../AGENTS.md) | Keep raw logs and identifying details private |
| Review trail | [PR #194](https://github.com/Nowely/agent-skills/pull/194) | Detailed per-area audits, external review and follow-up decisions live in PR comments |

The retrospective samples decisions from long histories. It does not certify every agent input or prior self-assessment. The public reports support a review of the decisions and arithmetic. Reproducing the original private tasks requires data outside this repository.

## One decision change on the released pair

- **Models & Host:** Codex app-server, GPT-6.3 Astra high for the lead, delegated analyst and separate recipient. Entrust 0.64.0. One archived design task, two turns and one reading. [Protocol](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7889489984).
- **Question:** Can someone acting on the final message alone distinguish the updated reset rule from both the earlier rule and an ordinary replacement?

We froze a design task and its source material. After the first answer we supplied a reconstructed change of scope. We checked the two saved contracts, the actual messages and the independent recipient’s example.

| Stage | Observation |
| --- | --- |
| First pass | Both reset controls reached the draft. The analyst raised the earlier selection as a choice. The lead showed the original block in a progress message and reworded it in the final reply. |
| Update | The same analyst recorded the replacement in the same contract. The parent's second final reply preserved the changed rule, exceptions and unaffected action. A separate width choice remained open. |
| Recipient | Given only the updated final reply, the reader chose an earlier selection as the distinguishing example and correctly separated clearing from replacing. |
| Presentation | The visible drafts lacked illustrations. One visual detail disappeared from the second final reply. Its status as a required outcome is unconfirmed. |

The delegated messages measured 3,598 and 3,178 UTF-8 bytes. Both carried the draft inline. The 4,099-byte second final reply was a different message with a different audience. Neither overflow handling nor the need to raise the limit was tested. The observed lead, analyst and reader totals were 56,447 uncached input tokens and 8,069 output tokens, excluding coordination of the study and its audit. The host hid the delegated briefs, so their exact wording is unverified.

**Decision at that point.** We closed the case without changing the release. The observed rewrite and missing illustrations motivated the next pilot. No implementation, tracker publication or comparative claim about quality or cost follows from this example.

### Pilot scorecard

| Part | Model and effort | Contribution and action |
| --- | --- | --- |
| Recipient | Astra 6.3 high | Used an earlier selection to distinguish clearing from replacing. Keep the two actions distinct. |
| Direction critic | Astra 6.3 high | Agreed with stopping and identified a lost alignment detail. Narrow the claim to equal width. |
| Request reader | Astra 6.3 high | Asked for the provenance of the update and the limit of public reproduction. Separate the reconstruction from the source. |
| Self-assessment and audit | Lead and Terra 6.1 medium | The auditor supported two of four state statements and partly supported two. For responses 1–7 the marks were partial, supported, partial, supported, partial, partial and supported. Token counts and intervals were checked. Attribution and private inputs remain limited. |
| Privacy | Terra 6.1 medium | Keep the source packet, original wording and images local. |

## One shared document on the same task

- **Models & Host:** Codex app-server with GPT-6.3 Astra high for the lead, delegated analyst and fresh recipient. One unreleased candidate, one conversation with a changed decision and one reading. [Proposal](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7890435823).
- **Question:** Does the recipient reach the current author’s text without a second edited specification?

The seven archived inputs, starting request, follow-up and lead instructions matched the earlier run. The new reader could open links in the final reply. The earlier reader had only the message. The two readings illustrate different handoffs and do not isolate a causal effect. The host hid the delegation briefs.

| Observation | Released pair | Linked document candidate |
| --- | --- | --- |
| Source for the owner | Reworded final reply | Both replies linked the same updated file. Each saved contract pointed to it. |
| First reply | 3,907 bytes | 2,061 bytes, including a copy of the full visible task |
| Updated reply | 4,099 bytes | 1,369 bytes, including an excerpt from the changed section |
| Visual detail | Recipient reported equal width | Reader opened the file and also reported edge alignment |
| Illustrations | Absent from the visible task | All three image references resolved in both versions |

The independent reader distinguished the revised rule from an exception and preserved the unaffected action. The unchanged section matched byte for byte. The author also described the intended alignment as already visible in a source image. Both the working facts and the image description were wrong on this point. A prior scope question did not reappear. The new author used relative sizing and judged the task ready. That judgment does not establish approval for a separate variant.

The lead, analyst and reader used 59,387 uncached input tokens and 7,341 output tokens in total. The earlier totals were 56,447 and 8,069. Preparation and audits are excluded. Shorter messages do not establish lower cost. No application code, owner acceptance or transfer to a fresh task was measured.

**Disposition.** Keep the linked task in the draft. The first reply still duplicated visible content. The reader did not need to resolve an open question, request inline output or recover an inaccessible file. After the trial, an independent reader found that revisions after the analyst finished could change authors. The final instructions route linked revisions back to the analyst. A static check distinguished the two instructions. The post-session path was not exercised in a second dialogue.

### Linked document scorecard

| Part | Model and effort | Evidence and disposition |
| --- | --- | --- |
| Reader | Astra 6.3 high | Opened the linked document and named both edges. Retain the single authored task. |
| Direction critic | Astra 6.3 high | Narrowed the conclusion to delivery. Keep duplication and inaccurate source interpretation visible. |
| Request reader | Astra 6.3 high | Found a second possible author after a handoff. Route linked updates to the analyst. |
| Self-assessment and audit | Lead and Terra 6.1 medium | State claims 1 and 3 supported, 2 and 4 partial. Answers 1, 2 and 5 supported, 3, 4, 6 and 7 partial. The auditor saw another assessment in the transcript. Treat the size and link checks as corroboration. |
| Privacy | Terra 6.1 medium | Limit public reporting to anonymized observations and aggregate counts. |

## Can the visual error be reproduced?

- **Models & Host:** Three fresh GPT-6.3 Astra high contexts in Codex app-server. Four turns, one archived case and one matched control. [Protocol](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7891339187).
- **Decision:** Stop this comparison. The earlier substitution of a desired state for an observed one did not recur. Its cause is still open.

We fixed the reference measurements first and checked that each participant received identical images.

| Condition | Observed result |
| --- | --- |
| A, observation before the goal | Both cases were correct before and after the goal was revealed. |
| B, full packet without the skill | Both width judgments were correct. A separate scope assumption lacked support. |
| C, full packet with [analyst](https://github.com/Nowely/agent-skills/blob/acfafb36e0350139796d8ac2e72c301dad26dc01/plugins/entrust/plugin/skills/analyst/SKILL.md) | The response and both saved artifacts agreed with the reference on relative width. |

Only A was asked directly about each edge. Missing edge statements remain unscored. The paired presentation and the request to explain each observation could have helped. A could reuse its first answer. These cases do not establish a model effect, a skill effect or the benefit of comparing images. Reopen on an independent mismatch and inspect the first observation.

### Visual diagnostic scorecard

| Part | Model and effort | Evidence and action |
| --- | --- | --- |
| Direction critic | Astra 6.3 high | Agreed with the stop. Paired evidence and the first answer in A could have helped. |
| Request reader | Astra 6.3 high | Confirmed the width judgments. Separate unsupported scope assumptions from perception errors. |
| Self-assessment and audit | Lead and Terra 6.1 medium | The auditor confirmed the input matches and token totals. State claims 1, 2 and 4 were supported within scope, 3 partly supported. Answers 1–3 and 5–7 were consistent with the observations. Answer 4 was partly verified. No frequency or cause can be inferred. |
| Privacy | Terra 6.1 medium | Original illustrations, source extracts and private messages stay local. |

## A more complex handoff with an independent design review

- **Models & Host:** Codex app-server, GPT-6.3 Astra high for the lead, delegated analyst and separate reader. GPT-6.1 Terra medium for archive lookup and audit. [Study plan](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7891648704) and [initial comparison](https://github.com/Nowely/agent-skills/pull/194#issuecomment-7891833417).
- **Question:** Where can an unchanged requirement first disappear when the author incorporates a later decision?

The test used the [candidate](https://github.com/Nowely/agent-skills/tree/a610c6c7f9c000aad36304cfac17df3984f1c1d8/plugins/entrust/plugin) on a different archived task. The first handoff was saved before a single reconstructed reply introduced several decisions and additional evidence. The first turn asked for a short task description. The second also requested an engineering proposal. A separate reader saw only the revised description before receiving the proposal and source material for review. The previous implementations and their assessments were withheld from all three participants. The exact internal delegation messages were unavailable.

| Stage | What the records establish |
| --- | --- |
| First draft | The analyst recovered design annotations and a feasibility condition from the sources. The questions missed a consequential choice about preserving work in progress. |
| Update | The revised document reflected the newly supplied decisions. The original feasibility condition survived in working facts but disappeared from the visible task. The reader independently identified the missing criterion. |
| Engineering | The lead proposed one selection and an API projection, accounted for pagination and addressed restoration. Recomputing a valid selection does not prove it is the original selection if the catalog changes. |
| Review | A partial caller configuration was unspecified. Two valid snapshots with different dependent values did not establish a reachable transition between them. The review identified design questions, not observed runtime failures. |

The saved patches and request records support the earlier distinction between architecture and readiness. Three of the four historical implementations fetched the next page. One of the two single-author variants missed it. The other reached creation under delayed responses but failed to do so twice at normal timing on the common base. Both coordinated variants reached creation in the replay. One admitted an incompatible choice while waiting. The new proposal is a design, with no executable comparison.

The three main participants used 241,928 uncached input tokens and 29,280 output tokens by their last cumulative counters. Collection, study coordination, critique, audit and publication are excluded. Both lead and analyst viewed the same four illustrations. The value of that overlap was not measured.

**Disposition.** Close the archived example and keep the broader research open. The next question is whether an unrelated condition can survive a revision while an explicitly superseded one disappears. A comparison of the two visible drafts can expose this loss without an implementation run. Reopen the engineering choice if a real caller needs a distinct lifetime or the target guarantee requires a different representation. No new rule was added.

### Complex handoff scorecard

| Part | Model and effort | Evidence and action |
| --- | --- | --- |
| Reader and reviewer | Astra 6.3 high | First reported an unclear rule from the revised text alone. Later challenged the proposed recovery and a partial public call. Keep those readings separate. |
| Direction critic | Astra 6.3 high | Agreed with closing this case but traced a lost condition back to its earlier visible statement. Changed the next priority. |
| Request reader | Astra 6.3 high | Distinguished the downstream objective from the client's obligation. Keep the editor's repair separate from the observed handoff. |
| Archive lookup | Terra 6.1 medium | Supplied a comparison map. The study lead corrected an overstatement on page retrieval against the saved request records. |
| Self-assessment and audit | Lead and Terra 6.1 medium | State claims 1 and 2 supported, 3 and 4 partial. Answers 1 and 2 supported, 3 and 4 partial, 5 unknown, 6 and 7 partial. The self-assessment was opened before the auditor finished its tables. Treat the audit as partial corroboration. |
| Privacy | Terra 6.1 medium | Publish aggregate results and abstract examples. Keep primary task materials local. |
