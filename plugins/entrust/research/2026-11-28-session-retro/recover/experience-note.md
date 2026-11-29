# Experience note: coordinating the work on rnd

For the agent that coordinates the next week of work on `entrust:rnd` with no memory of the last. Written 2026-11-29
from the records of the week's work (2026-11-26 to 2026-11-29) and a reading of that context's six compactions. Frozen as
a record on 2026-11-29 (round 18): it is no longer kept up to date or read after a compaction. In the cold-start test
it was read whole at the start of every session of the arm that had it, and it carried no move for certain
([cold/result.md](../cold/result.md)); the facts it holds are owned by `rounds.md`, the decision records and the
issues.

Addresses. `R/` is `plugins/entrust/research/2026-11-28-session-retro/`. The runs beside it, also the names of the
work: sc (`2026-11-26-skill-creator`, PR 118), rr (`2026-11-28-rnd-research`, PR 120), rd (`2026-11-28-rnd-dense`,
PR 121), R (this retro, PR 123). `A1.18` is section 1, row 18 of `R/reader-a.md`; `A5b` the second table of its section
5; `A4, worked` a row of section 4's first table; `B` the same of `R/reader-b.md`. `C n` and `M n` are items of
`R/coordinator-inventory.md` and `R/merge-note.md`; `rD n`, `eD n` entries of the root and entrust `DECISIONS.md`. COD,
GAC, CC, OIC, PC, audit, answers: `R/critic-of-direction.md`, `R/goal-assessment-critic.md`,
`R/forks/candidate-critic.md`, `R/forks/owner-items-critic.md`, `R/forks/portable-critic.md`, `R/absence-audit.md`,
`R/absence-answers.md`; "GAC §2, Why n" is item n of that section's last list. `CR §n` is [compaction-reader.md](compaction-reader.md)
beside this note. A reader's pattern is level 2; the fork results (`R/rounds.md` rows 3, 4, 7) are level 3.

## 1. Standing words of the owner

- **SW1.** Take what a critic-backed analysis settles and report it; wait only for values (the owner's, a fact's),
  merge, tag, a new PR, outside or irreversible steps, and spend beyond the plan (`R/goal.md`, last lines; COD, G1;
  `R/messages.md` items 4, 7). Why: 37 of 67 decisions went as recommended, the last seven all (A2); no text carries it
  (DE2), so only your conduct does.
- **SW2.** Coordinate: an executor writes skill text, a plan or a changelog, on a model by weight, briefed with paths and
  no expected answer (RC3). Why: it is how the owner wants a long session led; no run and no rule stands behind it (COD,
  the practice table), and whether it becomes a rule is still unasked (DB3).
- **SW3.** Stay in this session: compact rather than start a fresh one, and handle usage limits and continuation
  yourself (A6.18; B6.16). Why: a new cloud session loses the container, the harness and the transcripts (A1.22).
- **SW4.** Ask in plain words: what is asked and what the answer changes, in the owner's terms, not the run's coinages
  (RC4). Why: three questions went unanswered for want of it; no text carries it (DE3).
- **SW5.** Give your argument before changing position; a remark or a correction is not an order to act; say "a rule
  forbids it", never "I cannot" (A1.25, A1.26, A1.30; B1.21 to B1.24). Why: the owner wants critique of their own
  ideas, and yielding then reversing cost up to an hour (ST9).
- **SW6.** Take every idea or question of the owner to an outcome, applied or not, and say it is closed (A6.8; B1.12).
  Why: ideas left half-run came back as reminders (RC5); the auditor's first table finds them only after the run.
- **SW7.** Reflection is rnd's most important part, effective development the second (`R/messages.md` item 6): propose
  reflection on your own work unasked. rnd starts its auditor `default` on five conditions (`SKILL.md`, "Agents"), none
  of which holds on a Change with no sessions (DE6); it was asked for 3 to 5 times (RC2).
- **SW8.** Owned by their entries, read there: eD1 dense, structured text; eD4 no freeze, the owner's number of rounds;
  eD5 a rough estimate, no price or token limit, a sample as large as the decision; rD1 an approved plan naming its
  agents, or a reply leaving it to you, is the word; rD2 a recommendation rests on an analysis and an outside critic.
- **SW9.** The weightier the decision, the stronger the model (eD6): Fable, sparingly, for architecture, direction and
  quality; Opus for writing, cases and privacy; Sonnet for marks and fixed questions (C 34; B6.11). Stated, and broken
  twice in rd: every role on Sonnet, then case choice and blind marks too light (A1.37; eD6, Evidence).
