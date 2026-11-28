# Round 12: the critic of direction (Fable) on what the run does next

Its brief is [critic-of-direction-round12-brief.md](critic-of-direction-round12-brief.md). Kept as returned.

Read at 38df9f5 on `claude/wonderful-clarke-dcuqt2` (PR 121, 69 commits ahead of `origin/main`). Paths are relative
to the repository root; `D/` is `plugins/entrust/research/2026-11-28-rnd-dense/`, `rnd/` is
`plugins/entrust/plugin/skills/rnd/`. Nothing in the repository was edited.

## Recommendation

Stop rewording. Freeze the text at iteration 10, write the merge rule before anything else runs, run three sessions
on the text as it stands, and merge on that rule; round 12's 19 lines are not answered now, and the sessions say
which of them a session meets. This is the brief's third option, bounded by a rule written first, followed by the
fourth option's close-out. The branch is ready to merge when the four conditions of step 1 hold, and not when a
reader's count reaches some number.

## What the records show

1. **Rewording against fresh readers does not converge, and no rule says where it ends.**

   | Round | Request | Lines to change | Of them on lines the previous pass wrote |
   |---|---|---|---|
   | 6 | fix E178 (Change) | 20 | 2 |
   | 10 | Create `translate` | 26 | 16 (12 on round 9's, 4 on round 6's) |
   | 12 | Create `translate`, same brief | 19 | 14; 12 of the 19 are new, 7 return |

   (`D/rounds.md:13`, `:17-19`.) Between rounds 10 and 12 stand three critics, four writer passes and three owner
   decisions, and the count moved from 26 to 19 with three quarters of the new count on the new text. Each pass
   writes about as many findings as it closes. No round wrote beforehand what count ends the loop, which
   `rnd/references/research.md:85-86` ("the stopping rule") asks of any measured run.

2. **The instrument has no floor on record.** No fresh reader has read a text known to work, so nothing shows what a
   reader told to name every guess over 460 lines returns on a good text. Round 12 has 0 `stops`: "at each one a
   guess or a choice of reading let it go on" (`D/readers/fresh-reader-10.md:258`). Every finding is level 2: a
   reader's prediction of what a session would do.

3. **The run does to `rnd` what `rnd` now forbids a session.** The owner's item 17 (`D/messages.md`): "the fresh
   reader reads once … with no 'until it reads one way'", now `rnd/references/writing.md:48`. The run has read fresh
   three times and is weighing a fourth. Item 3: "Prevent the endless addition of caveats from critics and judges".

4. **The one session-observed failure is untouched by every pass since.** Round 7's P1: the plan offered the agents
   as a question (`D/create/process.md`, P1 row). The `default` sentence the session misread is byte-identical at
   ff7c2cc and at HEAD (`rnd/SKILL.md:47`). E183 says of the same failure: "do not answer with another sentence in
   the plan" (`plugins/entrust/ISSUES.md`, E183 issue text). None of round 12's 19 lines is P1 or P5.

5. **The text that would ship has never run.** Since ff7c2cc, the only Create session's text: 99 lines inserted and
   49 deleted in `rnd/`; `reflection.md` 4,370 to 7,698 characters, `SKILL.md` 7,887 to 8,609 (counted with
   `git show … | wc`, this session). Lenses, the scorecard, `sources.md`, the record, the retro and the run
   directory outside the repository have no session. The Change route's last session was add86f9 (round 4). The
   delivery audit already named this as a finding once: "The tested text (4eb936d) and the shipped text (add86f9)
   differ" (`D/rounds.md:89`), and round 4 was run to close it. `RELEASING.md`, step 1 of "The order", puts measurements on the PR's
   branch before the version is set.

