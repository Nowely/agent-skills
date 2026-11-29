# The coordinator's inventory: what I know and use that rnd does not say (sealed 2026-11-28, before reading the session readers)

Written from context alone (one compaction summary plus the recent turns), opening no transcript. Each item: what I do or
learned, the evidence I remember, and what rnd says now ("not in rnd" where it says nothing). Paraphrase only.

The privacy reader changed three of the owner's quotations after the seal (items 7, 9 and 22, marked "paraphrased"), so
this copy no longer matches the SHA-256 digest taken at the seal (2026-11-28, 22:21 UTC), which is of the text as sealed;
the digest is kept outside the repository, since it could confirm a guess at the three quotations.

## A. Steering and convergence

1. When rounds stop converging, call the critic of direction before writing another pass. Evidence: rounds 10 to 12
   (lines to change 26, then 19, 14 of 19 on lines round 11 wrote); the critic of direction's return stopped the loop;
   the owner's item 19. I saw the regression count after round 10 and did not act on it. rnd: the critic of direction
   is a lens offered only when the evidence and from-zero conditions both hold (reflection.md, Lenses); no trigger on
   non-convergence.
2. A fresh reader's finding is a prediction (level 2), not a failure. Round 13: of 19 lines, sessions reached 13 and
   were turned by 2. So: reword only what a session hit; test in sessions before a second rewording pass. rnd:
   writing.md's fresh reader changes every marked line; nothing ties a change to a session.
3. A stopping rule written before the work: a round budget the owner gives, else the convergence trigger. The owner
   does not need a freeze to release; quality is the aim. rnd: research.md asks a stopping rule for measured runs only.
4. Ask "what next" of a fresh agent with the whole record, not "how to fix this line". The critic of direction read
   everything and answered with a sequence, agents, models and what would change the plan.

## B. Decisions with the owner

5. Bring a recommendation analysed with a critic, never a bare question (AGENTS.md's last principle now). From round 11
   on the owner took every critic-backed recommendation; each stop cost a turn. rnd: "a question for the user" in
   several places (SKILL.md:40, :63, :116).
6. Seal my own analysis before the critic returns; then say where the critic changed my leaning and why (round 11: it
   changed both, on the run directory and the value rule's reach).
7. When the critic's answer differs from what the owner approved on my interim leaning, bring it back before acting
   (round 11), and say which reading of a short reply (a one-word yes, okay or sounds-good (paraphrased)) I acted
   on, making the act reversible (its own commit).
8. Reversible items with a critic's agreement could proceed unless the owner objects; the owner's own values and
   irreversible steps wait. Not settled; the owner named the excess of decisions routed to them.
9. Standing words: the owner's word to launch critics without asking (paraphrased) covers critics, nothing else; a
   standing word applied beyond what it names removed reflection and other requirements in the first dense text, and
   the owner objected.
10. A plan that names its agents and models is the word for them; a changed plan is shown again (AGENTS.md Fan-outs).
    In sessions under this rule, `default` agents become questions (E183; round 7 P1, round 13 C-R turns 3 to 5).

## C. Honesty of claims

11. Say "a rule forbids it" rather than "I cannot" (I said I could not push to a branch; the owner called it untrue).
12. Never report done before the check; a push once ran ahead of the verifier.
13. A level of evidence on every behaviour claim; a claim like "the same as in rounds 2, 4 and 7" is checked before it
    is written (I caught one I had not checked).
14. Give arguments, not agreement; the owner called out nodding along and asked for critique of their own ideas.

## D. Trials

15. Name an arm by what it had: "host as configured (skills available, not selected)", never "host alone"; record
    exposure (available, selected, delivered, which copy's scripts ran). The owner caught the mislabel.
16. Statements and rule before the runs, read once by a critic of the rule. In round 13 it found three faults that
    would have decided the merge on things not rnd's: the operator never sent the plan's word to a plan with questions,
    the host arm was judged on duties it lacked, and the base held the list under test.
17. Read the first session's transcript for the harness only before starting the others.
18. Blind evaluators drift between passes (E168: one reader 31/1/0, another 27/5/0 on the same patch): compare arms
    within one pass, and always confirm; a confirmer moved cells in round 13.
19. A held-out case is written by a fresh agent that opened neither the skill nor its records, before any run; a case
    the text was worded against is spent.
20. The scripted operator's replies shape the measure: a first plan with questions needs the plan's word (R1Q), or B
    statements hang on a reply never sent.
21. Harness facts: subagents are forced to Sonnet, so strongest-model rows never ran strong; the turn-1 frame names a
    missing `AGENT.md`; Create caps were keyed by case name; `cp -r` and compound commands are denied.
22. No price limits (owner); a plan gives a rough estimate of agents, sessions and time for proportion. The owner
    asked why 20 sessions (paraphrased): pick the fewest that decide.
23. A session given rnd still ran the repository copy's gate (E184's failure recurred in round 13).

## E. Records

24. Record as you go: each round's evidence, briefs included, committed before the next round; a scratch directory is
    no record. An audit found briefs untracked.
25. The owner's chat is private: paraphrase, translate quotes and mark them, no Cyrillic in tracked files, a privacy
    reader before anything enters the repository; operator replies and sessions' text are not the owner's words.
26. Numbered iterations, never overwritten; `rounds.md` with a regression count per round. The count showed the loop;
    nothing in rnd says what a high count makes you do.
27. `answers.md` is written after the last change and before the auditor; I sealed it too early twice.
28. A defect found in passing goes to ISSUES.md and is not fixed in the change that records it (E185, E187).
29. Requirements of the owner live in one ledger with a source each (`requirements.md`); a rewrite is checked against
    it, not against memory.

## F. Text

30. Dense, structured (lists, tables), no caveats, a higher level of abstraction; a critic's or judge's finding
    rewords, moves or removes, and adds a line only with a run or the owner's words.
31. The gate is mechanical and accepts weak `moved` quotes (E180); a dispositions reader is needed, and script-matched
    answers were 23 of 40 false.
32. A writer that goes beyond its plan writes the next round's regressions (12 of round 10's 26 fell on round 9's
    lines beyond the critic's plan); record where it went beyond, and test those lines first.
33. Text quality is the hard problem; deterministic aids exist (the gate, `check.mjs`); next candidates: a lint for
    writing.md's rules and reader fixtures with known answers.

## G. Roles and mechanics

34. The coordinator writes no skill text; it briefs executors with paths and no expected answer; weight decides the
    model (Fable: architecture, direction, rules; Opus: writing, case, privacy; Sonnet: marks and fixed questions).
35. Parallel agents, but one writer of the git index at a time: wait for a writer's commits before committing.
36. The context compacts; write what lives only in context early; the transcript is the backup and a measure of what
    was lost.
37. The owner's language for replies is Russian; files in the language of the skills beside them.
