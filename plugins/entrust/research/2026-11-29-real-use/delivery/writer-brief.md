# Writer: the request reader at delivery, and open lines in the last report

You are fresh: you wrote none of this. Work in the repository <the coordinator's checkout of the repository>. Edit only
`plugins/entrust/plugin/skills/rnd/SKILL.md`, `plugins/entrust/plugin/skills/rnd/references/reflection.md` and
`plugins/entrust/CHANGELOG.md`. Write your working files only under <the change's scratch folder>/. Do not commit, push or branch.
Agents you start, if any, run on Opus.

## The request

The owner's words (`<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/messages.md` items 13 and 14, paraphrased): include the request reader at delivery, not only in
a retro; and one session's finding is enough to change rnd when the change is potentially useful. Two changes, one
theme, the delivery:

1. **The request reader at delivery.** rnd starts its request reader only in a retro (the Agents table's row; its
   brief is the paragraph "The request reader gets" in `references/reflection.md`, "A retro"). Make it run at the
   delivery of work that changes a skill, Create and Change, too. It reads the user's words against what was
   delivered, before the work is reported. Its `part`, `not met` and `unknown` rows are answered before the
   report or named in it. Keep one owner for the reader's brief: one paragraph, linked from each place that starts
   it. `answers.md` is written after the run's last change and before the auditor (`references/reflection.md`, "The
   answers"). So place the reader where a change it causes still comes before `answers.md`.
2. **Open lines in the last report.** The report names each line of step 2's messages file still open at the end: a
   part of the plan, or a promise or start outside it, not marked done.

The evidence for both:
- `<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/result-2.md`. The full route passed, and only the request reader, in a retro, found two `part` rows about the
  text.
- `<the coordinator's checkout of the repository>/plugins/entrust/research/2026-11-29-real-use/result-3.md`, reading 4. The last report said nothing was open while two offers were.
- `<the coordinator's scratch>/e190fix/request-reader.md` and `request-reader-2.md`. A request reader run at delivery by hand found `part`
  rows that were then fixed before landing.

No other fact of rnd changes. A line the gate lists as lost needs a disposition that keeps its fact.

## Steps

1. Read rnd whole first: `SKILL.md`, `references/reflection.md`, and `references/writing.md` for how rnd's text is
   written. Then make the change, by the repository's design principles (the last bullet of `AGENTS.md`).
2. Run the format check: `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin`.
3. Run the gate: `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --against <the change's scratch folder>/base --dispositions <the change's scratch folder>/dispositions.md`.
   Write `dispositions.md` first, and run the gate again after the last edit and the last write of it.
4. Run `node scripts/skills.test.mjs`.
5. Add one line to the CHANGELOG's `## Unreleased` naming both changes. Say that no session has run on the change,
   and cite the evidence above by repository paths: the e190fix records will live at
   `research/2026-11-29-real-use/e190fix/`.

Return, in <the change's scratch folder>/writer-return.md:
- where the reader now starts, and why there;
- the diff;
- the three checks' outputs after the last edit;
- each line the gate listed, with its disposition.

Reply in at most five lines.