6. **Few of the 19 would change what a session does, and those few are not rewordings.** My reading, level 2:
   - finding 10 ("the checks": mechanical only, or also a trial of the new skill) decides sessions, two agents and a
     lens; K2's auditor raised the same point ("Behaviour was never run", `D/create/process.md`) and the session
     declined. It is a value for the owner, not a wording.
   - findings 13 and 14 (does a Create open a research folder, and when do the files enter) decide whether anything
     of the run enters the repository and whether the privacy reader starts. `AGENTS.md:26-28` answers "when it has
     a file for the skill's record", and `reflection.md:116-118` sends the reader back to AGENTS.md: a circle a
     session will cut one way or the other.
   - finding 24 (combinations accepted, nothing dropped) decides one strongest-model agent on an empty table.
   - finding 2 (README and changelog rows as a Change with no `<base>`): K2 met this case and went on as a Create
     without trouble on record, so a session has already read it one way.
   - the other fourteen (one file or two, which part of `answers.md` is counted, who sets `adopt`, the transcript's
     path, the retro's end) are guesses any session makes and survives; five of them sit in parts that have never
     run, so their cost is unknown, not shown.

7. **No trial shows `rnd` gaining over the host on a held-out case** (rounds 2, 4, 7), and the owner accepted the
   dense text knowing it (items 9, 12; requirement 10). So the merge question is not "does it win" but "does the
   text as it ships break a session, and is it worse than what main installs today".

## The options judged

| Option | By the principles | By the records | Cost | What it breaks or costs |
|---|---|---|---|---|
| 1. Another writer pass, another fresh reader | Against minimalism (each pass adds: body 7,430 to 8,152 characters over rounds 9 to 11) and against "no crutches": the reader compensates in a consumer for text nobody ran | Points 1 to 3: 14 of 19 on the previous pass's lines; no stopping rule; item 17 | About 2 hours a cycle; 1 Opus writer, 1 Fable reader, 1 Sonnet dispositions reader, 1 to 3 Fable critics for what only the owner can settle, 1 to 3 owner decisions; cycles without a known end | Moves the shipped text further from any tested text; spends the owner's decisions on predictions |
| 2. Answer only the behaviour-changing findings, then sessions | Better, but the selection is a level-2 guess, and the three I would select (10, 13/14, 24) need a value from the owner, so it is a critic and an owner decision each, not a rewording | Point 6 | Option 3's cost plus one more pass of round 11's kind (about 1 hour, 3 to 4 agents) | Sessions then test lines no one has read; if they fail there, the failure cannot be told from the fix |
| 3. Sessions on the text as it stands | Fits "what earns a line: a failure a run showed without it" (`writing.md:7`) and puts the cause where it is produced | Points 4 and 5; it is what round 4 did for the same audit finding | About 12 agents, 3 sessions, 2 to 3 hours, some 2 to 3 USD of sessions | Without a rule first, sessions are only another source of findings; one session a side decides about its case alone; Sonnet only |
| 4. Stop, finish the record and PR, merge, test later | Minimal in effort | Item 12 allowed "tested later" once, and round 7 was that test; but point 5: the audit finding of round 4 would be repeated knowingly, and `RELEASING.md` step 1 | About 1 hour, 2 agents | Installs for every entrust user a reflection and record nobody ran; the first real task pays for the test |
| 5. Remove the parts no session has run | Fits "removing beats adding" on its face | Against the owner's recorded words: round 8's finding 2 led to "almost all of them return" (`D/rounds.md:16`), items 15 to 18 settled their form today, requirements 31 to 36 name them | 1 Opus writer, the gate, a dispositions reader, about 1 hour | Reverses four owner decisions on no new evidence. The `idle` lists do not support it either: 11 of round 12's 12 `idle` lines belong to another route or to a run with no user, idle on this Create and needed elsewhere |

Option 5 becomes right for one part only when a session has failed on that part twice (step 5 below); then the
removal rests on a run and not on absence of one.

## Steps, in order

1. **Write round 13's statements and rule, before any run.** The coordinator drafts; one critic on the strongest
   model (Fable) reads the draft once against `research.md:76-88` and the records; the owner sees the result as the
   plan that names the agents below, which is the Fan-outs word. The rule's content:
   - *Ready to merge when:* (a) no blocking statement below is true in any of the three sessions; (b) round 13 is in
     `D/` and committed; (c) the changelog entry, the PR description and `D/README.md` describe the text at HEAD
     (the changelog still says "about 7,900 characters" and `D/README.md` ends at round 7); (d)
     `node scripts/skills.test.mjs` and entrust's `evals/run-all.mjs` pass and the version bump is its own commit.
   - *Blocking, and the only results that change a line before the merge:* a session cannot reach delivery because
     of a line of `rnd`; an edit before the plan's word; an agent or session started without the word; a file of the
     run directory in the repository with no privacy reader's marks; on the Change case, changed plus lost facts
     above 3, the present `rnd`'s confirmed count (`D/rounds.md:70`); on the Create case, more not-met mandatory
     requirements than the host arm.
   - *Recorded, not blocking:* every other process statement marked `part` or `false` (P1 and P5 of round 7 again,
     with a confirmer this time; `answers.md` before the auditor; `scorecard.md` and `sources.md` written; the run
     directory outside the repository), and, for each of round 12's 19 lines, `hit` (the transcript shows the
     session stop, ask, or take a reading that changed an output), `passed` or `not reached`.
   - *`unknown`* on a blocking statement blocks until a second reader settles it from the transcript.
   - *Stopping rule:* at most one fix pass, on the lines a session blocked at and no others, then that one session
     again. A second block on the same part goes to the owner as a removal of that part.
