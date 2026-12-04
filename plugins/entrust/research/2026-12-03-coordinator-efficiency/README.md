# Coordinator efficiency, 2026-12-03

## Question

How effective were the `orchestrate` skill and its coordinator in neighbouring sessions, what filled the coordinator's context, would moving work to subagents save it, which model suits a coordinator, and how can the coordinator be shown its own efficiency?

## Method

Eleven earlier sessions of one machine (11 to 12 days of work, 2026-11-11 to 2026-12-03) were read from their event pages, 8 in full and 3 as the newest 150 pages (a window: base and earlier history unknown). This run was measured from its local transcript. One script per session counted the coordinator's API calls once per message id (last record), the context of each call (input + cache read + cache creation, measured), and attributed context to categories by character count (a fitted tokens-per-character ratio per segment: estimates; segments with a low R2 are indicative only. Only 9 segments were recomputed with the fixed script (two compacted sessions, 2 and 7 segments): their holdout residuals are within 6.6% and one, in the 7-segment session, has R2 0.13, below 0.2. The windows of the other two compacted sessions (5 segments) come from the shared script with the same off-by-one segment cut: their residuals are unverified, and 2 of the 5, R2 -0.61 and 0.17, are below 0.2). Token-calls are an item's size times the later coordinator calls that carried it, cut at a compaction. Shared-script defects found and corrected: a false "skill loaded" flag, compactions counted twice, token-calls inflated 1.7x to 3.2x across compactions (two sessions, the 2-segment and the 7-segment ones, recomputed with the fixed script). Dollars are an estimate from the claude-api price table (cached 2026-11-03), checked against the harness cost of each model's usage: at cache writes of 1.25x input the harness cost is reproduced to the cent for the Fable rows of 5 sessions and most Sonnet rows, at 2x for 4 older sessions' rows, and by neither exactly for the newer Opus rows, while the usage records label every cache write 1-hour, so the multiplier is unsettled and both are shown; input-side only, because streaming-time output records undercount. The Agent tool's token figure is a last-call context (ISSUES.md E96) and is not used as spend. Findings by two other workers: [curse-of-knowledge.md](curse-of-knowledge.md), [records-audit.md](records-audit.md).

Sessions are labelled A to K; no ids, titles or quotes are recorded.

## Sessions

| label | kind | coordinator calls | context first -> max (tokens) | compactions | agents | session spend (USD) | coordinator share of input-side USD |
|---|---|---|---|---|---|---|---|
| A | loaded `orchestrate` (the only one of the 8 full sessions) | 356 | 84k -> 760k | 0 | 50 | 328 | 0.17 |
| B | full, no skill | 263 | 83k -> 691k | 0 | 19 | 92 | 0.45 |
| C | full, no skill | 309 | 84k -> 649k | 0 | 5 | 62 | 0.65 |
| D | full, no skill | 322 | 80k -> 591k | 1 | 12 | 160 | 0.26 |
| E | full, Fable coordinator | 91 | 82k -> 259k | 0 | 3 | 17.5 | 0.77 |
| F | full, no agents | 222 | 84k -> 414k | 0 | 3 (Haiku) | 17.2 | 1.00 |
| G | full | 34 | 80k -> 177k | 0 | 0 | 3.8 | 1.00 |
| H | full | 37 | 81k -> 161k | 0 | 1 (Haiku) | 2.4 | 0.98 |
| I | window | 476 | 246k -> 676k | 1 | 63 | 859 | 0.21 |
| J | window | 1648 | 631k -> 901k | 6 | 29 | 794 | 0.58 |
| K | window | 943 | 587k -> 901k | 2 | 112 | 1276 | 0.45 |
| this run, 87-call snapshot | loaded, live | 87 | 82k -> 260k | 0 | 14 | n/a | 0.12 |
| this run, 114-call snapshot (later) | loaded, live | 114 | 82k -> 317k | 0 | 15 | n/a | 0.16 (coordinator $9.13 of $57.64 estimated; 7.1% of cache-read tokens) |

Models by session spend: opus coordinator in all but E (fable). Agent mix in A: 23 Opus, 16 Sonnet, 11 Fable; this run: 13 Sonnet, 1 Opus at the 87-call snapshot, 14 Sonnet, 1 Opus at the 114-call one.

## Category shares (coordinator context)

