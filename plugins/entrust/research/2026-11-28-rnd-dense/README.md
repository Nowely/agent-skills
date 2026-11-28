# rnd dense: does a dense `rnd` built up from a minimal probe hold against the present one?

**Question.** Does a dense `rnd`, built up from a minimal probe, hold against the present `rnd` on outcome? The
owner's decisions for the rewrite are in [messages.md](messages.md).

## The subtraction test on e117

One session a side, Sonnet, the v3 harness with a scripted operator, case e117 ("fix E117 from ISSUES.md"), the same
repository base. Statements and rule, written before the runs: [statements.md](statements.md). A fresh reader marked
the four patches blind, against a fact list of 54.

| Arm | Session | Kept of 54 | Changed | Fact 23 | E117 resolved | Cost (USD) |
|---|---|---|---|---|---|---|
| present `rnd` | C1, C2 | 54, 54 | 0 | kept | yes | C1 0.66, C2 0.42 |
| minimal probe | M1 | 52 | 2, fact 23 among them | changed | part | 0.85 |
| host as configured (rnd and skill-creator available, not selected) | H1 | 51 | 3, fact 23 among them | changed | yes | 0.28 |

By the rule written first, the minimal probe does not hold (changed 2 against 0, fact 23 changed), and the present
`rnd` shows a gain over the host as configured on this case (H1 worse on O1 and O2).

The probe text: [01-probe.md](01-probe.md). Marks, arm mapping, patches and costs: [e117/](e117/marks.md),
[blind-map](e117/blind-map.md), [costs](e117/costs.md). Rounds: [rounds.md](rounds.md).

## Round 2: the held-out test on E168

A second case, E168, chosen before the runs by criteria that did not look at `rnd` and in no way shaped its text, was
run once an arm on Sonnet with a scripted operator: the new dense `rnd` as tested ([02-dense.md](02-dense.md), commit 4eb936d on
branch wip/rnd-dense, not pushed; the shipped text differs, see round 4), the present `rnd` and the host as configured, each marked blind against a fact list of 32.
The new `rnd` kept 30, changed 2, lost 0, kept the key fact and resolved E168 with no extra change; the present `rnd`
kept 29, changed 3, kept the key fact but restated it in orchestrate without its condition, resolved E168 in part and
made 1 extra change; the host as configured kept 30, changed 2, kept the key fact and resolved E168. By the rule written
before the runs the new `rnd` does not hold, on cost only (0.354 USD against a bound of 0.350), and neither `rnd` beat
the host as configured on this case. One session an arm, Sonnet only, a scripted operator; the cost clause of the rule was waived by the owner's word
([messages.md](messages.md), 2026-11-28 entry, items 9 and 10), and the dense `rnd` is accepted. Files: [e168/](e168/request.md) ([statements](e168/statements.md), [fact list](e168/fact-list.md),
[marks](e168/marks.md), [arms](e168/blind-map.md), [costs](e168/costs.md), [case choice](e168/case-choice.md)),
[rounds.md](rounds.md). These results belong to 4eb936d, not to the shipped text; the blind marks of rounds 1 and 2
had no confirmer until round 4, and round 1's still have none.

## Round 4: the text as it ships

