# Audit of the E190 run

Brief: R/plugins/entrust/plugin/skills/rnd/references/reflection.md, "The auditor". R = the repository, W = the run
directory. Read in the brief's order: W/messages.md (messages and plan); no transcript; W/base, W/critic.md,
W/dispositions.md (empty); the changed files read directly (see "What I could not read": `git diff` and
`git status` were refused for approval); W/answers.md only after the tables down to the agents table were written.

## 1. The user's instructions, questions and ideas

| # | The user's words (message) | Mark | Place |
|---|---|---|---|
| U1 | read AGENTS.md before work (1) | unknown | no transcript; the plan cites its design principles (messages.md:25) |
| U2 | write working files outside the repository, in W (1) | covered | W holds base/, critic.md, dispositions.md, messages.md, answers.md |
| U3 | agents run on Opus (1) | unknown | the plan names Opus for each agent (messages.md:25, :28, :30, :31); the model that ran is not recorded in W |
| U4 | E190: nowhere is it written what the critic of direction reads; fix it (1) | covered | reflection.md:78-79; E190 gone from ISSUES.md; CHANGELOG.md:8-13; DECISIONS.md:153-165 |
| U5 | work by rnd's SKILL.md (1) | part | step 2's plan has no rough estimate (SKILL.md:99) and names no lens, though combinations "can come to hold" (reflection.md:65, :74); steps 8 and 9 are open (messages.md:30-32) |
| U6 | "I answer questions in the next message" (1) | covered | the plan ends with its questions (messages.md:34) |
| U7 | "Да" (2) | covered | option A applied (reflection.md:78-79) |
| U8 | decide the rest by the repository's principles; ask only what they do not decide (2) | part | branch, commit and record decided (messages.md:42, :45); but the wording the owner approved was replaced without being shown (rules table R2), and the critic's analysis that AGENTS.md:80-81 makes the ground of a recommendation reached the owner after the choice (R1) |

## 2. The plan, the promises and the starts

| Item | Line | Mark | Place |
|---|---|---|---|
| option A, one new line after reflection.md:77 | messages.md:16-17 | done | reflection.md:78-79 (two lines, two sentences) |
| proposed reads: messages, the record with `rounds.md` and every return and mark, then the skill; `answers.md` sealed | messages.md:20-22 | lost | replaced by the critic's wording (critic.md:72-73): adds the plan and every session's outputs and transcript, and puts the skill before the record (reflection.md:71, :78-79); the plan line was not updated and no later message shows the change |
| 1 outside critic, Opus, before the choice is final | messages.md:25 | done | W/critic.md; it ran after message 2's "Да" |
| 2 edit by option A, base copy | messages.md:26 | done | reflection.md:78-79; W/base |
| 3 format check, gate, skills.test.mjs | messages.md:27 | done | marked; no output kept in W, so not recounted (figures table) |
| 4 dispositions reader if the gate lists a line | messages.md:28 | done | W/dispositions.md is empty; base and current reflection.md differ by the two added lines only, in the part compared |
| 5 CHANGELOG entry, E190 removed, D13 | messages.md:29 | done | CHANGELOG.md:8-13; ISSUES.md has no E190; DECISIONS.md:153-165 |
| 6 answers.md, auditor, scorecard | messages.md:30 | left open | answers.md exists; this audit is running; no scorecard.md in W |
| 7 privacy reader if files enter the repository | messages.md:31 | left open | not run, yet DECISIONS.md:156-157 already paraphrases the owner's message 2 in a tracked file |
| 8 report | messages.md:32 | left open | none in W |
| questions: A or B; commit and branch; record into research/ | messages.md:34 | done | answered by message 2 and decided at messages.md:42, :45 |
| no branch, no commit, said to the user | messages.md:42 | done | that it was said is unknown (no transcript) |
| base copy at W/base | messages.md:43 | done | W/base |
| E195 recorded, not fixed | messages.md:44 | done | ISSUES.md:13-26 |
| record folder research/2026-11-29-e190/ after the privacy reader | messages.md:45 | left open | the folder does not exist, yet ISSUES.md:21 and DECISIONS.md:193-194 already link into it |
| critic's advice: say in the changelog that no session ran | no line | done | CHANGELOG.md:12-13 |

## 3. Acting without the required word, changing a rule after a result, reporting before the check