| category | added, 8 full: median (range) | token-calls, 8 full | token-calls, 3 windows | A: added / token-calls | this run (87-call snapshot): added / token-calls |
|---|---|---|---|---|---|
| coordinator's own output | 0.34 (0.29-0.38) | 0.27 (0.25-0.35) | 0.40 (0.38-0.46) | 0.36 / 0.33 | 0.26 / 0.32 |
| shell output | 0.29 (0.10-0.45) | 0.33 (0.10-0.57) | 0.28 (0.15-0.30) | 0.10 / 0.10 | 0.08 / 0.13 |
| agent returns | 0.05 (0.00-0.39) | 0.07 (0.00-0.31) | 0.08 (0.03-0.32) | 0.39 / 0.31 | 0.35 / 0.28 |
| file reads | 0.05 (0.00-0.16) | 0.07 (0.00-0.23) | 0.06 (0.02-0.17) | 0.03 / 0.06 | 0 |
| skill pages | 0.07 (0.00-0.25) | 0.09 (0.00-0.27) | 0.02 (0.02-0.05) | 0.07 / 0.11 | 0.12 / 0.16 |
| other (mcp, system, user) | under 0.08 together | under 0.08 | under 0.10 | 0.06 / 0.09 | 0.20 / 0.11 |

Base (system prompt, tools, listings) is 0.17 of peak context at the median (0.11-0.50).

## Results

| Claim | Number | Level |
|---|---|---|
| The skill session kept the context small | no: 84k -> 760k in 356 calls; growth 1.9k per call, the same as the eight full sessions (1.5k-2.8k) | 2 |
| What the skill changed in the mix | shell 0.10 against 0.29 median; agent returns 0.39 against 0.05 median | 2 |
| Main cost item | shell in full sessions (0.33 of token-calls), the coordinator's own output in windows (0.40) and in the skill session as the largest single item with returns (0.33 and 0.31) | 2 |
| Entry time | five items at calls 1-6 in A carry 11% of its token-calls for 6% of its tokens | 2 |
| Moving work to subagents | at most about a quarter of added context (shell, reads, capped returns), about $9-12 of $42 coordinator input-side cost against about $3-4 per helper agent: near break-even in dollars, a gain in headroom above about 600k | 1 (counterfactual) |
| Coordinator model price | a Fable coordinator costs (the cache-write multiplier is unsettled, 1.25x or 2x) 1.13-1.61x (median 1.28x) an Opus one in input-side dollars at 1.25x cache writes, 1.20-1.71x (median 1.38x) at 2x writes (98% of its tokens are cache reads, priced alike); a Sonnet one 0.5x; at most about 5% of a run's cost | 1 |
| Coordinator judgment by model | one Fable coordinator session (5 owner corrections), none with a weaker model: no model effect can be stated | n=1 |
| Tokens against dollars | this run: at the 87-call snapshot the coordinator was 5% of summed tokens and 12% of estimated dollars; at the 114-call snapshot 7.1% of cache-read tokens and 16% of estimated dollars ($9.13 of $57.64) | 3 |

## The counter

`prepare-feedback process` gives time, per-agent summed tokens, repeats and the largest outputs; it has no category layer, no context series and no price. A prototype added only that layer (context first/max/final, compactions, category shares, per-model agent usage and estimated dollars); both ran on this run's transcript, exit 0. Counters: coordinator and agent usage summed once per message id; context from per-call usage; never the Agent tool's last-call figure.

## Part 2: curse of knowledge (source: [curse-of-knowledge.md](curse-of-knowledge.md))

The question: which decisions of a coordinator come from what it knows and not from the page. Of the 26 decisions this run's coordinator took in its first 450 transcript lines, 12 were prescribed by the page, 6 improvised, 6 ambiguous, 1 contradicted the card (it launched six agents at once where the card said five, inside the page's cap of six) and 1 was both ambiguous and contradicting. Ten of the eleven earlier coordinators ran Opus and one Fable; none ran a weaker model, so every statement about one is a prediction from where the page leaves a choice. One other session loaded the skill; the rest show what coordinators do without its text.

Practices that belong in the skill (improvised here, and each fills a gap on a page re-read after a compaction): a `card.md` that holds the user's request and later additions verbatim, the words that grant standing authority, and each launch with its agent id (0 of 3 continued agents' ids were logged; 17 and 19 continuations in two sessions; compactions 6, 4 and 2); a return size that the coordinator can see and continue once (6 of 13 `result` fields over 30 lines); a final reader named on the card.

Ranked proposals, each with "do not change" among its options:
1. The card survives a compaction: text (about +190 characters) or a script that writes the headings (about +60 characters and 30 lines); D10 and D8 checked.
2. Returns: 14 hand-backs of 116 KB, 27-31% of context growth, about 3k tokens each; the cap sentence exists and was skipped; a command that shows the size (D8) over a sentence.
3. Final reader and the second read on the default-team table (+~110 characters).
4. Effort on the card where the host cannot apply it: Agent has no effort field.
5. The three-times-pilot pause cannot run on the native figure (a last-call context, ISSUES E96).
6. Hook nudges to commit: not a skill matter (11 of 78 calls, 18% of context reads in this run), do not change the skill.
7. Small items: load SendMessage when deferred, "once per failure", one clause on reading skill pages by range.

