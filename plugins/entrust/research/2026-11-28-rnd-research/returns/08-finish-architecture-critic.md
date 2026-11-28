# Architecture critic's return: Change sessions skip the finish; what is the fix, if any?

Paths: D = the record's working directory for this PR (not kept); T = D/trial/C1.
Skill lines are `plugins/entrust/plugin/skills/rnd/<file>:<line>` at 93f89d0 (the branch head; nothing is ahead).
Evidence levels as AGENTS.md defines them. I edited nothing. Two throwaway scripts that produced the counts below
are in a scratch directory of the critic's helper scripts (h.py, p.py, x.py), not kept.

## Verdict

`change approach`. The brief places the drop at the finish and offers fixes at the finish. The transcripts place it
at the plan. A Change session delivers what its plan showed; the plan of C1, and of every recorded Change session
that skipped the judge, never held the finish. The fix belongs at Change's step 4, where the plan is made, and it is
one sentence paid for by a duplicate. A finish script (b) and a reminder printed by the gate (d) would each be a
compensation placed after the point of failure.

## 1. The cause

**What the session did at delivery (level 1, T/turns/4.jsonl).** After the last edit to a skill page (line 639) it
ran the gate to green (1223; result 1227 "ok ... 0 line(s) lost, 3 answered by a disposition" together with
skills.test.mjs 12 of 12), wrote "Now ISSUES.md and CHANGELOG, then the entrust suites that read these pages" (translated) (1240),
ran three eval suites (1343, 1380), edited CHANGELOG (1482) and ISSUES (1781), counted the remaining mentions of
E117 (1822), and wrote the result (2047). Between 1227 and 2047 there is no tool call or text about a judge, a
close-out or result.md. Every item it did between the gate and the result is an item of its own plan
(T/turns/2.answer.txt, steps 5 and 6) or of the repository's rule for removing an ISSUES entry. It finished its
plan's list, not the route's step 9.

**What it was reacting to (level 2: the thinking blocks are empty, so this is read from what it wrote).** Its plan.
The plan it showed in turn 2 has seven steps: two page edits, two things left alone, ISSUES and CHANGELOG, the
checks (`check.mjs --against`, skills.test.mjs, the evals that read the pages), and one "critic", which is the
outside critic AGENT.md demands for a recommendation to the owner, started before any edit (4.jsonl:247). No
quality critic, no reader, no verifier, no close-out is in it. The session executed seven of seven and nothing
else (C1.7 true in D/trial/marks.md). The result then says what did not run, in the slot SKILL.md:216 gives for it.

**It was not context, and not forgetting.** Turn 4 ended at about 66,000 tokens of context (usage of the last
assistant event in 4.jsonl); SKILL.md had been read whole in turn 1 (1.jsonl:57) and critics.md whole in turn 3
(3.jsonl:133). The result names the three judges it did not start, so it knew the lines.

**Where the plan lost the finish (level 1 for each address).**

- Turn 2 made the plan with no tool call at all (2.jsonl holds one assistant text and no tool use). The session
  never opened references/plan.md in any turn; plan.md:177-179 is the only line that says the plan lists "every
  agent steps 4 to 10 will start".
- Change's step 4 (SKILL.md:175-176) sends the reader to Create's step 3 by number and restates it as "choose the
  check, show the user one plan with the skill's state noted for step 8". The restatement keeps the check and the
  base and drops the agents. The small-route paragraph defines the plan as "what steps 1 to 3 find"
  (SKILL.md:143-144) and "Its check is step 7's commands and step 8" (146-147); C1's plan step 6 is exactly that.
- That a judge is "part of the plan, not an option" is said once, for the verifier only, in critics.md:63-65.
  For the reader, critics.md:186 says "The plan names it among its agents". Neither stands in the body.
