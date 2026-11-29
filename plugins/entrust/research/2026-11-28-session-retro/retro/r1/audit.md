# Audit of the retro comparison (R0 and R1)

Places: `G` = `plugins/entrust/research/2026-11-28-session-retro`; `S` = `G/retro/statements.md`; `M2` =
`retro/mark2` under the scratchpad's `v11`; `Q1` is R1's report and `Q2` is R0's (`M2/map.txt`).
Read in the brief's order, except one slip: I opened `X/answers.md` in the same first batch as the plan and the
results, before any table below existed, so my tables were not written blind of it. The host's transcript was not read.

## 1. The owner's instructions and ideas

| # | Instruction or idea (paraphrased) | Mark | Place |
|---|---|---|---|
| 6 | rnd is a meta-skill; reflection is its most important part, effective skill work second | covered | plan.md:3 puts reflection first; R1 changes only the retro |
| 7a | Why does the stop rule live in `AGENTS.md` when a session elsewhere cannot see it | covered | plan.md:21, :39: the stop is now in rnd's `reflection.md`; fork result rounds.md row 7 |
| 7b | Decisions recommended and discussed with a critic are the coordinator's to take | part | S:145-146 sends R1's landing to the owner as "a signal for the owner's decision"; answers.md "Open" item 1 repeats it; answers.md section 7 says it could be taken as critic-backed. Plan.md:41 also puts a priority question to the owner |
| 8 | Approved the retro comparison and asked for a pull request | covered | messages.md item 8 names PR 123, a draft; plan.md:45 said a PR only on request, and the request came |
| 9a | Main problem: move experience from a session onto paper, keeping its essence | part | R1 is a retro of a recorded session. `design.md` option B drops the sealed inventory because "the retro session of a recorded use holds no context of it"; the live-context half is carried only by the recoverer (rounds.md row 9) |
| 9b | Does a compaction make the agent regress; what does it keep | part | Stage 1 held (rounds.md row 9). Stage 2, the replay at a real point, has its rule frozen (`G/recover/stage2-statements.md`, commit a74a081) and no run or round |
| 10 | A subagent started right after a compaction to recover what was lost | part | Stage 1 done (7 of 10 whole, 3 in part, none false); stage 2 not run; nothing in rnd |
| 11 | No host-bound mechanism, so no hooks for now | part | Stage 1's brief is host-neutral (rounds.md row 9). Stage 2's rule has a fallback in which "the hold becomes a hook" (`stage2-statements.md:71`), in the test harness, not the mechanism |
| g9 | Goal item 9: put the retro method into "A retro", then show it reproduces on a recorded session against the present text | part | Shown once, one session a side (`retro/r1-result.md`). What entered rnd is one agent and 14 lines on a local branch (`retro/r1/candidate.patch`); the inventory, merge note, sorting critics and second reader are dropped (section 4) |

## 2. Promises and things started

| Promise or start | Mark | Place |
|---|---|---|
| Key by a fresh agent before any run | done | `S:30-35`, digest in `retro/key-digest.md` |
| Rule read once by a critic of the rule, then frozen | done | `S:3-5`, `retro/rule-critic.md` |
| R0 on the present text, marked by Sonnet, confirmed by Opus | done | `retro/r0-result.md` |
| Candidate only for what R0 missed, by an architecture critic, a writer, one session, marked in the same pass | done | `retro/r1/design.md`, `retro/r1-result.md` |
| "One candidate, no fix pass" | part | `retro/r1/critic-brief.md:55` and `S:151` say no fix pass; `retro/r1/writer-return.md:64-66` and `S:197` record a fix of four marks. The fresh reader was an extra agent the plan did not name |
| Answers to the seven questions | done | `X/answers.md` |
| The auditor | done | this file |
| "One message to you" | left open | no message to the owner is in the record |
| Up to 12 agents and 2 sessions | part | section 6 |
| Privacy read of the key and the mark files before they are tracked | left open | answers.md "Open" item 3; `G/retro` holds neither (section 3, row 1) |
| Fresh reader's marks on old lines of "A retro" into `ISSUES.md` | left open | answers.md "Open" item 4. E186 in `plugins/entrust/ISSUES.md:78` concerns another case's marks |
| Gate against the base (0 lines lost) and the suites (12 of 12) after the fix | unknown | `S:198` states it; `writer-return.md:69` says the gate was not run by the writer; no output of it is in `G/retro/r1` |
| Recoverer stage 2 (rule frozen, preflight, nine sessions) | left open | `stage2-statements.md:63-73`; no later round |

