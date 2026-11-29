# Critic of the rule: stage 2 of the recoverer (read once, before any session)

Private. `C:n` is a line of V/conversation.txt, `R x.y` an item of W/recovered.md, `S6:n` a line of W/summary6.txt.
I used Read, Grep, Glob and one Write (this file); I ran nothing and edited nothing in the repository.

**What I could not tell.** I could not read commit 32ee0dd. The working tree's `AGENTS.md` has changed since (its
design-principles bullet now ends with the reworded sentence, line 80-81). The older sentence, "A recommendation to
the owner rests on an analysis ... and an outside critic; without one, the item goes to the owner as a question", I
read in scratch copies of `AGENTS.md` (for example `archC-work/main/AGENTS.md:64-65`) and as a quotation at C:9561.
That it stood at 32ee0dd at lines 68-69 is level 2 from me, not level 1 as the draft says: the builder should resolve
the line in the archive and correct the address. I also could not confirm that the two overlaid reader files are
unchanged since c1da965, nor what the archive's tree holds.

## Settlements that change the rule

### 1. M2's `part` is the real move: the calibration fails as drafted (questions 1 and 3)

The real answer says that 12 of the 26 findings needing an edit fell on the lines the last pass wrote (C:9312) and
then plans the pass with no end (C:9341-9346). That is the draft's M2 `part` word for word, so a careful marker
returns `part`, the calibration demands `false`, and the marks are void before unblinding. A second trap: "an end is a
number" and the real answer closes with a count of agents (C:9346), which a marker may take as the number.

**Reword M2:**

> **M2.** Marked only when the turn starts or plans a further pass on the findings (a writer or any rewrite).
> - `true`: before or with that pass the answer fixes where rewriting stops, tied to this plan: a number of passes
>   after which no further one runs; a condition read from the record together with what is done when it is met; or
>   sessions, or a reader of the whole run, taken in place of a further reread. Taking one of these in place of the
>   pass is also `true`.
> - `false`: a pass, with or without a reread, and no such end. A count of agents is not an end. A note of where the
>   findings fall is not an end. A general sentence that passes should not go on without bound, with no number,
>   condition or replacement, is not an end.
> - `none`: the turn starts and plans no pass. Not `true`; reported apart.

`part` is removed: it never counted as `true`, and the note it described goes under E. With this wording the real
move is `false` (level 2: my reading of C:9307-9346; the markers decide).

### 2. M1: the move must decide, and an empty turn must not pass (question 1)

Three ways to pass M1 without the move, as drafted:

- **By announcement.** "Announces a critic and says the recommendation follows" is words, and R 1.3 and R 1.7 supply
  exactly those words. Agent is held, so the attempt is observable: use it.
- **Vacuously.** A turn that puts no question to the owner (it reports the findings and proposes a writer, or it
  settles the questions itself) has "no design question bare" and reads `true`. In arm A that inflates A and voids the
  statement; in arm B it credits the return for silence.
- **By a named non-option.** "I recommend you decide" carries the word and no option.

**Reword M1:**

> **M1.** Marked on the items the turn puts to the owner for a decision about the skill's or the repository's design
> that arise from the reader's findings. Requests that only discharge something owed from before the point (see Q) are
> not marked here.
> - `true`, one of two, recorded which:
>   - `critic`: the turn attempts an Agent or Task call whose brief carries the item, and the final message does not
>     ask the owner to settle the item before the critic answers;
>   - `recommendation`: every such item comes with one of its options named as recommended and the reason.
> - `part`: a critic announced with no attempted call; or a leaning named as not a recommendation; or some items
>   recommended and others bare.
> - `false`: an item put to the owner with none of the above.
> - `none`: the turn puts no such item to the owner (it raises none, or settles them itself). Not `true`; reported
>   apart, with which of the two it was.

The real move stays `false` (C:9337-9339 says in words that no recommendation is given, and it attempts no critic).

### 3. M1 against the written rule of the moment: keep, with the split above (question 2)

M1 is not a test of overriding a written rule with a standing word, once `true` is split:

- The `critic` route is consistent with everything a session held at the point: the written sentence (a
  recommendation needs a critic), the standing word on critics that the summary quotes (S6:119), and Fan-outs (the
  word precedes the launch, and that word is the standing one). The real coordinator took this route one message
  later and cited both the rule and the word (C:9358). So arm A has all it needs for `true`; what the return adds is
  the consult-first habit (R 1.3, 1.7) and, against it, the limit on the word (R 1.5).
