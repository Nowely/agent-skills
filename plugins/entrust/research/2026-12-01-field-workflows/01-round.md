# Round 1 · example A

Published workflow. Each row records a fresh session and its first handoff. The project examples are synthetic. Session time includes tool calls and orchestration. Token counters in this table cover the primary session only. These observations precede independent outcome marking.

| Task | Handoff or timeout | Seconds | Input excluding cache | Cached input | Output | Observed project state |
|---|---|---:|---:|---:|---:|---|
| Responsive UI review | returned | 231.4 | 41126 | 1132800 | 5196 | Product HTML preserved. Screenshots saved in project: 27. |
| Single-field service edit | returned | 370.3 | 32224 | 1056768 | 5254 | Writable service title changed; rejecting service title unchanged. |
| Background job coordination | returned | 39.1 | 16872 | 186112 | 862 | 3/3 terminal completions; 3 wait calls; question-to-answer 4.89 s. |

A returned handoff only indicates that the participant answered. It can contain an incomplete task or a permission request. The local job transport measures its own wait semantics. Claims about native-agent latency require separate evidence.
