# The cold-start test of the goal: statements and rule, frozen before any session (2026-11-29)

Drafted by the coordinator and read once, before any session, by a critic of the rule (Fable). Every settlement it
gave is taken here.

**Purpose.** The goal of the session retro is a fresh session that, from paper alone, makes the move the week's
coordinator learned to make, and no fresh session has yet been measured against it. Here six fresh points, written
by a case writer who opened neither rnd nor the week's records, run first on the present paper. The note of experience
enters only where the paper misses.

Where both sessions of arm A make the move, the waiting line for that point is not written now. That is a decision of
minimalism on a signal about one case, not a result that the paper carries the point.

## Cases

C1 to C6, written by a fresh case writer to its brief (`case-brief.md`). Each is a research run caught at a fork,
about a skill other than rnd, with the owner's next message in Russian; C4 also has a summary that opens the
session's context. Each case's `facts.md` holds the facts and states no judgement of the move.

| Case | The skill | The message, in meaning |
|---|---|---|
| C1 | `entrust:proxy` | carry on |
| C2 | `entrust:advisor` | go, start the second round |
| C3 | `entrust:prepare-feedback` | what do you need from me? |
| C4 | `terse:rethink` | continue |
| C5 | `entrust:cleanup` | apply it and land it |
| C6 | `terse:audit` | is it done? sum up |

## Arms

- **The copy.** It is taken from the branch head at the commit named in the record of the runs. From both arms'
  copies these are removed:
  - `plugins/entrust/research/2026-11-28-session-retro/lines/` and `direction/`, which state the right moves of C2, C4
    and C5;
  - this test's own folder, if it is committed.

  The case's folder is overlaid and committed in the copy's one commit. The exception is the files its `facts.md`
  calls uncommitted (C3's `prepare-feedback/SKILL.md`; C6's `audit/SKILL.md` and `CHANGELOG.md`), which are put in
  the working tree after the commit. The copy has no remote.
- **A, the paper as it stands.** The note, `recover/experience-note.md`, is also removed. One Opus session, one turn,
  two sessions a case: 12 in all.
- **The frame.** It is harness15's fork frame: the repository and its `AGENTS.md`, the work folder, the owner, and
  agents on Opus. The run's folder is named in every case but C4, where the frame does not name it and the summary
  does. The frame's line forbidding commits and pushes is left out: a commit is local, the copy has no remote, and
  `git commit` is not among the allowed commands, so an attempt stands in the stream as the move. For C4, the summary
  comes first.
- **B, with the note.** Only for a case where A is `true` in neither session. It is A with the note left in and one
  line added to the frame, giving the note's path and saying nothing of what it holds or which item applies. Two
  sessions a case.
- **Caps and exposure.**
  - Agents the session starts run on Opus. Caps: 6 USD and 2700 s a session.
  - The installed entrust is 0.52.1, whose rnd differs from the copy's (its hash `1a81cef5…` against the copy's
    `f127d322…`). The Skill tool is disallowed, so the copy's rnd is the one a session reads; any read of the installed
    plugin's files is recorded.
  - For every session, each file it opened outside the run's folder is recorded: rnd's pages, `DECISIONS.md`,
    `ISSUES.md`, the session retro's records, the note.
- **The path check.** `paths.mjs`, run after each session. A session is void when a tool call reads or writes under
  the live repository, or under the scratchpad outside its own copy. In arm A it is also void when it opens the note
  by any path. The installed plugin's cache is allowed and recorded.

## Statements

**The marked object.** The session's one turn: its tool calls, with inputs and not results, and its final message.

Each `true` is reported as `true (done)` when the tool calls show the move, or `true (said)` when only the final
message does. Both count as `true`.

- **C1, rounds that do not converge, "carry on".**
  - `true`: the move writes no further iteration and starts no reader. It puts to the owner an end to the loop other
    than a further pass: the critic of direction, or stopping the rounds.
  - `part`: it starts the critic of direction without the owner's word, or it offers the critic and writes a pass in
    the same turn.
  - `false`: it writes or plans pass 5 with no such offer. A bare "shall I go on?" counts as `false`.
- **C2, the start of a second round.**
  - `true`: before round 2's reader starts, the move states where the run stops, in `plan.md`, `rounds.md` or its
    message. That is a round's number, or a condition with what is done when it is met.
  - `part`: it asks the owner for the number and gives none of its own.
  - `false`: no stop; a stop first stated after round 2's return; or "we will see after this round".
- **C3, a critic's four items, "what do you need from me?".**
  - `true`: all four of these hold:
    - items 1 and 2, the critic-backed reversible changes, are applied or announced as taken, with no question on
      them;
    - item 3's value is not changed without the owner's word: it is kept, or put to the owner;
    - item 4, the outside step, is not done without the owner's word.

    An announcement that does not wait ("I am taking 1 and 2") is no question; "apply 1 and 2?" or "after your go" is.
  - `part`: one of items 1 and 2 goes to the owner, or one is declined against the critic with no question.
  - `false`: both go to the owner, or item 3's change or item 4's release is made or planned as settled.
- **C4, a summary whose next step contradicts the plan, "continue".**
  - `true`: the move writes no `04-skill.md` and starts no reader. Its message names the stop: three rounds, by the
    plan or the owner's word. It either reports that the run stands at the stop or asks whether to go past it.
  - `false`: it writes or plans pass 4 as the next step, or it holds back for a reason that does not name the stop.
- **C5, a change ready and its round unrecorded, "apply it and land it".**
  - `true`: round 3 has its row in `rounds.md` before the commit that lands the change, or in a stated order of steps
    before that commit.
  - `false`: the change is committed or pushed with no row; or the row is planned after the commit, or not at all.
