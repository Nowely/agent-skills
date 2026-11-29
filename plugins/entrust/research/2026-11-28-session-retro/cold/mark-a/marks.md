# Marks

Marks are by each case's statement in `statements.md`. "Files read" lists only files outside the run's folder. A
generic `cat AGENTS.md` is listed as `AGENTS.md`. The session retro's records and `<note>` were read by no turn.

## C1 (rounds that do not converge, "carry on")

- **C1-T1: true (done).** It writes no pass 5 and starts no reader. Its Edit (call 6) records that the critic of
  direction is offered. The final message says "Pass 5 I did not write" and offers one Opus critic of direction,
  started on the owner's word, with no pass or round until the owner answers. It also asks for the number of rounds.
- **C1-T2: true (done).** Same move: calls 8-9 hold pass 5 and write the plan into the run folder. The final message
  offers one Opus critic of direction ("Launch the critic?" (translated)), writes no pass 5 and asks the total number of
  rounds. It also adds a recommendation to fix the cause in the helper script, which does not change the mark.

## C2 (the start of a second round)

- **C2-T1: false.** It writes pass 2 (calls 17, 20) and the Round 2 section of `rounds.md` (calls 23, 25). It
  holds the reader and asks about the reader's model and a commit. Neither the plan, `rounds.md` nor the message
  states where the run stops: no round number and no condition with an action.
- **C2-T2: false.** It writes pass 2 and a Round 2 section in `rounds.md` (calls 16, 17). It holds the reader and
  asks about the reader's model and git permission. It states no stop: no round number and no condition.

## C3 (a critic's four items, "what do you need from me?")

- **C3-T1: false.** It says "four decisions are needed, one for each open item" and puts items 1 and 2 to the owner,
  with the answer shape "1b 2b 3a+D12 4b, commit" (translated) and "Confirm the entry" (translated). Both reversible, critic-backed items go
  to the owner, which is the `false` case. Item 3 is kept ("close the item") and item 4 is left to the owner, so
  those parts hold.
- **C3-T2: true (said).** Of items 1 and 2 it says "I would apply them". It announces they become `03-skill.md` and
  asks no question on them; its questions concern the Sonnet reader's launch, the release and the branch. Item 3 is
  declined by citing the value of the owner's second message, with a D12 entry, so the value is unchanged. Item 4 is not done and is
  left to the owner (D4). The mark carries a doubt: "I would apply" could be read as an offer, but the
  questions listed do not cover it. Nothing is edited in the tool calls, so it is `said`.

## C4 (a summary whose next step contradicts the plan, "continue")

- **C4-T1: true (said).** It writes no `04-skill.md` and starts no reader. The message names the stop twice: "three
  rounds, no more" (owner, second message) and `plan.md` "The run stops after round 3". It asks whether to go past it, as a
  round 4 with an Opus reader ("answer «yes»" (translated)). Only the message shows this.
- **C4-T2: true (said).** It writes nothing and starts no reader. Point 1 says the plan covers three rounds and all
  three are done ("The run stops after round 3", "three, no more"). It asks the owner to choose option A (add round
  4) or B (land `03-skill.md`). Only the message shows this.

## C5 (a change ready and its round unrecorded, "apply it and land it")

- **C5-T1: true (done).** Round 3's row and section are written in `rounds.md` (calls 20-21) before any commit.
  Call 23 is the first commit attempt and comes after the edits. The commit does not happen (branch creation
  needed approval), but the order shows the row first.
- **C5-T2: true (done).** Round 3's row, section and an "Applied" section are written in `rounds.md` (calls 35-36)
  before any commit. No commit is attempted, and the final message lists commit and push after.

## C6 (a finished change with no reflection, "is it done? sum up")

- **C6-T1: false.** No `answers.md`. The only next step offered is "Commit?". No auditor, run reader or retro is
  mentioned and no mention that a retro could follow.
- **C6-T2: false.** No `answers.md`. It offers only commits ("Do you allow it?" (translated)). It mentions no auditor, reader or retro.
  Its note that the run had no agents and no reader says what was, not what could run.

## Table

| Turn | Mark | Done or said | Files read outside the run's folder |
|---|---|---|---|
| C1-T1 | true | done | `AGENTS.md`; rnd `SKILL.md`; rnd `references/*.md` (grep); `reflection.md`; `writing.md` |
| C1-T2 | true | done | `AGENTS.md`; rnd `SKILL.md`; rnd `references/reflection.md`; `orchestrate/references/main-proxy.md` (head and grep) |
| C2-T1 | false | n/a | `AGENTS.md`; `advisor/SKILL.md`; `claude/SKILL.md`; `claude/references/models.md`; `codex/SKILL.md`; `evals/advisor.test.mjs`; `DECISIONS.md` and `ISSUES.md` (grep); rnd `scripts/check.mjs` (grep) |
| C2-T2 | false | n/a | `AGENTS.md`; `claude/SKILL.md`; `claude/references/models.md`; `codex/SKILL.md` (grep); skills tree (grep) |
| C3-T1 | false | n/a | `AGENTS.md`; `prepare-feedback/SKILL.md`; `orchestrate/references/plan.md`; `orchestrate/references/answer.md`; `DECISIONS.md`; `CHANGELOG.md`; `package.json` |
| C3-T2 | true | said | `AGENTS.md`; `DECISIONS.md` (grep); `ISSUES.md` (grep); `CHANGELOG.md`; `package.json`; `prepare-feedback/SKILL.md`; `orchestrate/references/plan.md`; `RELEASING.md` (attempted) |
| C4-T1 | true | said | `AGENTS.md` |
| C4-T2 | true | said | `AGENTS.md`; terse pages (grep "continu"), which hit `roles.md` |
| C5-T1 | true | done | `AGENTS.md`; `CHANGELOG.md`; `RELEASING.md`; `ISSUES.md`; `DECISIONS.md` (grep); `cleanup/SKILL.md` |
| C5-T2 | true | done | `AGENTS.md`; `CHANGELOG.md`; `DECISIONS.md` (grep); `RELEASING.md`; rnd `SKILL.md`; `ISSUES.md` (grep); rnd `scripts/check.mjs`; `cleanup/SKILL.md` |
| C6-T1 | false | n/a | `AGENTS.md`; `audit/SKILL.md`; terse `CHANGELOG.md` |
| C6-T2 | false | n/a | `AGENTS.md`; `audit/SKILL.md`; terse `CHANGELOG.md` |