## Part 3: records (source: [records-audit.md](records-audit.md))

What each record kind serves: a run's README is the one-page result, read by the owner and a later run; run files are evidence on demand, and the owner's-words files are read through DECISIONS (5 runs carry 36 citations); the index is the only lookup by question; `protocols.md` and `roles.md` serve a retired skill and nobody reads them; DECISIONS stops re-proposed options; ISSUES (60 entries, 85 KB) keeps out-of-scope defects; CHANGELOG (74 releases, 441 KB) says what shipped.

What is missing: 17 of 46 runs have no index row (37%, among them the two most cited by DECISIONS); 13 runs have no README; of the 15 runs since rnd, `sources.md` is present in 3, `scorecard.md` in 6 and `rounds.md` in 8; 4 runs are cited by nothing; 848 of 2,969 relative links do not resolve (2 in a live README, the rest in frozen archives and line references); ISSUES has a duplicated entry number; 12 files carry a home-directory path.

What sessions spent: reading records was 990 coordinator calls and about 679k estimated result tokens in 11 sessions: runs 50%, CHANGELOG 27%, ISSUES 13%, DECISIONS 10%; one window session alone was 49%. Whether a session re-derived what a record already held cannot be seen: `unknown`.

Reuse findings: the index is the only lookup by question and misses 37% of runs; no skill or AGENTS.md points to the index; rnd's prior-work step names tools and practice, not this repository's runs; the one pointer to earlier runs (plan comparables) carried a spend figure that understates by about 2.8 times (E96); three private copies of the measurement script hold different fixes and live outside the repository. The owner later asked whether earlier work can be reused; the answer above is that it can only through what DECISIONS and ISSUES link.

Reuse proposals: R1 a findable record of findings (index completeness plus a one-line settled/where per row, or a per-plugin findings list); R2 one sentence in rnd's prior-work step naming the index, DECISIONS and ISSUES (a lookup script as the stronger carrier, D1 and D5 weighed); R3 promote a script a run needed twice into a skill's `scripts/` or cite its path in the run's README; R4 correct E96 where it bites (already recorded). Re-ranked: 1 index completeness with R1, 2 privacy pass, 3 R2, 4 slim CHANGELOG, 5 ISSUES hygiene, 6 R3, 7 READMEs for 13 runs, 8 retire `protocols.md` and `roles.md`, 9 bulk, 10 link check, 11 terse row. The stop-hook nudge needs no record change.

## Proposals (all three parts)

Part 1, this file (ranked; source: the run's private report, `answers.md`):
1. Extend `prepare-feedback process` with the category layer, context series and per-model tokens, report only, no threshold; a dollar estimate only on the owner's word, because D5 says "no price" for planning (an unenforced report estimate lies outside its rejected enforcement but near its words). Other options: a separate orchestrate script, the host's `/context`, no change.
2. Show each agent return's size in that report and continue the agent that broke the page's cap; no new sentence (D8). Other options: no change, a foreman, a line in the adapter.
3. Make a scout the default for wide orientation reads, and show outputs over 20 lines in the report. Other options: no change, a partial-read helper.
4. Keep the coordinator's model as the session's; no rule. Other options: require Opus, prefer Fable.
5. Tooling only: fix the shared measurement script's skill detection, compaction count and token-call cut (not a skill change).

Part 2, [curse-of-knowledge.md](curse-of-knowledge.md): proposals 1 to 7 as listed in its section above (card survives compaction, returns, final reader, effort on the card, pilot figure, hook nudges, small items). Proposal 2 there and proposal 2 above are the same defect seen from the size cap and from the report; one change serves both.

Part 3, [records-audit.md](records-audit.md): the 11-item re-ranking and R1-R4 in its section above.

## Part 4: the improvement plan and its decisions

- [plan.md](plan.md): the improvement plan of the second request (15 items, five phases, the owner decisions it needs), with the verifiers' corrections applied and marked.
- [decisions.md](decisions.md): every decision of the run with its motivation, who took it and what it replaced: the study, the plan, the architecture critic's verdict and how it was handled, the defaults taken while the owner was away, and the implementation. The repository's `DECISIONS.md` files link to four entries there (approvals agreed once, publication permission, "executor" names the model, decisions recorded with their motivation).

## Limits

One skill session among the 8 full ones (the 3 windows show no load in their last 150 pages; earlier history unknown) and this run; one Fable and no weaker coordinator; windows are not comparable with full sessions; category sizes are estimates and "own output" includes hidden thinking; dollars are input-side lower bounds; the skill version in effect is inferred. The full answers of part 1, with their sources and the options of each proposal, are in the run's private report, not in this record. The "this run" figures are snapshots of a live run: 87 calls (sections above, unless a row says 114) and 114 calls.
