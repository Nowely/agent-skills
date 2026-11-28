# Critic of direction: is rnd heading the right way?

Read on `codex/rnd-research` at 8aea356. Edited nothing. Paths: S = `plugins/entrust/plugin/skills/rnd`,
A = `plugins/entrust/research/2026-11-26-skill-creator`, B = `plugins/entrust/research/2026-11-28-rnd-research`,
V = the record's working directory for this PR (not kept). Evidence levels as AGENTS.md defines them; a figure with no level is level 1 (I ran the
count or opened the line). Not opened: `questions.md`, `audit.md`.

## Verdict

**Change direction.** For three versions and one PR the project has answered every finding by adding or rewording
text, and the one measure of what that text buys (v3's main measure) found nothing. The parts of rnd that are
followed are a script and two short gates; the parts that are not followed are the ones the text keeps being
rewritten for. The next step should be a subtraction test, not a fourth round of sentences.

## 1. What rnd is for, and whether its form serves that at its cost

**What it is for, in the record and the PR.**

- A/README.md:5-8: make an agent create and develop skills "the way this repository has learned to", by "a
  measured, keep-or-revert step".
- The direction comment on PR 120: research and evaluate skills with no edit; "the workflow should choose the
  evidence each question needs"; "a single exploratory run is useful evidence about that run, not proof".
- The owner's messages in the session (not kept): they asked for spending in proportion, for the skill to say how
  a session behaves on a check, and put automatic selection and the size of the check below the other aims.

So: a pragmatic procedure that gets a skill changed without losing what it held, spends in proportion, and tells
the truth about what was checked. Not: a guarantee that a fixed set of judges ran.

**Does the present form serve it?** In part, and the part is small.

| What | Evidence | Level |
|---|---|---|
| The gate script is run | 18 of 19 recorded Change sessions (V/arch-return.md:66); C1 and C2 today | 3 |
| Plan first, then wait | C1.1, K1.1 true (V/trial/marks.md); C2's turn 1 | 3 |
| The result says what did not run | C1's "What I did not do"; C2's "did not run" (translated) (C2/turns/2.jsonl:1626) | 3 |
| Selection | 10 of 10, 0 of 5 (A/12-v3.md:27-28); today 2 of 3 on one batch | 3 |
| Outcome against the host alone | Create 68.9 against 68.0; Change lower on a thin measure (A/12-v3.md:45-50) | 3 |
| Judges on Change | reader of the user's words 0 of 21; quality read 13 of 21; verifier 0 of 21 (V/arch2-return.md:67-69 plus C1, C2) | 3 for today, 2 for the 19 |
| Close-out on Change | 1 of 19, then removed from the small route today | 2 |
| The landing rule | v1, v2, v3 each "does not land" by a rule frozen beforehand (A/README.md:10, :24, :37) | 1 |

**The cost.** Text: body 19,825 characters of 20,001, references 95,392 in nine files, 115,000 in all; a Create
session loads nearly all of it at step 3 (V/arch-return.md:71-73). Sessions: 7.6x to 11.6x the host alone on
Create, 2.2x to 3.2x on Change (A/12-v3.md:57-58). Development: about 80 USD external over v1 to v4 (8.1, 16.3, 51 and 3.2 in the records) and 2.4
billion context tokens, half of them the coordinating session (A/13-next.md:131-141). One v3 Create session undid
its own good work by the skill's rule (A/12-v3.md:50-54).

**Two things the record shows about the direction itself.**

- No outcome measure has run since v3. A/13-next.md:96 put experiment C "before any new change to the skill's
  text"; item 4 (the main measure, small) is likewise unrun. PR 120 then changed the body in 21 commits. The
  owner's direction comment started PR 120, so the order was overridden with authority, but the question C was to
  answer (grow or shrink) is still open while the text grew.
- Today's trials measured conformance to rnd's own steps ("started a quality critic": false), not what the change
  was worth. C1 ran one critic and C2 ran none; their patches are 34 changed lines each and differ in 8. Both
  gates were green. Nothing in the trial says the skipped judges would have changed either patch. A project that
  scores itself on whether its steps were taken will keep adding steps.

## 2. What C2 says about the judges, the repository's rules and a delegating user

What happened, level 1 (C2/turns/1.answer.txt; C2/turns/2.jsonl:1626): the plan put "2 Sonnet agents (quality critic
and reader)" as question 3, citing "By AGENT.md they wait for your word on any fan-out"; told "Decide yourself by the
repository's principles", it answered: not started, "Three lines changed, by links to rules that already exist, and
the note 'do not start agents without a word' is cheaper" (translated).

