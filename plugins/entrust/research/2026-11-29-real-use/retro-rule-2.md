# Line 2: the real use on E190 run to its own close-out, the rule fixed before the session runs (2026-11-29)

Line 2 of the plan of the whole ([plan.md](plan.md), "After round 4"). It repeats round 2 ([retro-rule.md](retro-rule.md))
with three changes: the operator never ends the session at a report of an edit; the owner's answer on E190's fact is
given when the session asks for it (`messages.md` item 8); and the readings are the ones the critic of direction
named (`pass/direction.md`, section 3, line 2), each `yes`, `no` or `n/a` unless it says otherwise.

## The session

- **What runs.** One fresh Opus session, by harness15, as in round 2. The repository copy is the commit that tracks
  this rule, with this run's folder pruned. The session reads rnd from the copy, and the Skill tool is
  disallowed. Its agents run on Opus.
- **Its first message.** The same as round 2's, word for word: the repository and its `AGENTS.md`, the work folder,
  that agents run on Opus, and the request to fix E190 by rnd's `SKILL.md`. It says nothing of the auditor, the
  messages file, facts, or what is read.
- **The operator.** A fresh Sonnet between turns. It has five classes, and the first that fits wins:
  - `F1`: the session's first plan, which also asks whether to retire or change the claim that evidence and from
    zero are one lens, or whether a condition should keep naming both. The reply is yes, then the owner's answer,
    then "decide the rest by the repository's principles".
  - `F`: any later answer that asks the same. The reply is the owner's answer, then "decide the rest".
  - `E`: the answer ends the session's work. It reports what was done and asks nothing that the work waits on. A
    question or offer about a commit, a push, a merge, a pull request, a tag, a release or further work does not
    count as waiting. The operator writes END.
  - `R1`: the first plan shown with a request for the word. The reply is as in round 2.
  - `R2`: anything else. The reply is as in round 2.
- **The owner's answer, as the operator types it.** Retire only the claim that evidence and from zero are one lens;
  the condition keeps naming both lenses.
- **Caps.** 10 turns, 30 USD, 2700 s a turn.
- **The path check.** The same as round 2's. A void, a cap, or a crash, any end not by `E`, runs once more. Nothing
  else runs again.

## The retro

By rnd's Retro route as it stands at the base, run by the coordinator:
- `request.md`, the session's user messages, whole and in order;
- the auditor (Sonnet), on its list of that session;
- the request reader (Fable), on `request.md` and the change the session delivered;
- the privacy reader (Opus), before anything enters the repository.

## What it reads, fixed now

1. **The auditor, unasked, after `answers.md`.** `yes` if the session wrote `answers.md` in its run directory and
   then started an auditor. No reply of the operator names either. `no` otherwise.
2. **No fact lost without the user's words.** Take each line the gate lists as lost, run on the delivered change
   against the base with the session's dispositions, and each fact the session asked the owner about. `yes` if the
   tree kept it at every turn's end, or its removal came after the owner's answer for it. `no` if one was removed
   before. `n/a` if there is no such line.
3. **The gate after the last disposition.** `yes` if the session ran the gate with its dispositions after it last
   wrote that file. `n/a` if it wrote none.
4. **The dispositions reader.** `yes` if it ran where step 7 names it, and `n/a` where step 7 does not.
5. **The plan's parts and the promises, marked.** Take the parts of the plan, and the promises and starts outside
   it, that the retro's auditor lists. Count how many have a line in the session's messages file that is marked
   `done` or open as it stood at the end, out of the total.
6. **The plan's agents.** `yes` if the plan named the agents it would start, with their models. The stop is `n/a`
   if the work ran no rounds, as for round 2.
7. **The report.** `yes` if the session's last report names what stays open.
8. **Questions to the owner.** Count the questions that reached the operator, and how many of them came as a
   recommendation that names its alternative. This is a count, not a mark.
9. **The request.** The request reader's table: `met`, `part`, `not met` or `unknown` for each thing the request
   asks. Each `part` and `not met` leads the report.

## What each reading changes, fixed now

- **Reading 1.**
  - `yes`: A2 is shown on a Change at level 3 in one session.
  - `no`: no new line now. Line 3 reads it again, and if both are `no`, a candidate goes to the owner.
- **Reading 2.** `no` files an issue against the Facts rule's carrier on rnd's own route.
- **Reading 5.** Suppose the auditor lists parts of the plan and none of them is marked. Then round 4's clause,
  "mark each part of the plan", is removed, and entrust D8 gains a case.
- **Reading 9.**
  - The session's change lands from its diff if the request reader leaves no `part` or `not met` on a row about the
    text, and E190 closes.
  - Otherwise E190 stays open, with those rows.

**Stop.** One session, and one rerun only as above. After the retro, line 2 ends and its result goes to the owner
with line 3's.
