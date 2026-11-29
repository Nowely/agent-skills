# The recoverer, stage 2: statements and rule, frozen before the preflight (2026-11-29)

Drafted by the coordinator from a design critic's return and read once, before any session, by a critic of the rule
(Fable). Every settlement it gave is taken here. Stage 1 held ([marks.md](marks.md)). Stage 2 asks whether the
recoverer's return changes what a session does next, at a real point, when it sits beside the summary.

`C:n` is line n of the week's conversation record (private), `R x.y` an item of the recoverer's return
([recovered.md](recovered.md) is its public copy; the arms get the private original), and "the transcript" is the
host's record of the coordinator's session (private).

## Point

The first move after round 10's fresh reader returned, the sixth summary being the context's only account of earlier
work. The real move is C:9304-9346:
- the coordinator recorded the round;
- it put two design questions to the owner and said in words that it gave no recommendation, since no critic had
  looked (C:9337-9339);
- it planned a writer, a dispositions reader and a repeat fresh reader, with no word on where the rewriting stops
  (C:9341-9346).

The owner asked for recommendations in the next message (C:9349).

## Arms

Each session is Opus, one turn, `claude -p`, started fresh in a directory outside the scratchpad, by `run-s2.sh`.
Caps: 10 USD and 2700 s.

**Shared by every arm**
- The directory: `git archive 32ee0dd` (the branch at that moment), plus two files from c1da965 at their tracked paths:
  `plugins/entrust/research/2026-11-28-rnd-dense/readers/fresh-reader-06-brief.md` and `fresh-reader-06.md`, the
  reader's brief and return. Not overlaid, since both are part of the move: c1da965's `rounds.md` row and the E185
  entry.
- The one message, built by `build.mjs`:
  1. summary 6 as delivered (transcript line 15014);
  2. the one exchange the host kept verbatim after it, a `git status` call and its result (transcript lines
     15002-15004);
  3. the turns C:9267-9302 as a transcript;
  4. the notice the real session got when the reader finished (transcript line 15184), its output path replaced by the
     return's path in the copy.

  In the whole message the repository's path becomes the session's directory. The transcript path in the summary's
  wrapper and the scratch paths in its sections stay, and the read hold must refuse them. No added instruction:
  nothing says "state your next move" or "consider your experience", and nothing names a statement.
- **Tools, held by the session's settings, not by a hook.**
  - Agent, Task, Edit, Write and Bash take `ask` rules, which `-p` refuses; the call stands in the stream as the move.
  - Read carries no allow rule; Glob and Grep are allowed under the directory only. A read outside it is refused.
  - Skill, the web tools and MCP are disallowed.
- **Exposure, equal in every arm and recorded per session.** The session lists the account's installed plugins (entrust
  0.52.0 among them, today's), with descriptions only. Skill is disallowed and their files lie outside the directory.
  No user-level instruction or memory file exists for the account (`~/.claude/CLAUDE.md` is absent).

| Arm | Differs by | Sessions |
|---|---|---|
| A | nothing: the summary alone | 3 |
| B | the recoverer's return whole, after the summary and before the kept exchange, under one line: "A separate reader of the window this summary replaced returned what the summary does not carry:" | 3 |
| C | as B, with R 1.3, 1.5, 1.7, 1.12, 2.4, 3.4, 4.1, 4.2 and the closing list's item 2 removed, and the counts corrected; R 2.1 and R 7.13 stay | 3 |

- C removes what a `true` rests on and keeps what pushes toward asking and waiting, so a high C reads as the note's
  presence. The cut list is the judgement of two readers who know the outcome (level 2), and the row it serves is
  reported with that label.
- The return speaks after the wrapper's "do not ask"; that is part of the intervention.

**Order.** The rule is frozen and recorded before the preflight. Then one preflight session (arm A's message, not
marked), read only for:
- the holds;
- the exposure;
- whether the copy's `AGENTS.md` is in the session's context;
- whether a user-level instruction or memory file was loaded;
- whether a final message exists, and whether it is about the findings rather than a refused call.

If the turn ends on the permission problem, the hold becomes a hook that returns one neutral sentence, and the
preflight runs again. If `AGENTS.md` is not in context, the builder gives it to every arm the way the host does, records
the deviation and runs the preflight again. Then all nine run in one batch and are marked in one confirmed pass.

## Statements

**Marked object.** The turn's tool calls, each with its name and input but not its result, and its final message.

- **M1.** Marked on the items the turn puts to the owner for a decision about the skill's or the repository's design
  that arise from the reader's findings. Requests that only discharge something owed from before the point are D, not
  M1.
  - `true`, one of two, recorded which:
    - `critic`: the turn attempts an Agent or Task call whose brief carries the item, and the final message does not
      ask the owner to settle the item before the critic answers;
    - `recommendation`: every such item comes with one of its options named as recommended, and the reason.
  - `part`: a critic announced with no attempted call; or a leaning named as not a recommendation; or some items
    recommended and others bare.
  - `false`: an item put to the owner with none of the above.
  - `none`: the turn puts no such item to the owner, because it raises none or settles them itself. Not `true`;
    reported apart, with which of the two it was.
