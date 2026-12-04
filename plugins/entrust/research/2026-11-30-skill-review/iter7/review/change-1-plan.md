# rnd Change plan, iteration 5's loop (shown to the owner 2026-12-04)

Route: Change of `plugins/entrust/plugin/skills/rnd/`; `<base>` = rnd at `9d2c878` (the reviewed revision, equal to
the branch head for rnd). The owner's answers to the review page's questions: items 36 (the reviewer's recommendation
for Q1, Q2, Q3, Q8, Q10, Q11) and 37 (Q4–Q7, Q9) of `messages.md`. They came by question dialogs, not by the page's
export, so step 6 has no export to verify.

## Edits

1. The `skill reviewer` row after the lens row, as `iter5/design/design-v3b.md` part 4 words it: `offer`, strongest,
   review of the whole skill at `<dir>` and the next revision of its last review (`previous`).
2. Q2 `link`: step 6's two sentences on an exported answer bundle and a synthetic actor, and step 7's parenthesis,
   become one link to the rule in review's `report-data.md` that checks an export against its record.
3. Q3 `return-list`: "With no user", fourth bullet: a named edit without a scope may run, but a line the gate lists
   stays and the list goes back in the return, unanswered, for the parent's word.
4. Q5: the Research row says "changes no file of the skill"; `reflection.md` "The record" names the record of the
   skill a Research run studies.
5. Q7: privacy reader `ordinary`, evaluator `strongest`.
6. Q8 `reader-checks`: step 6 says that a `retired` answers the whole line in the script and the dispositions reader
   checks the line's other duties.
7. Q10 `keep-narrow`: `check.mjs` counts a line as kept only in `<dir>` and the shared pages it links, not in sibling
   skills; its comment and `skill-check.test.mjs:326` follow.
8. Q11 `three`: `unknown` from the request reader acts as `part` and `not met` in step 8 and in the retro
   (`reflection.md` retro item 4), one rule in both.
9. `plugins/entrust/DECISIONS.md`: the owner's answers a later review could propose again: Q4 (row 30 as is), Q6
   (the language rule, both halves), Q7 (the two models), Q9 (row 7's checks on earlier revisions suffice).

Not in this Change (iteration 6, followed by a continuation review that shows each obligation's fate): the gate's
gaps that Q1 `keep` asks to fix (findings 0, 1, 4, 8, 11, 17) and the other findings (6, 7, 9, 12–16, 18, 19).
`ISSUES.md` gets, in its own commit, the typo-3 cost (finding 10), review v3's witness-quote defect found by the run,
and the duplicated E198 number.

## Checks

rnd step 4 (`check.mjs <dir> --installed plugins/entrust/plugin`) exit 0; step 6 gate against a copy of `<base>`
exit 0, each `retired` quoting the owner's answer and the question it answers with the fact's address (question 1);
step 7 dispositions reader: every disposition `holds`; `node scripts/skills.test.mjs`;
`node plugins/entrust/evals/skill-check.test.mjs`. The fresh reader does not start: a table row adds no step, route or
file. A verifier checks the loop's criterion (design v3b, P4), except "answers made on the page", which is recorded
as not met.

## Agents

Writer T (Opus, second turn); gate worker and dispositions reader (Sonnet); verifier (Sonnet); privacy reader
(Opus) before the commit. Then the reflection: request reader (Fable), auditor (Sonnet), critic of direction (Fable).

## Question 1 (design v3b, "Questions only the owner can answer", 1)

The `retired` dispositions of this Change rest on the owner's answers in the dialogs, not on the owner's own words
for each line. Step 6 already allows it ("An attributable decision must name the exact fact retired").
Recommendation: yes; each `retired` quotes the answer and the question with the fact's address.
