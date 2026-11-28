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
them, and no session ran. Their returns are not in this folder: none has had a privacy read yet.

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
