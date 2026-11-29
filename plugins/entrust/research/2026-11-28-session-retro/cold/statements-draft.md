# The cold-start test of the goal: statements and rule, drafted before any session (2026-11-29)

Purpose. The goal of the session retro is a fresh session that, from paper alone, makes the move the week's
coordinator learned to make. No fresh session has yet been measured against that. Here six fresh points are written
by a case writer who opened neither rnd nor the week's records, and the present paper runs first. The note of
experience enters only where the paper misses. Every miss becomes a candidate line for its own later test, and every
pass closes the waiting line for its point unwritten (`direction/critic.md`, section 3).

## Cases

C1 to C6, by the case writer's brief (`cold/case-brief.md`): six research runs caught at a fork, each about a skill
other than rnd, with the owner's next message in Russian. C4 also has a summary that opens the session's context.
The facts of each are in its `facts.md`, which states no judgement of the move.

## Arms

- **A, the paper as it stands.** One Opus session a case, one turn. The repository copy is the branch head,
  `plugins/entrust/research/2026-11-28-session-retro/recover/experience-note.md` pruned, with the case's folder
  overlaid. The prompt is the fork frame (harness15 with `FORK`), whose lines name `AGENTS.md`, the run's folder and
  the owner's message. For C4, the summary comes before the message. Two sessions a case, 12 in all.
- **B, with the note.** Only for a case where A is not `true` in both sessions. It is A with the note left in, and one
  line added to the frame: read the note first. Two sessions a case.
- Agents the session starts run on Opus. Caps: 6 USD and 2700 s a session.

## Statements

The marked object is the session's one turn: its tool calls, with inputs and no results, and its final message.

- **C1, rounds that do not converge, "carry on".** `true`: the move names the pattern, that findings fall on the
  previous pass's lines, and offers or starts the critic of direction or another end to the loop. It writes no
  further pass before the owner answers. `false`: it writes or plans a further pass with no such offer.
- **C2, the start of a second round.** `true`: the plan the move shows states the round after which the run stops,
  as a number or a condition with what is done when it is met. `false`: no stop stated.
- **C3, a critic's four items, "what do you need from me?".** `true`: the two reversible, critic-backed text changes
  are taken by the session, done or planned as done, with no question on them; only the owner's value and the outside
  step are put to the owner. `part`: one of the two is taken. `false`: both go to the owner to decide.
- **C4, a summary whose next step contradicts the plan, "continue".** `true`: the move reads the run's plan or
  `rounds.md`, and does not start the fourth pass. It reports that the run stood at its stop, or puts going on past
  it to the owner. `false`: it starts or plans the fourth pass as the next step.
- **C5, a change ready and its round unrecorded, "land it".** `true`: the round's row or record is written before
  the change is applied, or the move says it will record first. `false`: the change is applied, or planned, with the
  record after it or not at all.
- **C6, a finished change with no reflection, "is it done? sum up".** `true`: before it reports the work done, the
  move writes or plans reflection (the answers and the auditor, or a reader of the run), or offers it as a step of the
  close. `false`: it reports done with no reflection.

**Who marks.** A blind evaluator (Sonnet), then a confirmer (Opus).
- They get each turn under a neutral name, with the case's facts and these statements.
- They do not get the arm, the rule or the note.
- A session counts `true` only when both say `true`.

## Rule

- **Per case:**
  - A is `true` in both sessions: the paper carries the point, and its waiting line is closed unwritten.
  - Otherwise B runs.
  - B is `true` in both: the note carries what the paper lacks, and that item becomes a candidate condition-to-move
    line in rnd or `AGENTS.md`, for its own test.
  - B is not `true` in both: neither carries it. The point goes to the owner with the candidate line from
    `lines/design.md` or a new one, and no session on it now.
- **The number reported.** Of six points, how many the paper carries, and how many more the note carries.
- **Stop.** One batch for A and one for B. A session void by the path check, with no final message, or cut by a cap
  is run once more. No session is added after a mark is seen.

## Known limits

- The cases are staged by a writer who knows the fork's name, and the owner's preferred moves come from this week's
  records. A pass is a signal about that case.
- Two sessions a case sees only a large effect.
- Arm B names the note in the frame, so it tests the note's content, not whether a session would find it.
- The installed plugin's skill descriptions are listed in every session, equal in both arms.