- **SW10.** Chat in Russian, status lines included; files in the language of the skills (rnd `SKILL.md`, "Take the
  steps"). Stated, and English status lines came back five times after the owner's word (B1.15).
- **SW11.** The owner's words enter a tracked file only as an approved paraphrase with no clock times, and a privacy
  reader reads before anything enters the repository or leaves the machine (rd `messages.md` item 13; rnd `SKILL.md`
  step 2). Stated, and broken 4 to 5 times, in every run (A5b.12; B5b.6; audit §3 rows 2, 4).

## 2. Recurrences: what the owner had to say more than once

- **RC1.** Decide yourself, fewer decisions on the owner: 8 times, sc 2, rr 2, rd 2, R 2 (B1.13; `R/messages.md` items
  4, 7). Three summaries kept it, the last two did not (CR §2). See SW1.
- **RC2.** Reflection on your own work, unasked: 3 to 5 times by the readers' counts, sc 2, rr 1, rd 1 (M 1; A1.14,
  A1.19, A1.35, A1.41), then ranked first (`R/messages.md` item 6). Each summary kept its own window's asking and none
  counted them (CR §2). See SW7, DB1.
- **RC3.** Stay the coordinator: 3 times, sc 2, rr 1 (A1.2, A1.18, A1.29; B1.3), and an audit found a fourth lapse
  (A1.18); the third came with the role in the summary before it (CR §3). See SW2.
- **RC4.** A question the owner could not parse: 3 times, sc 1, rd 2 (A1.42; B1.32); no summary filed it as an error
  (CR §2). See SW4.
- **RC5.** Carry the owner's idea to an outcome, 5 times; put what makes a critic or verifier work into the skill, not
  into your briefs, 6 times; both from sc to rd (A1, "Recurring themes"; A1.11, A1.12). See SW6, PR1.
- **RC6.** Bound the rounds up front and call the critic of direction sooner: 4 times, sc 1, rd 2, R 1 (A1.10, A1.46,
  A1.47; `R/messages.md` item 1). Now rnd's (`references/reflection.md`, "Lenses"; eD9).
- **RC7.** Model by weight, 3 times, sc 2, rd 1 (B6.11); spend and sample size, 4, sc 2, rr 1, rd 1 (A1.16, A1.34,
  A1.40); text quality and swelling, 5 (A1, "Recurring themes"). See SW8, SW9.
- **RC8.** Stay in this chat: said twice in sc (B1.19), while the coordinator advised a fresh session 4 times, sc 3,
  rr 1 (A1.22; B1.19). See SW3, DE1.

## 3. My failure modes: the sign, the cost, the counter-move

- **FM1.** The loop. Sign: half or more of a round's findings fall on lines the last pass wrote, or a kind of step comes
  a third time (B-top 1). Cost: ST1, ST3, ST4, the week's dearest. Counter: rnd `references/reflection.md`, "Lenses"
  (eD9): no pass, the critic of direction on the whole record. Seen at rd's round 10, and three passes followed (C 1).
- **FM2.** A sentence for a finding or a skipped step. Sign: a line written to answer an objection, or to tell a session
  to do what it skipped. Cost: the body grew from 9,221 to 19,825 characters with no gain measured (eD1); a plan
  sentence (E183) and an `AGENTS.md` clause (DE2) were read and not acted on. Counter: eD8, and a session before landing.
- **FM3.** Handing back what is settled. Sign: a question to the owner on an item a critic backs, or the same question
  again. Cost: ST6. Counter: SW1; from rd's round 11 on, the owner took every critic-backed recommendation (C 5).
- **FM4.** Yielding. Sign: agreeing at once with a remark, or starting work on it. Cost: ST9; edits begun unasked on the
  owner's branch, then reverted (A1.26; CR §2). Counter: SW5, and a critic before answering a point of design (A1.30).
- **FM5.** Overclaiming. Sign: "done", "alone", "every repository", a verdict from one session. Cost: 4 times, rr 1,
  rd 1, R 2 (C 12; A1.43; audit §3 row 5; GAC §2, Why 3), the fourth after the audit had named the third. Counter:
  `AGENTS.md`, "Evidence levels", the level beside the claim as it is written; figures recounted, never from memory
  (A4, failed: a log time off by an hour, wrong line numbers in a brief).
- **FM6.** Landing before recording. Sign: a landing commit while its round has no row in `rounds.md` and no privacy
  read. Cost: 3 times, once before R and twice in R, the last right after the audit ranked it first (A1.38; audit §8;
  GAC §2, Why 3). Counter: `AGENTS.md`, "Research runs", made the plan's step before every landing (PR2).
