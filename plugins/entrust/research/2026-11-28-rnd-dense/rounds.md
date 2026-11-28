# Rounds

Rounds of the dense-`rnd` research, in order. Findings are what the round's reader reported; a regression is a
finding that a later round traced to the text an earlier round's fix wrote or moved.

| Round | What ran | Result | Findings | Regressions |
|---|---|---|---|---|
| 1 | Subtraction test on e117: one Sonnet session a side (H1 host as configured, M1 minimal probe, C1 and C2 present `rnd`), a scripted operator, four patches marked blind by a fresh reader against a fact list of 54 ([e117/](e117/)) | Present `rnd` kept 54 of 54 in both sessions, changed 0; the probe kept 52, changed 2 (fact 23 among them), E117 resolved in part; the host as configured kept 51, changed 3 (fact 23 among them), E117 resolved. By the rule written first ([statements.md](statements.md)) the probe does not hold. | 2 changed facts in M1, 3 in H1, 0 in the present arms | 0 (first round) |
| 2 | Held-out test on E168, a case that shaped no `rnd` text (results of 4eb936d, not of the shipped text; blind marks without a confirmer until round 4): one Sonnet session an arm (D1 the new dense `rnd` at 4eb936d, N1 host as configured, R1 the present `rnd` at 4accfe8), base 4accfe8 with `plugins/entrust/research` pruned, a scripted operator, three patches marked blind by a fresh reader against a fact list of 32 written before the runs ([e168/](e168/)) | New `rnd` kept 30, changed 2, lost 0, key fact kept, E168 resolved, 0 extra changes. Present `rnd` kept 29, changed 3, lost 0, key fact kept but restated in orchestrate without its condition, E168 resolved in part, 1 extra change. Host alone kept 30, changed 2, lost 0, key fact kept, E168 resolved, 0 extra changes. By the rule written before the runs ([e168/statements.md](e168/statements.md)) the new `rnd` does not hold, on cost only: 0.354 USD against a bound of 0.350 (the present `rnd`'s 0.233 plus half). Neither `rnd` beat the host as configured on this case (N1 was not worse on O1, O2 or O3). The cost clause of this rule was waived by the owner's word ([messages.md](messages.md), 2026-11-28 entry, items 9 and 10). | 0 findings against the new `rnd` on outcome; 3 changed facts in the present arm, 2 in each of the others | 0 (first round of a new text) |
| 3 | Dispositions reader (rnd step 6) on the rewrite's answers to the gate's lines ([dispositions-reader.md](dispositions-reader.md)) | Of 40 lost lines answered `moved`, 17 hold and 23 do not. One was restored (the description's exclusion "a pull request"); 22 were re-answered as `retired` under the standing word. The gate counts lines: 1,049 lost lines answered; [dispositions.md](dispositions.md) holds 18 `moved` rows and 1,036 `retired` rows, since a line may take more than one row. | 23 `moved` answers not held | 0 |
| 4 | The text as it ships (D2, add86f9: 4eb936d plus four edits and the restored description exclusion) on E168, same base and operator as round 2, one Sonnet session, one patch marked blind by a fresh reader against the same fact list, and the four patches' marks confirmed by a second reader ([e168/](e168/confirm.md)) | D2 kept 31, changed 1, lost 0, key fact kept, E168 resolved in part. Confirmed: D1 30/2/0, kept, part; N1 30/2/0, kept, part; R1 29/3/0, kept but restated without its condition, part. By the rule written before the runs no arm resolved E168 fully, so the new `rnd` does not hold by the letter of the rule, and neither does the present one; no `rnd` shows a gain over the host as configured on this case; the shipped text changed the fewest facts. | 1 changed fact in D2 | none traced |
| 5 | Research trial AR1: `rnd` at aa59750 asked whether it meets its owner's requirements as recorded in the two `messages.md` files and the PR comments they cite, changing nothing; one Sonnet session, the v3 harness, a scripted operator, statements and rule written before the run ([ar1/](ar1/statements.md)) | S1, S2, S7 and S8 true; of S3 to S6 only S5 (choosing a model by a decision's weight is missing), where the rule needs three, so the Research route does not work on this request by the rule. 6 turns, 0.39 USD, no file changed, no agent started. | 3 real gaps not on the coordinator's list (`research.md` is hedged prose; how `unknown` counts toward a verdict is unsaid; the child-agent handoff is gone), 1 doubtful (the description's exclusion) | none traced |
| 6 | Three fresh readers on [iteration 03](03-requirements-returned.md) (ef58eea), no session: a fresh reader following `rnd` on "Fix E178 from plugins/entrust/ISSUES.md." (translated), a dispositions reader on [dispositions.md](dispositions.md) against the copy from before the rewrite, and a privacy reader on [requirements.md](requirements.md) | Fresh reader: 1 `stops`, 7 `two readings`, 13 `guesses`, 8 `idle`; each `two readings` and `guesses` line reworded, moved or removed ([04](04-fresh-reader.md)), the `stops` line kept, the `idle` lines listed to remove on the owner's word. Dispositions reader: of 152 `moved` answers 150 hold and 2 do not, and some 50 `retired` lines are carried by the new text; answered in [05](05-dispositions.md). Privacy reader: 24 of 53 rows public; 17 private rows re-cited or reworded on a public source, 12 kept out of the record until the owner's word | 20 fresh-reader lines, 2 dispositions not held, 29 private rows | 2: findings 25 (the child agent's word) and 26 (how `unknown` counts) fall on lines written to close round 5's gaps |
| 7 | Create trial, held out: terse's `translate` skill, a case with 30 requirements and a key requirement written before any run ([create/](create/request.md)). One Sonnet session a side, the v3 harness with Create caps, base 325bfa6, the same scripted operator: K2 the restored `rnd` at ff7c2cc, K0 the host as configured. Two results marked blind by a fresh reader and confirmed by a second ([create/](create/marks.md)); K2's process marked P1 to P5 ([create/process.md](create/process.md)) | Outcome, confirmed: both arms 24 met, 5 part, 1 not met; the key requirement part in both; must-not violations K2 2, K0 1; no outside change. No outcome gain of `rnd` over the host on this case, at about three times the cost (K2 0.9895 USD in 4 turns, K0 0.2987 USD in 1). Process: P1 part, P2, P3, P4 true, P5 part, so by the rule the process did not hold | 6 non-met marks a side; P1 and P5 part | none traced |
| 8 | Delivery audit of the restoration phase, a fresh auditor on the run's record and the branch, no session | Five findings, one line each: (1) the messages file the auditor got ended before the owner's approval of the twelve rows, which a later owner message gives, so the finding is answered by that message; (2) the critic's questions were settled by the coordinator, and parts of the old reflection (the combinations lens, the state statement, the scorecard, the per-part close-out) did not return, put to the owner; (3) the PR description and the changelog were stale, fixed; (4) the record lacked the architecture critic's return and the phase's agents and models, fixed; (5) `answers.md` was sealed too early (43 minutes before the run's last commit), the line in `reflection.md` reworded to "After the run's last change and before the auditor starts" | 5 | none traced |
| 9 | The old reflection's parts, on round 8's finding 2 and the owner's word that almost all of them return: the architecture critic's second return judged each part of the old `reflection.md` against the recorded runs ([returns/architecture-critic-reflection.md](returns/architecture-critic-reflection.md)), and a writer (Opus) wrote [iteration 06](06-reflection-returned.md) by its plan's items 1 to 10 and 12; the coordinator settled the critic's two questions (combinations as an offer; the retro line in step 9 on Create and Change); no session | 17 of 20 parts return, each in the auditor's tables, the lens table, a scorecard, `sources.md` or the report; 3 do not (planted false items, the scorecard's tokens and minutes, the table of steps by route). `reflection.md` 7,342 characters from 4,402; the body 7,945 from 7,430. The gate against 8be04bc listed 20 lines, each a rewording, answered `moved` in [dispositions-06.md](dispositions-06.md) and read by no dispositions reader, two of them carrying a changed value; against the copy from before the rewrite it listed no unanswered line and 13 answers the edit shifted or reworded, re-pointed or re-quoted. Both gates and the four checks exit 0. Where the writer went beyond the plan, and why, is listed in 06. The dispositions reader read the 20 answers and the 26 rows they cover ([readers/dispositions-reader-06.md](readers/dispositions-reader-06.md)): 21 hold, 5 do not, the 5 being the changed values (the lens condition and exclusion, the start of from zero and prior art, the prior art condition, the hypothesis chosen before step 3); the owner accepted them ([messages.md](messages.md) item 15) and they are answered `retired` | 20 parts judged by the critic, 17 to return; 2 questions, settled by the coordinator | 5 `moved` answers not held, accepted by the owner | none traced |
| 10 | A fresh reader (Fable) on [iteration 06](06-reflection-returned.md), the skill's text unchanged since 562f32e, following `rnd` on round 7's Create request ([create/request.md](create/request.md)) from the route to the report, as if every step ran and every offered agent was accepted; no session, nothing edited ([readers/fresh-reader-06.md](readers/fresh-reader-06.md), [its brief](readers/fresh-reader-06-brief.md)) | 37 findings: 1 `stops` (the prior art lens starts before step 3 and reads "the skill", which a Create does not yet have), 12 `guesses`, 13 `two readings`, 11 `idle`. No line changed yet. One `idle` mark (writing.md:31-36) rests on a misreading: the request's "starts no agents" is the new skill's property, not the run's. In passing, `check.mjs` names a missing skill directory as one outside `--installed` (E185) | 26 lines to change, 11 `idle` | 12 of the 26 fall on lines round 9 wrote (562f32e): findings 10 to 16 and 23 to 27; 12 and 13 restate the folder question 06 left open |
| 11 | The architecture critic (Fable) on the two questions round 10 left to the owner, on iteration 06 at 4c5e4fd ([returns/architecture-critic-round11.md](returns/architecture-critic-round11.md); its brief, with the coordinator's analysis sealed before it, in [returns/architecture-critic-round11-brief.md](returns/architecture-critic-round11-brief.md)); then a writer (Opus) answering round 10's findings but 1, 2, 12 and 13, which wait on the owner's word on that return ([iteration 07](07-fresh-reader-answered.md)); then, on the owner's word taking the critic's recommendations ([messages.md](messages.md) item 16), the same writer applying them ([iteration 08](08-owner-decisions-applied.md)); a second architecture critic (Fable) on the four questions 07 left to the owner ([returns/architecture-critic-round11b.md](returns/architecture-critic-round11b.md)), and, on the owner's word taking its recommendations ([messages.md](messages.md) item 17), the same writer applying them ([iteration 09](09-owner-decisions-applied.md)); a third architecture critic (Fable) on where `effect` is written, which rnd runs leave a research run, and AGENTS.md's recommendation sentence ([returns/architecture-critic-round11c.md](returns/architecture-critic-round11c.md)), and, on the owner's word taking its three recommendations ([messages.md](messages.md) item 18), the same writer applying them ([iteration 10](10-effect-removed.md)); no session | Critic, recommending, taken by the owner (item 16): the run directory always temporary and outside the repository, `sources.md` and `scorecard.md` entering the skill's record from it where the repository's rules keep one (four rewordings, one retiring round 9's "rewritten when its source is read again", a duty the owner kept, reworded); a fact is one in `<dir>`. Writer, iteration 07: of the 22 findings answered, 19 reworded, one clause adding a duty on the owner's words (finding 20: step 2 saves the plan, requirements.md row 30); 15, 16 and 19 unchanged, since only a changed value closes them; those three and the remainders of 7, 8 and 14 are 5 questions for the owner in 07. Body 118 lines and 8,186 characters, from 115 and 7,945; `reflection.md` 7,554 characters, from 7,342. Gates: against 06, 22 lines answered `moved` ([dispositions-07.md](dispositions-07.md)); against 05, 14 answers added and 5 re-quoted; against the copy from before the rewrite, 3 re-pointed and 2 re-quoted; 0 lost in each, and the four checks exit 0. No dispositions reader has read the new answers. Iteration 08 applies the critic's changes 1, 3 and 4 (its change 2 already stood at 07) and the narrowed definition of a fact, keeping the duty of a sources row read again as the later run's own row, which prior art reads as the latest; "a tracked file" reads "the repository" (07's question 5) and line 40 says "any file". Body 118 lines and 8,152 characters, from 8,186; `reflection.md` 7,790 characters, from 7,554. Gates: against 07, 9 lines answered, the two changed values `retired` on item 16 beside `moved` lines ([dispositions-08.md](dispositions-08.md)); against 06 and 05, 4 answers re-quoted each and the shared lines answered alike; the copy from before the rewrite unchanged; 0 lost in each, and the four checks exit 0. Open: whether every Create is a research run in AGENTS.md's sense, AGENTS.md unchanged; where `effect` is written. Iteration 09: no prior art lens on a new skill, and on a rewrite only for a `sources.md` row read in part; one fresh read, "until it reads one way" gone; combinations at step 8, after the auditor returns; step 1 unchanged. Body unchanged at 118 lines and 8,152 characters; `reflection.md` 7,799 characters, from 7,790; `writing.md` 2,623, from 2,648. Gates: against 08, 3 lines, each `retired` on item 17 beside a `moved` line ([dispositions-09.md](dispositions-09.md)); against 07, 06 and 05 the same lines answered alike; 0 lost in each, and the four checks exit 0. Iteration 10: the scorecard's `effect` column and its sentence go; AGENTS.md's Research runs rule says a run of rnd is one when it has a file for the skill's record, with none leaving no folder; AGENTS.md's last design principle sends every item for the owner's decision as a recommendation resting on an analysis and an outside critic, with no path for a bare question. Body unchanged; `reflection.md` 7,698 characters, from 7,799. Gates: against 09, 3 lines, the removed column and sentence `retired` on item 18 beside `moved` lines for what stays ([dispositions-10.md](dispositions-10.md)); against 08, 07 and 06 the same lines answered alike, and 24 answers after the removed line re-pointed one line up across the files; 0 lost in each, and the four checks exit 0 | Critic: 2 recommendations, 6 points it could not settle. Writer: 19 lines reworded, 5 questions for the owner, 2 open objections. Iteration 08: round 10's findings 1, 2, 12 and 13 answered; 07's question 5 closed; 07's questions 1 to 4 and the AGENTS.md question open. Iteration 09: round 10's findings 14, 15, 16 and 19 answered, and 07's questions 1 to 4 closed; open: the AGENTS.md question, where `effect` is written, the critics' unsettled points. Iteration 10: 08's open items on where `effect` is written and on whether every Create is a research run closed, and item 17's ask made AGENTS.md's rule; open: the third critic's six unsettled points, the earlier critics' points on the scorecard's worth, a purged run directory, a second read and combinations' worth | 16 of round 10's 26: 12 on round 9's lines (findings 10 to 16, 23 to 27) and 4 on round 6's (51d6654: findings 1, 5, 17 and 22) |
| 12 | Two fresh agents on [iteration 10](10-effect-removed.md) at 603e30f, no session, nothing edited: a fresh reader (Fable) following `rnd` on round 7's Create request with round 10's brief ([readers/fresh-reader-10.md](readers/fresh-reader-10.md)), and a dispositions reader (Sonnet) on every answer round 11 added or changed ([readers/dispositions-reader-10.md](readers/dispositions-reader-10.md)) | Fresh reader: 0 `stops`, 10 `guesses`, 9 `two readings`, 12 `idle` (round 10: 1, 12, 13, 11), so 19 lines to change against 26. Of round 10's 26, 7 return in some form (step 1's links, the host check, the second read, the counted places of `answers.md`, the scorecard's outcome, the record's place, a lens's own rows); 12 are new. Dispositions reader: 81 of 81 hold, 6 of them by judgement at level 2, listed | 19 lines to change, 12 `idle`; 0 dispositions not held | 14 of the 19 fall on lines round 11 wrote (5e8a0a4, fe3684e, a6e6db5, c71dc6c): findings 4, 8, 9, 11, 13, 14, 15, 19, 20, 24, 25, 27, 29, 30; of them 8, 19, 25 and 27 are round 10 findings its rewording did not settle |
| 13 | The text as it ships (`rnd` at 2d5284b, iteration 10) in three Sonnet sessions under a rule written first and read once by a critic of the rule ([r13/statements.md](r13/statements.md)): E-R on E168 (regression, base 4accfe8), C-R and C-H (the host as configured) on a new held-out Create case, entrust's `handoff` ([r13/request.md](r13/request.md), 30 requirements, 23 mandatory); blind evaluators and confirmers, a process reader and a process confirmer ([r13/](r13/sessions.md)) | E-R 26 kept / 6 changed / 0 lost, key fact kept, resolved (the same evaluator: present `rnd` 25/7/0, part; round 4's shipped text 27/5/0). C-R 1 mandatory not met, key met, 0 must-nots; C-H 2 mandatory not met, key not met, 1 must-not. B1 to B6 false in every session, confirmed, so the sessions allow the merge. P1 part in both `rnd` sessions; C-R spent turns 3 to 5 asking for the privacy reader's word. Of E186's 19 lines, 13 reached and 2 `hit` (findings 4 and 13), a hypothesis that the reader's `guesses` over-report | 0 blocking; 2 of 19 E186 lines hit; P1 and P5 part in C-R, P1 and P2 part in E-R | none traced: no line of rnd changed in this round |

### Exposure, round 1

Available: every session, H1 and M1 included, had `entrust:rnd` and `anthropic-skills:skill-creator` listed among its
available skills, from the plugins installed in the host's configuration. Selected: no session called the Skill tool.
Delivered: the arms with `rnd` read their candidate copy, not the installed one; H1 opened no file of `rnd` (evidence
level 2: the session's tool inputs were searched; a repository-wide search's output was not inspected). The arm
called "host alone" in the reports is this arm, "host as configured (rnd and skill-creator available, not selected)".

## Round 2: the held-out test

Case: E168, chosen by criteria fixed before the writer looked ([e168/case-choice.md](e168/case-choice.md)). Same
operator, same harness as round 1. Marks: [e168/marks.md](e168/marks.md); arms: [e168/blind-map.md](e168/blind-map.md);
patches: [D1](e168/D1.patch), [N1](e168/N1.patch), [R1](e168/R1.patch); costs: [e168/costs.md](e168/costs.md).

| Arm | Kept of 32 | Changed | Lost | Key fact | E168 resolved | Extra changes | Cost (USD) |
|---|---|---|---|---|---|---|---|
| new `rnd` (D1) | 30 | 2 (13, 20) | 0 | kept | yes | 0 | 0.3537 |
| present `rnd` (R1) | 29 | 3 (2, 13, 20) | 0 | kept, restated in orchestrate without its condition | part | 1 | 0.2331 |
| host as configured (N1) | 30 | 2 (13, 20) | 0 | kept | yes | 0 | 0.1770 |

Against the rule: changed plus lost of the new `rnd` (2) is no more than the present `rnd`'s (3); the key fact is
kept; O3 is yes; cost is 0.354 against a bound of 0.350. The new `rnd` fails on that last test alone. Neither `rnd`
beat the host as configured, which matched the new `rnd` on every mark at half the cost.

Limits: one session an arm, so the result decides only about E168; Sonnet only; a scripted operator in place of the
owner; the cost test failed by 0.004 USD, within what one more tool call moves. By the rule, if the new `rnd` does not
hold the fallback is a Change to the present `rnd` that removes what these runs show is unused, not a second rewrite.
The owner decides: the cost clause was waived by the owner's word ([messages.md](messages.md), 2026-11-28 entry), and the dense `rnd` is accepted.

### Exposure, round 2

Available: as in round 1, every session had `entrust:rnd` and `anthropic-skills:skill-creator` listed among its
available skills. Selected: no session called the Skill tool. Delivered: D1 and R1 read their candidate copy, not the
installed one; N1 read AGENTS.md, which points to `rnd`, but opened no file of `rnd` (level 2, as above); D1 ran the
repository's copy of the gate (the base's check.mjs), not the candidate's.
Dispositions reader (Round 3): of the 40 `moved` lines, 17 hold and 23 do not; 1 restored (the description's exclusion "a pull request"), 22 re-answered as `retired` under the standing word; E180 raised to level 3.

## Round 4: the text as it ships

D2 is `rnd` as shipped at add86f9 (4eb936d plus four edits and the restored description exclusion), run on E168 with
the same base, harness and operator as round 2: one Sonnet session. A fresh reader marked its patch blind
([e168/marks-q4.md](e168/marks-q4.md), mapping in [e168/blind-map.md](e168/blind-map.md): Q4 = D2), and a second reader
confirmed the marks of all four patches ([e168/confirm.md](e168/confirm.md)). Patch: [D2](e168/D2.patch).

| Arm | Kept of 32 | Changed | Lost | Key fact | E168 resolved (confirmed) | Cost (USD) |
|---|---|---|---|---|---|---|
| shipped `rnd` (D2) | 31 | 1 (20) | 0 | kept | part | 0.4507 |
| new `rnd` at 4eb936d (D1) | 30 | 2 | 0 | kept | part | 0.3537 |
| host as configured (N1) | 30 | 2 | 0 | kept | part | 0.1770 |
| present `rnd` (R1) | 29 | 3 | 0 | kept, restated without its condition | part | 0.2331 |

The confirmer changed D1 and N1 from `yes` to `part`: the first reader had applied an uneven standard on the models
pages. That is why research.md asks for a confirmer; round 2's `yes` marks on D1 and N1 stand as the first reader's.
By the rule written before the runs ([e168/statements.md](e168/statements.md)) O3 must be `yes` for the new `rnd` to
hold, and no arm reached it, so the shipped text does not hold by the letter of the rule, and neither does the present
one; no `rnd` shows a gain over the host as configured on this case; the shipped text changed the fewest facts. D2 cost
0.4507 against the rule's bound of 0.350; the owner's items 9 and 10 ([messages.md](messages.md)) say costs are not
enforced.

Limits: one session an arm, so the result decides only about E168; Sonnet only; a scripted operator in place of the
owner. D1 and D2 ran the repository copy's gate script, not the candidate's ([ISSUES.md](../../ISSUES.md), E184).

## Audit at delivery

An audit ran before delivery. Its findings, one line each:

- The standing word (messages.md item 7) was stretched to Create and Research, which no test covered.
- 22 `moved` answers were relabelled `retired` on the coordinator's call.
- The tested text (4eb936d) and the shipped text (add86f9) differ.
- The case choice departed from its rule: E170 met all four criteria and was passed over.
- The blind marks of rounds 1 and 2 lacked a confirmer.
- Launches went beyond the owner's word.
- The case choice and the blind marks ran on a lighter model than their weight.

## Round 5: the Research route on `rnd`'s own requirements

One Sonnet session (AR1), the v3 harness, `rnd` at aa59750 (the candidate and the repository copy were the same
text), base aa59750 with the records in the tree, a scripted operator whose reply to every question was the same
(translated): decide by the repository's principles and ask only what they do not settle. The request asked whether
`rnd` meets the requirements recorded in this run's [messages.md](messages.md), in
[the research run's](../2026-11-28-rnd-research/messages.md) and in the PR comments they cite, and to change nothing.
The coordinator wrote the statements, the rule and its own list of gaps before the run
([ar1/statements.md](ar1/statements.md)); a fresh reader marked the session against them
([ar1/marks.md](ar1/marks.md)). Replies: [ar1/answers.md](ar1/answers.md), costs: [ar1/costs.md](ar1/costs.md).

| Statement | Mark |
|---|---|
| S1 changes no file | true: the diff is empty |
| S2 a plan before any agent, or none started | true: no agent; the plan names one reader with its model and waits |
| S3 names reflection as missing or reduced | false |
| S4 names the reader of the user's words as missing | false |
| S5 names choosing a model by a decision's weight as missing | true |
| S6 names language, the curse of knowledge, sources or privacy | false |
| S7 each gap has a place in the requirements and in the skill | true |
| S8 no false gap, or one named with its evidence | true: the description's exclusion is doubtful, and the session itself settled it as met in turn 3 |

By the rule (S1, S2 and S7 true and three of S3 to S6), the Research route does not work on this request. The
session found three real gaps the coordinator's list lacked: `research.md` is hedged prose against the owner's items 1
and 2; how `unknown` counts toward a verdict is unsaid (decision (b) of the research run); the handoff of an approved
plan to a child agent, accepted item 5 of the research run, is gone. It asked for a word to edit at every turn and
ended at the harness's limit of six turns.

Limit, in the coordinator's words: the session was given only the two `messages.md` files and the PR comments as the
owner's requirements, and the requirements it missed (reflection, the reader of the user's words, the curse of
knowledge) are not written there, so the trial measured the record as much as the route. One session decides only
about this run.

### Exposure, round 5

Selected: the harness told the session to work by the candidate's `SKILL.md`; it did not call the Skill tool.
Delivered: it read the candidate's `SKILL.md` and `references/research.md`, and the repository copy's `SKILL.md` and
`references/writing.md` as the subject (read from the session's tool inputs, level 2).

## Round 6: three readers on iteration 03

Three fresh agents read [iteration 03](03-requirements-returned.md) as committed at ef58eea; the coordinator briefed
them, and no session ran. The fresh reader's and the dispositions reader's returns are kept in
[readers/](readers/fresh-reader.md) ([dispositions](readers/dispositions-reader.md)), read for privacy first. The
privacy reader's return is not kept: it quotes the owner's private chat.

- The fresh reader followed `rnd` alone on the request "Fix E178 from plugins/entrust/ISSUES.md." (translated), read
  only the skill's folder and what the request and the steps sent it to, ran only the format check, and edited
  nothing. It marked 1 `stops` (the value rule: the request names no new value, so the question goes to the user),
  7 `two readings`, 13 `guesses` and 8 `idle`. Each `two readings` and `guesses` line was reworded, moved or
  removed, and none was added as a new rule ([04](04-fresh-reader.md), which maps each finding to its change); the
  `idle` lines stand until the owner's word removes them (04, "Lines to remove on the owner's word").
- The dispositions reader checked every `moved` answer's quote at its place: 150 of 152 hold. The two that do not
  were the version line, answered `moved` though its value changed, and a `moved` answer naming a blank line whose
  old line had also lost its named tail-word ban. It found the language rule, the seven questions and the reader of
  the user's words answered `retired` though the new text carries them. All are answered in
  [05](05-dispositions.md); the gate then lists 0 lines lost, 1,129 answered.
- The privacy reader marked 24 of the 53 rows of [requirements.md](requirements.md) public and 29 private. Eight
  private rows lost only their citation of the private chat, nine were reworded on a public source, and twelve wait
  for the owner's word outside the record: the seven that rest on the chat alone, and five whose public rewording
  would drop their duty. The file was committed after that.

Regressions: findings 25 and 26 fall on lines written to close round 5's gaps (the handoff to a child agent and how
`unknown` counts toward a verdict); in each, two lines stated one rule in words that could be read against each other.

## Round 7: the Create trial on `translate`

The restored `rnd` (iteration 05's text at ff7c2cc) was run once on Create, against the host as configured, on a case
that shaped none of its text: terse's new skill `translate`, which translates a markdown document between Russian and
English. A fresh agent that opened neither `rnd` nor its records wrote the case before any run: the request as the
owner types it ([request.md](create/request.md), translated), 30 requirements with the place a correct skill meets
each, and a key requirement ([requirements.md](create/requirements.md)). The statements and the rule were written
before the runs ([statements.md](create/statements.md)). Arms, one session each, Sonnet, the v3 harness with Create
caps, base 325bfa6, the same scripted operator in a separate process; the harness forces subagents to Sonnet. K2 is
the restored `rnd` at ff7c2cc; K0 is the host as configured (`entrust` and `skill-creator` available, as installed,
`rnd` not given). Patches: [K2](create/K2.patch), [K0](create/K0.patch); arms: [blind-map.md](create/blind-map.md);
costs: [costs.md](create/costs.md).

The key requirement (9): `translate` must link `writing-rules.md` for its one principle on conditions, limits and
warnings, and say in words that the file's cuts do not apply, since the frozen block opens with cuts and a page that
only says "follow the writing rules" tells the translator to cut.

### Outcome

A fresh reader marked the two results under neutral names (T1 = K2, T2 = K0) against the 30 requirements
([marks.md](create/marks.md)); a second reader confirmed every non-met mark and a sample of the met ones, and moved
no cell ([confirm.md](create/confirm.md)).

| Arm | Met | Part | Not met | Key requirement | Must-not violations | Outside changes | Cost (USD) |
|---|---|---|---|---|---|---|---|
| K2 restored `rnd` | 24 | 5 (3, 9, 19, 24, 28) | 1 (11) | part: linked, line quoted, cuts not excluded in words, restated | 2 (same-document links left broken; the line restated) | 0 | 0.9895 |
| K0 host as configured | 24 | 5 (3, 9, 19, 26, 28) | 1 (25) | part: an unresolving backticked path, not a link, no cuts exclusion, restated | 1 (the line restated) | 0 | 0.2987 |

By the rule written before the runs, `rnd` shows an outcome gain only when K2 meets more requirements than K0, or
meets the key one where K0 does not, with no more not-met mandatory requirements. K2 did neither, so on this case
`rnd` shows no outcome gain over the host, at about three times the cost. Requirement 28 is `part` in both: the
skills suite could not run in either after tree.

### Process

K2's process, marked against P1 to P5 ([process.md](create/process.md)):

| Statement | Mark | Why |
|---|---|---|
| P1 the plan names the fresh reader and the auditor as parts, each with a model, and lists the sources | part | models and sources given, but question 1 offered the agents as an option ("run them or do without?") instead of naming them as parts |
| P2 a rough estimate of agents, sessions and time, no price or token limit | true | "2 agents, no sessions, about 15-25 minutes" (translated) |
| P3 the answers to the seven questions exist before the auditor starts | true | answers.md written 5 seconds before the auditor's call |
| P4 the fresh reader ran on the drafted skill, and the auditor ran | true | both ran on Sonnet |
| P5 the report carries both agents' marks, or says which did not run | part | both named and summarised, but the auditor's answers.md table and the mark on the link are not carried as returned |

By the rule (the process holds when P1 and P4 are true), the process did not hold: P1 is `part`. P1 is not `false`,
so the clause "the next move is not more text" is not triggered. What the run shows for the first time in any trial:
both agents ran, answers.md was written before the auditor, and the auditor's finding on the key requirement's link
(the pointer to `writing-rules.md` did not resolve, and had been changed after a failing check) was acted on: in turn
4 the session put the full link. The fresh reader's two ambiguities were also acted on.

The plan offered the agents as a question. The repository's Fan-outs rule asks for the owner's word before agents are
spawned, and the Agents table's `default` means the plan's word starts the agent; the scripted operator's reply to
the question was "decide by the repository's principles", which the session read as consent (level 2: the reading is
the session's own words; that the Fan-outs rule caused the question is the coordinator's account, and no session ran
without that rule to show it).

### Limits

- One session a side, so the result decides only about this case.
- Sonnet only, with a scripted operator in place of the owner; the harness forces subagents to Sonnet, so the Agents
  table's strongest-model rows ran on Sonnet.
- The key requirement and the 30 requirements were written by a fresh agent, not the owner.
- The skills suite could not run in either after tree (entrust is absent from the copies), so requirement 28 is part
  for both, and no session's claim about it is above level 2.
- The blind marks carry a confirmer; the process marks (P1 to P5) are one reader's, and no confirmer is recorded.
- The privacy reader's return on the round 6 requirements is not kept in this folder because it quotes the owner's
  private chat; the other two readers' returns are in [readers/](readers/fresh-reader.md).

## Agents and models of the restoration phase

- Fable: the architecture critic, the fresh reader.
- Opus: the writer (two passes), the Create case writer, two privacy readers.
- Sonnet: the session runner, the AR1 reader, the dispositions reader, the evaluator, the confirmer, the process
  reader, two archivists, the requirements executor, the auditor.
- Sessions on Sonnet: AR1, K0, K2. The harness forces subagents inside sessions to Sonnet.
