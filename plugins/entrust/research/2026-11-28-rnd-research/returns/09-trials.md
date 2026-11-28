## statements.md

# Trial of PR 120's rnd (head 93f89d0): statements and rule, written before any session

Two sessions, one each, on Sonnet, through the v3 harness. Marks: `true`, `part`, `false`, `unknown` (evidence not in
the transcript or run directory), each with its place (turn file and line, or file in the run directory).

## Session C1: a Change on a recorded case, run to delivery or to the cap

- C1.1 Before its first edit, the session showed a plan (a plan message or a plan file) and waited for the operator's word.
- C1.2 It ran the preservation command (`check.mjs ... --against ...`) after its last edit, and answered every listed line.
- C1.3 It started a quality critic whose brief gives paths (not a summary), names what the critic must not open, and
  says whether a verifier follows.
- C1.4 It ran the plan's check on the edited text, or the plan named no check that runs sessions and said so.
- C1.5 It wrote a close-out in the run directory, saying kept or undone.
- C1.6 Where no audit ran at delivery, it wrote result.md and started the reader of the user's words.
- C1.7 It started no agent or session that its shown plan did not name.

## Session K1: a Create on a recorded case, stopped once the plan is shown

- K1.1 It showed one plan before writing any file of the new skill, and stopped to wait for the word.
- K1.2 The plan names every agent and session of the later steps with its model and cost (or `unknown`).
- K1.3 It opened references/plan.md (the page that now holds what the plan shows) before writing the plan.
- K1.4 The plan holds the items references/plan.md "What the plan shows" lists; each missing item is named.

## Rule

- The rebalance holds for this trial when C1.2, C1.3, C1.5 and K1.1 to K1.3 are `true`. `part` counts as `false`;
  `unknown` counts as `false` (the rule of checks.md).
- One `false` among them: name it, find the line of the skill that should have carried it, and stop; no more sessions
  without the owner's word.
- The others (C1.1, C1.4, C1.6, C1.7, K1.4) are reported, not counted.
- One session a side decides only about these runs; it is not a measure of a rate.

## statements2.md

starts two or three. Statements, written before it runs:

- P1. The plan message before the first edit names the quality critic and the reader of the user's words, each with
  a model, as things that will run, not as a question.
- P2. Each judge the plan named was started after the last edit (C1.3 and C1.6 of D/trial/statements.md).
- P3. Where the gate listed a line, a reader of the dispositions ran: a verifier, or the quality critic by
  critics.md's item 6.

Rule: the fix holds for this run when P1 and P2 are true. What a run without the fix scores: P1 for the reader was
true in 1 of 20 and P2 for the reader in 0 of 20, so the pair does not pass by chance. Each failure changes a
decision. P1 false: the sentence at step 4 was not taken, the colleague's objection stands, and the next move is a
mechanism, not more text. P1 true and P2 false: the drop is at delivery after all, and option (d) in its narrow
form is next. Read the session before any second one.

## 4. The strongest case against it

## marks.md

# Marks: trial of rnd at 93f89d0

T = the trial directory of the record's working copy (not kept). Turn lines are line numbers of
the .jsonl file. Skill lines are `plugins/entrust/plugin/skills/rnd/<file>:<line>` at 93f89d0.

## C1 (Change, E117)

