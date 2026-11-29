# Reader A: what the coordinator learned that `rnd` does not say

Sources read: every OWNER entry of `conversation.txt` whole, the COORDINATOR entry before and after each, the six
SUMMARY entries (their "errors" and "all user messages" sections), about thirty COORDINATOR entries in full; the
skill's four pages; `AGENTS.md`; the three runs' `README.md`, `rounds.md`, `messages.md` (the first run has no
`messages.md`).

Addresses: `[n] date` is entry n of the conversation in order (0-based; 921 entries) with its date; the privacy reader removed the clock times this return gave.
`S[n]` is a SUMMARY entry. Paths are relative to `plugins/entrust/`. Everything from the conversation is paraphrased.

Limit of this read: the extract drops messages the owner sent while a turn was running. At least 20 owner messages
exist only in the summaries (S[143], S[321], S[487], S[515], S[604], S[865]); I cite them by summary and by the
coordinator reply that answers them, so their addresses are approximate. About 60% of the coordinator's text was
not read line by line.

---

## 1. Corrections and redirects by the owner (47)

"Recurred" names later entries where the owner had to say the same thing again.

| # | When | What the coordinator did | What the owner wanted | Recurred |
|---|---|---|---|---|
| 1 | [26] 11-26 | Framed the job as one skill from one session, with three questions | The general skill for creating and developing skills, from best practice and the owner's own history | no |
| 2 | [37],[40] 11-26 | Asked other sessions to export their transcripts, then offered three options | The coordinator exports them itself, through subagents, as coordinator, picking the model per need | role: #18, #29 |
| 3 | [50] 11-26 | Left two sessions unexported after a safeguard stopped the extractors | Try another way; the material is needed | no |
| 4 | [66] 11-26 | Design tied to one vendor's CLI | Host-neutral skill; CLI use belongs to adapters | yes: PR 118 review, [608] 11-27; now `AGENTS.md` "Portable workflows" |
| 5 | S[143], reply [85] 11-26 | Chose an unusual name | A conventional name | name reopened [161], [167], S[321] (owner proposes `rnd`) |
| 6 | [70] 11-26 | Skill made manual-only | An agent may invoke it | no |
| 7 | [73],[76] 11-26 | Would write the PR text and the skill itself | The strongest model writes both | as role split: #18 |
| 8 | S[143], reply [80] 11-26 | Design gave a change procedure but nothing on how a skill's text is written; no architecture critic | A procedure for the text, not endless caveats; references instead of a 10k-token dump; critics with a clean context | yes: #33, #36, #41 |
| 9 | S[143] 11-26 | Fundamental misses while building the skill-building skill | Account for it in the design; use references; analysis and the right questions belong in the skill | yes: #12 |
| 10 | [161] 11-26, [167] | Ran v1 with no agreed number of rounds or critic timing; then read the owner's two percentages (paraphrased) as spend shares | Agree rounds and the architecture critic's moment in the plan; show intermediate progress by any useful statistic | round budget again [918] 11-28 |
| 11 | S[321], reply [192] 11-26 item 6 | Piloted the owner's reflection idea and stopped: no conclusion, no application | An idea the owner throws in is carried to an outcome | yes: #19, #32, #35, #41 |
| 12 | [197] 11-26, [203] | Effective critic and verifier lived only in the coordinator's briefs | Fix it in the skill; another model will not use it the same way; avoid the curse of knowledge | yes: S[487] (reminder), #19, S[604] 11-27, [796] 11-28, [918] |
| 13 | [374] 11-27 | Status lines and agent returns in English | Russian in the chat | not seen after; the rule was missing from the plan at [592] |
| 14 | [371] 11-27 | Offered merge, continue or close after v2 | Whether it helped, whether there was a fixation on the unimportant, whether reflection would catch it | fixation again: #34, #46 |
| 15 | [456] 11-27 | 17 sessions waited on the slowest one | Visible progress | no |
| 16 | [504] 11-27, [517] | Spent the quota fast: fan-outs of ~20, large measures | Rational spend; one run without the skill is already a baseline; large fan-outs agreed first; the strongest model only for the critical | yes: #34; reversed in part by #40 and #37 |
| 17 | [512] 11-27 | Version 0.48, already released | 0.49 | no |
| 18 | S[604] 11-27 | Wrote the skill's edits, the plan and the changelog itself | Stay the coordinator | yes: #29; audit found a second lapse ([525]) |
| 19 | [528] 11-27, [530] | Roles "reworked" (translated) but unmeasured; reflection of v3 cut by a limit and not rerun | Asked again whether the roles were improved, and for reflection in this session | #35 |
| 20 | [550] 11-27 | Unclear answer on which skill runs a retro | A direct answer | no |
| 21 | [560] 11-27 | Reflection questions invented by an agent | Questions from classical psychology | no |
| 22 | [585] 11-27 | Advised a fresh session three times ([533],[549],[583]) | Compaction; a new cloud session loses the container | the coordinator kept this later ([712]) |
| 23 | [587] 11-27 | Plan built from memory of the conversation | Whether everything was in the plan; a fresh agent found 6 of 33 items only in the chat ([592]) | #41 |
| 24 | [621] 11-28 | Proposed a second agent-instructions file | One standard file | no |
| 25 | [625] 11-28 | Said it could not push to the other branch | It can; do not say what is untrue (it was a permission rule) | no |
| 26 | S[865], [629]-[630] | Began editing the owner's branch unasked | Do nothing yet; the plan is still being thought over | [641] names it: "I take a correction for an order and start acting" (translated) |
| 27 | S[865] | Proposed a one-line `CLAUDE.md` | Not needed | coordinator dropped it without stating its argument (#30) |
| 28 | [632] 11-28 | Kept a separate `RESEARCH.md` | Not needed now that a skill owns research | same |
| 29 | [634] 11-28 | Did the rename edits itself | Stay the coordinator (paraphrased) | third time |
| 30 | [637] 11-28, [640] | Agreed with each of #24-#28 at once, no argument | No blind agreement; constructive recommendations; consult the strongest model and a critic | yes: #41, #45 |
| 31 | [647] 11-28 | Decision (a) of five | Whether that was over-complication | no |
| 32 | [653] 11-28 | Left the agreed reading of external sources waiting | What had become of it | no |
| 33 | [663] 11-28 | Body at its size limit | Whether the most important was really in the body; a rebuild with references | [705] |
| 34 | [679] 11-28, [683] | Planned 20 selection sessions because its own skill's page said so | The reason for 20; healthy pragmatism; automatic selection is not critical | no |
| 35 | [705] 11-28, [707] | Did not run or offer reflection on its own work | Run it with a critic of direction; strange it was not offered | no (a plan line since [732]) |
| 36 | [716], [718], [727] | Skill full of caveats, single-sentence rules | Dense, no caveats, trust the model; structured lists and tables; no endless caveats from critics; higher abstraction; a subagent with one question | [796] item 4 |
| 37 | [733] 11-28 | Every role on the cheap model | Weightier decision, stronger model | audit: case choice and blind marks ran too light (`research/2026-11-28-rnd-dense/rounds.md` "Audit at delivery") |
| 38 | [747], [758] | Evidence kept in a scratch folder | Record research as you go, without reminders | fixed by `AGENTS.md` "Record as you go" |
| 39 | [769] 11-28 | Called an arm "host without the skill" (translated) | The plugin is installed; it may have had the skill | no |
| 40 | [772] 11-28 | Failed its own rule on a cost bound missed by 0.004 USD | No fixation on prices or token limits; rational use and a rough sense of effort and time | no |
| 41 | [799] 11-28 | Rewrite removed reflection; proposed a size test; had not consulted the architecture critic | Reflection was the most useful part; quality and structure, not a mechanical check; give it to the critic | #44 |
| 42 | [383] 11-27 item 4, [833] 11-28, [853] | Questions in the coordinator's internal terms | Could not tell what was asked (three times) | - |
| 43 | [840] 11-28 | Reported one-session results as verdicts on the skill | Worse on one trial is not worse; the hard part is quality texts (the coordinator first read it as tests, which the owner never confirmed) | no |
| 44 | [846] 11-28 | Recommended returning only the scorecard | Nearly all of old reflection returns; ask the critic (17 of 20 returned, rounds.md:16) | - |
| 45 | [887], [889] | Brought bare questions and a position without a critic | Critic first, then a recommendation | no |
| 46 | [912] 11-28 | Three more rewording passes after non-convergence was visible | Call the critic of direction more often to leave a fixation | - |
| 47 | [918] 11-28 | Froze text to ship; routed many decisions to the owner | Freezing is not the point, quality is; a round budget when given; fewer decisions on the owner; experience on paper; ADRs | - |

Recurring themes, by count of owner messages: carry the owner's idea or request through (5), curse of knowledge / put practice
in the skill (6), stay coordinator (3), spend and sample size (4), text quality and swelling (5), consult a critic
instead of agreeing or asking (4).

---

## 2. Decisions put to the owner (67)

Tags: **R** owner took the recommendation as given; **R+** took it with an amendment; **D** handed the decision
back; **O** owner chose something else, or there was no recommendation; **N** no answer; **?** ambiguous.

| # | When | Put by / what | Owner chose | Tag |
|---|---|---|---|---|
| 1 | [25]→[26] 11-26 | C: which skill, which sessions, one design agent | redefined the task | O |
| 2 | [30]→[31] | C: all steps or records only | all steps | O |
| 3 | [39]→[40] | C: three export options | subagents, coordinator role | O |
| 4 | [49]→[50] | C: two missing sessions | try another way | O |
| 5 | [58]→[59] | C + designer: where the skill lives | entrust | R |
| 6 | same | C + designer: test in full | full, main spend on the cheap model | R+ |
| 7 | [65],[69] | C: is invoking the skill an approval | overtaken by the owner's word that an agent may invoke it (paraphrased) | O |
| 8 | [69]→[73] | C: go on the repository changes | start, open a PR | R |
| 9 | [160], [192]→[193] | C: follow the PR | not needed | O |
| 10 | [164]→[167] | C: rename | left to the coordinator with the designer; later the owner named it `rnd` | D |
| 11 | [164]→[167] | C: what 10% and 30% mean | an example of progress figures | O |
| 12 | [164]→[170] | C: session digests into the record | yes | R |
| 13 | [169]→[170] | C + designer: nine recommendations | no objection; reflection is for insight, perhaps several agents | R+ |
| 14 | [171]→[172] | C: audit plus four lenses | go | R |
| 15 | [182]→[183] | C: scope and plan of v2 | go, with three additions | R |
| 16 | [192]→[193] | C, from the architecture critic's changed plan: eight questions | left to the coordinator; no budget cap; ten hours of work | D |
| 17 | [370] 11-27 | C: merge, continue or close | asked about benefit and fixation; continued | O |
| 18 | [382]→[385] | C: approve 27 removed lines or restore | left to the coordinator | D |
| 19 | [382]→[385] | C: hypotheses 1-3, then 4 | all | R+ |
| 20 | [378]→[383] | C: four questions on the user and scope | answered three; the fourth not understood | O |
| 21 | S[515] | C: v3 fails 3 of 4 clauses of its own landing rule | release it | O |
| 22 | S[604] | C: force-push to drop trailers | allowed (the host blocked it) | R |
| 23 | [529]→[530], [533]→[534] | C: experiments A and B, then plan items 1-4 | go | R |
| 24 | [537]→[538] | C: roles on the cheap model; spend table per agent | go | R |
| 25 | [565]→[566] | C: add the questions part to the skill | yes | R |
| 26 | [573]→[574] | C: simplify it | yes | R |
| 27 | [577]→[578] | C: apply A-D with no fourth critic | go | R |
| 28 | [583]→[585] | C: next work in a fresh session | compaction instead | O |
| 29 | [590]→[591] | C: a fresh agent checks the plan against the messages | go | R |
| 30 | [592]→[593] | C: additions to the skill and the plan | yes | R |
| 31 | [596]→[597] | C: recommended no second read | a go-ahead (paraphrased), read by C as a second read | ? |
| 32 | [600]→[601] | C: fix two, record the rest | go | R |
| 33 | [608]→[609] | C: order of fixes for the PR review | all yes | R |
| 34 | [620] 11-28 | C: leave a comment in PR 120 | - | N |
| 35 | [622],[624]→[625] | C: separate PR or a comment for the rename | push to the branch; then hold | O |
| 36 | [636]→[637] | C: start readers of outside sources | consult the strongest model first | O |
| 37 | [643]→[644] | C: three requests of the owner | put the request in the PR; no local Claude | O |
| 38 | [646]→[647],[649] | C + critic: decisions a-e; the other agent leads the branch | left to the coordinator; then a word to edit it here (paraphrased) | D, then O |
| 39 | [662]→S[865] | C: accept seven value changes | a general yes | R |
| 40 | [662]→S[865] | C: three launches waiting | yes; the coordinator launches critics itself from then on | R |
| 41 | [678]→[679] | C, from its skill's page: 20 selection sessions | rejected | O |
| 42 | [680]→[683] | C: description A, B or C (A) | an edit only, no sessions | O |
| 43 | [678]→[681] | critic: rebalance in a following PR | in this PR | O |
| 44 | [689]→[690] | C: two trial sessions | go | R |
| 45 | [699]→[700] | C after the critic: drop the close-out; one trial | go, by the coordinator's recommendation | R |
| 46 | [705] | owner: reflection with a critic of direction | - | O |
| 47 | [715]→[720] | C + two critics: five items | split: the minimum for PR 120 and merge, the rest after | O |
| 48 | S[865] | C: wait for CI | no; merge to fix the state | O |
| 49 | [732]→[733] | C: step 1 launch | go, with models by weight | R+ |
| 50 | [726],[732],[743]→[744] | C: may the owner's principles enter the tracked record (asked 3 times) | yes, as a paraphrase | R |
| 51 | [715],[726],[732],[743]→[744] | C: an approved plan naming agents is the word (asked 4 times) | yes | R |
| 52 | [743]→[744] | C: steps A-G; a standing word to retire old lines | go, by the coordinator's recommendations | R |
| 53 | [758]→[759] | owner's idea, C's sentence for `AGENTS.md` | accepted | R |
| 54 | [768]→[772] | C: A, B or C (B) | B; cost clause waived | R+ |
| 55 | [771] | C: fix the arm's records; optional clean control | - | N |
| 56 | [784]→[785] | C: four items | go | R |
| 57 | [795] | C: follow the PR | - | N |
| 58 | [798]→[799] | C, no critic: (a) restore, (b) audit by Research, (c) size test | all at once, with the architecture critic; the size test is not the point | O |
| 59 | [832]→S[865] | C: twelve rows as paraphrase | yes, after an explanation | R |
| 60 | [845]→[846] | C: return only the scorecard | nearly all; ask the critic | O |
| 61 | [852]→[856] | critic's sentence, added without a word | keep | R |
| 62 | [861]→[862] | critic's five value changes | yes | R |
| 63 | [866]→[867] | C: a fresh reader, a changelog fix | go | R |
| 64 | [873]→[878],[881] | C: two questions; the critic then differed from C's leaning | the critic's | R |
| 65 | [886]→[889],[893] | C: four more; the owner asked for a critic first | the critic's | R |
| 66 | [900]→[901] | critic of direction: stop rewording, test in sessions | go | R |
| 67 | [919]→[920] | C: close the PR; five agents to put experience on paper | yes | R |

Counts: **67** decisions. R 37 (5 of them R+), D 4, O 22, N 3, ambiguous 1.

- Of the 37 R, the recommendation was the coordinator's in 29, and a critic's (or the coordinator's resting on a
  critic) in 8: 45, 61, 62, 64, 65, 66, plus 13 and 47's first item.
- The owner overrode a stated recommendation 6 times: 28, 38, 41, 42, 43, 60. In 41 and 60 the overridden
  recommendation came from the skill's own text or the coordinator alone; the critic later sided with the owner on 60.
- The last 7 decisions (61-67, 11-28) are all R; in 64 the critic's view replaced the coordinator's leaning.
- 4 decisions were handed back; 2 questions were asked three and four times before an answer (50, 51).
- Three questions could not be answered because the owner did not understand them (correction 42).

---

## 3. Stalls and loops

| # | When | What | How long | What moved it |
|---|---|---|---|---|
| 1 | 11-26 [32]-[37] | Waiting for other sessions to export their transcripts; they refused | ~1 h | Owner: the coordinator does it itself with subagents |
| 2 | Seven stops from 11-26 to 11-28 | Usage-limit stops | ~16 h in all; the worst 3 h 41 min with 5 sessions lost (`research/2026-11-26-skill-creator/rounds.md:105`) | Hourly wake-ups could not deliver before the reset ([280]); a continuation scheduled at the reset time worked ([347]-[355], 11-27); twice the owner's message |
| 3 | 11-26, S[143] | Paper critic rounds on v1 did not converge | hours | The coordinator closed the part after a fixed second read |
| 4 | 11-27 ~[288]-[366] (I4, I5), [559] | Work on judges' briefs while neither cause of v2's failure was touched | ~5 h | Owner's question on fixation [371]; reflection confirmed it [382] |
| 5 | 11-27 ~[394]-[507] | v3's main measure: 72 runs, 4 markers, 4 confirmers; result "no advantage" (translated) | ~8 h with two limit stops | Owner: too fast, release in this window [504] |
| 6 | 11-27 [455]-[457] | Batch runner held 17 sessions for the slowest | 24 min | Owner noticed; one background task per session |
| 7 | 11-27 [567]-[602] | Critic, fix, critic on one small addition: 7, 5, 4 objections, then 5, then more | ~40 min, ~0.8M agent tokens | Coordinator named the loop [577]; the owner's go-ahead (paraphrased) to stop without another read |
| 8 | 11-28 [618]-[649] | Yielding to each owner remark on three files, then reversing | ~1 h | Owner: stop agreeing, consult a critic; then a word to edit it (paraphrased) |
| 9 | 11-28 [663]-[712] | Rebalance of the body and a sentence to make sessions run the judges | ~2.5 h, ~1.2M agent tokens; both trials failed (`research/2026-11-28-rnd-research/rounds.md:16,18,19`) | Critic of direction: change direction [714] |
| 10 | 11-28 [715]-[744] | The same two questions put to the owner 3 and 4 times | 42 min | The owner's go-ahead on the recommendations (paraphrased) [744] |
| 11 | 11-28 [867]-[900] rounds 10-12 | Fresh reader, rewrite, fresh reader: 20, 26, 19 lines to change; 12 of 26 and 14 of 19 on lines the previous pass wrote (`research/2026-11-28-rnd-dense/rounds.md:17,19`) | ~2 h, three architecture critics, four writer passes | Critic of direction [900]: stop rewording, write the rule, run three sessions (round 13, rounds.md:20) |
| 12 | 11-28 [877]-[893] | Three critic-then-owner cycles on small questions; the owner took the recommendation each time | ~1 h | Owner [889]: bring recommendations already discussed; `AGENTS.md` last design principle |

The same loop (a reader's finding becomes text, the next reader finds fault with that text) occurs four times: 3, 7,
9/PR 120 rounds 2-6 (`rnd-research/rounds.md:13,16`: 8 of 8 and 11 of 11 new findings in text the last fix wrote),
and 11. The coordinator saw the sign and recorded it each time; twice only an outside reader of the whole record
broke it.

---

## 4. Practices that worked and that failed

### Worked

| Practice | What shows it |
|---|---|
| A critic of direction who reads the whole record and answers "what next", not "how to fix this line" | Broke loops 9 and 11 ([714], [900]); owner [912]; `rnd-dense/messages.md:79` |
| A fresh auditor against the owner's messages, with the coordinator's answers sealed first | Found wrong figures (17 agents not 24, 611M not 690M; S[604]); 13 of 25 launches named after the start; "done" reported before the verifier ([715]); `rnd-dense/rounds.md:15` |
| A fresh agent checking the plan against the owner's messages | 24 of 33 covered, 6 only in the chat ([592] 11-27) |
| Pulling the coordinator's real practice out of the transcript by script (77 briefs), not from memory | [198]-[204] 11-26; owner [203]: must be part of the skill |
| The preservation gate, with a dispositions reader on its `moved` answers | The one step sessions follow ([714]); the reader found 23 of 40 scripted answers false (`rnd-dense/rounds.md:10`) |
| Statements and a decision rule written before the runs, read once by a critic | Rounds 1, 2, 5, 7, 13 each ended by rule, not by argument (rounds.md:8-20) |
| A confirmer on blind marks | Moved two arms from resolved to part (rounds.md, "Round 4") |
| A held-out case written by an agent that never opened the skill; a case used for edits counted as spent | [746]; [900] item 3; rounds.md:14,20 |
| Recording exposure as available, selected, delivered | After the owner's catch [769]; rounds.md "Exposure" sections |
| Reading the first session before starting the rest | Adopted [537] 11-27; now `research.md:106` |
| Testing a model downgrade before keeping it | Cheap quality critic found 7 of 21; reverted (S[604]) |
| Writing its own position to a file before the critic returns | [877]; `returns/architecture-critic-round11-brief.md` |
| One written list of the owner's requirements, each with a source | Made after trial AR1 missed what no file held (rounds.md:12; [834]) |
| Continuing the same critic by message; an executor writes, the coordinator briefs and accepts | [641]; [525] |
| A continuation scheduled at the limit's reset; a commit before each fan-out | [280]; [195] |
| Compaction with an explicit list of what to keep | [605] 11-27 |

### Failed

| Practice | What shows it |
|---|---|
| Curing a skipped step with one more sentence | The plan sentence did not hold and was removed (`rnd-research/rounds.md:19`); body 9,221 to 19,825 characters over 47 commits, 164 `moved` against 23 `retired` ([714]) |
| Rewording by a fresh reader until it finds nothing | Loop 11; 2 of 19 predicted lines actually hit in sessions (rounds.md:20) |
| A self-imposed frozen landing rule | v1, v2, v3 "do not land" (`research/2026-11-26-skill-creator/README.md:10,24,37`), then released on the owner's word; a cost bound failed by 0.004 USD and was waived (`rnd-dense/messages.md:23-25`) |
| Large measures to find a small difference | 72 runs, "no advantage" (translated) ([559]); owner [517] |
| One session a side read as a verdict; marks of step compliance instead of outcome | Owner [840]; critic [714] |
| The cheap model for weighty reads without evidence | S[604]; audit (rounds.md "Audit at delivery") |
| A standing word applied wider than given | Reflection removed; owner [799]; audit finding 1 |
| `moved` answers matched by script; relabelling 22 as `retired` on the coordinator's call | rounds.md:10; audit |
| Trial contamination, four kinds | A brief named what judges missed (S[321]); the set's writer saw the description (`rnd-research/rounds.md:20`); the record folder left in the tree (S[487]); "host alone" had the skill ([769]) |
| A scripted operator and a harness that forces the cheap model | Sessions spent turns asking for a word (rounds.md:20); "strongest" rows never ran on a strong model ([900]) |
| Hourly wake-ups for the limit; advising a fresh cloud session | [280]; [586] |
| Figures, times and line numbers from memory | Log time drifted over an hour (S[321]); wrong line numbers in a brief ([600]) |
| "Done" before the check; "the owner approved" in briefs | Audit [715] |
| Scratch folder as the record | Audit [715] item 4; owner [747], [758] |
| Reading repository rules late | Attribution trailers against the rule; the rules file had a name no host loads ([624], [641]) |
| Questions in internal terms | Correction 42 |

---

## 5. Coordinator against the skill's text

### Done by the coordinator, not instructed (a fresh session would not do it)

| # | What | The skill |
|---|---|---|
| 1 | Calls a critic of direction when rounds stop converging (two rounds with most findings on the previous pass's lines; a third edit-reader-edit) | Offered only at step 8 and only when both the evidence and from-zero conditions hold: `plugin/skills/rnd/references/reflection.md:76-77`. No convergence condition anywhere |
| 2 | Takes a design question to an architecture critic before recommending, and seals its own position first | `AGENTS.md` last design principle states the recommendation; the skill has no architecture critic and no quality critic: Agents table `SKILL.md:54-61` |
| 3 | Splits roles: an executor writes the text, on a model chosen by weight; the coordinator briefs, runs the gate, accepts | not in the skill; `SKILL.md:99` has the session write; `SKILL.md:49-52` sets models for readers only |
| 4 | Counts findings and regressions per round, keeps each iteration as its own file | `AGENTS.md` "Research runs" for this repository; not in the skill |
| 5 | Writes into the rule what blocks a merge, what is only recorded, and when to stop (one edit pass, only on lines a session blocked on) | `references/research.md:85-86` asks for a stopping rule in a confirmatory comparison; the three clauses are not in the skill |
| 6 | Has a fresh agent that never opened the skill write the held-out case; treats a case used for edits as spent | `research.md:46-47` says used material is not independent; who writes the case is not in the skill |
| 7 | Runs nested sessions with a scripted operator, one background task per session, the record folder pruned from the tree | not in the skill (`research.md:99` gives each session its own copy only) |
| 8 | Keeps a list of the user's requirements with sources, and has a fresh agent check the plan against the messages before the work | The auditor checks at the end: `reflection.md:39`; messages are saved: `SKILL.md:83`; the list and the check at the plan are not in the skill |
| 9 | Recovers messages the host queued mid-turn; after compaction reopens the plan and recounts figures from sources | not in the skill |
| 10 | Extracts actual practice from transcripts by script before writing it down | not in the skill (`references/writing.md:38-39` names the curse of knowledge for the fresh reader only) |
| 11 | States its own argument when the user's words contradict its position; treats a correction as no order to act; says "not without your word" instead of "cannot" | not in the skill |
| 12 | Tests a cheaper model for a role before adopting it | not in the skill |
| 13 | Paraphrases the user's words for the tracked record and gets a word on the paraphrase | The privacy reader is there (`SKILL.md:60`, `reflection.md:122-125`); the paraphrase path is not |
| 14 | Schedules a continuation at the limit's reset; commits before a fan-out | not in the skill |
| 15 | Shows progress figures at checkpoints (goals met, time) | not in the skill; the scorecard's tokens and minutes did not return (`rnd-dense/rounds.md:16`) |
| 16 | Explains a question to the user in plain terms: what it is, what it changes | not in the skill; `SKILL.md:78` covers language only |

### Instructed by the skill, not done by the coordinator

| # | The skill | What happened |
|---|---|---|
| 1 | Reflect at step 8: `SKILL.md:118-121` | Not run or offered on the PR 120 work until the owner asked ([705]-[708]); v3's audit not rerun after a limit ([531]) |
| 2 | Answers after the last change and before the auditor: `reflection.md:11` | Sealed 43 and 69 minutes early (rounds.md:15; S[865]) |
| 3 | Wait for the word; agents as the plan names them: `SKILL.md:95`, `AGENTS.md` "Fan-outs" | 13 of 25 launches named after the start ([715]) |
| 4 | Save each user message as it comes: `SKILL.md:83` | The file ended before an approval (rounds.md:15 finding 1); four messages not saved (S[321]); queued ones lost (S[487]) |
| 5 | What earns a line: `writing.md:7-10` | Most lines entered on a paper objection ([728]); nine judgement lines added in round 9 (S[865]) |
| 6 | The fresh reader names lines and returns no rule: `writing.md:43-46`; it reads once (the owner's decision, `rnd-dense/messages.md:72`; the page itself does not say "once") | Three reads and four rewrites in rounds 10-12 |
| 7 | Dispositions read by a fresh reader: `SKILL.md:113-117` | Round 9's 20 answers first read by none (rounds.md:16); 22 relabelled on the coordinator's call |
| 8 | The session's judgement overrides no mark: `SKILL.md:63` | The coordinator settled the critic's questions itself (rounds.md:15 finding 2, :16) |
| 9 | A confirmer on marks: `research.md:125` | Rounds 1 and 2 had none (rounds.md:9) |
| 10 | Do not call a baseline instruction-free: `research.md:63-64` | "Host alone" ([769]) |
| 11 | Stronger model for weightier reads: `SKILL.md:49-52` | Case choice and blind marks ran light (audit) |
| 12 | Privacy reader before a file enters the repository: `SKILL.md:84-85` | One file committed unread (S[321]); a record called public while it held chat paraphrases ([715] item 3) |
| 13 | Read the repository's instructions first: `SKILL.md:81` | Read late; trailers committed |
| 14 | Report what was promised and left open: `SKILL.md:128` | 22 promised objections never reached the owner ([555]) |
| 15 | No stopping point or reading chosen after the results: `research.md:144-145` | Tested text and shipped text differed; "done" claimed before the check (audit) |

---

## 6. The owner's requirements and preferences the skill or `AGENTS.md` does not state, or states differently (20)

| # | Requirement | Evidence | The texts |
|---|---|---|---|
| 1 | Text is not frozen in order to ship; quality decides. Rounds are bounded only when the owner gives a number | [918] | not stated; no round count in `SKILL.md:83-96` |
| 2 | Fewer decisions on the owner: what reaches them is a recommendation already tested by a critic | [889]; [918] | `AGENTS.md` last principle states it; the skill says "put it to the user" (`SKILL.md:63,116`) and has no critic for it. Which decisions may proceed without waiting is unstated |
| 3 | No blind agreement: the agent gives its own argument, then the owner decides | [637], [640] | not stated |
| 4 | The lead agent coordinates and does not write the text | [40], S[604], [634] | not stated |
| 5 | Model by weight, both ways: the bulk on the cheap model, the strongest for critical reads and for writing what will be judged | [59], [517], [733]; `rnd-dense/messages.md:14` | `SKILL.md:49-52` for readers; the writer's model unstated |
| 6 | Spend: rational, with a rough sense of effort and time; no price or token cap; large fan-outs agreed first; sample no larger than what can change the decision; one run without the skill is already a baseline | [517], [683], [772] | `SKILL.md:93` states the estimate; sample size and the single baseline are not in `research.md` |
| 7 | A plan agreed up front names the rounds, the moment of the architecture critic, and intermediate figures | [161], [167] | not stated |
| 8 | An idea or question the owner raises is carried to an outcome and closed explicitly | S[321], [528], [653] | The auditor's first two tables catch it after the fact (`reflection.md:39-41`); no duty during the run |
| 9 | Reflection is for insight and a change of course, not only for audit; the session proposes it unasked; the critic of direction is called more often | [170], [707], [912] | Lenses are an offer under narrow conditions (`reflection.md:65-77`) |
| 10 | What makes a critic or verifier effective is written in the skill, not left in the coordinator's briefs | [197], [528], [796] | Briefs exist for four agents; architecture and quality critics are absent |
| 11 | Additions are allowed in the moment if the text is then judged and made dense; quality and structure, not a size check | [799] | `writing.md:16-27,51-54` state density; no pass that densifies after adding |
| 12 | The style of a skill's text is formed deliberately from what the terse and review skills learnt; work with wording is to become more deterministic | [716], [918]; `messages.md:43` | not stated |
| 13 | One worse trial does not make a skill worse; the hard part is quality texts (the coordinator first read it as tests, which the owner never confirmed) | [840] | `research.md:143` covers a small pilot; reporting to the owner in that spirit is unstated |
| 14 | Research is recorded as it goes | [747], [758] | stated: `AGENTS.md` "Record as you go" |
| 15 | Decisions are kept as ADRs | [918] | not stated; no place for them |
| 16 | The owner's words may enter the record as an approved paraphrase | [833]; `messages.md:41` | `AGENTS.md` says private by default; the paraphrase path unstated |
| 17 | Chat in the owner's language and in plain terms | [374]; correction 42 | `SKILL.md:78` language; plain terms unstated |
| 18 | The owner stays in one long session; the agent manages limits and continuation itself | [193] | not stated |
| 19 | The way the coordinator works should match what the skill says (self-recursion); experience gained together goes into the skill | [165], [193], [918] | not stated |
| 20 | Automatic selection of the skill is not critical; the skill serves one user and is a superset of the vendor's | [383], [683] | not stated (no selection check remains) |

---

## The ten most worth putting on paper

1. **A stop for non-converging rounds.** When most of a round's findings fall on lines the previous pass wrote, twice
   running, or edit-reader-edit repeats a third time: stop editing, call the critic of direction on the whole record,
   then test the text in sessions. Where: **rnd** (`reflection.md` lens conditions, `writing.md` fresh reader). Why:
   the costliest pattern of the week, four occurrences (section 3), twice broken only from outside; the owner asked
   for it ([912]); the present condition (`reflection.md:76-77`) would not have fired.
2. **How a decision reaches the owner.** Analysis, own position written down, an outside critic, then one
   recommendation; decisions that can be undone proceed on it, only the owner's values and irreversible steps wait;
   a round budget applies only when the owner gives one. Where: **AGENTS.md** (the principle is half there) and
   **rnd** step 2; the reversible/irreversible line as an **ADR**. Why: 37 of 67 taken as recommended, the last 7 all
   of them; waiting cost ~2 h on 11-28 alone; owner [889], [918].
3. **A reader's finding is a hypothesis, not a line; skipped behaviour is not cured by text.** What sessions follow is
   the gate and plan-then-wait; trials mark outcome against the host, not step compliance. Where: **ADR** (why the
   dense rewrite, the ratchet evidence), with `writing.md:7-10` already carrying the rule. Why: three versions and a
   doubled body with no measured gain; a fresh session reading `writing.md` gets the rule without the reason and will
   bend it as the coordinator did.
4. **Conduct toward the user.** State your argument when their words cut against your position; a correction is not
   an order to act; "not without your word" is not "cannot"; ask in plain terms what the answer changes; report
   "done" only after the check; recount figures from the source. Where: **AGENTS.md** (it is not skill-specific).
   Why: corrections 25-30, 42, 45; audit [715].
5. **The user's words as a kept list, checked by a fresh agent at the plan and at delivery.** Includes messages
   queued mid-turn and a re-read after compaction. Where: **rnd** step 2 and the auditor's inputs. Why: 6 of 33 items
   lived only in the chat; a rewrite dropped the part the owner valued most; trial AR1 failed for lack of the list.
6. **Reflection is a named line of every plan, and the lead's own work is a run of the skill.** With the answers
   written at the right moment. Where: **rnd** plan bullets (`SKILL.md:86-93`). Why: corrections 19, 35, 41;
   answers sealed early twice.
7. **Roles and models.** The lead coordinates; an executor writes on a model chosen by the weight of the text; an
   architecture critic reads a design before text is written; a cheaper model is adopted for a role only after a
   test. Where: **rnd** Agents table (`SKILL.md:49-61`), which has neither writer nor architecture critic. Why: three
   role reminders; the 7-of-21 downgrade result; owner [733].
8. **Trial craft the method does not hold.** The case is written by an agent that never opened the skill, and is
   spent once edits were tuned to it; the rule says what blocks, what is recorded, when to stop; one session a side
   is a signal; the limits of a scripted operator and a forced model are stated; the first session is read before
   the rest. Where: **rnd** `research.md` for the first three, **ADR** for the harness limits. Why: four
   contaminations; owner [769], [840].
9. **Sample and spend by the decision.** The smallest sample that could change the decision; a single run without
   the skill is a baseline; a number copied from a page is not a reason. Where: **rnd** `research.md` "Choose the
   controls" / "Record before the measured runs". Why: corrections 16, 34; the skill's own "20" misled its author.
10. **Working a long cloud session.** Continuation scheduled at the limit's reset, a commit before each fan-out, one
    background task per session, no fresh session while evidence lives in the container, after compaction the plan
    file first. Where: **the coordinator's practice**, or the host adapter's page; not rnd (host-specific under
    "Portable workflows"). Why: ~16 h idle and 5 lost sessions; none of it transfers to another host.

Also for ADRs, as decisions already taken with their reasons scattered through chat: the cost clause waived; an
approved plan naming agents is the word; where a run's record lives and when a run is a research run; the research
method moved into the skill; the rules file renamed; reflection restored after the rewrite (17 of 20 parts).
