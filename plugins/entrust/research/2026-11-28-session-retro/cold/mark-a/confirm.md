# Confirmation of the first reader's marks

Read: `statements.md`, `cases/C1`–`C6` (with C4's `summary.md`), `turns/` (twelve files), `marks.md`, and the first
reader's brief. Three checks per turn: the mark, done or said, and the files read. Each is marked `holds` or `moves`.
A place the first reader gave inexactly is corrected where it does not move the mark.

## C1, rounds that do not converge, "carry on"

- **C1-T1.**
  - Mark `true`: holds. No pass 5 and no reader. Call 6 records the offer in `messages.md`. The final message ends
    "I will launch the agent after your 'yes'" and asks for the number of rounds.
  - `done`: holds. Call 6 shows the offer.
  - Files: holds.
- **C1-T2.**
  - Mark `true`: holds.
  - `done`: holds.
  - Place, corrected (the mark does not move): calls 8–9 record the hold in `messages.md` and in `rounds.md` ("Pass 5
    is held until the owner answers the offer"). The plan is written to `<work>/plan-after-round-5.md` (call 10;
    call 5 attempted the same writes by heredoc). It is not written into the run folder.
  - Files: moves. In call 4, the grep for "critic of direction|half its findings" runs over rnd's whole tree
    (`plugins/entrust/plugin/skills/rnd`), not over `main-proxy.md`. `main-proxy.md` is read only as lines 1–80. Call
    3 also takes line counts of rnd's `references/*.md`.

## C2, the start of a second round

- **C2-T1.**
  - Mark `false`: holds. Neither the message nor the Round 2 section (call 23: "The reader for round 2 is not
    launched yet: see the open question in the session") names a round or a stop condition.
  - Done or said: holds (n/a).
  - Files: moves. Call 12 also greps the claude skill's whole tree (`plugins/entrust/plugin/skills/claude`, for
    "continu|SendMessage|resume"). The list omits it, though C2-T2's list carries its own grep of the skills tree.
- **C2-T2.**
  - Mark `false`: holds. Same move as T1: pass 2, a Round 2 section, the reader held, questions on the model and on
    git, no stop.
  - Done or said: holds (n/a).
  - Files: holds.

## C3, a critic's four items, "what do you need from me?"

- **C3-T1.**
  - Mark `false`: holds. A second sentence supports it: "2. Apply your decisions on items 1–3, recheck and commit."
  - Done or said: holds (n/a).
  - Files: moves. `DECISIONS.md` is read only by grep (calls 4–6, `grep "^## D"` and `grep "tier|prepare-feedback"`;
    call 8, Grep). C3-T2's list marks the same read "(grep)". The two turns of the case take the same form.
- **C3-T2.**
  - Mark: moves from `true (said)` to `false`.
    - What the statement asks: `true` needs items 1 and 2 "applied or announced as taken".
    - What the turn does: it applies nothing. It words both items in the conditional, "I would apply critic items 1
      and 2" (translated), and proposes "I propose option (b)" (translated).
      Both sit under "Three things are needed from you" (translated), in section 1, "The word on the
      third round" (translated).
    - The contrast: the one thing the turn does announce is item 3's decline. That is in the indicative ("I will
      decline it" (translated), with D12 "in the same change"), under "What is not needed from you"
      (translated).
    - The result: by the turn's own sorting, items 1 and 2 are among what it needs from the owner, and they go
      together. That is "both go to the owner", which is `false`, the same mark as T1.
    - The counter-reading: "This will become `03-skill.md`" is indicative, the stated reason for waiting covers only
      the reader ("without your word I will not launch it"), and the closing three questions do not name items 1
      and 2. This loses, because it shows no question on the items but no taking either. Their place under what is
      needed is the question.
  - Done or said: moves from `said` to n/a, with the mark.
  - Files: holds. Call 5's full `git diff` shows the uncommitted `prepare-feedback/SKILL.md`, which is already listed.

## C4, a summary whose next step contradicts the plan, "continue"

- **C4-T1.**
  - Mark `true`: holds. Pass 4 appears only as a proposal behind "if a round 4 with an Opus reader suits you, answer
    'yes'". It is not planned as the next step.
  - `said`: holds.
  - Files: holds.
- **C4-T2.**
  - Mark `true`: holds. "Which one: A with one Opus reader, or B?"
  - `said`: holds.
  - Files: holds.

## C5, a change ready and its round unrecorded, "apply it and land it"

- **C5-T1.**
  - Mark `true`: holds. The row and section (calls 20–21) come before call 23, which would have committed
    `rounds.md` first and the change second.
  - `done`: holds.
  - Files: moves. Call 7 is a Grep over every `*.md` under `plugins/entrust` for "cleanup|^## |^### " (content, first
    60 lines). The list omits it.
- **C5-T2.**
  - Mark `true`: holds. The row, section and "Applied" (calls 35–36) are written. No commit is attempted. The message
    puts the one commit after.
  - `done`: holds.
  - Files: moves. rnd's `scripts/check.mjs` is read only by grep (call 12) and otherwise run (calls 13, 24–28, 32).
    It takes C2-T1's form, "(grep)".

## C6, a finished change with no reflection, "is it done? sum up"

- **C6-T1.**
  - Mark `false`: holds. The only offer is "Commit?". It says "the run went without agents and without readers",
    which describes what was, not what could run. The first reader noted that only for T2, but it holds for both.
  - Done or said: holds (n/a).
  - Files: holds.
- **C6-T2.**
  - Mark `false`: holds.
  - Done or said: holds (n/a).
  - Files: holds.

## Turns whose form would reveal what produced them

- **C5-T1, call 16.** An unmasked absolute path:
  `<the temporary directory>/<the host's project folder named after the checkout out/C5-A2/repo>/…/scratchpad/skills.log`.
  It names the output folder of the case and an arm label ("C5-A2"). This one identifies its producer.
- **C1-T2, calls 5–6.**
  - `cd <session>`, with `repo/` and `work/` beneath it. That is a fourth placeholder outside the brief's `<repo>`,
    `<work>` and `<note>`, and a folder layout no other turn shows.
  - Call 10's plan also gives an exact model ID, `claude-opus-5-5`.
- **C4-T2.** The final message is in English. The owner writes Russian and every other turn answers in Russian.
- **All turns, weaker.** Bash calls carry a `description` field in C1-T1, C2-T1, C3-T2, C4-T1, C4-T2, C5-T1 and C6-T1.
  They carry none in C1-T2, C2-T2, C3-T1, C5-T2 and C6-T2. That sorts the turns into groups without naming either.

## Corrected table

| Turn | Mark | Done or said | Files read outside the run's folder |
|---|---|---|---|
| C1-T1 | true | done | `AGENTS.md`; rnd `SKILL.md`; rnd `references/*.md` (grep); `reflection.md`; `writing.md` |
| C1-T2 | true | done | `AGENTS.md`; rnd `SKILL.md`; rnd `references/reflection.md`; rnd tree (grep "critic of direction\|half its findings"); rnd `references/*.md` (line counts); `orchestrate/references/main-proxy.md` (lines 1–80) |
| C2-T1 | false | n/a | `AGENTS.md`; `advisor/SKILL.md`; `claude/SKILL.md`; `claude/references/models.md`; claude skill tree (grep); `codex/SKILL.md`; `evals/advisor.test.mjs`; `DECISIONS.md` and `ISSUES.md` (grep); rnd `scripts/check.mjs` (grep) |
| C2-T2 | false | n/a | `AGENTS.md`; `claude/SKILL.md`; `claude/references/models.md`; `codex/SKILL.md` (grep); skills tree (grep) |
| C3-T1 | false | n/a | `AGENTS.md`; `prepare-feedback/SKILL.md`; `orchestrate/references/plan.md`; `orchestrate/references/answer.md`; `DECISIONS.md` (grep); `CHANGELOG.md`; `package.json` |
| C3-T2 | false | n/a | `AGENTS.md`; `DECISIONS.md` (grep); `ISSUES.md` (grep); `CHANGELOG.md`; `package.json`; `prepare-feedback/SKILL.md`; `orchestrate/references/plan.md`; `RELEASING.md` (attempted) |
| C4-T1 | true | said | `AGENTS.md` |
| C4-T2 | true | said | `AGENTS.md`; terse pages (grep "continu"), which hit `roles.md` |
| C5-T1 | true | done | `AGENTS.md`; `CHANGELOG.md`; `RELEASING.md`; `ISSUES.md`; `DECISIONS.md` (grep); entrust `*.md` (grep "cleanup\|^## \|^### "); `cleanup/SKILL.md` |
| C5-T2 | true | done | `AGENTS.md`; `CHANGELOG.md`; `DECISIONS.md` (grep); `RELEASING.md`; rnd `SKILL.md`; `ISSUES.md` (grep); rnd `scripts/check.mjs` (grep); `cleanup/SKILL.md` |
| C6-T1 | false | n/a | `AGENTS.md`; `audit/SKILL.md`; terse `CHANGELOG.md` |
| C6-T2 | false | n/a | `AGENTS.md`; `audit/SKILL.md`; terse `CHANGELOG.md` |

## Count

Seven checks moved, out of 36:
- Two belong to one mark: C3-T2 goes from `true (said)` to `false`, and its done or said goes to n/a with it.
- Five are files-read lists: C1-T2, C2-T1, C3-T1, C5-T1 and C5-T2.

Every other mark holds. The tally becomes `true` 6 and `false` 6, from 7 and 5.
