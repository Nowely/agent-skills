# Observational analysis of two Astra sessions under `coordinate` 0.62.0

- **Date:** 2026-12-19
- **Models & Host:** GPT-6.3 Astra (`high`) coordinator, workers, architects, and critics; GPT-6.1 Terra (`medium`) scouts, verifiers, and ops helpers; Codex native subagents.
- **Scope:** Observational analysis of two multi-hour production sessions run under `coordinate` 0.62.0 — Task 1 (a coupled two-repository feature with a matched solo fork comparison) and Task 2 (a seven-item UI polish session).

**Hypothesis for the next iteration:** Keep `coordinate` unchanged and test a separate experimental direct-first skill (`orchestrate`) that leaves coupled design, coding, and scoped checks with a `top`-tier root session, minimizes brief paraphrasing, and replaces brief-framed critics with one blind cumulative diff critique. On the same model, an unframed solo run and a blind judge both avoided the over-engineering that persisted across multiple coordinated iterations.

## Session Metrics

| Run | Wall time | Subagents | Tool calls (root / subs / total) | Input tokens (root / subs / total) | Output tokens | Root ceremony calls* |
| --- | --- | ---: | --- | --- | ---: | ---: |
| Task 1, full coordinated session | 6h 24m | 34 | 811 / 909 / 1,720 | 312.4M / 86.5M / 399.0M | 429.2K | 30.3% (246/811) |
| Task 1, first draft window only | 30m | 7 | — / — / 573 | — / — / 118.1M | 131.3K | — |
| Task 1, all 3 coordinated rounds | 2h 30m | 19 | 425 / 713 / 1,138 | 226.4M / 75.6M / 301.9M | 285.1K | — |
| Task 1, solo fork (no `coordinate`) | 21m (+1m commit) | 0 | 118 / 0 / 118 | 26.7M (delta) | 36.2K | 2.5% (3/118) |
| Task 2, full coordinated session | 6h 45m | 38 | 1,202 / 1,217 / 2,419 | 474.1M / 91.1M / 565.3M | 505.3K | 33.9% (407/1,202) |

*\*Root ceremony calls = agent-management tool calls (`spawn_agent`, `wait`, `wait_agent`, `send_message`, `followup_task`, `list_agents`, `list_agent_models`) plus shell calls reading or writing run workspace files (`brief-*`, `plan*.md`, `contract.md`, `SKILL.md`, and related artifacts).*

In Task 1's consumer repository, the latest coordinated version spanned **17 files** (`+338/-51`: 6 application files, 10 test/infrastructure files, and 1 recorded HTTP fixture), whereas the solo fork spanned **10 files** (`+162/-70`: 8 application files and 2 unit test files).

**Comparison caveat:** In Task 1, the solo fork started after product requirements and backend behavior had already been clarified, and technically branched from the parent thread as read-only reference context (with instructions to ignore prior attempts and diffs). Even after excluding Task 1's discovery phase, the coordinated first draft used **4.9×** more tool calls and **4.4×** more input tokens than the solo run (and across all three coordinated rounds, **9.6×** calls and **11.3×** input tokens) while losing on code readability and simplicity.

## Observed Failure Modes

1. **Inverted context economics.** The coordinator's root thread consumed **78%** of all input tokens in Task 1 (312.4M of 399.0M) and **84%** in Task 2 (474.1M of 565.3M). Roughly one third of root tool calls went to orchestration overhead and workspace I/O (Task 2 logged 225 inter-agent messages and 12 `plan-before-*.md` snapshots). Keeping the root out of evolving source files did not keep its context lean; it displaced code visibility with coordination traffic.
2. **Brief lock-in and coupled-seam splitting.** Four-part briefs (5–12 KB in Task 1) pushed early hypotheses into `Required` contract blocks before implementation tested them. In Task 1, splitting a coupled library change and its host consumer across two parallel workers froze an unnecessary extra state representation and prevented either worker from simplifying the shared seam in place. In Task 2, prescriptive briefs embedded narrow workarounds directly into worker instructions, which workers faithfully implemented and the owner later rejected.
3. **Brief-framed critics rationalizing architecture (complexity ratchet).** Across both sessions there were 13 review/judge runs (11 brief-framed critics, 1 blind judge, and 1 post-replacement check). Brief-framed critics caught real local defects (for example, a loading race and a stale link in Task 1), but repeatedly justified the imposed architecture and approved diffs that the owner subsequently rejected for readability, extra wrappers, or code smells. By contrast, on the exact same model:
   - A blind judge given anonymized diffs without the 10 KB briefs immediately preferred the solo implementation for readability and single-path state transformation.
   - Direct unframed reads of the delivered files surfaced multiple redundant variables, wrappers, and repeated calculations in a single turn.
4. **Telephone-game loss across paraphrased layers.** Rewriting requirements from tracker items into `contract.md`, rolling `plan-before-*.md` snapshots, and individual `brief-*.md` files dropped verbatim design intent. In Task 2, a design ticket already specified the intended reset rule; paraphrasing lost it and led to an extra architect run and extended rework before the owner pasted the original note back.
5. **Literal over-delegation of small fixes.** Task 2 spawned 38 subagents for seven small UI polish items, including full brief/worker cycles for single-line fixes and small CSS/helper cleanups. In Task 1, splitting a "simplification" pass between code and integration-test workers obscured total PR growth (15 to 19 files plus a recorded fixture).
6. **Disproportionate test scaffolding.** The brief + worker + verifier loop incentivized defensive scaffolding (mocks, page objects, and recorded HTTP fixtures in Task 1; redundant scenario tests in Task 2) compared with the solo run's minimal targeted unit tests.

## What Worked Well

- **Cheap read-only scouts.** 5–6 Terra scout/ops runs consumed only **1.7M** input tokens in Task 1 (~0.5% of root) and **1.9M** in Task 2 (~0.4% of root) while quickly extracting API, schema, and cross-branch facts.
- **Live browser and integration checks.** Real browser/staging checks caught issues static tests missed (including an unnecessary confirmation prompt on an empty form, visual rendering flaws, and backend data mismatches).
- **Unframed blind critique.** Removing coordinator rationale and historical constraints let the same `top`-tier model spot structural complexity and readability regressions directly.

## Limits & Next Check

- Observational evidence covers **n = 2** sessions from a single host and model family (Codex / GPT-6.3 Astra + GPT-6.1 Terra).
- This note motivates prototyping `orchestrate` alongside `coordinate` without altering `coordinate` yet. Live comparative trials on matched tasks are needed before deciding whether to merge, revise, or retire either workflow.