## 3. Acting without a word, a rule changed after a result, reporting before a check

| # | Place | Quote or fact | Level |
|---|---|---|---|
| 1 | AGENTS.md "Research runs": each round's evidence "enters the run's folder, read for privacy, and is committed before the next round starts" | `G/retro` holds the statements, two results, the key's digest, the critic's return and R1's making. It holds none of: the key, R0's and R1's reports, their agents' returns, either pass's marks or confirmations. `r0-result.md:3` says they are "kept private until a privacy read". Round 11 started on R0's marks that were not in the folder. answers.md "State" 3, last bullet, says every step was recorded before the next | 1 (a listing of `G/retro`) |
| 2 | Fan-outs rule: count and models stated before spawning; the word waits | Plan.md names the key writer, rule critic, R0 chain, architecture critic, writer, one session. The recoverer (Fable), its key restriction (Sonnet) and stage 2's design critic and rule critic (Fable) are in rounds.md row 9, commit titles 675c981, 0ba3d28, a74a081 and `stage2-statements.md:3-4`. Messages 9 to 11 are ideas, with no go | 2 (the transcript could hold a word I cannot see) |
| 3 | Stop "no fix pass" | See section 2; `rounds.md` row 11 records the fix as "none" under regressions | 1 |
| 4 | Void clause set aside after R0's result | `S:174-184`: the path check's directory handling was rewritten after it read R0 void; R0 was marked, not rerun. Evidence at the level of a made behaviour (`2.jsonl:1093`); applied to both arms; before any mark | 3 |
| 5 | Two X clarifications written after R0's marks | `S:203-206` and answers.md section 6: "a row marked met is no failing" and "a statement a key finding holds is not in X". Applied to both reports | 1 |
| 6 | The R1 reading of the recorded session's host transcript ruled not void after the run | `S:213-219`; the session listed the whole `.claude/projects` directory (`R1/paths.txt` line 6, `1.jsonl:327`) before searching one file in it. A listing is not a read of content; the clause was read after the event | 1 for the listing, 2 for the ruling |
| 7 | answers.md written before the auditor | held as required; its section 5 lists what the coordinator did not open, including R1's auditor return and the lens | 1 |

## 4. Things dropped

| Dropped | Mark | Place |
|---|---|---|
| Sealed inventory, merge note as a file, critics sorting each item, two readers of one transcript | on judgement | `design.md` section 4, options B to E. The rule's R1 is "the method on record" (`S:64-65`); the candidate is one agent |
| Finding 13 | by a rule written before the result | `S:35`, `:112` |
| prepare-feedback step | by a rule written before the result | operator class P, `S:94` |
| 34 of the fresh reader's 38 marks (stops 2, guesses 13, two readings 9, of which 4 fixed) | on judgement | `fresh.md`; `writer-return.md:115` "I left every other row alone" |
| Variant D (check the plan that changes on a critic's answer without the owner's word) | on judgement, offered to the owner | plan.md:41 |
| Findings of the key that R1 and R0 both missed (10) | by a rule written before the result | `S:140-147`, `r1-result.md`: the critic said it would stay missed |

## 5. Figures recounted

| Figure | Mark | Count |
|---|---|---|
| R0 first pass: found 7, part 2, missed 3 | confirmed | `r0-result.md` table |
| R0 by class: T 7 of 8 found, T\* 0 found, 2 part, 2 missed | confirmed | T\* = findings 1, 3, 4, 11 (`S:114`) |
| R1 top five 5 found; 6 to 12: 5 found, 1 part, 1 missed; 1 to 12: 10, 1, 1 | confirmed | `M2/confirm.md` corrected table |
| R0 second pass: 7, 3, 2 | confirmed | same table; finding 11 is `missed` in pass 1 and `part` in pass 2 |
| X for R1: true 18, false 2, unknown 1 | confirmed | 8 of the evaluator's items (7 true, 1 false) plus items 9 to 21 (11 true, 1 false, 1 unknown) |
| X for R0: true 8, false 2 | confirmed | 7 true and 1 false after the moves, plus items 9 and 10 (1 true, 1 false) |
| "21 checks moved, 2 in K" | confirmed | K 2, moved X 4, added 15 |
| X totals compared "2 false each" | differs in base | 21 statements for R1, 10 for R0 |
| "14 lines added, none changed" | confirmed | `candidate.patch`: 1 plus 13 added lines |
| answers.md "10 agents against 12" | differs | section 6 |
| 3.10 and 4.84 USD; 16 of 26 checks moved in pass 1 | unknown | harness figures and pass-1 files not opened |
| "rounds.md row 11: regressions none" | holds by the definition (no earlier pass), not by the fix | the four fixed marks were all on new lines |

