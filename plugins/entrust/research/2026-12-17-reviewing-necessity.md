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
| Private historical submissions | Two points in one workflow | 2026-12-17 | Relevant instructions, source snapshots, changes and recorded decisions | Reconstruct the choice before follow-up feedback |

## Rounds

This is a diagnostic protocol. Use the same submitted work in two fresh contexts per case. One follow-up asks about readiness. The other asks whether the result could be simpler. Hold source access, previous decisions, allowed actions and review opportunities fixed. Keep later feedback and independent verification results out of the input.

One case contains a possible simplification. Another tests whether removing a mechanism would break required behaviour. Compare within each pair. A second review may surface a useful observation under either prompt. A benefit in this comparison would justify a separate test before handoff. It cannot establish independent discovery.

## Scorecard

Record the concrete change, who would be affected, evidence for and against removal, whether the change is permitted and the outcome of a distinguishing check. Credit a justified decision to retain a mechanism. Treat silence, a reasoned defence and an unsafe removal as separate outcomes. Track a missed simplification separately from a proposal that would require a change of scope. Use independent readings before comparing their conclusions. No result or instruction change is implied by this protocol.
