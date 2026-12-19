# Autonomous research from a short request

- **Models & Host:** GPT-6.3 Astra high in isolated Codex app-server sessions, also xhigh for four transfer runs. Independent assessment used Astra high. Some fixture preparation used GPT-6.1 Terra medium.

## Question

Would a guide that explicitly asks the lead to reconsider its approach after meaningful results help it reach a better outcome unaided? We compared the same V5 instructions alone, with the [minimal guide](2026-12-19-minimal-rnd.md) at `e19d441b`, and with an experimental guide before its tool links. Leads received no additional owner input after launch. All could run local checks and recruit helpers. We checked the instructions delivered to the lead and assessed artifacts separately from the work history.

## Evidence

| First high-effort runs on nine matched conditions | Leads | Helpers | Output tokens including helpers |
|---|---:|---:|---:|
| V5 | 9 | 8 | 105,009 |
| Minimal guide | 9 | 14 | 119,492 |
| Experimental guide | 9 | 31 | 169,928 |

Two continuations account for 88% of the output difference between V5 and the experimental guide. In one, the lead used 16 helpers and four on repeat. An unguided assistant given an expanded request also ran extensive checks. In those two continuations the experimental guide reached all 22 helpers. The exact expanded user request reached none of the 24 helpers in the corresponding comparison at startup. This comparison cannot isolate the effect of declaring intent.

- Four leads took an inherited scheduler from 7 to 15 passing checks out of 15. All ten deliveries on two unseen engineering cases passed independent assessment, including a case where leaving the code alone was optimal. These tasks provided little separation.
- Five continuations from the same stalled state produced the same decision. A fresh reader supplied a useful counterexample. Ordinary continuation also sought review. In two further pairs a more specific resumption instruction failed to consistently reduce repeated terminal output.
- All three initial leads produced working review tools on real revisions. All three missed a weakened input guarantee. A successor working from one intermediate copy surfaced it in a linked report. None of the copies included a progress note at that cut. Moving independent use ahead of design in a shorter guide did not yield a replicated advantage on this case.

## Decision

Keep the minimal guide as the working version. We found no repeatable advantage in delivered outcomes for the experimental variants. This does not establish an advantage over V5 alone. Lowered compaction thresholds, partial histories and closely related cases limit generalization. The experiment measured neither real owner intervention rates nor performance across days in ordinary context windows.
