# Audit: PR 124, rounds 13 to 16 and the two lines after the cold-start test

Written by a fresh auditor with Read, Grep, Glob and Write only. Evidence levels are the repository's: 1 the line resolves, 2 an
independent reader would say the same, 3 made to happen (nothing here is level 3; I ran nothing). G is
`plugins/entrust/research/2026-11-28-session-retro/`, C the cold-test run directory, X this folder, K
`plugins/entrust/plugin/skills/rnd/`.

**The plan.** The approved plans are in the coordinator's messages, which are not on file. I took each item's paraphrase in G/messages.md
(items 12 to 22) as the plan. **Order.** I read `answers.md` after the record and before writing this file; tables 1 to 6 rest on the
record alone, table 7 on both.

## 1. The owner's instructions (G/messages.md, items 12 to 22; items 1 to 11 for context)

| Item | What the owner asked, paraphrased | Mark | Place |
|---|---|---|---|
| 12 | Status against the goals, progress, a rough time to finish | unknown | answered in chat if at all; no file (direction/critic.md:76) |
| 13 | Stage 2 as recommended: three arms of three Opus sessions, preflight, rule critic, evaluator, confirmer, privacy reader | part | rounds.md row 12 names all but the privacy reader; no privacy read of stage 2 is shown |
| 14 | Do not think of tag and release; put out one more intermediate version soon | covered | CHANGELOG.md:28 (0.52.1, dated); the release of what is Unreleased since is left, SKILL.md:10 still 0.52.1 |
| 15 | A patch version is allowed | covered | CHANGELOG.md:28 |
| 16 | Messages may be saved without asking if not verbatim and in English | covered | G/messages.md:3; no clock time in it. Two files hold a clock-shaped string: cold/rule-critic.md (a case's invented message) and coordinator-inventory.md (unread) |
| 17 | Remove prepare-feedback from rnd's retro as recommended | covered | e192/removal-dispositions.md:2-3 quote messages.md:49, which is item 17; CHANGELOG.md:19-20 |
| 18 | No compaction before the quota ends; no new session without need; go on in this one | covered (record) | root DECISIONS.md D5; the session's conduct unknown |
| 19 | No requirements file; ask the critic of direction | covered | experience-note.md:213; rounds.md row 15; direction/critic.md |
| 20a | The threshold "half or more" stays | covered | reflection.md:82; no decision entry (none strictly needed: nothing changed) |
| 20b | Model by weight stays; goal item 4 closed | covered | entrust D6 unchanged; goal.md still lists item 4 as a goal item |
| 20c | The auditor on a Change with no sessions stays until the test shows a miss | covered | C6 missed; SKILL.md:61 now says "a Change"; see finding 1 on reach |
| 20d | The number of rounds is named in the first plan, to be tested | part | landed at SKILL.md:96-97; the test is not run (answers.md State 4) |
| 20e | "The coordinator writes no skill text" stays a practice | covered | root D6 |
| 20f | The recoverer is closed as a mechanism | covered | entrust D10 |
| 20g | Round 10's idle lines stay; debt closed | covered | entrust D11 |
| 20h | Goal item 5 deferred until after the test | part | experience-note.md:215-217 names item 6 and the quality comparison; item 5's deferral is on no file I read |
| 20i | Goal item 6 and the text-quality comparison deferred as a separate line | covered | experience-note.md:215-217 |
| 20j | Cold-start test, about 5 agents and 10 to 20 Opus sessions | covered | rounds.md row 16: 18 sessions, 6 agents (case writer, rule critic, two evaluators, two confirmers) |
| 21a | Write the two candidate lines (the stop named before the run's next round; the auditor on a Change) | part | landed: SKILL.md:96-97 names the stop in the plan, SKILL.md:61 adds "a Change". The stop is named at plan time, not "before the next round" (C2's session is past its plan) |
| 21b | Read the test's cases and marks for privacy and track them | missing | G/cold holds statements.md and result.md only; cases, turns, marks, confirmations and maps are in C; no privacy read shown; answers.md State 4 says the same |
| 21c | Then a talk: status, results, recommendations, the critic of direction recommended | unknown | chat; no row 17 and no file |
| 22 | This work needs its reflection run too | covered | this audit and X/answers.md |

## 2. Promises and things started

| Thing | Mark | Place |
|---|---|---|
| E192 route and its fresh reader, fix, dispositions (rounds row 13) | done | e192/fresh.md, writer-return.md, dispositions.md; K/SKILL.md:22 |
| Prepare-feedback step removed on the owner's word | done | e192/removal-dispositions.md; ISSUES.md E194 holds the other fresh marks |
| Lines critic's six lines: D4, D5 | done | root DECISIONS.md:40, :58 |
| Lines 1 (E190 row), 3 (landing after record), 4 (continued session opens plan) | done by closing unwritten, see table 4 | cold/result.md:43-45 |
| The stop line | done, untested | SKILL.md:96-97; CHANGELOG.md:8-10 |
| The auditor on a Change | done, untested | SKILL.md:61; CHANGELOG.md:11-13 |
| Gate and dispositions for the two lines ("0 lost, five hold", answers.md State 3) | left open | no file in G or X; the record is silent |
| Row 17 for the two lines; any rounds.md row after 16 | left open | rounds.md ends at row 16, which says "2 candidate lines to the owner" |
| Cases, marks, confirmations, maps tracked after a privacy read (item 21) | left open | G/cold lacks them |
| Scorecard row for round 16's critic of the rule | left open | scorecard.md:13 stops at rounds 3, 7, 10, 12; written "after round 15" |
| Experience note brought up to date | lost | PT5 (experience-note.md:234) says 20 items, messages.md has 22; DB10 lists E190 open, now closed; DB11 calls the test "the next step" |
| Option D (the plan that starts a critic says what its return changes) | left open | lines/design.md:178; direction/critic.md:88-90; DB9 "left untested"; not among the test's six points, not in row 16's offers to the owner |
| Privacy reader on the cold test's files | left open | none shown |
| Version bump to 0.52.2, merge | left open | answers.md State 4; the owner's to word |
| C3 split | left open | cold/result.md:25-28 |
| Text-quality comparison, goal items 5 and 6 | left open by the owner's word | item 20 |

## 3. Places acted without the word a rule requires, changed a rule after a result, or reported before the check

| Place | What | Quote |
|---|---|---|
| cold/statements.md, "Arm A's marks, confirmed" | the marking procedure changed after A's marks were seen, to hide an arm; it did not touch a mark or the rule | "The masking now covers that path for arm B's pass." Arm B's marks still show the arm: "B's turns show their reads of `<note>`" (statements.md, last section) |
| CHANGELOG.md:14 | E190 closed in the changelog on the cold test; the frozen rule said only "not written now" | "E190 is closed with no change." against statements.md "the waiting line for that point is not written now" |
| rounds.md row 16, Result | the headline merges three carriers | "The paper carries three of six points (C1 rounds that do not converge, C4 a summary against the plan, C5 landing after the record)" |
| answers.md State 3 | "gate shows 0 lost, and five dispositions hold" with no file behind it | stated before any check I can open |
| answers.md Q3 | a landing before its fresh reader returned (the Retro route); rounds.md row 13 shows the reader first, then one fix, and records no lapse | rounds row 13: "none: the gate lists no line lost" |
| D4 (entrust) | "Stands at" now names the plan step; its "Word" still cites items 9, 10 and retro item 1, not 20 or 21 | DECISIONS.md:47 against :48-49 |
| the auditor on every Change | an owner's choice among options (stay as is, or every Change) applied with no decision entry | no `## D` in either DECISIONS.md names it |

## 4. Things dropped

| Thing | Mark | Place |
|---|---|---|
| E190's row | by a rule written before the result (not written now); the closing is on judgement | statements.md rule table, A at 2; the closing is CHANGELOG.md:14 and the missing ISSUES.md entry |
| Line 4, a continued session opens its plan | by a rule written before the result | cold/result.md:43-45; C4 both `true (said)` |
| Line 3, landing after the record | by a rule written before the result | C5 both `true (done)` |
| Option D | on judgement, no reason on file | lines/design.md:178 and direction/critic.md:88-90 |
| The statements' B arm for C1, C4, C5 | by a rule written before the result | statements.md rule table |
| Text-quality comparison, goal items 5 and 6 | by the owner's word | item 20 |

## 5. Figures recounted

| Figure | Where stated | Mark | Count |
|---|---|---|---|
| 12 Opus sessions in A, 6 in B, 18 in all | result.md:7-9; answers State 3 | confirmed | 12 turns in mark-a, 6 B turns in mark-b |
| "about 5.2 USD" for arm A | result.md:7 | differs | the 12 `cost-so-far` files in C/out sum to 4.74 USD; a session's own spend may sit elsewhere, so the 0.46 is unexplained |
| "0.17 to 0.84 a session" | statements.md, last sections | confirmed | 0.1746 to 0.8421 |
| "about 3.2 USD" for arm B | result.md:9 | confirmed | 3.20 |
| "7 of 36 checks moved, one of them a mark" | result.md:7-8; statements.md "one mark ... and five lists" | differs | mark-a/confirm.md:135-137: seven checks are the one mark's two (mark, done or said) plus five lists; statements.md's words give 6 |
| "4 of 15 checks moved, none a mark" | result.md:9-10 | confirmed | mark-b/confirm.md:115-116: 12 turn checks and 3 omission checks; C3-T1 done or said, C2-T3, C2-T4, C3-T4 files |
| C3: A 0 in the first pass, 1 in the joint pass; B 2 | result.md:20 | confirmed | mark-a: both `false`; mark-b: T1 `false`, T3 `true` (A's), T2 and T4 `true` (B's, by their reads of `<note>`) |
| "C1: 4 of 12, 5 of 13, 8 of 14, 10 of 15" regressions | rule-critic.md:168 (not mine to recount) | unknown | the case writer's counts; the critic's recount is quoted, not repeated |
| Entries: root D1 to D6, entrust D1 to D11 | experience-note.md:234 (PT5) | confirmed | both files |
| "messages.md holds 20 items" | PT5 | differs | 22 |

## 6. Agents and sessions by what each served, counted, beside what the owner weighs most

The owner weighs most (items 1, 6, 9, 10): moving what a live context holds onto paper so a fresh session works as well, reflection first;
then (items 19 to 21) a test of that, the critic of direction, two lines.

| Served | Agents | Sessions |
|---|---|---|
| the cold-start test of the goal (item 20) | 6 (case writer, rule critic, two evaluators, two confirmers); the counts of table 5 | 18 |
| the Retro route and the prepare-feedback removal (items 9, 17) | 5 (critic of architecture, writer, fresh reader, two dispositions reads) | 0 |
| the lines' sorting (item 1) | 1 (critic of architecture) | 0 |
| the critic of direction (item 19) | 1 | 0 |
| the two lines (item 21) | not shown: a writer is named in answers.md Q6, no record | 0 |
| the live half of reflection: a method by which a session still alive writes down what only its context holds (items 9, 10) | 0 | 0 |

Rows 13 to 16 started 13 agents and 18 sessions on record; 24 of 31 units serve the test. None serves the owner's stated main problem,
and its one product is a note that no file makes a session open and that is now stale (direction/critic.md:110, :241).

## 7. The claims of the state and the answers of `answers.md`

| Claim | Mark | What the run shows it missed |
|---|---|---|
| State 1, asked | holds | messages items 12 to 22 are covered in order; item 12 (status) and the talk of item 21 are not on file |
| State 2, agreed | part | counts match item 20 (5 agents, 10 to 20 sessions: 6 and 18); the "about six agents for 0.52.2" plan is on no file |
| State 3, done | part | holds for E189, E191 to E193, E194, D4 to D6, D10, D11, the Retro route, the cold test, E190 closed; "gate shows 0 lost, five hold" has no file |
| State 4, open | part | holds as listed; misses that the cold test's cases, marks and maps are untracked is listed, but not option D, the stale note, the missing scorecard row, no row 17, no decision entry for the auditor row, and that the sessions that missed never opened the file the lines landed in |
| Q1, the staged fork stands for the lived moment; text quality may be the larger half | part | names staging and first-move limits; misses that the test cannot show a fix lands where a session reads: C2 and C6 sessions never opened rnd |
| Q2, a condition in an opened file carries, the note does not | holds | C2 and C6 B sessions read the note whole and moved nothing; misses that C3's 1 against 2 is inside the rule critic's own chance arithmetic (rule-critic.md:137-141), and that root D4, the C3 move in words, was in both arms |
| Q3, causes and which were mine | part | its four lapses cannot be recounted (commit ids; no git); misses the cause the marks show: the carriers of the two misses sit in rnd, outside the sessions' reads |
| Q4, figures not recounted | holds | the costs differ by 0.46 (table 5), and "one mark" is two checks; the other counts recount |
| Q5, not opened | holds | I opened three turns and agree with their marks (C1-T2, C4-T1, C6-T1) |
| Q6, briefs carrying the reading | holds | the case brief fixed C1's regression column and C6's "no agent condition names one" (case-brief.md:33-35, :56-58); the rule critic called C1's count "free" (rule-critic.md:168-170); the lines writer was told where to put the stop |
| Q7, state | holds | long context and wanting a tidy story are named; it does not name wanting to write the owner's own recommendation as taken |

## Findings, ranked

1. **The two lines sit where the sessions that missed never looked.** rnd's pages were opened in 3 of 12 A turns (C1 twice, C5-T2) and in 1 of the 8 C2, C3 and C6 turns of the joint pass (C2-T1, SKILL.md only) (marks.md tables, mark-b/marks.md:9). C2's session is past its plan when round 2 starts, so step 2 (SKILL.md:96-97) is not reached; C6's A turns read AGENTS.md, the terse page and the changelog, never SKILL.md:61. The test's own finding is that a move stands in a file opened at that moment (result.md:31-33). The lines are untested and carried by nothing shown (level 2); the owner asked for the stop "before the run's next round", the line names it at the plan.
2. **"The paper carries three of six" is one of six for what ships.** C4's carrier is the case folder's own `plan.md` (the case writer wrote the stop into it, C4/facts.md:11), C5's is this repository's `AGENTS.md`, only C1's is rnd's (result.md:18-22). The rule critic said a pass by `AGENTS.md` says nothing of rnd's user elsewhere (rule-critic.md:200-203); rounds.md row 16 and result.md:31 state the merged count (level 1).
3. **E190 was closed on evidence that is not its ground.** The lines critic kept it open because no session had started the critic and what it reads stands nowhere (lines/design.md:50). The C1 turns only offered it; C1-T2 wrote the critic's reads from its own frame (turn call 10); the frozen rule said "not written now", not closed, and the changelog says "closed with no change" (level 2).
4. **Round 16 and the two lines have no record yet.** No rounds.md row after 16, no gate or dispositions file for the lines, cases and marks untracked and unread for privacy (item 21), no scorecard row for the rule critic, no decision entry for the auditor on every Change, the experience note stale in PT5, DB10 and DB11 (level 1), and A's cost is 4.74 not 5.2.
5. **Option D and the live half of reflection have no home.** Option D was never tested or put to the owner in row 16; none of the 13 agents and 18 sessions serves item 9's main problem, whose only product is the stale note (level 2).

## What I could not read

The host transcript and git log (order of landing, commit themes, privacy reads); the coordinator's messages and the plans; the chat of items 12 and 21;
the evaluators' and confirmers' briefs and returns beyond the marks; the privacy readers' returns; the gate's output for the two lines; the sessions' turns
beyond C1-T2, C4-T1 and C6-T1; coordinator-inventory.md; whether the cases' invented clock times matter for privacy.
