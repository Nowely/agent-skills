# Outcome first

## Question

Does requiring an early exercise of the affected consumer reduce substantial review returns and the total time from assignment to an independently accepted local PR candidate? This is a separate question from whether a retrospective identifies a mismatch between the owner's goal and the measured outcome.

## Method

Four historical implementation tasks were each replayed twice from the same pre-change snapshot, with fresh participants of the same model and effort. One arm used ordinary working instructions. The other added an early check at the smallest relevant consumer. Both had the same task, checks and acceptance rule. A separate reviewer assessed each committed candidate and its handoff. A second reader checked those decisions. Reviewers were not given the allocation; an answer could reveal its approach. The tasks included a routine dependency change. No experimental candidate was published.

Time includes the initial work, review queue and any repairs before acceptance. A return means one batched request for a substantive change or missing verification after a submission. Revisions while authoring were not counted as reviewer returns. The time shown for a blocked or stopped candidate is time observed, not an accepted delivery time.

## Observations

| Pair | Ordinary | Early check | Returns, ordinary / early |
|---|---:|---:|---:|
| A | Accepted, 4m 46s | Accepted, 5m 47s | 1 / 1 |
| B | Accepted, 4m 16s | Accepted, 4m 15s | 0 / 0 |
| C | Blocked at 6m 10s | Blocked at 6m 20s | 1 / 1 |
| D | Stopped at 15m 13s | Stopped at 15m 08s | 1 / 1 |

Two pairs reached acceptance in both arms. Summed elapsed time for these pairs was 9m 02s in the ordinary arm and 10m 02s in the early-check arm. After subtracting recorded review queues the totals were approximately 8m 22s and 8m 57s. Across all four pairs each arm had three observed returns. The median full-time ratio (ordinary / early) among completed pairs was 0.91. Only one accepted pair had nonzero time from a return to a subsequent submission in both arms, about 79s ordinary and 70s early.

Review disagreement, unavailable evidence at the application boundary, early collection of provisional handoff text and interruption limit interpretation. Final information obtained after the measurement cutoff does not establish an accepted delivery time before it. The sample includes a routine update alongside behavioral tasks.

## Interpretation

This pilot did not demonstrate fewer returns or faster delivery from requiring the early check. Only two pairs completed acceptance in both arms. Four tasks, one attempt per condition, a shared machine and uneven review queues limit attribution. The ordinary arm was allowed to check early. These were local commits and independent reviews on historical sources; live services, external CI latency and production release time were outside the measurement.

A separate fresh reader received a routine retro request and an elapsed-time journal. It identified the owner's outcome and the proxy the earlier run had measured, kept parallel work off the critical path and identified the missing reason for a return. This shows the instruction was usable on that case; it does not isolate a causal advantage over the previous text.
