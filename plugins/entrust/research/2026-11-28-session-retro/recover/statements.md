# The recoverer, stage 1: statement and rule, written before its return (2026-11-29)

Question: when an agent continues from a summary of its context, does a fresh agent that reads the window the summary
replaced recover the experience the summary dropped? Stage 1 measures what it returns, not what a session then does;
a note line does not carry behaviour by itself (the session retro's experience note, PR2), so stage 2, a replay at a
real point, follows only if stage 1 holds.

- **Case**: the window between the fifth and sixth compactions of the week's session (2026-11-27 to 2026-11-28) and the
  sixth summary, the one this window of work started from. Private, kept in the coordinator's temporary directory.
- **The recoverer**: one fresh agent (Fable) given only the window and the summary, with a brief written to be rnd's,
  host-neutral: eight sections (standing words, recurrences, failure modes, stalls, practices, decisions, debts,
  pointers), each item with its place and whether the summary holds it in part. Its brief:
  [recoverer-brief.md](recoverer-brief.md).
- **The key**: the compaction reader's survival tables (what was in an earlier summary and dropped, or never in one),
  restricted by a fresh evaluator (Sonnet) to the items the window itself shows; and the two lapses that followed the
  sixth summary's drops: the owner's general word to decide alone (paraphrased; absent from the fifth and sixth
  summaries) and the round budget with the non-convergence line (absent from the sixth).
- **Mark**: for each key item, `recovered`, `part` or `missed`, with the place in the recoverer's return; and each
  returned item the window does not show, `false`.
- **Rule**: stage 1 holds when the recoverer returns at least half of the key items `recovered`, both lapse items
  `recovered` or `part`, and no more than three `false`. Then stage 2 is designed and its rule read by a critic of the
  rule before any session. Otherwise the recoverer's brief goes to the owner with the misses, and no stage 2 runs on
  it. One recoverer run decides only about this window.
