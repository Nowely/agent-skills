# Round 11: the architecture critic's brief, as sent, and the coordinator's analysis sealed before its return

The one change from the brief as sent: absolute paths are replaced by what they name.

## Brief

You are fresh. The repository root is the working directory. Edit nothing in it. Write your return to
OUT=<a file in the coordinator's temporary directory>
and open nothing else in that directory.

A fresh reader followed the skill `plugins/entrust/plugin/skills/rnd/` on a Create request (a new skill `translate`
in the plugin terse) and marked where it read two ways. Its return is
`plugins/entrust/research/2026-11-28-rnd-dense/readers/fresh-reader-06.md`; read its items 1, 2, 11, 12 and 13 at
their places. Two questions there are the owner's to decide, and the owner asked for a recommendation on each:

1. Where does a Create's run directory live, and where do `sources.md` and `scorecard.md` (rnd's
   `references/reflection.md`, "The scorecard" and "The record") live, in this repository and in a repository where rnd
   is only installed?
2. Does the rule "A value changes only on the user's words naming the new value" (`rnd/SKILL.md`, "## Facts") cover
   values in files the run edits outside the skill, such as terse's `plugin/README.md` saying the plugin has four
   skills, all invoked by the user?

Read: rnd's `SKILL.md` and `references/reflection.md` whole; `AGENTS.md` whole (its "Research runs", "Everything
gathered for research is private", "Portable workflows", "Flags" and "Design principles" bullets are the measure);
the old reflection page, `git show origin/main:plugins/entrust/plugin/skills/rnd/references/reflection.md`,
for what the scorecard and the sources table were for; the earlier architecture critic's table,
`plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md`, rows 5, 6 and 11, for what
the records show they did; and `plugins/terse/plugin/README.md` and the layout of `plugins/*/research/`. Open anything
else these send you to.

For each question:
- list the options, at least three, removal among them;
- judge each by AGENTS.md's design principles (minimalism, no crutches, one owner for each fact, a page says what the
  code does) and its portability rule, and by what the records show the part did; name what each option breaks or
  costs, and which unit of the repository owns the fact (rnd, AGENTS.md, or another);
- recommend one, and give the change exactly: each file, the line as it stands, and the line after. Prefer rewording
  or removing a line to adding one; a line added needs a run or the owner's words behind it, named.
Say what you could not settle from the files. Reply with your two recommendations in one line each and the path of OUT.

## The coordinator's analysis, written before the critic returned (2026-11-28)

Q1. Where a Create's run directory and the skill's record live.
Three facts share two words: (i) the run directory of a Create; (ii) sources.md, the made skill's sources, read by the
next run on that skill; (iii) scorecard.md, rows for rnd's own parts (answers, auditor, lenses), read by the next
plan's lens exclusion and by rnd's owner (old page: "judged across runs by the owner of this skill").
Options: A every rnd run is a research run (heavy: numbered drafts, rounds.md, commits for every small Create);
B only Research-route runs and runs with trials are research runs, others temporary; C split by what each file
serves: sources.md in the made skill's record, scorecard.md in rnd's record, the run directory where the repository's
rule puts it, and AGENTS.md (not rnd) says which runs are research runs; D remove the cross-run reads (sources.md
condition, the exclusion) — the owner accepted them in round 9, so not mine to recommend.
Lean: C, with B as AGENTS.md's answer for this repository. rnd stays portable; the repository owns the location.
Doubt: a global scorecard suppresses a lens across different skills after two empty rows; and a stable per-skill
place does not exist in a per-run dated layout, so AGENTS.md needs one path.

Q2. Does the value rule cover other files the Create edits (terse README "four skills").
Options: A every file, each consequence a plan question (friction); B every file, and a plan that names the value,
old and new, is the user's word once approved (one reworded Facts line); C only the skill's own files (the E168 run
shows values lost outside the skill: present rnd restated a value in orchestrate without its condition).
Lean: B.