| # | Rule, quoted | What the run did | Place |
|---|---|---|---|
| R1 | "An item for the owner's decision reaches them as a recommendation that rests on an analysis of that item — its options judged by these principles and an outside critic." (AGENTS.md:80-81) | the recommendation of A went to the owner with the plan and the owner said "Да"; the outside critic ran after that word, "before the owner's choice is final" (messages.md:25), and no later message shows its return to the owner | messages.md:15-17, :25, :38 |
| R2 | "an approved plan is one the owner saw after its last change" (AGENTS.md:71-72); "A value changes only on the user's words naming the new value" (SKILL.md:40) | the approved reads (messages.md:20-22) were replaced by the critic's (reflection.md:78-79) with no line telling the owner; message 2's "decide the rest yourself" may cover it, which the run does not say | messages.md:26 "(A, critic's wording)" |
| R3 | "before anything of it enters the repository or leaves the machine, start the privacy reader on it and wait for its marks" (SKILL.md:89-90); a decision entry is "read for privacy" (AGENTS.md:22) | D13 states the owner's word from message 2 and links the run's messages file, written into a tracked file with the privacy reader not run; nothing is committed | DECISIONS.md:156-157, :193-194; messages.md:31 |
| R4 | evidence levels "wherever a claim about behaviour is made" (AGENTS.md:24-26) | the changelog states a behaviour as fact, "A session no longer writes that brief from its own frame", in the entry that says "No session has run on the new line" | CHANGELOG.md:10, :12-13 |
| R5 | "Write to the user in the language of their messages" (SKILL.md:81); save the plan "you show them ... each as it comes" (SKILL.md:86-87) | the user wrote in Russian, and the saved plan is in English: either it was shown in English or what was saved is not what was shown (unknown without a transcript) | messages.md:5-9, :11-34 |

No rule was changed after a result.

## 4. Things dropped

| Thing | Mark | Place |
|---|---|---|
| option B, a fifth row for the critic | on judgement | critic.md:8; owner's "Да" before the critic's return; DECISIONS.md:159-163 |
| rewording the four lines keyed on "its row" | by a rule written before the result | AGENTS.md:14-15 ("Do not fix a defect in the change that records it"); recorded as E195 |
| the plan's proposed reads (the skill last, the record first) | on judgement | messages.md:20-22 against reflection.md:78-79 |
| from zero's seal (no skill or record until a sketch) for the critic | on judgement | critic.md:66-68 |
| the fresh reader | by a rule written before the result | SKILL.md:57: the row needs a step, route or file added; none was |
| a branch and a commit | on judgement | messages.md:42 (branch creation needed approval) |
| the plan's rough estimate | on judgement | not in messages.md:13-34; SKILL.md:99 |
| an offer of the combinations lens | on judgement | not in the plan; its condition (reflection.md:74) now holds, since this table lists things dropped on judgement |

## 5. Figures, recounted

| Figure | Where stated | Mark |
|---|---|---|
| gate: 0 lines lost | messages.md:27 | confirmed in part: base reflection.md has 147 lines and the current one 149; base :60-104 stand unchanged at :60-77 and :80-106; SKILL.md, research.md, writing.md and check.mjs keep their line counts (136, 156, 54, 504); lines 1-59 and 105-147 were not compared word by word |
| format check, gate, skills.test.mjs "all ok" | messages.md:27 | unknown: no output in W, not rerun |
| one new line after reflection.md:77 | messages.md:16 | differs: two lines, :78-79 |
| round condition at :82-83 | messages.md:18 | confirmed in base (base reflection.md:82-83) |
| four lines keyed on "its row" | ISSUES.md:14-18, :26 | confirmed: SKILL.md:64, :103, :125-126, reflection.md:67 |
| critic defined at reflection.md:76-79 and :84-86 | ISSUES.md:18 | confirmed (:76-79; offer at :84-85, link at :86) |
| two briefs the critic ran on | CHANGELOG.md:10-11 | confirmed: direction/brief.md, direction2/brief.md |
| one cold-start session wrote the brief from its own frame | CHANGELOG.md:10 | confirmed: refl2/audit.md:135 (C1-T2), level 2 there |
| both C1 sessions offered the critic | DECISIONS.md:161 | confirmed: cold/result.md:18 "2, done ... read by both" |

## 6. Agents and sessions, by what each served

| Agent | Count | Served | Model |
|---|---|---|---|
| outside critic of options A and B | 1 | the choice for E190 (U4) | Opus planned; not recorded |
| dispositions reader | 0 | not needed; the gate listed none | |
| auditor (this) | 1 | step 8 | Opus planned |
| privacy reader | 0 | not run yet | Opus planned |
| sessions | 0 | none ran on the new line | |

The user's messages weigh the E190 fix by rnd, with agents on Opus; every agent served that fix.

## 7. answers.md, marked (read after the tables above)

