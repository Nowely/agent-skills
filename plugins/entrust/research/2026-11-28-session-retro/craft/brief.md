# Writer: two lines of trial craft in rnd's research method

V=V

The owner approved this work (`plugins/entrust/research/2026-11-28-session-retro/goal.md` item 4) and is away: they
cannot answer permission prompts, so run only these kinds of shell commands, each on its own (no `cd x && y`, no `;`,
no variables): `git -C the repository ...`, `node <script> ...` with absolute paths, `ls`, `mkdir -p`; use
Read, Edit, Write, Grep and Glob for everything else (a copy of a folder can be made with
P/tools/copy-dir.mjs, read it first).
Repository the repository, branch claude/wonderful-clarke-dcuqt2. Follow `AGENTS.md` (one theme per commit,
the message a sentence that says what changed and why, no attribution trailers, no Cyrillic, no absolute paths in
tracked text). Do not push.

The change, as an architecture critic gave it (V/fork/arch-return.md, section 4, the "trial craft" row): two lines in
`plugins/entrust/plugin/skills/rnd/references/research.md`, each with the run behind it:
1. In "Record before the measured runs": the statements and the rule are read once by a fresh critic of the rule, on the
   strongest model, before any run, and its rewordings are taken or answered. Behind it: round 13 of the dense-rnd run
   (`plugins/entrust/research/2026-11-28-rnd-dense/r13/rule-critic.md`, three faults that would have decided the merge
   on things not rnd's) and the fork test (`plugins/entrust/research/2026-11-28-session-retro/forks/rule-critic.md`,
   seven).
2. In "Assess": arms are compared within one evaluator's pass, with its confirmer, never against a count another
   evaluator gave. Behind it: E168's shipped text marked 31/1/0 by one evaluator and 27/5/0 by another
   (`plugins/entrust/research/2026-11-28-rnd-dense/r13/statements.md`, B5; `.../2026-11-28-session-retro/forks/candidate.md`).
Write each by rnd's `references/writing.md` (dense, no hedge, a line earned by the run named; reword or extend an
existing line before adding one). If the critic of the rule needs a row in rnd's Agents table (`SKILL.md`, "Agents")
to be started, add the row and say why; if not, do not.

By rnd's own steps: copy `plugins/entrust/plugin/skills/rnd` to V/craftbase first; edit; run the format check and the
gate against V/craftbase with a new dispositions file V/craft-dispositions.md (`moved` with a quote from the text now;
never `retired` on your judgement), until each exits 0; then `node the repository/scripts/skills.test.mjs`.
Add one bullet under `## Unreleased` in `plugins/entrust/CHANGELOG.md`. One commit for the rnd change with its
changelog bullet. Reply with the commit, the lines as written, the gate's last line, and the dispositions.