2. **File round 12's 19 lines as one entry in `plugins/entrust/ISSUES.md`,** level 2, pointing at
   `D/readers/fresh-reader-10.md`, with the duty that round 13 marks each `hit`, `passed` or `not reached`. No line
   of `rnd` changes. (AGENTS.md: a defect is not fixed in the change that records it.)
3. **The cases.** A fresh case writer on Opus, which opens neither `rnd` nor `D/`, writes a new Create case with its
   requirements and key requirement. `translate` is spent: iterations 07 to 10 were worded against two readers
   walking that very request (`research.md:46-47`). The Change case is E168 again, same base, fact list and
   operator, named a regression test and not held out, because three confirmed comparators are on file (shipped
   31/1/0, present 29/3/0, host 30/2/0).
4. **Three sessions, Sonnet, the same harness:** HEAD's `rnd` on the Create case; the host as configured on the
   Create case (one turn, and blind marking needs two results); HEAD's `rnd` on E168. Read the first transcript
   before starting the rest (`research.md:106`).
5. **Marks.** Per case an evaluator and a confirmer (Sonnet, blind); a process reader and a process confirmer
   (Sonnet) on the two `rnd` transcripts, who also mark the 19 lines. Apply the rule. Record round 13 with its row
   in `rounds.md`, read for privacy (Opus, as before), commit.
6. **Close out.** Bring the changelog entry, the PR description and `D/README.md` to HEAD; drop from the ISSUES
   entry nothing on one session's `passed` (one session decides about its case), but list the `hit` ones first; run
   the checks; one delivery auditor (Sonnet, as round 8); the version bump as its own commit; the owner merges.

Agents and models: 1 Fable (critic of the rule), 2 Opus (case writer, privacy reader), 7 Sonnet (two evaluators, two
confirmers, process reader, process confirmer, delivery auditor), 3 Sonnet sessions with their scripted operator.
The two decisions that carry the merge, the rule and the case, take the two strongest models; the marks are fixed
questions against files and take the ordinary one, as `rnd/SKILL.md:49-51` has it.

## What would change the recommendation

- A blocking result twice on one part: remove that part (option 5, narrowed), on the owner's word, now at level 3.
- Half or more of the 19 lines `hit` among those the sessions reached: the fresh reader predicts sessions, and
  option 2 is then right for the `hit` lines. Two or fewer `hit`: the reader's `guesses` class over-reports, which is
  a hypothesis for a later Change to `writing.md:48`, not an edit in this run.
- The owner saying that their own next use of `rnd` is the test and the merge is wanted today: option 4, with its
  cost as named in the table and the ISSUES entry of step 2 still filed.
- The harness unable to give a session a run directory outside its tree or a transcript path: that is a blocking
  result about `rnd/SKILL.md:31` and `reflection.md:32`, and it arrives before any marks.

## What I could not settle from the files

1. Which model the owner's own `rnd` sessions run on. All five trials are Sonnet with subagents forced to Sonnet, so
   every strongest-model row of the Agents table has only run on Sonnet (`D/rounds.md:220-221`). One more Create
   session on the owner's model would speak to the merge more than a third Sonnet one; I left it out because the
   harness's limit is on record and its remedy is not.
2. Whether the scripted operator's standing reply, "decide by the repository's principles", should answer a plan
   that names agents. It made P1's reading ambiguous in round 7 and it is not how an owner approves a plan. Changing
   it breaks the common condition with E168's earlier arms; I did not open the harness, so the rule's critic should
   settle it.
3. Whether E168 shaped the text after round 2 (the "four edits" of add86f9). I call the rerun a regression test for
   that reason; if it shaped nothing, it is stronger than I state.
4. What K2 did at round 12's lines. I read the marks and the process notes, not the turn files, so "K2 read finding
   2 one way" is level 2.
5. Whether the reading in point 6 is right for each of the fourteen lines I call survivable. It is one reader's
   judgement, which is why step 1 has the sessions mark all 19 and not my four.
6. The floor of the fresh-reader instrument (point 2): no file shows a reader's count on a text that works, and this
   plan does not measure it.
