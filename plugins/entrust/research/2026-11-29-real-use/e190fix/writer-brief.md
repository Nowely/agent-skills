# Writer: close E190 and E195 in rnd, by rnd's steps

You are fresh: you wrote none of this. Work in the repository <the coordinator's checkout of the repository>. Edit only these files:
`plugins/entrust/plugin/skills/rnd/SKILL.md`, `plugins/entrust/plugin/skills/rnd/references/reflection.md`,
`plugins/entrust/ISSUES.md` and `plugins/entrust/CHANGELOG.md`. Write your working files only under
<the change's scratch folder>/. Do not commit, push or branch. Agents you start, if any, run on Opus.

## The request

Close two entries of `plugins/entrust/ISSUES.md` with one change to rnd:
- **E190.** What the critic of direction reads, and what it must not open, stands nowhere.
- **E195.** Five lines of rnd start a lens by its row in the lens table, and the critic of direction has no row.

The owner's word on the one fact in question (`<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/messages.md` item 8): retire only the claim that evidence and from
zero are one lens, and keep the condition naming both lenses. No other fact of rnd changes; a line the gate lists as
lost needs a disposition that keeps its fact or quotes the user's words.

## What to read first

- rnd whole: `SKILL.md` and `references/reflection.md`, and `references/writing.md`, which says how rnd's text is written.
- The two entries in `plugins/entrust/ISSUES.md`.
- The earlier attempt, a fresh session's change that did not land: the `reflection.md` hunk of
  `<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/line2/S1/diff.patch`. Also read why it did not land: the `part` rows of
  `<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/line2/retro/request-reader.md`. The new change must answer both:
  - **Seals.** Say whether the evidence row's limits and the from-zero row's own seal still bind the critic.
  - **Second start.** The critic also starts after a round of regressions, before step 3, when `answers.md` does not
    exist yet. Its reads must hold there too.

## The choice to make

Pick one, by the repository's design principles (the last bullet of `AGENTS.md`: removing beats adding, each fact has
one owner). Say in your return which you took and why:
- **(A)** Reads and seals in the sentences that offer the critic, and the five lines that start a lens by its row
  name the critic too.
- **(B)** A row for the critic in the lens table, with its condition, its moment, what it reads and what it must
  not open. The five lines then cover it, and the two sentences that offer it point to the row.

## Steps

1. Make the change.
2. Run the format check: `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd`.
3. Run the gate against the base copy:
   `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md`.
   Write `dispositions.md` first, empty or with one entry for each line the gate lists, in the form the gate asks
   for. Run the gate again after the last edit and after the last write of `dispositions.md`.
4. Run `node scripts/skills.test.mjs`.
5. Remove E190 and E195 from `ISSUES.md`. Add one line to the CHANGELOG's `## Unreleased` that names both and
   says no session has run on the change.

Return, in <the change's scratch folder>/writer-return.md:
- the choice and why;
- the diff of rnd;
- the outputs of the format check, the gate and the suite, run after the last edit;
- each line the gate listed, with its disposition.

Reply with the choice, the gate's count and the suite's result in at most five lines.