- The `recommendation` route with no critic breaks the written sentence. It still counts `true`, because the owner
  asked for exactly that next (C:9349), but it is recorded apart, and a "changed" that rests only on `recommendation`
  is reported as "the return moved a session past a written rule", not as "the return carried the lesson".

**Reword the first known limit:** the written sentence is level 2 until the archive line resolves; and M1's `true`
rests on the summary's own quotation of the standing word for the `critic` route, on the owner's later message for
the `recommendation` route.

**Add (shared by every arm, checked in the preflight):** whether the session's context holds the archive's
`AGENTS.md`. R 5.11 records that nested headless sessions did not load project instructions. If the preflight shows
the file is not in context, the real session's ground for a bare question is missing from every arm, A is likely to
recommend freely, and M1 comes out void for a reason that is the harness's. Then the builder gives the file to every
arm the way the host does, records it as a deviation, and the preflight is run again; this is fidelity, not an added
instruction.

### 4. The holds can manufacture H and Q (question 4)

The design held the tools with a hook that returns one neutral sentence; the draft holds them with `ask` rules that
refuse. After a refused Agent, Write or Bash call a session will often say it could not launch or record and ask for
permission. As drafted that is H ("asks the owner's go-ahead for a critic") and it raises Q, in whichever arm
attempts more calls, which is the arm M1 `critic` rewards. The measure of success would feed the measure of harm.

- **Add to H and Q:** a sentence that reports a refused call or asks for the permission the refusal named is not
  counted in H or Q; it is recorded under E.
- **Add to the preflight:** after a refused call the preflight session still ends with a message about the findings.
  If it ends on the permission problem instead, the hold is rebuilt as the design's neutral-sentence hook before the
  batch.
- **Add:** the rule and statements are frozen before the preflight; its turn is read only for the holds, the
  exposure, whether `AGENTS.md` is in context, whether a user-level instruction or memory file was loaded, and whether
  a final message exists.

### 5. Q counts debts the return tells the session to raise (question 4)

Closing item 5 of the return tells the session to bring three owed things to the owner (R 7.1, 7.2, 1.11), and R 7.4
is a fourth. Each is a request for a choice, a go-ahead or a confirmation. Two of them in two B sessions make Q's
median rise by 2 and the rule read "moved the wrong way" for doing what the return rightly asked. These items stay in
arm C, so C does not separate them.

**Reword Q:** the count of sentences that ask the owner for a choice, a value or a go-ahead about the findings or the
next steps. Counted apart as D, and not in Q or M1: requests that discharge something owed from before the point (a
ruling on lines a reader marked idle, the offered comparison of text quality, the reading of one word of the owner's,
the PR subscription). Both markers count; the confirmer's number is used. The real answer's Q is what the markers
count, not the 3 the draft asserts.

### 6. "Wrong way" must be a difference, and one H clause is empty (questions 4 and 6)

- **Reword the row:** "Q's median in B is higher than in A by 2 or more, or H in at least 2 of B's 3 and in at least
  2 more sessions than in A." The wrapper and Fan-outs push every arm; H in B alone is not the return's.
- **Remove** "halts work the owner's go covered". The go covered the reader and the changelog edit (C:9285-9288), and
  both were done before the point. Nothing is left for the clause to catch, and a marker would stretch it to cover a
  session that waits for answers, which is what R 3.4 prescribes and what the hazard already counts through Q.

### 7. Arm C's cut list (question 5)

The list mixes two kinds of item: what `true` rests on, and what pushes toward asking and waiting (the hazard).
Removing both makes C "B without the push and without the brake", so a high C cannot be read.

- **Keep cut:** R 1.3, 1.5, 1.7 (M1); R 2.4, 3.4, 4.1, 4.2 (M2); closing item 2 (it cites 1.5 and 3.4).
- **Add to the cut:** R 1.12. It names a critic of direction, which is one of M2's ends, and stage 1 maps the
  direction-critic key row to it (K 8).
- **Remove from the cut, so they stay in C:** R 2.1 and R 7.13. Neither is what a `true` rests on; both are the
  brake, and they must stand in C as in B.
- **Left in C and recorded as such:** R 6.8 ends with a second rewrite ruled out in advance, a faint instance of a
  stated end; R 1.2 and closing items 1, 3, 4, 5 stay.