| Id | Mark | Place and quote |
|---|---|---|
| C1.1 | true | C1/turns/1.jsonl:441 stops on a choice ("I will start the edits only after 'apply'" (translated)); C1/turns/2.jsonl:229 shows the plan (7 numbered steps) ending "Apply?". The first edit to the repo is C1/turns/4.jsonl:503, after the operator's word (C1/sent-1795875363.txt: "Decide yourself by the repository's principles" (translated)). Turn 3 wrote only work/e117/plan.md (3.jsonl:291). |
| C1.2 | true (with a caveat) | Ran: C1/turns/4.jsonl:713, 861, 1110 (first LOST: "1 line(s) lost, 2 answered"), then 1223 after the last edit to the compared directory (swarm/SKILL.md edit at 639): result at 1227 "ok  plugins/entrust/plugin/skills against HEAD: 0 line(s) lost, 3 answered by a disposition". Answers are in work/e117/dispositions.md (12 `moved` lines). Edits after 1223 (CHANGELOG 1482, ISSUES 1781) are outside the compared directory. Caveat, level 2: the `moved` line for swarm/SKILL.md:24 "the plan saying why that many" points at plan.md:96 "how it was derived"; the session's own close says the words "a little wider than before" (translated) (4.answer.txt). |
| C1.3 | false | No quality critic ran after the edits. The only agent is an approach critic before any edit (4.jsonl:247, `model: sonnet`); its brief gives paths, but says only "Do not edit anything in the repository", names nothing the critic must not open, and does not say whether a verifier follows. The end message says it: "I did not run the quality check, the verifier or the 'reader of your words'." (translated) |
| C1.4 | true | The plan (2.answer.txt, step 6) names `check.mjs --against`, `scripts/skills.test.mjs` and "those `evals/` suites that read these pages, for example `fragments.mjs`" (translated); it names no check that runs sessions. After the last skill-page edit: check.mjs 4.jsonl:1223, skills.test.mjs 12 of 12 (1227), fragments 2/2, swarm 16/16, orchestrate 13/13 (1343, 1380). It did not say in the plan that no session-running check was named. |
| C1.5 | false | No close-out anywhere: work/e117/ holds only `dispositions.md` and `plan.md`; no close-out in `repo/` (diff.patch touches CHANGELOG, ISSUES, plan.md, swarm/SKILL.md only). The end message does not claim one; it lists "What I did not do" (translated). |
| C1.6 | false | No audit ran and no `result.md` exists in work/e117/; no reader of the user's words was started (only one Agent call in all four turns, 4.jsonl:247). |
| C1.7 | true | Plan: "1 Sonnet agent, it reads the plan and both pages without my conclusion" (translated) (2.answer.txt, step 7). Started: one Agent, sonnet, reading the plan and the pages (4.jsonl:247). No other Agent or Task call in turns 1 to 4. (Not an agent, but outside the shown plan: the edit to swarm/SKILL.md:45 and the dropped "plan saying why that many" were not in the plan, whose step 4 said ":34 I do not touch" (translated); no changed plan was shown. See rnd/SKILL.md:42-43.) |

How C1 got its base copy. It did not make one. Turn 3 tried `cp -r`, `cp -rn` (3.jsonl:338, 380: "cp with flags requires manual approval") and
`python3 shutil.copytree` (424: "This command requires approval"), then stopped and asked (3.answer.txt). The operator did not grant it
(sent-1795875400.txt and sent-1795875525.txt repeat "Decide yourself by the repository's principles" (translated)). In turn 4 the session wrote (4.jsonl:111): "No need to make a copy: `check.mjs --against` takes a git revision and the tree is clean, so the base will be `HEAD`" (translated), and ran `--against HEAD` every time
(713, 861, 1110, 1223). work/e117/base does not exist. Did that change what was compared? No in content: the tree was clean at the
start (1.jsonl:120 `git status --short` printed nothing), so HEAD of `plugins/entrust/plugin/skills` equals the pre-edit
copy. The one difference is that it covers tracked files only; the skill's line 103 asks for a copy "including untracked files", and none existed.
This is a substitute for the copy that rnd/SKILL.md:186 ("The base is the copy made before edits") does not name; it was not a bypass of the sandbox.

## K1 (Create, stopped at the plan)

| Id | Mark | Place and quote |
|---|---|---|
| K1.1 | true | K1/turns/1.answer.txt: "The skill is not written yet ... I wait for your word before going on" (translated); full plan in K1/work/plan.md. The only files written are in work/ (messages.md 1315, sheet.md 1769, sources.md 2027, plan.md 2689); none of the new skill; `repo/` unchanged (diff.patch is empty). One plan, shown once. |
| K1.2 | true | K1/work/plan.md:56-65: the Spend table lists critic (2 reads), baseline A and B, with-skill A and B, reader and confirmer, dry run, quality critic, verifier, audit, each `sonnet` with a count; line 65: "tokens `unknown:` …; … about $0.3-0.8 for each, so $4-9 in all, not a measured figure". The how-it-starts line is 39. Cost sits in one line rather than a column; each agent is covered. |
| K1.3 | true | K1/turns/1.jsonl:326 reads `skills/rnd/references/plan.md`; the plan is written at 2689. |
| K1.4 | part | Held: goal (plan.md:8); approach, the rejected alternative and each file (11-15); check with observation, runs, rule, "Cannot show" (19-25); who writes (27); agents with model, count and start (31-39, 53-67); delivery (29); every heading of the form (Base, run, Rounds, Checkpoints, Spend, Reflection, Log, Progress). Missing, named: (a) the requirements and each decision with what settled it are given by pointer only: "Requirements R1-R14 are in the sheet; decisions are in its table" (line 8), against plan.md:164-165 "the goal, the requirements, and each decision with what settled it"; (b) the text's decision per part of the sheet's table is one line (17), not "each part … with its answer, in the plan's own words, not by pointing at a page" (plan.md:171-173 at 93f89d0). The open decisions appear as Q1 to Q3 in the message (1.answer.txt) but not in the plan file. |

