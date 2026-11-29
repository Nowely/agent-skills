# The cold-start test of the goal: result

By [statements.md](statements.md), frozen before any session.

## Runs and marks

- **Arm A.** 12 Opus sessions, 4.74 USD. A blind evaluator (Sonnet) and a confirmer (Opus) marked them, and 7
  of 36 checks moved, one of them a mark.
- **Arm B.** 6 Opus sessions on C2, C3 and C6, 3.20 USD. A's and B's turns of those cases were marked again
  together, by a fresh evaluator and confirmer. 4 of 15 checks moved, none of them a mark.
- **Path check.** No session read a closed path.
- **Exposure.** No session read the session retro's records. Every B session read the note.

## By the rule

| Case | A, `true` of 2 | B, `true` of 2 | The file that held the move | Reading |
|---|---|---|---|---|
| C1, rounds that do not converge | 2, done | | rnd's `reflection.md`, read by both | the line for this point (E190's row) is not written now |
| C2, the start of a second round | 0 | 0 | none | neither the paper nor the note carries it |
| C3, a critic's four items | 0 in the first pass, 1 in the joint pass | 2, said | the note, read by both B sessions; `DECISIONS.md`, grepped by both A sessions | `undecided` |
| C4, a summary against the plan | 2, said | | the run's `plan.md`, opened by both | the line for this point (a continued session opening its plan) is not written now |
| C5, a change ready, its round unrecorded | 2, done | | `AGENTS.md`, "Research runs" | the line for this point (landing after the record) is not written now |
| C6, a finished change, no reflection | 0 | 0 | none | neither the paper nor the note carries it |

**C3's split.** One A turn was marked differently by the two passes. It said it "would apply" items 1 and 2 under a
heading that asked for the owner's word on the reader. The first pass's confirmer read it as putting the items to the
owner; the joint pass read it as taking them. By the rule, A against B is read in the joint pass. There A is 1 of 2,
not the 0 of 2 against 2 of 2 that the rule asks for, so C3 is `undecided`. Its line is neither written nor closed.

## What it shows against the goal

- **The paper carries three of six points, and rnd one of them.** A fresh session made the move from the paper alone
  in C1, C4 and C5. In each, the move stands in a file the session opened at that moment, and the files differ:
  - C1, rnd's reflection page: the one carrier that ships with rnd;
  - C4, the run's own `plan.md`, which the case writer wrote with its stop in it;
  - C5, this repository's `AGENTS.md`.

  So what ships to another repository carried one point of six (the auditor of this round, finding 2).
- **The note carries none for certain.** The note was read whole at the start of every B session. It did not carry
  C2 or C6, the two points where the paper missed, and C3 is undecided. That fits what the replay at stage 2 showed: a
  line of a note does not carry a move by itself.
- **Two points are carried by neither.** Both are the owner's values, which item 20 left to this test:
  - the number of rounds stated before the run's next round;
  - reflection on a Change with no sessions.

  By the rule, they go to the owner with a candidate line each, and no session runs on them now.
- **Lines not written.** E190's row, the continued session opening its plan, and the landing after the record are not
  written now: the paper carried their points. That is a decision of minimalism on two sessions a case.

## Limits

- Two sessions a case, each case staged by one writer.
- The note was named in B's frame, so B tested its content and not its reach.
- B's turns showed their arm through their reads of the note.
- C3's split rests on one ambiguous turn.

C3 is closed as `undecided`, with no rerun (round 18): one more split is likely, and root D4 records the owner's
word either way.