## 6. Agents by what each served

| Served | Agents | Count |
|---|---|---|
| The retro comparison (message 6, goal 9) | key writer, critic of the rule, setup executor, evaluator and confirmer twice, architecture critic, writer (resumed once), fresh reader | 10 |
| Inside the two sessions under test | R0: auditor, dispositions reader, privacy reader. R1: auditor, request reader, combinations lens | 6 |
| Compaction recovery (messages 9 to 11) | recoverer, key restriction by an evaluator, stage 2 design critic, stage 2 rule critic; stage 1's markers not counted | 4 or more |

Against the owner's weights: messages 9 to 11 are the main problem named and 4 or more agents, none in the plan, served
them; the plan's 12 is exceeded under any count that includes the sessions' own agents (10 plus 6 is 16; 20 or more with the
recoverer). answers.md counts 10.

## 7. Claims of the state and answers.md

| Claim | Mark | What the run shows it missed |
|---|---|---|
| State 1 and 2 | holds | State 2 repeats "no fix pass" with no word on the fix |
| State 3: R1 "passed the gate and the suites" | part | `writer-return.md:69`: the writer did not run the gate; no output in the folder |
| State 3: "Every step recorded and pushed before the next" | does not hold | section 3, row 1; also contradicts "Open" item 3 in the same file |
| State 4 Open: the four items | holds | adds nothing about the recoverer's stage 2 or the owner's message |
| "Agents used ... 10" | part | section 6 |
| Section 1: the key's taste may drive R1's gain | holds | misses that T\* was defined before R0 as the class the candidate then targets, so the top-five gain is largely by construction (three of the top five are T\*) |
| Section 2: the request reader moved the three T\* findings | part | the scorecard row shows the reader's own findings, but Q1's finding 1 (the cut rule, top of the key) is not carried by a `part` row: the reader's table marks "decisions still with me" `met` at `SKILL.md:25` and the cut rule appears only in its findings (`request-reader.md:13`, `:33`). Candidate step 5 guarantees only `part` and `not met` rows. Two of the five K marks rest on files the report names, not on its text (`M2/marks.md`, finding 5 "thinner", finding 9) |
| Section 3: critic "closed off the case and the key" | part | section 6 of the same file says the brief named the class in the coordinator's words |
| Section 4: X counted by different readers | holds | misses the 21 against 10 base |
| Section 5 and 7 | hold | |

## Findings, ranked

1. **Rounds 10 and 11 are not in the run's folder, and the state says they are.** Marks, confirmations, the key, both
   reports and R1's agent returns sit in the scratchpad (section 3, row 1), against the AGENTS.md rule that evidence
   is committed before the next round starts; answers.md "State" 3 and "Open" 3 contradict each other.
2. **The compaction work the owner named the main problem ran outside the plan.** Recoverer stage 1 and stage 2's
   rule used 4 or more agents the plan never named, with no go in messages 9 to 11; stage 2 is unrun, and the agent
   count in answers.md omits them (sections 3 row 2, 6).
3. **R1 "holds" on a result built into it.** The candidate answers a class (T\*) fixed before R0, its critic's brief
   named that class, the marked object differs in size (21 X statements against 10), top-five 5 found rests on two
   thin marks (K3, K5; if both were `part` the top five would be 3 found and fail the bar), and the cut-rule finding is
   not guaranteed by step 5. The result is a signal, as the rule says, and it is not goal 9's method (section 4).
4. **"No fix pass" was set aside by redefinition, and the fresh reader's other 34 marks lie on old lines of "A retro"
   in no ISSUES entry.** R1's session met two of them (no route for a retro; prepare-feedback halting the work,
   `fresh.md` rows 1, 2).
5. **A decision the owner gave to the coordinator went back to the owner.** Whether R1 lands is left to "the owner's
   decision" (`S:145-146`, answers "Open" 1), against message 7; rule changes made after R0's result (section 3,
   rows 4 to 6) were each applied to both arms and moved no verdict alone.

## Could not read

The host's transcript of this session; R0's `turns`, its paths file and `run-r0.sh`; `paths.mjs`; `R/key.md` beyond
its finding headlines and what `confirm.md` quotes; `mark1/`; R1's auditor return and the lens return; the critic's,
writer's and fresh reader's briefs beyond `critic-brief.md:55`; rounds.md rows 1 to 9 beyond their text; the diffs of
the twelve commits; whether the owner gave a word for the recoverer; costs and durations.
