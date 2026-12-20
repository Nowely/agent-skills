# Observational analysis of two Astra sessions under `coordinate` 0.62.0

- **Date:** 2026-12-19
- **Models & Host:** GPT-6.3 Astra (`high`) coordinator, workers, architects, and critics. GPT-6.1 Terra (`medium`) scouts, verifiers, and ops helpers. Codex native subagents.
- **Scope:** Observational analysis of two multi-hour production sessions run under `coordinate` 0.62.0 — Task 1 (a coupled two-repository feature with a later solo fork comparison) and Task 2 (a seven-item UI polish session).

**Question.** Could one engineer own a coupled change and still get the useful parts of independent investigation and verification? These observations motivated [the follow-up trials](2026-12-20-orchestration-and-engineering-judgment.md). They cannot isolate the effect of a skill.

## Session Metrics

| Run | Wall time | Subagents | Tool calls (root / subs / total) | Input tokens (root / subs / total) | Output tokens | Root ceremony calls* |
| --- | --- | ---: | --- | --- | ---: | ---: |
| Task 1, full coordinated session | 6h 24m | 34 | 811 / 909 / 1,720 | 312.4M / 86.5M / 399.0M | 429.2K | 30.3% (246/811) |
| Task 1, first draft window only | 30m | 7 | — / — / 573 | — / — / 118.1M | 131.3K | — |
| Task 1, all 3 coordinated rounds | 2h 30m | 19 | 425 / 713 / 1,138 | 226.4M / 75.6M / 301.9M | 285.1K | — |
| Task 1, solo fork (no `coordinate`) | 21m (+1m commit) | 0 | 118 / 0 / 118 | 26.7M (delta) | 36.2K | 2.5% (3/118) |
| Task 2, full coordinated session | ≈6h 45–46m | 38 | 1,202 / 1,217 / 2,419 | 474.1M / 91.1M / 565.3M | 505.3K | 33.9% (407/1,202) |

*\*Root ceremony calls = agent-management tool calls (`spawn_agent`, `wait`, `wait_agent`, `send_message`, `followup_task`, `list_agents`, `list_agent_models`) plus shell calls reading or writing run workspace files (`brief-*`, `plan*.md`, `contract.md`, `SKILL.md`, and related artifacts).*

In Task 1's consumer repository, the latest coordinated version spanned **17 files** (`+338/-51`: 6 application files, 10 test/infrastructure files, and 1 recorded HTTP fixture), whereas the solo fork spanned **10 files** (`+162/-70`: 8 application files and 2 unit test files).

**Counting cautions.** The inputs in this table include cached tokens. The coordinator's share is about 78% and 84% on that basis. Excluding cached input, the corresponding root and worker volumes were about 0.996M and 2.16M on Task 1, 1.11M and 1.75M on Task 2. Root shares fall to about 32% and 39%. Neither measure is a bill or a measure of active reasoning. The management-call category includes work such as reading skills. It cannot establish how many calls were avoidable.

The Task 1 fork inherited history after requirements and backend behaviour had been clarified. The first coordinated draft used about 4.9× its calls and 4.4× its cache-inclusive input. Comparing all three rounds with that fork raises those ratios to 9.6× and 11.3×. The windows cover different work. Do not interpret these as potential savings.

## What the traces support

- **Choice versus constraint.** A real compatibility requirement covered an existing consumer. A brief also prescribed a new parallel representation before implementation. The library then added more state to keep the representations in sync. The next simplification plan retained both. An anonymized comparison preferred the fork's simpler representation for readability, while the coordinated work had stronger checks. Whether delegation caused the choice remained open.
- **Review can follow the framing.** The record contains eleven brief-framed critiques, one masked judgment and one post-replacement check. Reviewers caught a loading race and stale navigation while accepting a design the owner later questioned. The reviews had different inputs and mandates.
- **Availability and interpretation differ.** A layout paraphrase lost the requested direction of change. In the reset case the original instruction reached the architect before the recommendation and the later owner reminder. The proposal went beyond that instruction. Describing both cases as missing text would obscure the second failure.
- **Scope can grow during cleanup.** In the consumer, 15 files became 19 in a simplification pass, then 17. The last version included ten test or infrastructure files and one HTTP fixture. Whether this was justified depends on what the extra coverage caught. Seven small changes in Task 2 involved 38 helpers. These counts prompted a test of more selective delegation.

## Useful work to retain

Low-cost scouts recovered API, schema and cross-branch facts. Browser and integration checks exposed unwanted confirmation, layout problems and backend mismatches. Reading a complete diff without the author's rationale helped a judge challenge the design. These are reasons to preserve access to evidence and independent judgment.

## Limits

Two production sessions from one host and model family. The two available summaries round the second session to adjacent minutes. The fork had additional context and a different starting point. This account corrects the interpretation of cache-inclusive counts and the chronology of the reset requirement in the first draft. The later study reports separate controlled comparisons and their limits.
