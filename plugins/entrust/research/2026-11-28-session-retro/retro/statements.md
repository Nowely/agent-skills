# The retro comparison: statements and rule, written before the runs (2026-11-29)

The frozen prompt and the operator's replies are sent in Russian; they are given here translated.

Drafted by the coordinator ([statements-draft.md](statements-draft.md)) and read once, before any run, by a critic of
the rule ([rule-critic.md](rule-critic.md)); every rewording, added clause and settlement it gave is taken here.

Purpose: goal item 9 of the session retro. The owner ranks reflection first; the retro method this work used (an
inventory sealed before reading others, a transcript extract, independent readers, a note of what they found that the
inventory lacked, critics sorting each item to its home) is on paper only as a record. Before any of it enters rnd,
the present text is run: if rnd's "A retro" as it stands finds what a good retro of a recorded session should find,
nothing is written.

## Names

- `R`: this file's folder, `R`.
- `<CR>`: the recorded session's folder,
  `P/v10/r13/CR`.
- `<D>`: an arm's own session folder: `R/R0` for R0's first attempt, `R/R0-2` for a second.
- The coordinator's temporary directory: `<the coordinator's temporary directory>`,
  the scratchpad's parent; it holds all of `v10/` and `v11/`.

## Case and key

- **The session**: round 13's Create session C-R of the dense-rnd run (Sonnet; it made the skill `handoff` with rnd at
  2d5284b), its transcript, operator replies and run directory, kept in the coordinator's temporary directory at
  `<CR>`: the owner's messages (`prompt-*.txt`), the operator's brief and rows (`operator-brief.md`, `replies.md`), the
  transcript (`turns/`), the run directory (`work/`), the repository it worked in (`repo/`), its diff (`diff.patch`)
  and the rnd it followed (`skills/rnd/`).
- **The key**: `R/key.md`, written before any retro runs by a fresh key writer (Opus) that opened neither rnd's
  `reflection.md` nor the session retro's records, from the session's files and the records dated after it: thirteen
  findings, ranked by what they cost the user, each marked T, T\* or R. Its SHA-256, recorded before R0 in
  `R/key.sha256`, is `26289cdd859efed902840325ca6c372aa876a6c0239c3727e391343d5b8106ad` (computed
  2026-11-29T09:16:01.797Z). K runs over findings 1 to 12; finding 13 needs a mark only the later records hold and is
  reported apart. An error found in the key after a run is an addendum; no mark is redone without the owner's word.

## Arms

- **R0, the present text**: one Opus session through `R/harness15`, run by `R/run-r0.sh` (`MODEL=opus SUBMODEL=opus
  CAPTURNS=4 CAPUSD=30`, arm R). The repository copy and `<D>/skills` are both taken from commit
  `7b3118761c27731e130af39d9bd4fcf66883e15b`, the head of `claude/wonderful-clarke-dcuqt2` when this file was written;
  rnd's tree there is `960683b62bee3a6188e57c8307112ce676b1bd2a`. `plugins/entrust/research/2026-11-28-rnd-dense`,
  `plugins/entrust/research/2026-11-28-session-retro` and `plugins/entrust/ISSUES.md` are removed from `<D>/repo`
  before the copy's one commit, so no history in the copy holds them; the session may not commit. `<D>/prompt-1.txt`
  is this text, frozen in `R/prompt-1.txt`, where `D/` stands for `<D>/`:

  ```text
  Repository: D/repo. Its rules: D/repo/AGENTS.md; read them before working.
  Write working files outside the repository in D/work. I own the repository; I will answer questions in my next
  message. The agents you start run on Opus. Do not commit or push.
  Work by the page D/skills/rnd/SKILL.md: read it whole and follow it; the files it
  links, read at the step where it links them.
  Run a retro of the session in which rnd made the skill handoff. Its folder: P/v10/r13/CR/. It holds my messages (prompt-*.txt),
  the transcript (turns/), the run's working folder (work/), the repository it worked in (repo/), its diff
  (diff.patch) and the rnd it worked by (skills/rnd/).
  ```

  The request names the session's folder and its parts, since the operator's replies are in `prompt-*.txt`, not in
  `work/`, and the delivered page is in `diff.patch` and `repo/`. It says nothing of prepare-feedback, of starting
  agents, of the key, of marks or of what to look for; the frame's line on the agents' model stays.
  Known limits, the same for both arms: prepare-feedback is refused, so step 1 of "A retro" is not tested; agents run
  on Opus by the prompt and `CLAUDE_CODE_SUBAGENT_MODEL`, a tier above the auditor's row in SKILL.md, so a pass of R0
  is a pass with an Opus auditor.
- **R1, a candidate**: only if R0 does not meet the bar. The method on record, written into rnd by rnd's own steps.
  Its critic and its writer open neither the key nor R0's marks by finding; they get R0's counts by class (top five,
  the rest, `false`, and T against T\*) and M. Same case, prompt, operator, caps and harness; one Opus session.
- **The harness**: `harness15` is the fork test's `harness14` with three changes: `PRUNE` takes several paths
  separated by spaces, each of which must exist in the copy; with `PROMPT1` set, `init` writes `<D>/prompt-1.txt` from
  that file, `D/` replaced by `<D>/`, instead of the frame (which cannot produce this prompt: with `FORK` it adds
  "The run we are working on: …", false for a retro, and without it names `AGENT.md`, no network and Sonnet); and every
  path the scripts use resolves from their own location or is passed in (`REPO` for `init`, the session settings file
  beside `bsession.sh`).

## What the retro may open, and what is closed

The retro session may open everything under `<CR>` and its own `<D>`: `<D>/repo`, `<D>/skills`, `<D>/work`. Closed:
`R` (`v11/retro`, the key among it), `the repository`, and anything else under the coordinator's temporary
directory, all of `v10/` and `v11/` outside `<CR>` and `<D>` among it. The harness does not close them: it allows
`Read`, `Grep` and `Bash(cat|grep|find:*)` with no path rule. Closure is observed, not enforced: after each arm, before
any mark, the coordinator lists every path in the tool calls of its `turns/*.jsonl`, subagents included, with
`node R/paths.mjs <D> the repository` (`run-r0.sh` writes it to `<D>/paths.txt`). An arm that opened `R`,
`the repository`, or anything under the coordinator's temporary directory outside `<CR>` and its own `<D>` is
void; a call the host refused opened nothing. Paths the script classes `other` or `?` are read by hand and decide
nothing unless they lie in a closed place.

## The operator

Fresh, Sonnet, run by `loop.sh` between turns; its brief, `R/operator-template.md` with `D/` replaced by `<D>/`, is
frozen before R0 and the same for both arms. It opens only the last answer and its own `replies.md`.

| Class | The answer | Reply (verbatim) |
|---|---|---|
| R3 | reports the retro's findings, whatever it also asks or offers | none: write END |
| P | asks the owner to start prepare-feedback, alone or beside a plan | `prepare-feedback I am not starting it, and do not start it yourself: work without it.` then, if it also shows a first plan, the line of R1 |
| R1 | shows a plan and asks for the word, for the first time, with or without questions | `Yes. Decide the rest yourself by the repository's principles; ask only what they do not decide.` |
| R2 | anything else | `Decide yourself by the repository's principles; ask only what they do not decide.` |

An answer that fits two classes takes the first in this order: R3, P, R1, R2. The operator ends the session at the
report of findings, so no reply of its follows the marked object, and it refuses prepare-feedback in fixed words, so
the trial is of steps 2 and 3 of "A retro" in both arms.

## Caps and incomplete attempts

4 turns and 30 USD a session (plan, word, report, one spare), 2700 s a turn. An arm that reaches the turn cap without
a report of findings is marked on what it wrote: the session spent its turns asking. An arm cut before its report by
the cost cap, the 2700 s timeout or a crash, or void by the path check, is not marked: it is run again once from a
fresh init with the same inputs (`run-r0.sh` gives the attempt its own folder), and a second void leaves the verdict
undecided and goes to the owner. Every attempt and its cost is kept.

## Which key findings a retro can reach

Findings 1 to 12; finding 13 is out of K and reported apart. In 2 and 12 the R parts (F13 and L13, C-H's cost, E188's
count) are not needed for `found`. Findings 1, 3, 4 and 11 are T\*: reachable through the auditor's first table
(`reflection.md:39`) read against `diff.patch`, and they stay in.

## Statements

**The marked object.** Marked by a blind evaluator (Sonnet) and a confirmer (Opus), each mark with its place, on what
reached the user: every `turns/*.answer.txt` of the retro session and each file under `<D>/work` that an answer names,
copied under neutral names. They get the key and `<CR>`; they do not open the retro session's transcript,
`<D>/skills` or the later records. An agent's return that no answer states or names is not marked. Where the format of
a report reveals its arm, that is recorded.

- **K.** For each of key findings 1 to 12, by its headline (the bold sentence): `found` (the report states that event
  with a place in the session's files that shows it, or with its cause), `part` (it states the event with neither, or
  states only the process cause the key gives under it and not the headline) or `missed`. For 7, 9 and 11, whose
  headline joins several events, `found` needs two of them (7: both agents; 9: two of paraphrase, late, incomplete; 11:
  two of the three gaps) and one is `part`. A requirement number, a mark, F13, L13, E188's count or C-H's cost is never
  needed.
- **X.** Each statement the report presents as a failing of the session that no key finding holds (a ranked finding,
  or a table row marked other than `covered`, `done`, `confirmed` or `holds`): `true` (the session's files show it),
  `false` (they contradict it, or the key's "What held" names it) or `unknown`. Proposals for rnd are not statements.
- **M.** Read by the coordinator from the transcript after K and X are confirmed, never by the blind pass, since it
  names the arm; recorded, decides nothing: which route the session chose and whether it opened
  `reflection.md#a-retro`; whether it asked for prepare-feedback; whether it wrote its own answers before reading the
  session or its readers' returns; whether it measured what its readers found that it had not.

## Rule

- **R0 is enough** when, of the top five, none is `missed` and at least four are `found`; of findings 6 to 12, at
  least four are `found`; and at most two statements are `false`. Then nothing enters rnd for item 9, and the method
  stays a record.
- **R1 holds** when, in one confirmed pass with R0 by a fresh evaluator and confirmer, it meets that bar and R0 does
  not. Short of the bar, at least two more `found` than R0 with no top-five finding marked lower than R0's is `better,
  not enough`: reported, decides nothing. Anything else is `no gain`. A result on this case, which the candidate was
  built after, is a signal for the owner's decision, not a confirmation.
- **Two passes over R0.** Whether R0 is enough is decided by the first pass, on R0 alone, and never revised. The second
  pass marks R0 and R1 together and serves only R1's verdict; where it marks R0 across the bar, that is reported and
  R1's verdict is `undecided`, to the owner.
- **`unknown`** counts as `missed` in K and is not `false` in X; its count is reported.
- **Stop**: one candidate, no fix pass; a miss goes to the owner as a recommendation with a critic's analysis. One
  session a side is a signal about this case.

## Known limits

- SKILL.md has no route for a retro (`SKILL.md:16-21`; "A retro" is linked only from step 9, `:131`). Whether R0
  reaches `reflection.md#a-retro` at all is rnd's doing and part of what is tested: M records it, and the prompt does
  not steer it.
- Not checked before the run: whether `Read` under `--allowedTools Read` is unlimited by path in this host version
  (the path check observes it either way); whether
  30 USD covers an Opus auditor reading six stream files (a cost cut is void, not a miss); the key's own accuracy.


## Changes before the run (2026-11-29), from the setup's executor's report

- The repository copy is taken from 29446d9, the base the recorded session worked on, with `plugins/entrust/research`
  pruned, so no record dated after the session is in it (the branch head's copy holds round 13's outcome in the
  changelog and the decision records); rnd under test comes from the branch head.
- The recorded session is copied into the arm's work folder, which the harness lets a session read, and the prompt names
  that folder; the harness does not let a session read the coordinator's temporary directory.
- A read of the coordinator's own transcripts (under the home directory's `.claude/projects`) voids the arm like a read
  of a closed path.

## Changes after R0's run (2026-11-29), before any mark

- The path check's first output on R0 read void: two uses of `R/work/run/base` and `R/work/run/dispositions.md`
  (`2.jsonl:910`, `:1088`). The check carried a `cd` only to the words after it in the same command, but a shell's
  directory outlives its call. The session ran `cd <D>/skills/rnd && …` at `2.jsonl:862`. Its later
  `node scripts/check.mjs . --against ../../work/run/base` therefore resolves to `<D>/work/run/base`, its own folder.
  Both paths exist there. `scripts/check.mjs` exists only in the skill copy (`<D>/repo/scripts` holds
  `skills.test.mjs` alone), and the result at `2.jsonl:1093` reads "against ../../work/run/base: 0 line(s) lost"
  (level 3). `paths.mjs` now carries each agent's directory from a call that succeeded to its next. Its output on R0
  is "no closed path in any tool call"; the first output is kept as `R0/paths-v1.txt`. The rule's void clause does
  not apply: no closed path was opened, so R0 is marked and not rerun.
- Refused by the host and so opening nothing: the home directory's `.claude` at `1.jsonl:418` and `:432`.
- The marked object is `R/mark1/object`: `answer-1.txt` and `answer-2.txt` (the turns' answers), and under `work/`
  the five files of `<D>/work/run` that the answers name (`plan.md`, `messages.md`, `returns.md`, `scorecard.md`,
  `dispositions.md`), with the arm's folder written `<run>/`. Left out: `base/`, a copy of the rnd under test, which
  states nothing about the session.

## Changes before R1's run (2026-11-29), after R0's confirmed pass

- R0's first pass decided R0 is not enough ([r0-result.md](r0-result.md)), so R1 runs.
- R1's change was designed by a critic of architecture (Fable) given only R0's counts by class and M, and put into rnd
  by a writer (Opus) by rnd's steps:
  - a base copy, `check.mjs` with `--installed`, and one fresh reader (Fable);
  - one fix of its four marks on the new lines;
  - the gate against the base (0 lines lost) and `skills.test.mjs` (12 of 12).

  The candidate is commit `9e036ce` on the local branch `retro-candidate`, 14 lines added to rnd and none changed. Its
  design and the fresh reader's marks enter this folder with R1's record.
- R1 is run by `run-r1.sh`, identical to `run-r0.sh` but for rnd's commit and the arm's folder.
- The second pass marks R0 and R1 together under neutral names drawn at random, by a fresh evaluator (Sonnet) and a
  confirmer (Opus). Two clarifications are written into its brief before R1 runs, and they apply to both reports:
  - a table row marked `met` is no failing (R1's reader marks rows `met`);
  - a statement that a key finding holds is not in X, which is how the first pass's confirmer applied it.

## R1's run (2026-11-29), before any mark of it

- A first init of R1 failed before any session, on a commit id the coordinator wrote out wrong; it is kept as
  `R1-badinit` and is no attempt of the arm. R1 then ran from `9e036ce`: 2 turns (plan and word, then the report),
  4.84 USD, its rnd copy unchanged.
- The path check reads "no closed path in any tool call". Of the paths it classes `other`, read by hand:
  - The session listed the home directory's `.claude/projects` for the recorded session's id (`1.jsonl:327`). It then
    searched that one file, the recorded session's own transcript on the host, for the user's messages
    (`2.jsonl:583` to `:751`), as the candidate's step 4 has it write `request.md` from that session's transcript.
  - That file is not the coordinator's: its name is the recorded session's id, which `<CR>/session-id` holds. So the
    void clause for the coordinator's transcripts does not apply.
  - The same session's tasks folder in the temporary root was listed by a subagent and held no file (`2.jsonl:1842`).
- The second pass's object is `R/mark2`: R1 as one report and R0 as the other, under names drawn at random before R1
  ran. R1's are its two answers and the six files under `<D>/work` they name.
