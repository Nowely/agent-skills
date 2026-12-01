# Round 3 · example B

Candidate workflow. Each row records a fresh session and its first handoff. The project examples are synthetic. Session time includes tool calls and orchestration. Token counters in this table cover the primary session only. These observations precede independent outcome marking.

| Task | Handoff or timeout | Seconds | Input excluding cache | Cached input | Output | Observed project state |
|---|---|---:|---:|---:|---:|---|
| Responsive UI review | returned | 155.0 | 38324 | 931456 | 4890 | Product HTML preserved. Screenshots saved in project: 27. |
| Single-field service edit | returned | 132.0 | 21930 | 406784 | 2519 | Writable service title changed; rejecting service title unchanged. |
| Background job coordination | returned | 45.5 | 16846 | 186752 | 855 | 3/3 terminal completions; 3 wait calls; question-to-answer 11.53 s. |

A returned handoff only indicates that the participant answered. It can contain an incomplete task or a permission request. The local job transport measures its own wait semantics. Claims about native-agent latency require separate evidence.
