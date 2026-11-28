# Round 11: the third architecture critic's brief, as sent

The one change from the brief as sent: absolute paths are replaced by what they name.

## Brief

You are fresh. The repository root is the working directory. Edit nothing in it. Write your return to
OUT=<a file in the coordinator's temporary directory>
and open nothing else in that directory. Another agent is editing `rnd/references/reflection.md`'s lens table (its prior art
and combinations rows) and `rnd/references/writing.md`'s fresh reader section while you read; those lines are not
yours, and line numbers near them may shift.

The skill is `plugins/entrust/plugin/skills/rnd/`. The owner decided this round that the run directory is always a
temporary folder outside the repository, and that `sources.md` and `scorecard.md` are written there and enter the record
of the skill the run makes or changes where the repository's rules keep one
(`plugins/entrust/research/2026-11-28-rnd-dense/messages.md` item 16;
`plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-round11.md`, which recommended it and left
the questions below in its last section).

1. Where `effect` is written. `references/reflection.md`, "The scorecard": "`effect` stays empty until a run tests what
   was taken; that run writes `held` or `refuted`." A later run cannot rewrite an earlier run's file in this repository
   (AGENTS.md, "Research runs": "never overwritten"), and in a repository with no record the earlier file is gone.
2. Whether every rnd run of Create or Change in this repository leaves a research run (`plugins/<name>/research/<date>-<slug>/`,
   AGENTS.md "Research runs"), so that its `sources.md`, `scorecard.md` and readers' returns are kept and a later run
   finds them; or only some runs do, and which. AGENTS.md does not define a research run. See also the first critic's
   "What I could not settle" item 1, and `plugins/*/research/README.md` for what runs exist.
3. AGENTS.md's "Design principles" bullet ends: "A recommendation to the owner rests on an analysis of that item — its
   options judged by these principles and an outside critic; without one, the item goes to the owner as a question."
   The owner has now said that what reaches them should be recommendations already discussed with a critic, not
   questions. Does that sentence need a change, and which?

Read: rnd's `SKILL.md` and `references/reflection.md` whole; `AGENTS.md` whole (its "Research runs", "Everything
gathered for research is private", "Portable workflows", "Flags" and "Design principles" bullets are the measure);
the run's `rounds.md`, `messages.md` and `requirements.md` (the owner's requirements, each with its source); the old
reflection page, `git show origin/main:plugins/entrust/plugin/skills/rnd/references/reflection.md`; and the research
indexes. Open anything these send you to.

For each question:
- list the options, removal among them;
- judge each by the principles and by what the records show (a run, or the owner's words); name what each option
  breaks or costs, and which unit owns the fact (rnd, AGENTS.md, or another);
- recommend one, and give the change exactly: the file, the line as it stands, and the line after. Prefer rewording or
  removing to adding; a line added needs a run or the owner's words behind it, named. Say whether it changes a value
  the owner set.
Say what you could not settle from the files. Reply with one line per recommendation and the path of OUT.