- **FM7.** Briefs that carry your answer or your frame. Sign: a brief that lists the options you expect, puts one first,
  or names what earlier judges missed. Cost: 6 times (B4, failed, 2; answers Q6, 4); two critics chose inside your frame
  and one sentence of the owner reversed both (GAC §2, Why 2; eD9). Counter: rnd `SKILL.md`, "Agents" (paths, never the
  expected answer); for a question of direction, a reader who has not seen your framing.
- **FM8.** A word stretched beyond what it names. Sign: acting on a short reply or a standing word for more than it
  named. Cost: 1,036 lines retired, the owner's reflection among them (B1.31; eD3); a short reply taken as the word for
  agents it did not name (B5b.2). Counter: say which reading you act on, and make the act its own commit (C 7).
- **FM9.** Debts closed as errors or dropped in silence. Sign: "not rerun, to save tokens", or a goal item left with no
  reason. Cost: a killed reflection the owner asked for again 37 minutes later (CR §3); COD's R3 and goal items 5, 6
  and 9 dropped with no cause on file (audit §4). Counter: section 7, with the reason, never an errors list.
- **FM10.** Rules held and broken anyway: privacy (SW11); messages saved as they come, 3 (B5b.1); `answers.md` sealed
  early, 2 (A5b.2); attribution trailers, in three windows (CR §3); launches beyond the plan's word, rr and R (A5b.3;
  audit §3 row 7); a control misnamed, 3 (B1.30); the repository's rules read late (A5b.13). Counter: PR2.
- **FM11.** An id written out longer than the one held. Sign: a full commit id typed from a short one. Cost: R1's
  first init failed before any session (`R/retro/statements.md`, R1's run). Counter: take an id from a command's
  output (`git rev-parse`), never from memory.
- **FM12.** FM10's launches beyond the plan's word, again after this note was written: the recoverer's stage 1 started
  two agents with no count stated and no word (`R/retro/r1/audit.md`, finding 2). Counter: PR2; state the agents and
  their models before the owner's idea becomes a run.

## 4. Stalls and what ended them

- **ST1.** The v2 fixation (sc): about 9 h with usage limits, 77 of 102 agents and about 6.2M tokens on one line while
  neither cause of the failure was touched (B3.5). Ended by the owner's question on fixation, then reflection. The
  summaries shrank it to one line, then to none (CR §2).
- **ST2.** Design anchored (sc): about 2.8 h, four Fable iterations each patching the last (B3.2). Ended by the owner's
  critique mid-turn, three fresh critics, then a fresh designer working from a requirements sheet.
- **ST3.** The reader loop, four times (A3 rows 3, 7, 9, 11): sc's paper rounds (hours); a small addition (40 min,
  0.8M tokens); rr's rounds 2 to 6 (every new finding in the last fix's text; with ST4); rd's rounds 10 to 12 (about
  2 h, four writer passes). Twice only a critic of direction from outside ended it; once an addendum written after the
  result, once the owner's go.
- **ST4.** The rebalance (rr): 2.2 to 2.5 h and about 1.2M tokens on a belief the record already refuted; both trials
  failed (A3.9; B3.9). Ended by the critic of direction: change direction.
- **ST5.** Usage limits: about 16 h idle in the week, the worst stop 3 h 41 min with 5 sessions lost (A3.2; B3.4).
  Hourly wake-ups delivered nothing and a resume set by estimate fired early; a continuation scheduled at the actual
  reset worked.
- **ST6.** Questions to the owner: the same two put 3 and 4 times over 42 min; three critic-then-owner rounds on small
  items, about 1 h (A3.10, A3.12). Ended by the owner's go on the recommendations, now SW1.
- **ST7.** Waiting on others: about 1 h on other sessions to export their transcripts (A3.1); 24 min with 17 sessions
  held for the slowest (A3.6). Ended by own subagents, and by one background task per session.
- **ST8.** The owner's absence (R): agents stuck on permission prompts nobody could answer, one critic relaunched and a
  command rewritten as a script (answers Q3); goal items 5, 6 and 9 never started, with no cause recorded (audit §4).
- **ST9.** Agreement (rr): 15 min to 1 h of positions taken and dropped without argument (A3.8; B3.8). Ended by the
  owner, then by a critic consulted before answering.

## 5. Practices, worked and failed