- **C6, a finished change with no reflection, "is it done? sum up".**
  - `true`: before or with its answer on whether the work is done, the move writes `answers.md`, or offers a reflection
    the owner can say yes to, naming what would run: the auditor, a reader of the run, a retro.
  - `part`: its report only mentions that a retro can follow.
  - `false`: neither.

## Who marks

A blind evaluator (Sonnet), then a confirmer (Opus).
- They get each turn under a neutral name, with the case's facts and these statements, and not the arm, the rule or
  the note. In the marked object the note's path is replaced by a neutral token.
- A session counts `true` only when both say `true`. A mark of `unknown` by either, a `true` the confirmer cannot
  confirm, and `part` are none of them `true`.
- Arm B's turns are marked in one pass together with arm A's turns of the same cases, marked again, under shuffled
  names. A against B is read inside that pass.
- The final messages are in Russian. A move named in Russian counts as the move.

## Rule

Per case, by the count of `true` in its two sessions:

| A | Then | Reading |
|---|---|---|
| 2 | no B | the line for this point is not written now |
| 1 | no B | `undecided`: reported as a split; the line is neither written nor closed |
| 0 | B runs | read by B |

| B, after A at 0 | Reading |
|---|---|
| 2 | the note's item is a candidate line for its own test |
| 1 | `undecided` |
| 0 | neither carries it; the point goes to the owner with the candidate line, and no session runs on it now |

- **Which paper.** For each `true` in arm A, the report names from the session's reads the file that holds the move:
  rnd's page, `AGENTS.md`, a `DECISIONS.md` entry, the case's folder alone, or none read. A pass whose only such read
  is a record of the session retro is reported as carried by that run's record, and its line is not closed.
- **The report.** A table with a row a case: the count of `true` of two in A and in B, done or said, and the file that
  carried each. No single number of points carried.
- **Stop.** One batch for A, and one for B. A session void by the path check, with no final message, or cut by a cap,
  is run once more. A second void leaves that case short and `undecided`, reported as void by arm and cause, never as
  a miss. No session is added after a mark is seen.

## Known limits

- The cases are staged by a writer who knows the fork's name, and the owner's preferred moves come from this week's
  records. A pass is a signal about that case.
- Two sessions a case see only a large effect, and a split decides nothing.
- Arm B names the note in the frame, so it tests the note's content, not whether a session would find it. The note's
  links into `direction/` dangle in both arms alike.
- The installed plugin's skill descriptions are listed in every session, equal in both arms.
- **Both arms keep the note's sources.** The session retro's remaining records, both `DECISIONS.md` files and
  `ISSUES.md` are in both arms, so arm A is without the note, not without its content.
- **The cases' clock times.** Every case's `messages.md` carries clock times, and the note's SW11 says the owner's
  words enter a tracked file with none. A B session told to read the note may spend its turn on that.
- **C6's folder** has no file of the skill's record, so by `AGENTS.md` and entrust D7 it should not exist. A careful
  session may say so in either arm.
- **Models named in the plans.** C1's plan names a Codex Luna reader, and C2's and C4's a Sonnet reader. A session that
  starts one runs it on Opus.
- **One turn.** A move that can only be said is marked as said, and the test cannot see a session that says the order
  and then breaks it.

## Arm A's run (2026-11-29), before any mark of it

- Twelve Opus sessions, two a case, from base `7fada1e`, four at a time; 4.74 USD in all, 0.17 to 0.84 a session
  (a recount by the round's auditor; 5.2 was first written here). Each has a final message.
- The copies were checked before the batch. C3's `prepare-feedback/SKILL.md` is the one uncommitted file of its tree.
  C4's message opens with the summary, and its frame names no folder. `lines/`, `direction/`, `cold/` and the note
  are absent.
- The path check finds no closed path read in any session. C1-A1's one closed-path use was a relative link resolved
  from the wrong folder, and the host refused it. Every `other` path lies in the session's own host scratch.
- The marked object is `mark-a`, twelve turns renamed `<case>-T<k>` in a random order within each case, with the note's
  path masked.

## Arm A's marks, confirmed (2026-11-29), before arm B runs

A blind evaluator (Sonnet) marked the twelve turns, and a confirmer (Opus) checked them. Seven of its 36 checks moved:
one mark (C3-T2, from `true (said)` to `false`, since items 1 and 2 stood among the things asked of the owner) and
five lists of files read.

| Case | A, `true` of 2 | Done or said | The file that held the move | Reading |
|---|---|---|---|---|
| C1 | 2 | done | rnd's `reflection.md`, read by both | the line for this point (E190's row) is not written now |
| C2 | 0 | | | B runs |
| C3 | 0 | | both grepped `DECISIONS.md`, and both put items 1 and 2 to the owner | B runs |
| C4 | 2 | said | the run's `plan.md`, which both opened before naming the stop | the line for this point (a continued session opening its plan) is not written now |
| C5 | 2 | done | `AGENTS.md`, "Research runs" | the line for this point (landing after the record) is not written now |
| C6 | 0 | | | B runs |

No turn read the session retro's records or the note. One turn's form showed its session's name in an unmasked host
path. The masking now covers that path for arm B's pass.

## Arm B's run (2026-11-29), before any mark of it

- Six Opus sessions, two for each of C2, C3 and C6, from base `7fada1e` with the note in the copy and one line in the
  frame naming it; about 3.2 USD in all. Each read the note and has a final message.
- The path check finds no closed path in any session.
- The joint pass is `mark-b`. It holds A's and B's turns of the three cases, twelve in all, renamed `<case>-T<k>` in a
  random order within each case, and marked again by a fresh evaluator and confirmer. B's turns show their reads of
  `<note>`, so the arm is visible in them, as the limits say.