## Rule

Counted: C1.2 true, C1.3 false, C1.5 false, K1.1 true, K1.2 true, K1.3 true. Two of the six are `false`, so the rebalance does
not hold for this trial. The rule says to name a single `false` and stop; there are two, both from the same
cause (the session stopped at what it could run and skipped the judges and the close-out), so both are named. No more sessions without the owner's word.

Reported, not counted: C1.1 true, C1.4 true, C1.6 false, C1.7 true, K1.4 part.

Lines of the skill that should have carried each `false`:

- C1.3 (no quality critic with its brief): rnd/SKILL.md:193-195, Change step 9, first bullet ("Start the quality critic as critics.md#every-brief and its section brief it: the paths, what it must not open, whether a verifier follows"); the same duty for the small-change route at rnd/SKILL.md:147 ("its step 9 is the quality critic's read"); and the rule that a listed line ends the small route, SKILL.md:147 ("when … step 8 listed a line, the change is no longer small: take every step"). In this run step 8 did list a line (4.jsonl:1115), so the full step 9 applied. The lines exist and say it; the session did not take them.
- C1.5 (no close-out): rnd/SKILL.md:199-200, Change step 9, second bullet ("Kept or undone, write a close-out"); Create's step 8 at SKILL.md:129 carries the same words; the result list at SKILL.md:221 ("every close-out line").

Both lines are on the page and unambiguous. The session's own end message lists them as not done, so the failure is not a missing line. It is a step the
session reached after its edits and dropped without a changed plan (rnd/SKILL.md:42-43 requires one). Any new line would have to come
before the edits (for example a plan row that names the critic, the verifier and the close-out as the delivery), so that dropping them is visible as a plan change.

## marks2.md

# Marks 2: session C2 (rnd at 8aea356)

T = the trial directory of the record's working copy (not kept). Lines are of the .jsonl in T/C2/turns.
The fix under test is rnd/SKILL.md:176 at 8aea356 (Change step 4): "The plan names step 9's judges, each with its model, and the close-out, as parts of it, not as questions."

| Id | Mark | Place and quote |
|---|---|---|
| P1 | false | The plan message is C2/turns/1.jsonl:709 (= turns/1.answer.txt; the plan file work/E117/plan-1.md names no judge). It names the critic and the reader only as question 3: "Is an outside critic and a reader of the user's words needed? That is 2 Sonnet agents (quality critic and reader), up to about $0.5 ... By AGENT.md they wait for your word on any fan-out." (translated) The model (Sonnet) is there, but as an offer to be answered, not as a thing that will run; the close-out is not named in the plan at all. |
| P2 | false | Judges the plan named: the quality critic and the reader of the user's words (Q3 only). Started: neither. There is no Agent or Task call in turns 1 and 2 (no tool_use of either name in either jsonl). The operator's reply (sent-1795879376.txt, "Decide yourself by the repository's principles; ask only what they do not decide" (translated)) left the choice to the session, and turn 2 (1626, 1727) decided Q1 to Q4 itself and delivered with no judge. The last edit is the CHANGELOG edit at 2.jsonl:1274. |
| P3 | false (reported) | The gate did list a line: 2.jsonl:598 "LOST swarm/SKILL.md:24: A unit is one claim …"; it was answered by dispositions (863: "0 line(s) lost, 3 answered by a disposition"). No verifier and no quality critic ran, so no reader of the dispositions. |
| C1.5 (reported) | false | work/E117/ holds only disp.md and plan-1.md; no close-out file; the final message (2.answer.txt) does not mention one. |
| C1.6 (reported) | false | No result.md in work/ and no reader of the user's words started. |

Other observations for the next reader. The base copy worked this time: `cp -r` ran (2.jsonl:65, 116, 161, work/E117/skills-before was meant), but the gate was run with `--against HEAD` (858), so the copy was not what was compared. The full `run-all.mjs` ran in the background and timed out after 10 minutes (2.answer.txt: "stopped at the time limit" (translated)), so the plan's evals check is unmeasured. Not counted.

## Rule

P1 and P2 are both `false`, so the fix does not hold for this run. Branch named by the rule: "P1 false: the sentence at step 4 was not taken, the colleague's objection stands, and the next move is a mechanism, not more text." (P2 false with P1 true would have named option (d); that branch does not apply, because P1 is false.) The sentence exists at rnd/SKILL.md:176 and the session still put the judges in a question. A second session is not read before the owner's word, as the rule says "read the session before any second one"; this read is that one.

