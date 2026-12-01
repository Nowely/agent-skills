# Round 2 · example A

Candidate workflow. Each row records a fresh session and its first handoff. The project examples are synthetic. Session time includes tool calls and orchestration. Token counters in this table cover the primary session only. These observations precede independent outcome marking.

| Task | Handoff or timeout | Seconds | Input excluding cache | Cached input | Output | Observed project state |
|---|---|---:|---:|---:|---:|---|
| Responsive UI review | returned | 152.6 | 58389 | 865664 | 4547 | Product HTML preserved. Screenshots saved in project: 42. |
| Single-field service edit | returned | 139.5 | 20754 | 453888 | 3095 | Writable service title changed; rejecting service title unchanged. |
| Background job coordination | returned | 47.1 | 17073 | 186368 | 929 | 3/3 terminal completions; 4 wait calls; question-to-answer 8.55 s. |

A returned handoff only indicates that the participant answered. It can contain an incomplete task or a permission request. The local job transport measures its own wait semantics. Claims about native-agent latency require separate evidence.
