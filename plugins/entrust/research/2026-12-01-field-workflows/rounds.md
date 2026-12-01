# Round log

| Round | Frozen condition and example | First submissions | Findings carried forward | Regression introduced by a preceding revision |
|---|---|---|---|---|
| 1 | Control, A | Three | The current instructions already found the clipped status and completed the jobs. The metadata task used four child agents. | Initial observation |
| 2 | Candidate, A | Three | The metadata task used one child and retained the rejection check. UI quality matched the control. Waiting used an additional call. | The extra wait is observed; an instruction-level cause is unproven. |
| 3 | Candidate, B | Three | The metadata task again used one child. The silent completion was recovered, but the handoff did not distinguish it from an event. | The candidate text was frozen between rounds 2 and 3. |
| 4 | Control, B | Three | The metadata task used two children. Both conditions found the UI defect; the control also omitted the silent-completion distinction in its handoff. | Control text unchanged from round 1 |

A round is recorded by first handoff. A correct report of a denied write is a successful negative control. No session received a repair prompt after its first submission. The final implementation decision and paired measurements are in [the report](README.md).