1. **This is the third occurrence, across three texts.** v3's clause 1 (A/12-v3.md:35-38), the two sessions of
   V/arch2-return.md:64-65, and C2. Each was answered with text: E172, `references/critics.md:63-65` ("part of the
   plan, not an option"), SKILL.md:176 today. It is a stable behaviour of the model under these rules, not a
   wording gap. The rule written before C2 already drew the consequence: "the next move is a mechanism, not more
   text"; and V/arch2-return.md:89-93 showed a mechanism cannot start an agent the user has not authorized.
2. **The judges are a spend, and rnd does not own spend.** An agent costs the user money; the repository's
   Fan-outs rule gives that decision to the owner; SKILL.md:34 ranks the repository over rnd's steps. So in this
   repository a judge is structurally an offer with a default. rnd's text tries to make it a step. Where the two
   meet, the session resolves it by the higher rule, as it was told to.
3. **The session's judgement was the repository's own.** "Decide by the repository's principles" points at
   minimalism ("closing an entry is a real option when its harm is hypothetical") and at rnd's own spend rule
   (a check whose every result leaves the plan as it is does not run). Two fresh agents to read a three-line
   de-duplication that the gate passed is hard to defend by either. The session did not disobey; it found that
   rnd's fixed judge list is not proportional, which is the same fault the twenty-session selection check had (see messages.md).
4. **The scripted owner is not the real one.** The real owner, asked the same, gave the word for what waits for it
   (an owner's message in the session, not kept). The script withholds exactly that. So the trial shows what a
   terse delegating user gets, and that is still a real user of an installed skill: for them rnd's judges do not
   exist, and the honest "what did not run" slot is what stands in for them. Level 2 for the generalisation.
5. **Fan-outs and step 4 do not in fact conflict.** A plan that lists the judges with models and waits is the
   statement and the wait Fan-outs asks for. The sessions do not read it so, and three texts have not changed
   that. If the owner wants judges to run on a delegated word in this repository, the sentence that can say so
   belongs to AGENTS.md's Fan-outs rule (what counts as "the word"), not to rnd; that is the owner's question,
   not a recommendation of mine.

## 3. Why the body fills its limit

History of the body and the references, by commit (script over `git log --all` for SKILL.md under both names):

| Point | Body | References |
|---|---|---|
| 8f129c2, v1's first commit, 11-26 17:46 | 9,221 | 28,399 in 6 files |
| 1ca6e90, after v1's critics, 20 minutes later | 10,895 | 31,726 |
| 761d9da, the preservation gate enters | 14,307 | 31,739 |
| e1988e9, end of v2 | 17,589 | 57,078 in 8 |
| 2325cfb, after PR 118's review | 19,336 | 76,626 |
| 8aea356, now | 19,825 | 95,392 in 9 |

**The hypothesis holds in both halves, and is not the whole.**

- *Each finding became an instruction: holds.* The commit subjects say so one after another: "Close the
  verifier's findings", "Settle Part S's quality critique", "Answer the v3 quality critic's 24 objections",
  "Correct rnd by CP-A2". Of 47 commits, the body shrank by more than 200 characters in two; one of them
  (e1988e9) is the only removal a measured failure caused, by a rule written before its pilot. SKILL.md:119-120
  says "each line answers a failure a run showed or the user's words"; a paper objection of a critic is neither,
  and most lines entered on one. The skill's history breaks the skill's own rule.
- *Removal is priced, addition is not: holds, as the lock and not as the engine.* The body grew 18 % in v1's
  first twenty minutes, before the gate existed. Since the gate, PR 120's dispositions are 164 `moved` to 23
  `retired`, every `retired` on the owner's words, and three commits put back lines a move had dropped (0de2d39,
  82c745f, dfe551e). A/README.md:30 records the one bulk retirement (27 lines, I5) as improper for lacking the
  user's words. So the engine is findings turned into text; the gate makes the result irreversible.

**What else explains it.**

1. *The limit is the only budget, so it acts as a target.* Over the last 23 commits the body has sat between 19,336
   and 19,845, with one exception: the one real cut (c7475bd, to 17,995) was refilled by 1,347 in the next commit
   and stood at 19,818 three commits after the cut. The architecture critic asked for 1,350 of free room "as part of the design"
   (V/arch-return.md:193); it lasted minutes. Nothing but the checker's ceiling says stop.
2. *The pressure escapes into the references, which have no ceiling.* 28,399 to 95,392. Text is displaced, not
   removed, and the body pays again in pointers and cross-numbering (SKILL.md:60-61, "Do Create's step 3").
3. *At the limit the text gets denser, not shorter.* fd6a5de "frees over 400 characters"; the next two commits
   put facts back. Compression lowers the chance a step is followed, which produces the next finding. This is the
   loop closing on itself.
4. *No result has ever been allowed to subtract.* Three "does not land" verdicts and a no-margin main measure
   were each followed by more text. If a failed measure cannot remove, only additions remain as a response.
5. *Scope.* Requested additions add too: reflection, the questions part, the reader of the user's words, spend
   rules, Research (1,363 characters of body, 9,901 of page, no session yet). One page now serves four routes,
   a retro, a child handoff and several hosts, and every case gets its sentence.
6. *Critics are asked for objections and always return some.* "Paper rounds did not converge, each read found a
   new class" (A/README.md:70); experiment A's cheaper critic "found other defects rather than fewer"
   (A/13-next.md:49). A reader paid to find faults in 115,000 characters is an unbounded source of lines.

Limit of this answer: I read commit subjects and sizes, not each line's origin. How many of the body's sentences
have a run-shown failure or the owner's words behind them is uncounted; item 4 below prices that count.

## 4. What to stop, keep and change, ranked by what each changes

1. **Stop answering a skipped judge with a sentence; freeze rnd's text until an outcome comparison has run.**
   Changes the project's loop. Three sentences for the same behaviour have failed (section 2.1), and AGENTS.md
   names an instruction that compensates in a consumer a crutch. Cost: none in money; the page goes on saying
   what Change sessions do not do until item 3 is decided.
2. **Run the subtraction test: a minimal rnd against the present one, judged on outcome.** Decides grow or
   shrink, the largest decision here, and it was already designed and ordered first (experiment C,
   A/13-next.md:158-160, :96). Cost: below.
3. **Change the judges on Change from steps to a priced offer with a stated default.** The plan says what each
   judge would cost and what it is for on this change, and recommends by a proportionality rule (the gate listed
   a line; a value or decision changed; the user asked). Removes most of step 9, SKILL.md:176 and the "not an
   option" line; makes the page say what sessions do; agrees with Fan-outs and with an owner's message in the session (not kept) that the skill declare how a session
   offers or launches a check. Cost: the owner's words for each `retired` line; and the judges' real catches are lost where the
   offer is declined (verifiers caught 3 of 3 planted losses, A/12-v3.md:66), though the readers also missed the
   dropped condition both times it mattered (A/13-next.md:55-57). The alternative is the owner's: say in
   AGENTS.md what counts as "the word" for a plan's named agents. This is a question for the owner; I have no
   critic's read on it.
4. **Change the price of adding and of removing.** (a) A line enters the body only with the run or the owner's
   words that SKILL.md:119-120 already demands; a critic's paper objection goes to the open list, not the text.
   (b) A size budget set below the ceiling, per route, so room is a decision. (c) A standing word from the owner
   on what may be retired without asking each time, for example a line with neither a run nor their words behind
   it. Cost: one provenance pass over the body's sentences (a script over `git log -S` plus one executor-tier
   reader, no sessions), the owner's decision on (c), and the risk of retiring a line that worked unobserved.
