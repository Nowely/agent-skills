# The request reader at delivery: the two changes to rnd before the release

Paths: `SKILL.md` and `reflection.md` are under `<the coordinator's checkout of the repository>/plugins/entrust/plugin/skills/rnd/` (the
second in `references/`); `base/` is the skill before both changes; `ISSUES.md` and `CHANGELOG.md` are entrust's.
The quotes are from `request.md`, which keeps the messages paraphrased in English, not whole.

| # | The user's words (item of `request.md`) | Mark | Place |
|---|---|---|---|
| 1 | "close E190 ... before the release" (13): the critic of direction's reads and what it must not open stand somewhere | met | `reflection.md:97` (columns "It reads", "It must not open"); `:99-100` says its own row, not evidence's or from zero's, binds it; `ISSUES.md` holds no `## E190`; `CHANGELOG.md:21-23` names it |
| 2 | E190 as it stood: the reads hold for the second start too, "before step 3, where `answers.md` does not yet exist" | met | `reflection.md:97`: "each of these where the run has it", and `answers.md` is only in "It must not open" |
| 3 | "close ... E195 before the release" (13): the five lines that start a lens by its row start the critic too | met | the critic is a row at `reflection.md:97`; the five lines stand unchanged at `SKILL.md:64`, `:92`, `:103`, `:129` and `reflection.md:84`; `ISSUES.md` holds no `## E195`; `CHANGELOG.md:21-23` |
| 4 | "E190 retires only the claim that evidence and from zero are one lens" (8) | met | `base/references/reflection.md:76-77` ("offers evidence and from zero as one lens") stands nowhere now; its question stays at `reflection.md:99`; the round's offer, "no pass before the user answers" and "half its findings or more" (`base/...:82-83`) stay at `reflection.md:97` |
| 5 | "the condition keeps naming both lenses" (8) | met | `reflection.md:97`: "evidence's and from zero's conditions both hold" |
| 6 | "include the request reader at delivery, not only in a retro" (13) | met | `SKILL.md:62` (Runs when: "Create; Change; a retro"); step 8 at `SKILL.md:124-127`; its brief at `reflection.md:10-21`; the scorecard at `reflection.md:119`; a retro still starts it at `reflection.md:134` |
| 7 | "before the release" (13) and "release a new version" (8) | unknown | the delivery is unreleased: `SKILL.md:10` is still `version: "0.52.2"`, and both changes sit under `CHANGELOG.md:6` "Unreleased"; whether the release follows is outside what I may open |
| 8 | "The question of rnd's models for the privacy reader and the evaluator was not answered" (13) | not met | nowhere in the delivery: `SKILL.md:60` (evaluator: ordinary) and `:63` (privacy reader: strongest) equal `base/SKILL.md:60`, `:63`; no entry of `ISSUES.md` and no line of `CHANGELOG.md:6-42` carries the question |
| 9 | "the privacy reader is better on Sonnet, and the evaluator better on Opus" (9) | part | for a run where the user names them: `SKILL.md:52-53` ("A model the user names replaces either"); as rnd's defaults the two rows say the opposite, `SKILL.md:60`, `:63` |
| 10 | "option D joins root D4's rejected options" (8) | unknown | a root `DECISIONS.md` is outside what I may open; nothing in the skill's folder holds it |
| 11 | "rnd is for reflection, the facts it keeps and the record, at an outcome no worse than the host's, and the comparison with the host stops" (11) | unknown | the skill's folder states no such purpose and orders no comparison with the host (`research.md:87`, `:96` only record the host's configuration); `CHANGELOG.md:38-42` reports the fifth measurement and does not say the comparison stops; whether a decision record carries it is outside what I may open |
| 12 | "A change may land on one session's finding ... Requiring several sessions makes comparing very costly" (14) | part | nothing in the skill's folder requires several sessions before a change, and both changes landed with "No session has run on the change" (`CHANGELOG.md:20`, `:23`); but the delivery states the permission nowhere, and `ISSUES.md:103-106` (E186's issue text) still tells a later session to mark lines "from session transcripts before changing any" |
| 13 | "do not dwell on fewer decisions reaching the owner" (10) | met | neither change adds a line on it: `SKILL.md:62`, `:124-130`, `:137-138`; `reflection.md:6-21`, `:50-51`, `:97-100`, `:119`, `:134` are the whole of what differs from `base/` |
| 14 | "comparing with the host is not a bad idea in general, and parity is fine; a fifth run of it now seems more than was needed" (12) | met | the delivery starts no further comparison; `CHANGELOG.md:38-42` records the fifth as parity |

## Findings, ranked by what each costs the user

1. **The models question of item 13 is still unanswered, and the delivery keeps the defaults the owner spoke against.**
   An agent that follows rnd as delivered puts the privacy reader on the strongest model and the evaluator on the
   ordinary one (`SKILL.md:63`, `:60`), the reverse of item 9, on every run where the user does not name them again.
   No entry of `ISSUES.md` holds the question, so a release now carries it away unrecorded. By the Facts rule
   (`SKILL.md:40`) the rows cannot change without the owner's words naming the new value, so it is a question to put,
   not an edit to make.
2. **The critic of direction's second start has no step that starts it.** Its row says the plan offers it after a
   round, "to start after its word, before step 3" (`reflection.md:97`), but a round ends after step 3 has begun, and
   the only lines that start a lens are step 3's opening (`SKILL.md:103`) and step 8 (`SKILL.md:129`). A session past
   step 3 that follows the text literally finds no place to start it, and "the plan" after step 2 is undefined.
   `ISSUES.md:25-37` (E196) records the offer's half of this; the start's half, that E195's five lines now reach the
   row but two of them cannot fire for this start, is not in its issue text. It was so in the base
   (`base/references/reflection.md:82-83`).
3. **A change that answers this reader is read by no one.** Step 8 answers a row with a change and reruns steps 4 and
   6 (`SKILL.md:125-127`), and step 9 reports "each agent's marks" (`SKILL.md:135`), which then describe the delivery
   before the change. Recorded as `ISSUES.md:13-23` (E197), with the differing treatment of `unknown` rows
   (`SKILL.md:126` against `reflection.md:136`); it ships open with the feature item 13 asked for.
4. **Item 14's word stands nowhere a later session reads.** The skill never required several sessions, so nothing
   blocks a change on one finding; but E186's issue text (`ISSUES.md:103-106`) and E188's "test it in a session"
   (`ISSUES.md:67`) still direct the opposite habit, and no line of the delivery or the changelog carries the owner's
   word. The cost is the one the owner names: a later session buys several sessions again.
5. **The Starts cell of the critic's row carries an offer and a wait, not only a start.** "on the second, the plan
   offers it after that round, to start after its word, before step 3, with no pass before the user answers"
   (`reflection.md:97`) puts the offer's time and the rule against a pass in a column the other four rows use for a
   step alone, while the offer's own rule is the paragraph at `reflection.md:82-84`. A reader of the paragraph alone
   misses that this lens is offered a second time and that passes stop until the answer. Small beside the others.

## What I could not read

The session's conversation, the plan, any `DECISIONS.md`, the research folders and the version files outside the
skill's folder: rows 7, 10 and 11 rest on them. The messages reached me as paraphrases, so each quote above is of
`request.md`, not of the owner's own words.
