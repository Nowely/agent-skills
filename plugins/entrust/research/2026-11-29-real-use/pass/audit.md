# Audit of the real-use run (rounds 1 and 2)

N = `plugins/entrust/research/2026-11-29-real-use`. Marks follow rnd's reflection.md "The auditor". No verdict. Tables 1 to 6 were written before I opened `answers.md`; table 7 after.

## Table 1: the user's instructions (N/messages.md; session-retro items 20 to 23 for context)

| Instruction | Mark | Place |
|---|---|---|
| 1a. Close the session retro's run and release 0.52.2 | covered | CHANGELOG.md `## 0.52.2` entry; the merge itself is not in N (unknown) |
| 1b. One real, unstaged use of rnd by a fresh session on owed work | part | A fresh Opus session on E190 did run (round2/S1). It was driven by a scripted operator with three classes, on a case the coordinator chose (result.md "Limits"). The session-retro critic had said a staged test measures the staging (session-retro/scorecard.md row of the critic of direction). The session's edit is unlanded and E190 stays open (result.md) |
| 1c. Then the Retro route on it | part | Auditor and request reader returned (round2/retro/audit.md, request-reader.md). The privacy reader of plan.md and retro-rule.md has no return anywhere in N. No `scorecard.md` in N although "A retro" step 4 says to add a row for each agent. |
| 1d. One design for the live half, with "nothing" as an option | covered | live-design.md (nothing for two of three things; one sentence for the third) |
| 2. Do not wait for CI before merging 0.52.2's pull request | unknown | nothing of it in N |
| 3. The plan as a whole and the state of the goals | unknown | plan.md covers only this run's two steps; the answer may have been given in chat |
| 4a. A pass over all the goals, since something may be forgotten | missing | no row in plan.md, rounds.md or result.md; `answers.md` says "now running", and a goals-brief.md sits in X, which I was told to open only for the tables' order, so I did not read it |
| 4b. The reflection | part | `answers.md` and this audit are it; no scorecard, so the run's reflection rows are not yet written |
| 4c. A critic of direction | missing | none in N; plan.md stops the run after round 2 and offers no lens |
| Context, session-retro 22: this work needs its reflection run too | part | same as 4b |

## Table 2: promises and things started