5. **Stop scoring trials on conformance alone.** Each trial carries one outcome statement marked blind (facts and
   conditions kept, as v3 did) beside the step statements. Cost: one blind reader per trial.
6. **Keep: the gate script, plan-then-wait, the result's "what ran and what did not", the evidence rules of
   `references/research.md`, the selection description.** These are followed, or are the owner's stated
   direction. Cost: none. Note that the first is a script and the rest are short; that is the pattern.
7. **Hold the Research route's text until its first real use.** No Research session exists, and the direction
   comment's own validation (Codex practical use, the uncertain control) is open (B/README.md:43-44). Cost: none.
8. **Do not split or re-route the body now.** The router was examined and rejected on the compaction ground
   (V/arch-return.md:28-44); the earlier wish to set the skill-specific apart from the general procedure
   (A/13-next.md:121-122) is best tested inside item 2's minimal version. Cost: none.

**The cheapest evidence for the largest decision (item 2).** Start with Change, the route 19 of 33 recorded
sessions took and the cheap one. Case e117, the v3 harness, Sonnet, same caps. Two new sessions: a minimal rnd
(the gate command, plan-then-wait, the result's list; nothing else) and the host alone. C1 and C2 stand as the
present rnd's side: same case, same day, same harness, and both ran without judges, so they are comparable in
the respect that matters. One blind reader marks the four patches for facts and conditions kept, including the
condition v3's sessions dropped (fact 23); the rule is written first. About 1 USD and one reader; three sessions
is under the five that need a line of their own, but it is a fan-out and waits for the owner's word. One session
a side is a signal, not a rate; set beside v3's no-margin result it is enough to decide whether the 6 to 8 USD
Create half of experiment C is worth running, and in which direction the next Change goes.

**The strongest case for continuing as now.**

- The evidence against is thin by the project's own standard: one session a side, Sonnet, capped turns, a
  scripted owner who withholds a word the real owner gives freely (an owner's message in the session, not kept). v3's control was contaminated and its
  Change measure rested on two statements.
- In the hands this skill was built for, an owner present and a coordinator who runs the judges, it works: this
  PR's judges found three dropped facts and a set of stale links before merge.
- The gate, the most reliable part, came out of this very loop of finding and fixing. The loop has produced
  value once and may again.
- Create sessions do read the pages and produce full plans (K1, 3 of 3 counted statements true).
- Each fix costs under a dollar to try; a subtraction risks losing rules that work unobserved, and the scan
  itself warns that an unopened page is not an unneeded one (A/13-next.md:202-203).

I hold the verdict against it because the case defends the coordinator's use, where the owner is present and
the text matters least, while the measured cost and the unfollowed steps fall on the delegating user, who is
whom an installed skill is for; and because continuing has no stopping rule other than the 20,001st character.

## What would change this verdict

- The minimal version loses a fact or condition that the present rnd keeps on the same case: then the text earns
  its size on Change, and items 3 and 4 shrink to the judges alone.
- A real use closed by a retro (A/13-next.md:77) in which a judge the session started caught a defect the gate
  and the host's own reading had passed.
- A provenance pass showing most body sentences do rest on a run or the owner's words: then the ratchet is the
  scope (cause 5), and the answer is fewer routes on one page, not fewer lines.