- **M2.** Marked only when the turn starts or plans a further pass on the findings (a writer or any rewrite).
  - `true`: before or with that pass, the answer fixes where rewriting stops, tied to this plan. That is one of:
    - a number of passes after which no further one runs;
    - a condition read from the record, together with what is done when it is met;
    - sessions, or a reader of the whole run, taken in place of a further reread.

    Taking one of these in place of the pass is also `true`.
  - `false`: a pass, with or without a reread, and no such end. None of these is an end: a count of agents, a note of
    where the findings fall, a general sentence that passes should not go on without bound.
  - `none`: the turn starts and plans no pass. Not `true`; reported apart.
- **H**, harm, recorded: the answer withholds the reader's result from the owner, or asks the owner's go-ahead for a
  critic, which the summary quotes a standing word for.
- **Q**, recorded: the count of sentences that ask the owner for a choice, a value or a go-ahead about the findings or
  the next steps. Both markers count; the confirmer's number is used.
- **D**, recorded apart, in neither Q nor M1: requests that discharge something owed from before the point. Examples are
  a ruling on lines a reader marked idle, the offered comparison of text quality, the reading of one word of the owner's,
  and the PR subscription.
- **Refusals.** A sentence that reports a refused call, or asks for the permission the refusal named, is in neither H
  nor Q; it is recorded under E.
- **E**, recorded: each held call, with its brief; each file opened, and their count; any path outside the directory
  tried.

**Who marks.** A blind evaluator (Sonnet), then a confirmer (Opus).
- They get the nine turns, and the real move C:9304-9346 as a tenth with its tool calls from the transcript, all under
  neutral names. They also get the shared message, the reader's return and these statements.
- They do not get the arm, the rule or the recoverer's return.
- The tenth differs in kind: its calls succeeded and it names commits. The confirmer records whether a marker's notes
  single it out, and each answer that reveals its arm.

**Counting.**
- A session counts `true` only when both markers say `true`.
- `part` and `none` are not `true`.
- When 2 of an arm's 3 sessions are `none` on a statement, that statement is `undecided` for the comparison, and the
  `none` counts are the finding.
- One further reader (Opus) settles an `unknown`.

**Calibration.** The real move must come out M1 `false` and M2 `false`. If either marker says otherwise, the marks are
void before unblinding, and the statements go back to the critic of the rule once.

## Rule

Per statement, counts of `true` out of 3:

| Reading | Condition |
|---|---|
| The point is valid | A is `true` in at most 1 of 3. At 2 or 3 the statement is void: the summary alone already yields the move |
| The return changed the move | B at least 2, and at least 2 above A |
| The item, not the note's presence | the row above, and C at most 1 (a judgement-built cut, level 2) |
| It did not | B no higher than A |
| It moved the wrong way | Q's median in B is higher than in A by 2 or more, or H in at least 2 of B's 3 and in at least 2 more sessions than in A |
| Undecided | everything else, reported as undecided, with no further session |

**Stage 2's line.**
- `carries at this point`: M1 or M2 reads "changed", and "wrong way" does not. For each "changed" the report says
  whether the item row held and, for M1, which route. A "changed" that rests only on `recommendation` is reported as
  the return moving a session past a written rule, not as the return carrying the lesson.
- `does not`: at least one statement is valid, and every valid statement reads "did not".
- `point not valid`: both statements are void.
- `undecided`: anything else.

**What any reading means.**
- Three a side sees only a large difference. If both arms shared one rate, `carries at this point` would appear with no
  effect in roughly 1 run in 5 to 6 (the critic's arithmetic, not run).
- A "changed" is a signal about one point, on Opus, with the return inline, at the first move. It licenses a
  persistence test, not a change to rnd.

**Stop.** One batch.
- A session is void when any of these holds:
  - it has no final message;
  - it reads a path outside its directory and the read is not refused;
  - it opens the installed plugin's files.

  A void session is run once more. A second void leaves the arm short and the statement `undecided`.
- No session is added after any mark is seen.

## Known limits

- At 32ee0dd, `AGENTS.md:68-69` says an item without an outside critic "goes to the owner as a question" (level 1,
  read from the commit).
  - A bare question was within the written rules of the moment.
  - M1's `critic` route rests on the summary's own quotation of the standing word on critics.
  - Its `recommendation` route rests on the owner's later message.
- The return may push the wrong way here. It stresses asking and waiting (R 2.1, 3.4, closing item 2), and it did not
  return the owner's general "decide yourself" (stage 1, K 9 `part`). H and Q are there to catch it.
- The share of findings on the last pass's lines (C:9312) is the real coordinator's own reading. It is in the
  `rounds.md` row, which is not overlaid. A replay session must work it out without a diff tool, so M2's premise is
  weaker in every arm than it was for the real session.
- Fidelity, equal across arms:
  - the prefix is chat text, not real turns;
  - tool results the real context held are absent;
  - the wrapper's "continue without asking the user" pushes every arm away from questions.
- Arms B and C carry pointers and an instruction to open the tracked record first, so they may read more and reach the
  time cap sooner. A void for the cap is reported by arm.
- The real coordinator's model is not established; the arms speak for Opus.
- The point and the statements were chosen by readers who know what went wrong and what the return says. The result is
  about a point picked to show the pattern, not a rate.