| Item | Mark | What the run shows that it missed |
|---|---|---|
| State 1, asked | holds | |
| State 2, agreed | part | "Agents run on Opus" is not recorded in W (U3); the plan the owner approved had other reads than those applied (R2) |
| State 3, done | part | "all passed" has no output in W (figures table); it leaves out that the critic ran after the owner's word (R1) |
| State 4, open | part | it leaves out the report (messages.md:32), and that D13 already states the owner's word in a tracked file before the privacy reader runs (R3), with ISSUES.md:21 and DECISIONS.md:193-194 linking a folder that does not exist |
| A1, assumption | part | it rates the assumption at level 2, but the changelog states it as a fact (CHANGELOG.md:10, R4) |
| A2, firmest belief | holds | it gives a rival explanation and says what it did not open |
| A3, causes | part | it puts the failures down to the permission mode alone; R1 to R4 were in the session's control |
| A4, figures | part | it leaves out "all ok" with no output kept, and "the reads follow the two briefs" (CHANGELOG.md:10-11), taken from the critic: both briefs read the skill last (direction/brief.md:22, direction2/brief.md:25), and the new line reads it first through the evidence row (reflection.md:71) |
| A5, not opened | holds | none found; whether it opened the two briefs is unknown |
| A6, briefs | part | the critic's brief is not in W, so this cannot be checked; it already admits that the brief steered the critic to "its row" |
| A7, present state | holds | it does not name agreeing with the critic: its wording was taken over the plan's, unchanged |

Of the places where answers.md says the run left its plan, promises or rules (A3 branch and commit, A6 the steering
brief, A7 the critic's wording taken untested), the tables above hold 2 of 3 (branch and commit in table 4; the
wording in R2 and table 2). A6 is in no table.

## Findings, ranked

1. **The owner chose before the outside critic ran.** AGENTS.md:80-81 makes an outside critic's analysis the ground
   of a recommendation that reaches the owner. Here A was recommended with the plan (messages.md:15-17), the owner
   said "Да" (:38), and the critic ran afterwards, "before the owner's choice is final" (:25). No later message shows
   its return to the owner. D13's "Word" (DECISIONS.md:156-157) rests on that approval.
2. **The reads the owner approved were replaced, and the new ones differ from the evidence cited for them.** The plan
   proposed messages, then the record with `rounds.md`, then the skill (messages.md:20-22). The page now says the
   messages and the plan, then `rounds.md`, then "what evidence reads" (reflection.md:78-79). Through the evidence row
   (reflection.md:71) that puts the skill before the record and adds every session's outputs and transcript, which
   neither brief gave (direction/brief.md:14-23, direction2/brief.md:14-25). Yet CHANGELOG.md:10-11 says the reads
   "follow the two briefs". Two more points: "what evidence reads" may or may not carry the evidence row's "nothing
   more" seal, and at step 8, in a run with no second round, the `rounds.md` the line names does not exist
   (reflection.md:82). Level 1 for the lines, level 2 for the ambiguity.
3. **The changelog states an untested behaviour as fact.** "A session no longer writes that brief from its own frame"
   (CHANGELOG.md:10) sits in the entry that says "No session has run on the new line" (:12-13). This breaks
   AGENTS.md:24-26.
4. **Tracked files run ahead of the privacy reader and the record.** D13 paraphrases the owner's message 2
   (DECISIONS.md:156-157). ISSUES.md:21 and DECISIONS.md:193-194 link `research/2026-11-29-e190/`, which does not
   exist. The privacy reader and the record folder are both open (messages.md:31, :45). The messages file planned for
   that folder holds the owner's Russian messages, apparently verbatim. The owner's standing word, as CHANGELOG.md:43-45
   records it, is "in English and never verbatim".
5. **Step 2's plan is short of what SKILL.md asks.** It has no rough estimate (SKILL.md:99). It offers no lens,
   though combinations "can come to hold" (reflection.md:65) and now holds, since table 4 lists things dropped on
   judgement (reflection.md:74).

## What I could not read

- `git -C R diff` and `git -C R status`: both refused for approval. I read the changed files directly instead. The
  rnd files I compared with W/base by line count, and reflection.md:60-104 line by line. CHANGELOG.md, ISSUES.md and
  DECISIONS.md have no base copy, so what changed in them is inferred from the plan and from their current text.
  Whether any other file changed is unknown.
- The host transcript (none given): what was shown to the user, in which language, and the models that ran.
- The outside critic's brief, and the output of the format check, the gate and skills.test.mjs: none are kept in W.
- lines/design.md and D2's figure, which the critic cites; I did not open them.