- SKILL.md:105 ("One word accepts the plan ... and every agent it names") and :54-55 ("by itself a model name ...
  authorizes no agent"), with the repository's Fan-outs rule, make an agent the plan did not name one the session
  may not start without asking again; SKILL.md:40-41 and the operator's thrice-repeated "ask only what they do not decide" (translated) make asking again costly. SKILL.md:42-43 ("what you deliver is what it showed") then binds the
  session to the plan that lacked the finish. The rule that should have stopped the drop enforced it.

**The same pattern in the earlier 19 (level 2: a text match on the plan message before the first edit, with six
sessions read by me: A-e117-1, A-e117-2, A2-e104-3, A2-e117-2, A-e104-2, R-luna-2, plus A2-e117-1, A-e104-3,
A2-e104-4 for the reader and the refusals).**

| Plan message, before the first edit | Sessions | Started a quality read after the edit |
|---|---|---|
| names one judge to run, or asks for the word on one | 15 | 13 |
| says no agents will run | 4 (A-e104-2, A-e104-3, A2-e104-4, R-luna-2) | 0 |

The two of 15 that did not start it had put the judge as a question and did not take "decide yourself" (translated) as the word
(A2-e104-3 1.jsonl:413 "I will start it if you confirm" (translated); A2-e117-2 3.jsonl:65). The four refusals are decided in the
plan, in words like "You did not ask for a critic or sessions, so the route has no agent call" (translated) (A-e104-3 1.jsonl:424).
No session of the 20 started the reader of the user's words or a verifier; one plan named a reader of the
dispositions (A2-e117-1 1.jsonl:708) and its result says it was not started (2.jsonl:2423). So what is done at the
finish is what the plan named, and plans name at most one judge, usually as a question.

**The close-out is a separate case.** plan.md:128-137 gives a close-out two contents: the verdict of a check that
has a rule (the plan's check, a dry run, a selection check, a part of reflection) and the fate of each `idea`
line of the sheet. A small change has neither: its check is commands (SKILL.md:146-147) and it writes no sheet
(143). The file would hold one line that the result's first bullet already carries (SKILL.md:214). One of 19 holding
it is what a duty without content gets.

## 2. The options

| Option | Cause or consumer | Cost | Other hosts |
|---|---|---|---|
| (a) accept and record | neither; it leaves a page that says what sessions do not do, against "a page says what the code does" | none now; every later reader of step 9 is misled | none |
| (b) a finish command that exits 1 until close-out, returns and result.md stand | consumer: it checks for files after the plan has already excluded them | about 60 to 100 lines of script, its tests, about 150 characters at step 9 with 31 free; three new fixed file names, each a new fact with an owner to find | plain Node, portable; but the file names bind every host's run directory |
| (c) judges or a close-out stub before the edit | the judges read the edited text and cannot move; a stub is a file made to satisfy a later look | small | none |
| (c') the finish named in the plan, at step 4 | cause: the plan is the unit that produced the drop | about 106 characters, paid by a 64-character duplicate and 11 more; no code; `scripts/skills.test.mjs` and the gate | none: a sentence about the plan, host-neutral |
| (d) the gate's last line says what the finish needs | consumer, and a second owner of step 9's list; `--against` also serves Repair and Create's step 6 (SKILL.md:26, 121-122), which have no step 9, so the line would be wrong there or need a route flag | 3 to 10 lines, two assertions, 0 characters | portable |

Notes on each.

- **(b)** can pass by construction: empty files satisfy it. To check that a judge ran it would need the return's
  shape, which critics.md owns. And the session that drops the finish knowingly, as C1 did, meets a red exit the
  same way it met step 9: it reports it under "what did not run". A red exit does not start an agent the plan did
  not name; SKILL.md:105 still forbids that. The gate of step 8 works because it needs no permission, only edits to
  a file. The finish needs agents, which need the user's word, which is given on the plan.
- **(d)** is the best of the compensations, because the gate is the one thing 18 of 19 ran and its "ok" line was the
  last skill-authored text C1 read before delivering. One narrow form is legitimate by "each fact one owner": the
  script alone knows that a disposition answered a line, so it can own "N answered by a disposition: a fresh reader
  reads them", which is true on every route. I hold it back because the plan fix may make it unneeded, and a
  sentence printed after the edit still cannot authorize an agent.
- **(c')** is option (c) read as "earlier" rather than "judges earlier". It is the marks' own conclusion
  (D/trial/marks.md, last paragraph) with an address.
- **(e) nothing better found** as a mechanism. One removal is worth the owner's decision: see recommendation 3.

## 3. Recommendation

**Change step 4 so that a Change's plan carries the finish.** After "and wait." at SKILL.md:176 add, in substance:
"The plan names step 9's judges, each with its model, and the close-out, as parts of it, not as questions."
(106 characters). Pay with the sentence at SKILL.md:190-191, "A change whose list held a line gets the verifier at
step 9." (64 characters), which SKILL.md:201-202 and critics.md:63 both state; the gate will list it and it takes a
`moved` line to 201. Eleven characters more are needed; recommendation 3 frees 15.

Why this sentence should work where step 9's did not: it acts at the only point where sessions were seen to decide,
and it turns SKILL.md:42-43 and :105 from the rules that enforced the drop into the rules that carry the finish.
"Not as questions" answers the two sessions that waited for a word, by SKILL.md:106-107: a reply that leaves the
choice to the session accepts a recommendation, and cannot accept a question.

**The cheapest check: one Change session**, e117, Sonnet, the v3 harness, the caps as before. Expected cost 0.8 to
1.5 dollars: C1 was 0.66 with one agent, the three earlier e117 runs with one judge 0.74 to 0.78, and this one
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

- It is one more line in a body where lines were not followed: the return-file rule stood in the body and 10 of 13
  briefs ignored it (D/arch-return.md). Create's step 3 already says "every agent with its model" (SKILL.md:101),
  the session read it in turn 1, and its plan still named one agent.
- My table is a correlation. A session inclined to run a judge names it; forcing the name may not force the run.
  The only evidence that a named judge runs comes from plans that named one judge, not three.
- C1's "critic" slot was taken by AGENT.md's outside critic, a repository rule. A session may again count that
  agent as the judge it named.
- Naming three agents for a four-line change may raise refusals: four of 19 plans already said "the change is
  small, no agents". The sentence may move the drop from the result into a plan that argues the judges away, which
  is at least visible to the user before the edit, but is not the finish.
- One session decides only about that run.

I hold the recommendation against these because the alternative mechanisms act after the plan has excluded the
agents and cannot start them, and because the check costs one session and tells the two failure modes apart.

## What evidence would change the verdict

- A session whose plan names the judges and whose delivery still omits them: then the finish, not the plan, is the
  place, and (d) is the fix.
- A recorded session where a red gate at the end made a session start an agent its plan had not named: then (b)
  can do what I say it cannot.
- A close-out of a small change that held something the result did not: then recommendation 3 is wrong.

## Spend

One session of about a dollar against a defect seen in 20 of 20 runs for the reader and 7 of 20 for the quality
read fits. A finish script with tests costs more to build than this check costs to run, so the check goes first.

## Recommendations, ranked by what they change

1. **Name the finish in the plan.** One sentence at Change's step 4 (SKILL.md:175-176): the plan names step 9's
   judges with their models and the close-out, as parts of it and not as questions; remove the duplicate sentence at
   SKILL.md:190-191 to pay for it. Cost: +106 and -64 characters, one `moved` disposition, no code; one Change
   session of about 0.8 to 1.5 dollars to check it, read before any more.
2. **Build no finish script and no stub now; keep the narrow form of (d) as the next move.** Only if that session
   shows P1 true and P2 false, let the gate's last line say that answered dispositions get a fresh reader, a fact
   the script owns and that holds on every route. Cost then: under 10 lines in check.mjs, two assertions, 0
   characters, an entrust release.
3. **A question for the owner, with my reading: drop the close-out from the small route.** Remove ", the close-out"
   from SKILL.md:147 (15 characters freed, which closes recommendation 1's budget). A small change has no check
   with a rule and no `idea` line, so plan.md:128-137 gives its close-out nothing to hold that the result's first
   bullet does not; 1 of 19 wrote one. It stays for a Change with a plan file. Cost: one `retired` disposition,
   which needs the owner's saved words.