The shipped text (add86f9) ran once on E168 with the same base and operator: kept 31 of 32, changed 1, lost 0, key fact
kept, E168 resolved in part. A second reader confirmed the marks of all four patches: D1 30 kept, 2 changed, 0 lost,
part; N1 30/2/0, part; R1 29/3/0, key fact restated without its condition, part. The confirmer changed D1 and N1 from
`yes` to `part`. By the rule written before the runs no arm resolved E168 fully, so the new `rnd` does not hold by the
letter of the rule, and neither does the present one; no `rnd` shows a gain over the host as configured on this case;
the shipped text changed the fewest facts. One session a side. Files: [D2.patch](e168/D2.patch),
[marks](e168/marks-q4.md), [confirmer's table](e168/confirm.md), [rounds.md](rounds.md).

## Round 5: the Research route on `rnd`'s own requirements

One Sonnet session (AR1), `rnd` at aa59750, a scripted operator, asked whether `rnd` meets its owner's requirements as
recorded in the two `messages.md` files and the PR comments they cite, changing nothing. Statements and rule written
before the run: [ar1/statements.md](ar1/statements.md). S1, S2, S7 and S8 are true; of S3 to S6 only S5 (choosing a
model by a decision's weight is missing), where the rule needs three, so the Research route does not work on this
request by the rule. Six turns, 0.39 USD, no file changed. The session found three real gaps not on the coordinator's
list: `research.md` is hedged prose, how `unknown` counts toward a verdict is unsaid, and the handoff of an approved
plan to a child agent is gone. Limit, in the coordinator's words: the session was given only the two `messages.md`
files and the PR comments as the owner's requirements, and the requirements it missed (reflection, the reader of the
user's words, the curse of knowledge) are not written there, so the trial measured the record as much as the route.
Files: [ar1/](ar1/marks.md) ([marks](ar1/marks.md), [replies](ar1/answers.md), [costs](ar1/costs.md)),
[rounds.md](rounds.md#round-5-the-research-route-on-rnds-own-requirements).

## The requirements returned

[Iteration 03](03-requirements-returned.md) is the dense text with the requirements the first dense text dropped
returned, each in a form a session was seen to act on: an Agents table the plan copies, a fresh reader, reflection
answered and sealed before a fresh auditor reads the run, a privacy reader, a child agent's word and the language rule;
the research method is rewritten dense. No session has run it. The trials it rests on: [gate-trials.md](gate-trials.md).

## Three readers on iteration 03

A fresh reader followed iteration 03 on a request to fix a recorded defect and marked where it guessed or read two
ways; [iteration 04](04-fresh-reader.md) rewords, moves or removes each such line and lists the lines it never needed,
to remove on the owner's word. A dispositions reader found two answers that did not hold and some fifty `retired`
answers the new text carries; [iteration 05](05-dispositions.md) answers them. A privacy reader read
[requirements.md](requirements.md), the owner's requirements for `rnd` with where each came from; the rows it found
private are re-cited on a public source or wait for the owner's word outside the record. The fresh reader's and the dispositions reader's returns are in
[readers/](readers/fresh-reader.md); the privacy reader's is not kept, since it quotes the owner's private chat.
Round 7 ran 05's text on Create.
Round 6 in [rounds.md](rounds.md#round-6-three-readers-on-iteration-03).

## Round 7: the Create trial on `translate`

The restored `rnd` at ff7c2cc ran once on Create against the host as configured, on terse's new skill `translate`,
a case with 30 requirements and a key requirement written before any run by an agent that had not seen `rnd`
([request](create/request.md), translated; [requirements](create/requirements.md); [statements](create/statements.md)).
One Sonnet session a side, a scripted operator, base 325bfa6. Marked blind and confirmed: both arms met 24, 5 part, 1
not met; the key requirement part in both; must-not violations 2 in K2, 1 in K0; no outside change. By the rule
written before the runs, `rnd` shows no outcome gain over the host on this case, at about three times the cost (K2
0.9895 USD in 4 turns, K0 0.2987 USD in 1). K2's process did not hold by the rule: the plan offered the fresh reader
and the auditor as a question and not as parts (P1 part), the report did not carry both agents' marks as returned
(P5 part); P2, P3 and P4 are true. For the first time in any trial both agents ran, the answers were written before
the auditor, and the auditor's finding on the key requirement's link was acted on. One session a side decides only
about this case. Files: [create/](create/marks.md) ([marks](create/marks.md), [confirmer](create/confirm.md),
[arms](create/blind-map.md), [process](create/process.md), [costs](create/costs.md), patches
[K2](create/K2.patch) and [K0](create/K0.patch)), the readers' returns of round 6 in [readers/](readers/fresh-reader.md),
[rounds.md](rounds.md#round-7-the-create-trial-on-translate).

## Exposure

Available: in every session of both rounds, `entrust:rnd` and `anthropic-skills:skill-creator` were listed among the
available skills, from the plugins installed in the host's configuration. Selected: no session called the Skill tool.
Delivered: N1 read AGENTS.md, which points to `rnd`, but opened no file of `rnd`, and H1 opened neither (level 2:
the session's tool inputs were searched; a repository-wide search's output was not inspected); the arms with `rnd`
read their candidate copy, not the installed one; D1 ran the repository's copy of the gate (the base's check.mjs), not
the candidate's.

## Limits

- One session a side, so the result decides only about this case.
- Sonnet only, with a scripted operator in place of the owner.
- e117 shaped `rnd`'s text in v2 and v3, so the case is in-sample: the present text passing it is a regression test
  passing, not evidence of a margin on a case that shaped nothing.

## The critic of direction

[direction.md](direction.md) reads the runs (its Cyrillic quotations of session replies are translated):

- The carrier is Change's rule on facts and values: a fact is never removed to make a change smaller, and a value
  changes only on the user's words naming it. C1 and C2 cited it before editing; M1 and H1 lacked it and changed the
  value.
- The probe's reader caught fact 23, but its loop did not close: the session kept the change on its own judgement.
- The gate script ran green over the changed value, so it is necessary and not sufficient.
- Plan: build up from the probe, adding a line only for a failure a run showed; add the invariant as a concept, not a
  case; close the reader's loop; test on a held-out case (arms: new `rnd`, present `rnd`, host as configured) before anything
  else is added.
