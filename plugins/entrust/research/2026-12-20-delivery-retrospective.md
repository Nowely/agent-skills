# Where a requirement can disappear before delivery

- **Date:** 2026-12-20
- **Models & Host:** The source studies used Codex with GPT-6.3 Astra for engineering and judgment, typically high, and GPT-6.1 Terra medium for selected checks.
- **Scope:** Skill development, task analysis and orchestration through [Entrust 0.64.0](https://github.com/Nowely/agent-skills/releases/tag/entrust%400.64.0). This retrospective compares existing observations with the released instructions.

## What the evidence changes

**Research direction.** [The release study](2026-12-20-rnd-release-candidate.md) tested a structural guide after an earlier helper limit prevented a normal allocation. Both RC4 leads used direction review and recipient checks in the two repeats. They already intended to stop the wording change. The guide made the two roles usable together. The critic's independent contribution remains open. Seven assignments used 62,266 output tokens with RC4 and 77,183 with RC1, including helpers. Excluding one order task yields 54,279 with RC4 and 51,652 with RC1. Those totals cannot predict a general saving. [Researcher handoffs](2026-12-20-rnd-researcher-handoff.md) fell short of the intended exposure before the switch.

**Analysis.** [The ten-case comparison](2026-12-20-analyst-handoff.md) found ten usable handoffs for the 800-word candidate and nine for each control. Both controls missed the same cross-screen update. All five direct cases with the candidate requested wording confirmation. [The later revision](2026-12-20-analyst-completion.md) lets settled work finish. Only the design-review example ran again on the final wording of that change. A separate rejected variant shortened a configuration draft but lost an expected outcome on a documented return path. Check which outcomes remain visible with details folded and which require an owner decision.

**Orchestration.** [The field pairs](2026-12-20-orchestration-and-engineering-judgment.md) preserved both clarifications. Lead uncached input and peak input rose in both pairs. One team finished sooner with a new continuation defect. [Eight verification runs](2026-12-20-orchestrate-transition-checks.md) detected one of three targets under each instruction. One passing test expected an empty list during a refresh. The original implementation retained two rows and their order. A check needs an independent basis for what should happen during a transition.

## The next decision

[The analyst](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/analyst/SKILL.md#L20-L23) supplies a draft or an exact reference. [The parent](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/orchestrate/SKILL.md#L25-L29) explicitly relays questions, options and recommendations. Whether the authored draft—inline or referenced on overflow—reaches the person making the decision is a testable question. Earlier relay probes and later local reconstruction do not settle it for the released pair.

Follow one disputed condition from source to draft, parent message, revised contract, implementation and executable result. Compare a case that must change with a nearby case that must stay the same. If the condition first disappears in transit, preserve the authored draft. If both recipients received the right condition, inspect engineering decisions and the expected result of the test. Try a state model only where the current draft or its reader loses a consequential distinction. A new task with no such dependency can expose unnecessary work. These are proposed checks; keep Entrust 0.64.0 unchanged until a targeted or live loss justifies an edit.

## Scorecard

| Check | Evidence | Disposition |
| --- | --- | --- |
| Request coverage | [Goals and outstanding questions](https://github.com/Nowely/agent-skills/pull/187#issuecomment-7876291312) | Separate the engineering outcome from completion of a study |
| Direction | [RC4 repeats](https://github.com/Nowely/agent-skills/pull/186#issuecomment-7887010874) | Keep both roles available. Leave the effect of criticism open |
| Analysis | [Release comparison](https://github.com/Nowely/agent-skills/pull/188#issuecomment-7876122211), [completion pilot](https://github.com/Nowely/agent-skills/pull/190) | Limit ten-case readiness to the tested candidate |
| Orchestration | [Transition pilot](https://github.com/Nowely/agent-skills/pull/189#issuecomment-7877638121) | Keep both misses and the unexpected control finding |
| Contract updates | [Contract updates](https://github.com/Nowely/agent-skills/blob/7411880352662f44a5e4f343af70e61867ce723c/plugins/entrust/plugin/skills/orchestrate/SKILL.md#L37-L40) | Accept updates by an active analyst or by the parent after the analyst finishes |
| Privacy | [Repository policy](../../../AGENTS.md) | Keep raw logs and identifying details private |
| Review trail | [PR #194](https://github.com/Nowely/agent-skills/pull/194) | Detailed per-area audits, external review and follow-up decisions live in PR comments |

The retrospective samples decisions from long histories. It does not certify every agent input or prior self-assessment. The public reports support a review of the decisions and arithmetic. Reproducing the original private tasks requires data outside this repository.
