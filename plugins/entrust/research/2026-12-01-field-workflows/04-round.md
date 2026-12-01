# Round 4 · example B

Published workflow. Each row records a fresh session and its first handoff. The project examples are synthetic. Session time includes tool calls and orchestration. Token counters in this table cover the primary session only. These observations precede independent outcome marking.

| Task | Handoff or timeout | Seconds | Input excluding cache | Cached input | Output | Observed project state |
|---|---|---:|---:|---:|---:|---|
| Responsive UI review | returned | 156.3 | 55569 | 772992 | 5693 | Product HTML preserved. Screenshots saved in project: 30. |
| Single-field service edit | returned | 256.6 | 25669 | 813568 | 4882 | Writable service title changed; rejecting service title unchanged. |
| Background job coordination | returned | 53.8 | 17044 | 186496 | 915 | 3/3 terminal completions; 3 wait calls; question-to-answer 20.11 s. |

A returned handoff only indicates that the participant answered. It can contain an incomplete task or a permission request. The local job transport measures its own wait semantics. Claims about native-agent latency require separate evidence.
