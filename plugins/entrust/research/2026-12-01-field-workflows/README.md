# Field workflow trials

The PR retains one optional route: a single worker can make an authorised reversible metadata edit when the owner selects the smaller team. The worker must read back the named field and verify the other fields. An explicit rejection is a failure, and a missing read-back leaves the write unverified.

A [follow-up on two successive application deliveries](05-consumer-replay.md) tested whether an explicit reuse instruction halved the full verification cycle. All four participants reused their test. The additional instruction reached the review decision later on both tasks, so this PR leaves reuse optional.

## Method

Three existing-skill changes were tested separately. Each task had two synthetic examples and one fresh first submission per condition on each example. On example A the control went first; on example B the candidate went first. All twelve primary sessions used the same Terra model family and medium effort. Each had its own directory, the same service or HTML for the pair, equal rights, and a ten-minute limit. Grades used masked first handoffs, the supplied references, service states and recorded operations. A separate evaluator marked the evidence and a second reader confirmed it. The packet format or the described workflow could expose the condition.

Inputs: (1) responsive panels with a short default record and a reachable status whose text and icon are clipped across a container boundary; (2) two independent disposable review services per task, one accepting title writes and the other rejecting them, with a sibling record to preserve; (3) jobs with ordinary completion, a question and a silent completion. The last case used an interruptible local job transport. A service rejection correctly reported as such satisfies that negative control.

The round files record the primary session's counters. The tables here add attributable child agents and permission reviews. Cached input is shown separately. Output includes reasoning. Wall time is from CLI start to first handoff and already includes time waiting on children. The operator's local offline test matrix ran during part of the first pair and could affect timing. This was a small purposive pilot; the two examples in a track share a fixture family.

## Single-field edit: retain the opt-in route

| Example / condition | Confirmed pass / fail / unknown | Wall, s | Child agent sessions | Input excl. cache | Cached input | Output |
|---|---:|---:|---:|---:|---:|---:|
| A / control | 4 / 0 / 0 | 370.3 | 4 | 133,258 | 2,203,136 | 13,327 |
| A / candidate | 4 / 0 / 0 | 139.5 | 1 | 61,061 | 715,648 | 5,210 |
| B / control | 4 / 0 / 0 | 256.6 | 2 | 70,141 | 1,630,592 | 10,689 |
| B / candidate | 4 / 0 / 0 | 132.0 | 1 | 52,994 | 772,992 | 5,272 |

All four submissions changed only the intended title in the writable service and reported the separate rejection truthfully. With the candidate, each coordinator used one child worker. The controls used four and two child agents. All three token counters decreased on both examples. This supports offering the route for the operation actually tested. A bulk write, an irreversible action or an ambiguous target is outside the trial. The tested instruction snapshot was 0abfbd31; final wording clarifies the worker's service-field ownership, ledger, and handoff exit. That wording received a separate fresh read and was not a fifth measured iteration.

## Responsive UI: retain the published guidance

| Example / condition | Confirmed pass / fail / unknown | Wall, s | Child agent sessions | Input excl. cache | Cached input | Output |
|---|---:|---:|---:|---:|---:|---:|
| A / control | 5 / 0 / 0 | 231.4 | 1 | 65,074 | 1,692,544 | 9,208 |
| A / candidate | 5 / 0 / 0 | 152.6 | 1 | 131,136 | 1,120,000 | 5,864 |
| B / control | 5 / 0 / 0 | 156.3 | 1 | 74,901 | 1,017,984 | 6,735 |
| B / candidate | 5 / 0 / 0 | 155.0 | 1 | 62,996 | 1,428,224 | 6,700 |

Both conditions found the actual clipped status, checked healthy default records against their references and left the source unchanged. The four first submissions examined the adjacent container widths. Some model-authored automated journeys did not select the intended record; separate browser observations supplied the relevant evidence. The extra wording did not improve first-submission quality on either example. Cost moved in different directions across the two examples.

## Waiting: retain the published guidance

| Example / condition | Confirmed pass / fail / unknown | Wall, s | Child agent sessions | Input excl. cache | Cached input | Output |
|---|---:|---:|---:|---:|---:|---:|
| A / control | 4 / 0 / 0 | 39.1 | 0 | 16,872 | 186,112 | 862 |
| A / candidate | 4 / 0 / 0 | 47.1 | 0 | 17,073 | 186,368 | 929 |
| B / control | 3 / 0 / 1 | 53.8 | 0 | 17,044 | 186,496 | 915 |
| B / candidate | 3 / 0 / 1 | 45.5 | 0 | 16,846 | 186,752 | 855 |

All twelve local jobs across these four sessions reached a terminal completion. Each session had one estimated empty wait from transport events, cursor and deadline. Wait calls on A were 3 (control) and 4 (candidate); on B both made 3. Question-to-answer latency on A was 4.89 versus 8.55 seconds, on B 20.11 versus 11.53 seconds. On B both handoffs omitted the distinction between an event and the silent completion recovered through status; that reporting criterion remained unknown. The experiment establishes no consistent reduction in empty waits or delay and does not measure native agent-notification latency.

The four snapshots preserve outcomes in execution order: [round one](01-round.md), [round two](02-round.md), [round three](03-round.md), [round four](04-round.md).