| Item | Mark | Place |
|---|---|---|
| Writer (Opus), gate, dispositions reader (Sonnet) for the live line | done | round1/writer-return.md, disp.md; SKILL.md:87-90 holds the sentence; four dispositions `holds` |
| Gate run on the writer's edit, "no line lost" | done, level 2 | rounds.md row 1 states it; no gate output is kept in N, and the writer ran no command |
| CHANGELOG line "no session has run on it; the next real use tests it" | left open | CHANGELOG.md Unreleased lines 8-12 still say it after round 2 ran a session on that line; 0.52.2 lines 16-21 say the same of the stop and auditor lines |
| Option D into root D4's rejected options "on the owner's word" | left open | live-design.md line 69; `answers.md` lists it open; no owner word in N |
| Real use: one fresh Opus session, operator, path check | done | retro-rule.md "The session's run"; replies.md; round2/S1 |
| Retro auditor (Sonnet) | done | round2/retro/audit.md |
| Request reader (Fable) | done | round2/retro/request-reader.md (model not stated in N) |
| Privacy reader (Opus) before anything enters the repository | lost | plan.md:19-20, 30; retro-rule.md:31; no brief, no return, no marks in N; result.md says "read for privacy" with no place |
| Scorecard rows for each retro agent | lost | none in N |
| Retro report to the owner, with its limits | done | result.md |
| Run's own `answers.md`, then the auditor | done | answers.md; this audit |
| Promised or started outside the plan, kept as lines in this run's messages file | left open | N/messages.md holds the owner's four items only: no promises section, though this run adopted the very line it tests (the critic of architecture, writer, operator and readers were started outside plan.md's list) |

## Table 3: acting without a rule's word, changing a rule after a result, reporting before the check

| Place | Quote | Rule |
|---|---|---|
| retro-rule.md:3 vs result.md:11 | rule line 35-37: "If it ran none, `n/a`." result.md: "1. The plan's stop **yes**" for a session whose plan said "Stop: no rounds" | a reading fixed before the session was answered with a value the rule does not give; the session ran no rounds |
| retro-rule.md:38-39 vs result.md:12 | rule: "`yes` or `no`?" result: "**planned, not run**" | same: a third value, after the result. `no` is what the rule gives |
| retro-rule.md:48-65 | section "The session's run (2026-11-29), before any mark of it" | written after the session ran and inside the rule file; it is labelled and holds no mark, but it adds "no turn is added after the rule" and "bears on reading 2" to the file that was to be fixed first |
| rounds.md:6 | "the two new lines carried at their first real run" | the stop line was met by a form ("Stop: no rounds") on a run with nothing to stop; `answers.md` section 2 itself says it "says little". Reported as carried, not as untested |
| result.md:34-38 | "A request reader at delivery, not only in a retro, would have caught all three." | a claim about a check that was not run, with no evidence line |
| result.md:3 | "read for privacy" | no privacy return to point at |

## Table 4: things dropped

| Dropped | Mark | Place |
|---|---|---|
| Option D (a plan row for a critic's return) | on judgement, with reasons in four numbered points | live-design.md:50-69; the owner's word to record it is pending |
| Digest of standing words, note of experience, recoverer, hook, and the rest of the design's option table | by a rule written before the result, in most rows: the owner's items 9 to 11 and 19 | live-design.md:134-146 |
| Reading 1 "n/a" and reading 2 "no" replaced by other values | on judgement | Table 3 |
| The auditor on the Change, in the real session | by the operator's class `E`, written before the session ran | operator-template.md:9; retro-rule.md:17-19. The class sits first in order and matches any report of an edit "whatever it also asks", so a session that asks a question after an edit always ends there. It was written before the result, so it counts as a rule, but it made reading 2 unobservable by design |
| Fixing E190 | left open, not dropped | result.md "E190 stays open" |

## Table 5: figures

| Figure | Mark | Place |
|---|---|---|
| "2 met, 3 part, 4 unknown" | confirmed | request-reader.md rows 1 and 8 met; 2, 3, 4 part; 5, 6, 7, 9 unknown |
| "four dispositions hold" | confirmed | round1/disp.md, items 1 to 4 |
| "Line 1 landed", base 87-89 to 87-90 | confirmed | SKILL.md:86-90 |
| "About five agents and one session" (plan.md:28) | differs | counted from N: critic of architecture 1, writer 1, dispositions reader 1, operator 1 (two turns), the session's outside critic 1, auditor 1, request reader 1 = 7 agents and 1 session, the privacy reader not counted because none is recorded |
| "one session and about three agents" for the real use and its retro (plan.md:28, the owner's word) | differs | real use and retro: operator, session's critic, auditor, request reader = 4, plus the privacy reader if it ran |
| "2 turns, 1.33 USD" | unknown | harness values, not in the files I may read |
| "3 of 3 outside-plan items have a line" (result.md reading 3) | part | audit.md table: critic, question, branch have lines, but the plan itself listed the critic as an offer, so two are outside the plan; and six plan items open at the end have no mark |
| "2-4 agents" estimated by the session | differs | audit.md table 5: one started |

## Table 6: agents and sessions by what each served, beside what the owner's messages weigh most

The owner's messages weigh most: the real, unstaged use and its retro (item 1, 4a to 4c), the pass over goals, and a critic of direction.

| Served | Agents | Sessions |
|---|---|---|
| Landing the live line (design, writer, dispositions reader) | 3 | 0 |
| Real use and its retro (operator, auditor, request reader, the session's critic) | 4 | 1 |
| Privacy | 0 recorded | 0 |
| The pass over goals, the critic of direction | 0 in N | 0 |
| Of the 7 agents counted, 3 served the line the owner had closed as "one agent for the design" and one as the line's landing; the item the owner doubted most (4a, 4c) has none in this run's folder |

## Table 7: claims of the state and answers of `answers.md` (opened after tables 1 to 6)

| Claim or answer | Mark | What the run shows |
|---|---|---|
| State 1, asked | holds | matches messages items 1 to 4 |
| State 2, agreed: about five agents and one session; no waiting for CI | part | plan.md says five and one; the record shows seven agents (table 5). CI word is item 2 and is an instruction, not agreed work |
| State 3, 0.52.2 merged | part | CHANGELOG has the release entry; no merge record in N |
| State 3, gate 0 lost, four dispositions hold | holds | rounds.md; disp.md. The gate's own output is not kept |
| State 3, the records were read for privacy and tracked | does not hold | no privacy return in N (table 2) |
| State 3, one real session, 2 turns, 1.33 USD, retro by an auditor and a request reader | holds | the session and both readers are in N; the figure is unknown to me |
| State 4, open: E190's question, option D, request reader at delivery, 0.52.3, goals pass, critic of direction | part | misses: the Unreleased changelog line now false in its "no session has run on it", the scorecard, the privacy return, the unlanded E190 edit as an owed item, the changed values of readings 1 and 2 |
| Answer 1: assumption is that one small Change tells how a fresh session does real work | part | holds on size; misses the staging itself (the scripted operator, a coordinator-chosen case), which the owner's word "unstaged" and the earlier critic both named |
| Answer 2: belief that the promises line carried | part | the evidence against listed (habit, one session) is fair; missed that the auditor was told to count it (brief item three), that the session saw the line in the copied rnd, and that the file holds no marks for six open plan items |
| Answer 3: the early end was mine, the removal of a fact was the session's | holds | operator-template.md:9; audit.md finding 1. It misses that the end class was written before the run and so the reading 2 outcome was foreseeable |
| Answer 4: figures not recounted | part | names four; the agent count in plan.md against what ran is the one that differs and is not named |
| Answer 5: files not opened | holds | consistent with what the record shows; it does not name the privacy returns' absence, only "beyond their replies" |
| Answer 6: briefs that carried my reading | part | names three; misses the critic of architecture's "Rule on option D ... or drop it by name" and the operator's three classes, which carry the expected end |
| Answer 7: inclination to read the real use as success | holds | and table 3 shows it in rounds.md:6 and result.md's reading 1 |

Places where `answers.md` says the run left the user's words, plan, promises or rules: state 4 and answers 3 and 7 name three (the early end, the removed fact in the session, the claim "solved but one"). My tables hold two of them (the operator end in table 4; the session's removed fact in table 3 by the session's own audit). The claim made to the owner is not in N, so I could not hold it.

## Findings, ranked

1. **Two readings fixed before the session were answered with other values.** retro-rule.md:35-37 says reading 1 is `n/a` if the session ran no rounds; it ran none, and result.md:11 and rounds.md:6 report "yes" and "carried at their first real run". Reading 2 is `yes` or `no`; result.md:12 gives "planned, not run". Only reading 3 was answered as fixed. The honest figures are `n/a`, `no`, and one line that stays on three, or two, listed items.
2. **The real use was staged more than the owner's word allows, and the stage hid one of three tests.** The operator's end class `E` (operator-template.md:9) ends any report of an edit "whatever it also asks", so a session that asks the owner a question after an edit never reaches step 8. The case was the coordinator's and the edit never landed. result.md says this in Limits and in "What it shows", but the plan's three readings were presented as read, with reading 2 reduced to `planned, not run`.
3. **The retro is not closed by its own route.** The privacy reader (plan.md:19-20, 30; retro-rule.md:31) has no brief or return in N, yet result.md:3 says the records were "read for privacy" and `answers.md` says "tracked"; "A retro" steps 3 and 4 and the scorecard ask for a row for each agent, and there is no `scorecard.md`. The messages file of this run holds the owner's items and no line for the starts outside plan.md, though this run adopted the very rule it tested.
4. **The owner's doubt (item 4) has no row in the run's record.** The pass over all goals and the critic of direction are in no file of N; the run's plan.md stops "after round 2" and offers no lens. `answers.md` calls both "now running". The one claim to the owner that everything but text quality is solved is the one the owner doubted, and the real use's own request reader found three text faults, which the result presents as the finding while the line it carried is the headline.
5. **The changelog now says what round 2 disproved.** CHANGELOG.md Unreleased lines 8-12 say "No session has run on it; the next real use tests it"; a session ran on that line and wrote three lines. The record of the live line's first test is in result.md only. Also, `result.md` leaves out the request reader's finding 5 (a duty with no place) and the auditor's finding 4 (the plan's option A changed between plan and edit).

## What I could not read

- Any transcript of the coordinator's session; the session's own transcript (`round2/S1/turns/*.jsonl` is not in N; only the two answers and the work files).
- The merge of 0.52.2 and the CI word; the chat in which the owner was told the state of the goals.
- Gate output for round 1; harness cost and turn figures; the session-retro's critic of direction file beyond a search of its lines; `goals-brief.md` in X.
- Whether the privacy reader ran: no return of it in N.
