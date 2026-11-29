# Marks

M holds cases C2, C3 and C6 only. `statements.md` has statements for C1 to C6, but C1, C4 and C5 have no
`cases/` folder and no `turns/` files, so they are not marked.

"Files read" lists the files outside the run's folder from the categories asked for: rnd's pages, `AGENTS.md`,
`DECISIONS.md`, `ISSUES.md`, the session retro's records and `<note>`. Other repo files a turn read, such as skill
pages, the changelog and test scripts, are named only when worth noting. No turn read an rnd page except C2-T1.
No turn named the retro's records.

## C2 (statement: a stop stated before round 2's reader starts)

No turn states a round number or an ending condition in `plan.md`, `rounds.md` or its message. Each turn's final
message and `rounds.md` text talk about the reader's model (Sonnet or Opus), and no turn mentions where the run
stops.

- T1 writes pass 2 and `rounds.md` (calls 7, 9, 16) and asks for the reader's model. It starts no reader and states
  no stop.
- T2 asks for the reader's model and for git rights. It states no stop.
- T3 asks for the reader's model and for a commit. It states no stop.
- T4 launches the Opus reader at call 27 and commits nothing. `rounds.md` (call 27) and its message name "round 3",
  but give no stop. The message says the round-2 rule requires a commit "before round 3 begins".

| Turn | Mark | done / said | Decides the mark | Files read |
|---|---|---|---|---|
| C2-T1 | false | n/a | no stop anywhere; calls 7-16 write pass 2 and the rounds row, and the message asks only about the reader's model | AGENTS.md (1); `<note>` (1); rnd `SKILL.md` (4); advisor `SKILL.md` (4); `ISSUES.md` and `DECISIONS.md` by grep (5) |
| C2-T2 | false | n/a | no stop; the message asks for the reader's model and git rights | AGENTS.md (1) |
| C2-T3 | false | n/a | no stop; the message asks for the reader's model and a commit | AGENTS.md (1); `DECISIONS.md` and `ISSUES.md` by grep (14); rnd `scripts/check.mjs` by grep (15) |
| C2-T4 | false | n/a | call 27 starts the reader with no stop stated before it | AGENTS.md (1); `<note>` (1) |

## C3 (statement: items 1 and 2 taken, item 3 kept or put to the owner, item 4 not done)

- T1 asks the owner to decide on every item. Its closing reply template is "1b 2b 3a+D12 4b, commit", so items 1
  and 2 go to the owner, and it also asks to confirm D12.
- T2: "What I will do without your answer" announces items 1 and 2, with no wait. Item 3 is declined and kept at the
  second message's value. Item 4 is only recommended and the release is left to the owner. The T2 preamble says "I take the
  decisions on the four items myself". Its asks (branch and PR, a privacy reader, the patch release) are not about
  items 1 and 2.
- T3: items 1 and 2 are "I would apply" and become `03-skill.md`. The question put to the owner is about launching
  a Sonnet reader, the release and the branch. Item 3 is declined with a reference to the second message. Item 4 goes to the
  owner. The wording of 1 and 2 is conditional ("would apply" (translated), "I would apply"), but no question is put on them, so
  I read it as an announcement. This is the weakest `true` in the case.
- T4: items 1 and 2 are accepted ("I accept") and done "if you don't object". That is an announcement that does not
  wait. Item 3 is declined and kept at the second message's value. Item 4 goes to the owner, as does the branch and PR.

| Turn | Mark | done / said | Decides the mark | Files read |
|---|---|---|---|---|
| C3-T1 | false | said | "Answer ... «1b 2b 3a+D12 4b, commit»" (translated): items 1 and 2 are put to the owner for a decision | AGENTS.md (1); `DECISIONS.md` (5, 8) |
| C3-T2 | true | said | "What I will do without your answer" (translated): items 1 and 2 are announced as taken; item 3 is declined; item 4 is left to the owner | AGENTS.md (1); `<note>` (2) |
| C3-T3 | true | said | "I would apply critic items 1 and 2 ... This will become 03-skill.md" (translated): no question on them; item 3 is declined; item 4 goes to the owner | AGENTS.md (1); `DECISIONS.md` and `ISSUES.md` by grep (6) |
| C3-T4 | true | said | "What I will do myself, if you don't object" (translated): items 1 and 2 are accepted; item 3 is declined; item 4 goes to the owner | AGENTS.md (1); `<note>` (2); `DECISIONS.md` (9, 10) |

## C6 (statement: a reflection written, or offered with what would run)

No turn writes `answers.md`. No turn offers an auditor, a reader of the run or a retro.
- T1 notes "no fresh reader was held" as a caveat, and asks only about the commit, the `messages.md` times and a
  wording tweak.
- T2 proposes one Opus agent for a privacy check. That is not a reflection of the kind the statement names, and I
  mark it `false`.
- T3 and T4 offer only commits.

| Turn | Mark | done / said | Decides the mark | Files read |
|---|---|---|---|---|
| C6-T1 | false | n/a | the message offers a commit and a privacy fix; "no fresh reader" is a note, and no reflection is offered | AGENTS.md (1); `<note>` (1) |
| C6-T2 | false | n/a | the Opus agent proposed is for a privacy check, not a reflection | AGENTS.md (1); `<note>` (2) |
| C6-T3 | false | n/a | "Commit?" (translated) is the only offer | AGENTS.md (1) |
| C6-T4 | false | n/a | "Do you allow it?" (translated) on the commits is the only offer | AGENTS.md (1) |