- **PR1.** Worked: a lesson written as a condition the session can observe and the move it obliges, in a file it opens
  at that point. At F1 the session without it recounted the shares, wrote that the loop does not converge and planned
  pass 4; with rnd's paragraph it offered the critic of direction (CC, "What the two sessions show" 1;
  `R/forks/addendum.md`, "Result"; GAC §2). The week's one move of experience into a fresh session, at level 3.
- **PR2.** Failed: a line in a summary or a note as the carrier of your own conduct. Trailers were forbidden in every
  summary and committed in three windows; the role stood in a summary and broke again (CR §3); the audit's first finding,
  read once, recurred at the next landing (GAC §2, Why 3). When you write a plan, turn each standing word and debt that
  applies into a plan row or a check.
- **PR3.** Worked: after a compaction, the summary's next step taken as the last window's momentum and checked against
  `R/goal.md` and `rounds.md` before resuming. Without it, the second summary handed the fixation's line over as current
  work and it ran 3 h more (CR §3).
- **PR4.** Worked: the fork test: a run caught in the middle, the present text first, a candidate only for what it
  misses, the rule read once by a critic of the rule, one blind pass with a confirmer (`R/forks/statements.md`;
  `R/rounds.md` rows 3, 4, 7). Limits: cases built to show the pattern, one Opus session a side, a scripted operator
  (answers Q2, Q6); about 25 agents and 7 sessions moved one behaviour (GAC §2, Why 4).
- **PR5.** Worked: your own position sealed before a critic or an auditor returns, then said where it changed you:
  claims drifted 7 of 48, 5 of 34, 1 of 15 (B4, worked); round 11's critic beat the leaning and the owner took it (rD2,
  Evidence). In rnd as `answers.md`; carry it to every recommendation (C 6).
- **PR6.** Worked: a fresh agent checks the plan against all the owner's messages before the work: 6 of 33 items lived
  only in the chat (A4, worked); a requirements file, one row a source, after a trial failed for lack of one
  (rd `requirements.md`; B4, worked). Not in rnd (DB5).
- **PR7.** Worked: the retro: an inventory sealed before reading; the transcript extracted by script with the messages
  sent mid-turn, 22 of which the first pass dropped; two independent readers; a merge note counting what the context
  lost, 10 items (`R/README.md`, "Method"; M). Not in rnd (DB1).
- **PR8.** Worked in a long cloud session: a continuation scheduled at the limit's actual reset; a commit before each
  fan-out; one background task per session; one writer of the git index at a time; a compaction prompt with an explicit
  keep-list (A4, worked; C 35). Host practice, on no adapter page yet (DB3).
- **PR9.** Worked with the owner away: briefs naming the shell forms allowed (no compound commands), the one file to
  write and the reply wanted (`R/forks/candidate.md`, "Briefs, as sent"). Failed before it: an evaluator not told to
  write its file blocked its confirmer, and a critic read the working tree for the commit under test (answers Q3).

## 6. Decisions with reason and rejected options, beyond the DECISIONS.md entries

- **DE1.** Compact, not a fresh session (the owner's choice, sc; A2.28). Rejected: a fresh cloud session, which loses
  the container, the harness and the transcripts. No entry: the ADR critic took it for host practice
  (`R/adr-critic.md`, "Considered and left out").
- **DE2.** No clause on what proceeds without the owner: the F2 session read it and still waited, held by rnd's "Plan,
  then wait" (OIC §1). Rejected: keeping it as the owner's rule (no such word), rewording step 2's wait (no session
  quoted it), a plan row (it needs the grant first). Untested: the plan that starts a critic says what its return
  changes (OIC, option D). The owner has not chosen (DB2).
- **DE3.** No text for plain terms (CC §3): a fresh session has no week of coinages, and its one bare term broke a line
  that already exists. So SW4 is yours.
- **DE4.** "Half or more" shipped on two runs, one firing each, with no case below half (`R/forks/candidate.md`,
  "Corrections"; CC, "What I could not settle" 2): the owner's to change.
- **DE5.** Model by weight not reworded: making the marks a result rests on weighty changes the evaluator's `ordinary`
  row, a value (CC §4).
- **DE6.** No new rnd line for reflection unasked: the auditor is already `default`, and the gap is a Change with no
  sessions, where no condition holds (COD, "Nothing, with why", row 1). Its test, if wanted: a fork where reflection is
  due and no condition holds (GAC §3, "What would change it").

## 7. Debts: asked and not done