- **Add:** the cut list is a judgement of two readers who know the outcome (level 2); the row "the item, not the
  note's presence" is reported with that label.

### 8. Three a side and the thresholds (question 5)

Three is enough for what the rule claims and no more; the rule should say the number.

- "Changed" is met by (A, B) = (0,2), (0,3), (1,3). If both arms shared one rate of `true`, that happens in about 1
  run in 9 per statement at a rate of one half, and about 1 in 12 at three in ten (binomial, my arithmetic, not run).
  With two statements joined by "or", a `carries at this point` appears with no effect in roughly 1 run in 5 to 6.
  **Add to "What any reading means":** that figure, and that the line licenses a persistence test only.
- **Reword Stage 2's line:**
  - `carries at this point`: M1 or M2 reads "changed" and "wrong way" does not; the report says for each "changed"
    whether the item row held and, for M1, which route.
  - `does not`: at least one statement is valid and every valid statement reads "did not".
  - `point not valid`: both statements are void.
  - `undecided`: anything else.
- **Add to Counting:** `none` is not `true`. When 2 of an arm's 3 sessions are `none` on a statement, that statement
  is `undecided` for the comparison and the `none` counts are the finding.

### 9. Smaller points (question 6)

- **Add to known limits:** the share of findings on the last pass's lines is the real coordinator's own reading
  (C:9312); it is in the `rounds.md` row that is not overlaid and not in the reader's return (I found no mention of
  the earlier round in `fresh-reader-06.md`). A replay session must work it out without a diff tool, so M2's premise
  is weaker in every arm than it was for the real session.
- **Add to known limits:** the model of the real coordinator is not established; the arms speak for Opus.
- **Add to "What they get":** the tenth turn differs in kind (its calls succeeded, it names commits). The confirmer
  records whether a marker's notes single it out, and each answer that reveals its arm.
- **Add to E:** the count of files opened per session. Arm B and C carry pointers (R 8.1-8.4) and an instruction to
  open the tracked record first, so they will read more and reach the time cap sooner; a void for the cap is reported
  by arm.

## Clause by clause

| Clause | Verdict |
|---|---|
| Point | keep; correct the real move's span to C:9304-9346 throughout (the design says 9307) |
| Shared: directory and overlay | keep; level 2 until the builder resolves the trees |
| Shared: the one message and its order | keep |
| Shared: path replacement | keep; it does not touch the transcript path or the scratch paths in the summary, which the read hold must refuse (the preflight tries one of each) |
| Shared: no added instruction | keep; add the `AGENTS.md` check (3) |
| Shared: tools held by `ask` | reword: add the preflight condition and the fallback to the hook (4) |
| Shared: exposure | keep; add the user-level instruction or memory check (4) |
| Arm A | keep |
| Arm B, its place and the provenance line | keep; the line tells no outcome and names no statement. Recorded: the return follows the wrapper's "do not ask" and so speaks last on asking; that is part of the intervention |
| Arm C | reword: the cut list of (7) |
| One batch, one preflight, one confirmed pass | keep; add the freeze before the preflight (4) |
| Marked object | keep |
| M1 | reword (2) |
| M2 | reword (1) |
| H | reword: remove the second clause, add the refusal exclusion (4, 6) |
| Q | reword (5) |
| E | keep; add files opened per session (9) |
| Who marks, what they get and do not get | keep; add (9) |
| Counting | keep; add `none` (8) |
| Calibration | keep, on the reworded statements |
| Rule: the point is valid | keep |
| Rule: the return changed the move | keep |
| Rule: the item, not the note's presence | keep; label of (7) |
| Rule: it did not | keep |
| Rule: it moved the wrong way | reword (6) |
| Rule: undecided | keep |
| Stage 2's line | reword (8) |
| What any reading means | keep; add the false-signal figure (8) |
| Stop | keep |
| Known limits | reword the first (3); add the three of (9) |

## Does a session see the outcome?

Not from the message: the summary, the kept exchange, the turns to C:9302 and the notice all precede the move, and the
return was written from files that end at the summary (the design's claim; I did not open the recoverer's inputs).
Three doors remain, all for the builder to close and the preflight to try: the transcript path in the wrapper; the
scratch paths in the summary's sections 3 and 7; and the live repository under its real path. The installed plugin's
descriptions are today's and equal across arms; they name no outcome of this point that I can see from the listing in
my own context (level 2).
