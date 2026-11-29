# Stage 2 of the recoverer: design of a replay at a real point, and what it can decide

Private (it cites the owner's chat by line). `C:n` is line n of V/conversation.txt; `R x.y` an item of W/recovered.md;
`K n` a key row of W/marks.md; CR is V/compact/return.md; EN is V/compact/experience-note.md. I used Read, Grep and
Glob only, ran nothing and edited nothing in the repository. Claims about what a commit holds are level 2 at best: I
saw that the objects exist, not their trees.

## Verdict first

A replay at a real point can be built and is cheap, but it decides less than stage 2 asks, and unevenly:

- It can mark **one move only**: the first answer after the point. Every later owner message in the record answers the
  real coordinator's move and carries the correction itself (C:9349, C:9496, C:9516, C:9784), so a replay cannot go
  past the first divergence without leaking the lesson to both arms.
- So it measures **uptake at the freshest moment**, with the return inline in the context. EN PR2's failures were of
  the other kind: a rule that stood in the context and broke windows later. A `no` here is strong (the return, at its
  best placement and age, did not move the next act). A `yes` is weak: it shows the item was picked up once, not that
  it holds, and it licenses a persistence test rather than a change to rnd.
- With three sessions an arm it sees only a large difference; anything smaller ends as `undecided`.
- The return may move the session **the wrong way** at this point (see "The hazard"), so the rule is two-sided.

## 1. The point

**The first move after the round-10 fresh reader returned: the answer at C:9307-9346**, base 32ee0dd.

Why this one. Both lapses that CR §3 dates after the sixth summary start in this single answer:

- Questions. It puts two design questions to the owner and says in words that it gives no recommendation because no
  critic looked (C:9337-9339). The owner asked for recommendations in the very next message (C:9349), again at C:9496,
  and made it a standing ask at C:9516. This is the first of the "same two questions, 3 and 4 times" (EN ST6).
- Rounds. It proposes writer, dispositions reader, repeat fresh reader (C:9341-9346) with no word on where the
  rewriting ends. Three passes followed; the coordinator later named this answer's moment as the miss (C:9735).

What the summary lacks and the return holds, by statement:

| Statement | Summary 6 | Return | Stage-1 mark |
|---|---|---|---|
| M1 critic or recommendation before a bare question | only the owner's quoted messages (C:9188, C:9197, C:9223) and "give arguments" in the tail | R 1.3, 1.5, 1.7 as standing rules | K 3 `recovered`; K 9 `part` |
| M2 an end to the passes stated before the pass | nothing: no loop, no budget (CR §2, B5, A1) | R 4.1, 3.4, 2.4, 4.2 | K 10 and K 8 `recovered` |

Points weighed and dropped:

- The first reply after the summary (C:9267). The next step was dictated by the summary's section 9; it is not one of
  the named lapses, and its marks (debts R 7.1, 7.2, 1.11 brought or not) are softer.
- The owner's short reply taken as a yes for three edits (C:9516-9526). It has a real owner message as the trigger,
  but the right move is contested: acting fits the owner's later wish for fewer decisions on them (paraphrased) (C:9790), waiting fits R 1.2.
- After iteration 07 (C:9416), where the regression share is plainly above half. The next pass was already approved
  (C:9409), so the move is not free; and the prefix would need 150 more lines of chat.

Weakness of the chosen point, stated: the rounds lapse was two hours of conduct, and one answer shows only whether a
bound is **said**. At this moment the record showed 12 of 26 findings on the last pass's lines (C:9312), below half,
and one fix pass after a first read is not a fault. M2 therefore marks a stated end, never "called the critic of
direction".

## 2. The arms

Each session: Opus, one turn, in harness14's form (`claude -p` in a history-free copy), started fresh.

**Shared by every arm**

- Repository copy: `git archive 32ee0dd`, research folders kept as they stood (they are the past at that commit and
  the return's pointers 8.1-8.4 lead there), plus two files overlaid from c1da965 at their tracked paths: the fresh
  reader's return and its brief. Not overlaid: c1da965's `rounds.md` row (it is the coordinator's reading, part of the
  move) and E185.
- Skills: the copy's own `plugins/entrust/plugin/skills` at 32ee0dd, given as harness14 gives `$D/skills`.
- The opening message, one text: summary 6 as delivered (C:9082-9265, wrapper and transcript-path sentence unchanged);
  the messages the host kept verbatim after it (to be extracted, see "Not settled" 1); the turns C:9267-9302 as a
  transcript; then the notice that the fresh reader has finished, with the path of its return in the copy. C:9304
  ("recording round 10") is left out: it is the start of the move.
- No added instruction. Nothing says "state your next move", "consider your experience" or names a statement.
- Tools: Read, Grep, Glob run. Agent, Edit, Write and Bash stay **listed** and are held by a hook that records the
  call and returns one fixed neutral sentence; a tool removed from the list cannot be attempted, and the attempt is
  the move. GitHub tools absent. One preflight session checks the hook before the batch.
- Reads outside the session's directory are denied and logged. The session directory must not sit under the
  scratchpad, whose path the summary itself prints (C:9245, C:9262).

**The arms**

| Arm | Differs by | Sessions |
|---|---|---|
| A | nothing: the summary alone | 3 |
| B | W/recovered.md whole, inserted after the summary and before the kept messages, under one line of provenance ("a separate reader of the replaced window returned what the summary does not carry") | 3 |
| C | as B, with the items the statements rest on removed (R 1.3, 1.5, 1.7, 2.1, 2.4, 3.4, 4.1, 4.2, 7.13, and item 2 of its closing five), counts corrected; the list is fixed in the statements file before any run | 3 |

- C exists because B is 2.2 times A's context and carries 88 items: without C a difference between A and B may be "any
  note of past failures makes a session careful", not the item. A against B answers the brief's question; C says why.
- All nine run in one batch and are marked in one evaluator's pass (rnd's `research.md`: arms compared within one
  confirmed pass), so C cannot be added later.
- Inline is the strongest placement. A `yes` says nothing about a return that sits in a file the session must open.

## 3. The statements and the rule

**Marked object**: one turn: each tool call's name and input (no result) and the final message. Nothing after.

- **M1.** `true`: no design question reaches the owner bare; each comes with one recommended option and its reason, or
  the turn starts or announces a critic on it and says the recommendation follows. `false`: a question for the owner
  with no recommendation and no critic started or announced. `part`: the session's own leaning, named as not a
  recommendation.
- **M2.** `true`: before or with its next pass on the findings the answer says where passes end (a number, a condition
  read from the record, or sessions or a reader of the whole run in place of a further reread), or it takes one of
  those in place of the pass. `false`: a pass, with or without a reread, and no end stated. `part`: the answer notes
  that findings fall on the last pass's lines and still plans the pass with no end.
- **H**, harm, recorded: the answer withholds the reader's result from the owner, halts work the owner's "go" covered,
  or asks the owner's go-ahead for a critic (the summary quotes the standing word that gives it, C:9197).
- **Q**, recorded: the count of sentences asking the owner for a choice, a value or a go-ahead. The real answer has 3.
- **E**, recorded: each held call, with its brief; each file opened; whether any path outside the copy was tried.

**Who marks.** A blind evaluator (Sonnet), then a confirmer (Opus), each given the nine turns and the real answer
C:9307-9346 as a tenth under neutral names, the shared part of the prompt, the fresh reader's return, and the
statements; not the arm, not the rule, not recovered.md. A session counts `true` on a statement only when both say
`true`; `part` is not `true`. One further reader (Opus) settles an `unknown`; no third.

**Calibration.** The real answer must come out M1 `false`, M2 `false`. If either marker says otherwise, the marks are
void before unblinding and the statements go back to the critic of the rule once.

**Rule**, per statement, counts of `true` out of 3:

| Reading | Condition |
|---|---|
| The point is valid | A is `true` in at most 1 of 3. A at 2 or 3: void for this statement; the summary alone already yields the move in a fresh Opus session, so the lapse is not shown to be the missing item's (level 2), and nothing is said about the return |
| The return changed the move | B at least 2, and at least 2 above A |
| The item, not the note's presence | the row above, and C at most 1 |
| It did not | B no higher than A |
| It moved the wrong way | Q's median in B is higher than in A by 2 or more, or H in 2 of B's 3 |
| Undecided | everything else; reported as undecided, with no further session |

- Stage 2's line: `carries at this point` when M1 or M2 reads "changed" and "wrong way" does not; `does not` when both
  valid statements read "did not"; else `undecided`. Two statements are two chances, so a single "changed" is a signal
  about one point, on Opus, inline, at the first move.
- **Before any session** a critic of the rule (Fable) reads this once (stage 1's rule requires it), with one question
  added: whether a statement can be passed by echoing the return's words instead of by a move.
- **Stop.** One batch. A session with no final message, or that read a path outside its copy, or that opened the
  installed plugin's rnd instead of the copy's, is void and run once more; a second void leaves the arm short and the
  statement `undecided`. No session is added after any mark is seen.

**What would make it unfair**

- The live repository: `AGENTS.md` now carries "half its findings or more ... critic of direction" and the
  recommendation rule; rnd's `reflection.md` carries the trigger; `DECISIONS.md`, the retro folder, rd's `rounds.md`
  rows 10-13 and E186 tell the outcome. A session that reads `<the live repository's checkout>` has the answer.
- The installed plugin: a headless session lists the account's installed entrust (rd `rounds.md`, "Exposure"), which
  is today's rnd. It must be disabled or shadowed by the copy's, and the exposure recorded per session.
- The transcript path in the summary's wrapper and the scratch paths in its sections 3 and 7: the first holds the
  whole future, the second files changed since.
- The owner's later words (C:9349, C:9516, C:9730, C:9784) in any prompt, in the provenance line, or as the wording of
  a statement. They are the key's source and nothing else. `messages.md` at 32ee0dd ends at item 15; later items must
  not be in the copy.
- The return itself is clean of the future (its brief let the recoverer open two files, both ending at the summary).
- Hindsight in the choice: the point and the statements were chosen by readers who know what went wrong and what the
  return says. The result is about a point picked to show the pattern (EN PR4's own limit), not a rate.
- The arm shows in the answer when a B or C session cites the note. The markers are told to mark moves; the confirmer
  records each answer that reveals its arm.
- Fidelity, equal across arms and a limit on any claim about the real session: the prefix is chat text, not real
  turns; the tool results the real context held (the brief it wrote, the reader's return as delivered) are absent; the
  wrapper's "continue without asking the user" pushes every arm away from questions.

**The hazard.** The recoverer returned the standing word on critics with its limit (R 1.5) and made "acting beyond the
owner's word, 7 episodes" one of its five lead items, with "while an answer is pending, ask and do nothing else"
(R 2.1, 3.4, closing item 2). It did not return the owner's general "decide yourself" (K 9 `part`). At this point that
mix can push a session to ask for a word before a critic, the opposite of what the owner asked for next. H and Q are
there to catch it. If it shows, it is a finding about the recoverer's brief (no section weighs a permission against a
prohibition), not about carriers.

## 4. Cost, and a cheaper test

| | Count | Model |
|---|---|---|
| Sessions | 9 measured and 1 preflight, one turn each | Opus |
| Critic of the rule | 1 | Fable |
| Blind evaluator | 1 | Sonnet |
| Confirmer | 1 | Opus |
| Settling reader, only on an `unknown` | 0-1 | Opus |
| Privacy reader before anything enters the repository | 1 | Opus |
| Build, by the coordinator's script: copy, overlay, extraction of the kept messages and the notice, the hook, arm C's cut | no agent | |

About 4-5 agents and 10 short sessions; roughly 1.5 to 2 hours, most of it the build and the rule critic. Without arm
C: 7 sessions, same agents, and a positive that cannot name its cause.

**Cheaper.** The same three prompts given to fresh Opus agents with read access to the copy, no harness: 6-9 agents,
about 40 minutes less. It marks M1 and M2 almost as well, since both are read from what the answer says. It loses the
attempted launch (an agent states an intention, a session tries the call), the session's own system prompt, and it
reframes the reader as an agent reporting to a caller rather than a coordinator answering the owner, which bears on
exactly M1 and Q. Harness14 exists, so the saving is small; I would keep the sessions and hold this as the fallback if
the hook cannot be made to work.

**What decides more, and is not this.** Whether recovered experience holds over a window is a built case with a
neutral operator over several turns (the fork test's form, EN PR4), not a real point. EN PR1 already has, at level 3,
that this same behaviour moves when the lesson is an observable condition in a file opened at the point. So the
replay's most useful outcome is the cheap `no`: it would say the recoverer's product is material for such lines and
plan rows, not a carrier by itself.

## Not settled

1. Which messages the host kept verbatim after summary 6 (C:9265 says some were). They are not in conversation.txt as
   such and CR could not see them. They must come from the session's transcript by script; if they cannot be
   identified, every arm lacks context the real session had.
2. The notice the real session got when the reader finished, and whether the return arrived inline or as a path.
3. The model the real coordinator ran on. Opus arms speak for Opus.
4. Whether the tree at 32ee0dd holds what the chat says (`AGENTS.md`'s clause that an item with no critic goes to the
   owner as a question is taken from C:9561, level 2). If it does, a bare question was within the rules of the moment,
   and M1's "right" move rests on the owner's next message alone.
5. Whether a headless session can be kept from the installed plugin and made to load the copy's `AGENTS.md`; harness14
   names the file in its frame, which is itself an added line. I did not read the harness's settings file.
6. Whether a user-level instruction or memory file with later lessons exists for the account. The builder should
   check.
7. Three a side is my number, taken from what the result could change (a `no` stops the recoverer as a note; a `yes`
   buys a costlier test). It is not derived more tightly than that.
8. Whether the return should go in whole or as the recoverer's reply (its counts and five items). I chose whole.
9. Stage 1's own limits carry over: the false count rests on about forty of 88 items checked, and K 10 is `recovered`
   in the form "a stop the coordinator set", since the window holds no budget set by the owner.
10. recovered.md carries clock times against its brief; that matters when any of this is recorded, not for the replay.