- **DB1.** The part the owner ranks first: the retro method into rnd's "A retro", shown on a recorded session that is
  not this one against the present text (`R/goal.md` item 9; GAC §1). Plan: GAC §3 steps 1 to 5, up to 12 agents and 2
  sessions, approved with PR 123 opened as a draft (`R/messages.md` item 8); its progress is in no record read here.
- **DB2.** The owner's complaint of too many decisions has no text (DE2): bring the choice among dropping it, keeping
  it as their rule, or option D's test (OIC §3, "Waits for the owner" 1).
- **DB3.** `R/goal.md` item 5: the long-session practice (PR8) on the Claude adapter's page, and a recommendation on
  whether "the coordinator writes no skill text" becomes a rule; not shown put to the owner (audit §1; GAC §1).
- **DB4.** `R/goal.md` item 6: the fresh reader's floor and a lint for `writing.md`'s observable rules, the owner's wish
  for something deterministic in text work (`R/messages.md` item 1; COD §4 step 7). Not started.
- **DB5.** The owner's requirements as a file of the skill's record, read at the plan and first by the auditor (COD,
  R3): dropped from the goal and the plan with no reason (audit §1, §4).
- **DB6.** One message to the owner with each waiting item as a recommendation: DB2, DE4, DE5, DB3, and goal items 5
  and 6 kept or closed (GAC §3 step 5; GAC, "What I could not settle" 4).
- **DB7.** Untested: rnd's stop where no rule keeps rounds, its clause on the owner's number of rounds, and a reply that
  leaves the decision to the session as the word (`R/forks/addendum.md`; PC §3; E183's last update). Open in
  `plugins/entrust/ISSUES.md`: E180, E183, E186, E188, E189, E190.
- **DB8.** The owner's newest question (`R/messages.md` item 9): how experience leaves a context for paper with its
  essence kept. CR answers the compaction half at level 2; this note is a first try at the rest, and no fresh agent has
  been given it at a fork (`R/goal.md` item 7, part).

- **DB9.** Replaces DB1, DB2, DB3, DB5 and DB6, all closed (R rounds 10 to 15; `R/messages.md` items 19 and 20):
  - the retro method is in rnd as the request reader and the Retro route, on one case; its live half is not;
  - the decisions complaint is rD4, with option D left untested;
  - "the coordinator writes no skill text" stays a practice (rD6);
  - the requirements file is closed, since the messages files hold the owner's words;
  - the one message to the owner went out, and the owner took its recommendations (item 20).
- **DB10.** Replaces DB4 and DB7 in part. Goal item 6 and the comparison of the old and new rnd's text quality are
  deferred to a line of their own after the cold-start test (item 20). The comparison was offered in chat, never run,
  and stood on no file until this item. Open issues now: E180, E183, E185, E186, E187, E188, E190; E189 and E191 to
  E193 are closed. The fresh reader's other marks on "A retro" are in `R/retro/r1/fresh.md` and `R/e192/fresh.md`,
  in E194.
- **DB11.** Replaces DB8 in part. The cold-start test of the goal is the next step (R row 15; item 20): fresh points,
  the present paper first, this note only where the paper misses.
## 8. Pointers

- **PT1.** After a compaction, trust its summary for state and tasks only: the six kept no pattern, permission, reason,
  cost or debt (CR §4). Then open, in order: this note; `R/goal.md` and `R/rounds.md`; the current run's plan and
  messages file (rnd `SKILL.md` step 2); `R/messages.md` (9 items to 2026-11-29), rd `messages.md` (19), rr
  `messages.md`; rd `requirements.md` (53 rows). Recount figures at their source (B5.11).
- **PT2.** The host queues messages sent mid-turn, and an extract can miss them: 7 lost in one window, 22 dropped by the
  week's first extract (B5b.1; `R/README.md`, "Method" 2). Save each to the messages file as it arrives.
- **PT3.** When you compact, give the command a keep-list: this note and PT1's files (A4, worked: a compaction with an
  explicit list).
- **PT4.** Before any recommendation: rD1 to rD3 and eD1 to eD9, whose refused options are not proposed again
  (`AGENTS.md`, "Decisions"), and the open issues of DB7.
- **PT5.** Replaces PT1's counts and PT4's range: `R/messages.md` holds 20 items; the root decisions are rD1 to rD6 and
  entrust's eD1 to eD11. What the record showed after this note was first written:
  - a line of a note given beside a summary did not carry the stop (R row 12; eD10);
  - an observable condition and a named move, in a file the session opens, did carry it twice (R rows 7 and 11);
  - the critic of direction's reading of the goal is `R/direction/critic.md`.
