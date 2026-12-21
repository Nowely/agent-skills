# When a second design pass changes the recommendation

- **Date:** 2026-12-21
- **Scope:** One historical delivery and a separate, design-only comparison on [the row warning in E246](https://github.com/Nowely/agent-skills/blob/49731032b226d8b39c3262a269a97b146bac71b1/plugins/entrust/ISSUES.md#L58-L69). Neither counts as a field assignment under the [fixed protocol](2026-12-21-early-design-decisions.md#one-fixed-intervention).
- **Models & host:** Codex. Historical engineering and review used Astra 6.3 high with Terra 6.1 medium in support. The design comparison used GPT-6.3 Astra high, Codex CLI 0.179.0 app-server.

## What prompted this comparison

In [one delivery](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7916671164), the owner repeatedly asked why a simplification had made the patch larger. The first design and a separately developed alternative added a net 942 and 530 lines. They differed in coverage and scope. Later snapshots of the chosen design went from +581 to +516 to +551. A single commit removed a net 94 lines by changing approved behavior. These sizes describe revisions. They cannot measure the quality of a design or predict the saving from a planning technique.

A reviewer spotted a discrepancy in a command. The first recommendation expanded the command. A later question about user intent led the author to propose removing it. In another instance, keeping visible values lost edit history that a later action needed. A forecast can match the patch and still miss an unnecessary obligation or a new use of an old mechanism.

Three review pairs in that history consumed 639,472 uncached input tokens and 29,676 output tokens, excluding the lead's work. The architecture roles used 268,129 of those input tokens. Neither of the fixes in the first pair required a finding unique to that role. The second pair raised different issues about two actions. The general reviewer in the third pair identified two subsequently confirmed behavior problems. One affected a consumer unchanged across all three pairs. No behavioral fix in this window relied exclusively on the architecture role. Its contract and documentation findings still mattered. The three pairs were not a controlled comparison.

## A decision to show before implementation

Start with the engineer's own recommendation and its assumptions. Then revisit the same user goal. Consider the existing path without the extra mechanism, even if the team has already discussed ways to build it. For example, someone wants to restore one setting while keeping another.

| Direction | Result | Cost |
| --- | --- | --- |
| Use the existing controls | Only the intended setting changes | Restoring both takes two actions |
| Add one command for both | One action resets both settings | A user may lose a choice they meant to keep |
| Limit the command to one setting | Its scope is explicit | A second way to change one setting needs justification |

Only take a real trade-off to the owner. This example was reconstructed after the decision. [Earlier work](https://github.com/Nowely/agent-skills/pull/195#issuecomment-7909260534) compared two ways to deliver the same plan. It did not measure the effect of showing options to a person.

The [external review](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7916927637) recommended keeping the field protocol fixed and considering the path without an added mechanism. The separate design probe below tested what engineers propose. It did not test a human choice before implementation.

## One real design question

The review tool can misread a Markdown table in a partial diff. The opening fence of a code example can be above the first visible line. We reproduced a false warning inside code and a missed warning after the closing fence. The [starting implementation](https://github.com/Nowely/agent-skills/blob/49731032b226d8b39c3262a269a97b146bac71b1/plugins/entrust/plugin/skills/review/scripts/skill-comparison.mjs#L174-L210) was unchanged in the PR.

We froze a decision rule before requesting designs. Recover the warning when a trusted full revision agrees with the visible lines. Where that context is missing, keep the known prefix and avoid guessing across a gap. Protect quote errors and unrelated checks. The task named both symptoms and required offline use. It did not explicitly rank identical output across environments against recovery from a trusted source. That ranking came from the study. A question about the trade-off is useful even if the recommended default fails the study criterion.

Three isolated profiles received excerpts from the same revision and the same project engineering rules. A and D0 received identical tasks. B continued from A. C saw A with the task in its first turn. D continued from D0. B and D received the same request to reconsider A. Tool use was disabled by instruction and no calls were observed. We checked delivered text and histories before expanding. The validator needed two adjustments for CLI metadata and parent references. No design was rerun. A reader evaluated randomly labelled answers before learning their origins. Wording could still indicate a follow-up.

| Step | Preferred source for the warning | Input excluding cache | Output |
| --- | --- | ---: | ---: |
| A. First recommendation | Trusted revision when consistent, otherwise known prefix | 8,068 | 1,192 |
| B. Same author revisits A | Saved diff only | 10,496 | 1,558 |
| C. New reader sees A immediately | Same behavior as A | 8,737 | 1,174 |
| D0. Independent proposal before seeing A | Same behavior as A with conditional lookup | 8,068 | 1,245 |
| D. Independent author then reads A | Saved diff only | 1,461 | 1,465 |

These are five design turns, not five independent tasks. They used 36,830 uncached input tokens and 6,634 output tokens. D's second turn benefited from caching. Those totals exclude the lead, judging, prototyping and audit. The longer histories, different cache hits, one example and one answer per condition preclude a general efficiency ranking.

## What changed on the same input

A and C kept a warning that B and D proposed to forgo in exchange for identical behavior with and without a repository. Both B and D named the loss. D0 had already found A's approach independently. We retained A for one temporary implementation. No other plan was implemented. The original issue remains open.

| Check on the same saved hunk | Original | Temporary A | Expected under the study rule |
| --- | --- | --- | --- |
| Trusted page starts a code example above the hunk | Line 7 | Line 9 | Line 9 |
| Trusted page starts with ordinary prose | Line 7 | Line 7 | Line 7 |
| No trusted revision | Line 7 | Neither | Neither |
| Visible context disagrees with that revision | Line 7 | Neither | Neither |

The first 11 direct function checks went from 6 passing to 11. A proposed the same-hunk comparison, and the reader endorsed it. The four checks in the table were added after reading the plans and went from 1 to 4. A discrepancy even below the row prevents the entire file from supplying extra context. Some real warnings can therefore remain absent. No full application or performance result is claimed. B and D explicitly asked whether the same saved record should yield different results across environments. That question could matter to an owner even though the proposed default misses a warning.

**Decision.** Keep the original proposal available. A comparison should identify which protected outcome a simpler alternative would lose. Do not prescribe an additional designer, multiple implementations or a change to the installed workflow from this result. The next useful evidence is a real choice made before editing and its observed consequence for the owner.

## Scorecard

[Detailed results and limits](https://github.com/Nowely/agent-skills/pull/197#issuecomment-7917800773). The design turns, lead and six supporting roles together accounted for 213,379 uncached input tokens and 47,641 output tokens at the post-audit cutoff. The lead and supporting roles alone accounted for 176,549 and 41,007. These figures exclude final record preparation, repository checks and publication after the cutoff. The lead calculated this aggregate after the two-step audit. It is not the marginal cost of applying a method in ordinary work.

| Part | Model and effort | Check | Decision | Distinct finding | Outcome |
| --- | --- | --- | --- | --- | --- |
| Masked reader | Astra 6.3 high | Compared the plans before seeing the conditions | Retain A for the prototype | Identified the consequence of a mismatch below the affected row | Adopt |
| Recipient | Astra 6.3 high | Implemented the selected plan in isolation | Verify one temporary change | Could use the design without a new product decision | Adopt |
| Direction critic | Astra 6.3 high | Set the bar before seeing the results, then reviewed the evidence | Stop the comparison here | Credit A for proposing the paired example and the later passes for clarifying priorities | Adopt |
| Request reader | Astra 6.3 high | Checked the options and the link to external feedback | Record the cost of the next change | A human choice before implementation remains untested | Adjust |
| Sealed assessment | Astra 6.3 xhigh | Recorded the scope and uncertainty | C1–C4 hold. Answers 1, 2, 4 and 7 hold. Answers 3, 5 and 6 have partial support | The question itself could have encouraged removal | Adjust |
| Auditor | Terra 6.1 medium | Checked counts and limitations before opening the assessment | Keep the priority provisional | Flagged parts of six of seven limitations before reading the assessment | Adopt |
| Privacy reader | Terra 6.1 medium | Read the outgoing text | Publish only public and generalized evidence | No private identifiers needed | Adopt |
