# Writer's return

Read: the brief, `K/references/writing.md`, `X/design.md`, `K/SKILL.md`, `K/references/reflection.md`, the two same
files in `X/base` (identical to K before the edit at every line below), `N/messages.md`, and `K/scripts/check.mjs`
from line 270 to 494. No shell command ran; the gate was not run. Nothing was edited but `K/SKILL.md` and
`K/references/reflection.md`; nothing was written but this file and `X/dispositions.md`.

## Changed lines

`K/SKILL.md`, part A (step 2; line 88 replaced, 89 and 90 rewrapped, 86 and 87 unchanged):

- 88: `   each part of the plan and each such line when it is done, and drop one only on the user's words. The run`
- 89: `   directory is private: before anything of it enters the repository or leaves the machine, start the privacy reader`
- 90: `   on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:`

`K/SKILL.md`, part C (Agents, the auditor's row, on the owner's word in `N/messages.md` items 5 and 6):

- 61: `| auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor) |`

`K/references/reflection.md`, part B (the auditor, its second table):

- 40: `- each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial,`
- 41: `  an agent, an accepted offer), with its line in the messages file or "no line": `done`, `left open` or `lost`;`

Line counts are unchanged in both files, so every other line keeps its number.

## Lines the gate lists, traced (level 2: check.mjs:304-319, :412-417, unrun)

- `SKILL.md:88` (base): "the line when it is done" stands nowhere now. Base :86, :87, :89 and :90 still stand as
  collapsed text.
- `references/reflection.md:40` (base): "it started (a check" stands nowhere now. Base :41, "left open or lost;" once
  collapsed, still stands at :41, so the design's "reflection.md:40-41" lists one line, not two.
- `SKILL.md:61` (base).

## Dispositions (`X/dispositions.md`)

```
moved | SKILL.md:88 | SKILL.md:88 | each part of the plan and each such line when it is done, and drop one only on the user's words. The run directory is private: before anything
moved | references/reflection.md:40 | references/reflection.md:40 | each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial, an agent, an accepted offer), with its line in the messages file or "no line": `done`, `left open` or `lost`;
moved | SKILL.md:61 | SKILL.md:61 | auditor | every route but Repair; the user asks | default | ordinary | [reflection.md](references/reflection.md#the-auditor)
moved | SKILL.md:61 | SKILL.md:18 | Create | a new skill, or a rewrite of a whole one
moved | SKILL.md:61 | SKILL.md:19 | Change | an instruction added, removed, moved or reworded
moved | SKILL.md:61 | SKILL.md:22 | Retro | a retro of a use of rnd; edits no skill
moved | SKILL.md:61 | SKILL.md:20 | Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9
moved | SKILL.md:61 | SKILL.md:124 | when the auditor's row holds, write `answers.md` as [reflection.md](references/reflection.md#the-answers) says, then start the auditor
```

Each quote stands within five lines of its named line, spans at most two lines there, and shares a word of four
letters or more with its lost line (check.mjs:401-407), traced, level 2.

## Why `SKILL.md:61` takes six lines, not one

The gate cuts a lost line at each table bar and semicolon and needs a shared word for every part
(check.mjs:296-299, :423-427). The new row's own words carry `auditor`, both `user` parts, `default`, `ordinary` and
`reflection`; they leave `Create`, `a Change`, `a retro` and `the evaluator's row holds` uncarried, so a single
`moved` line would fail. The extra lines name the places those parts now stand:

| Dropped condition | Covered by "every route but Repair" because | Places named |
|---|---|---|
| Create | it is a route | :61, :18 |
| a Change | it is a route | :61, :19 |
| a retro | it is a route; a retro's auditor still runs by "A retro" | :61, :22 |
| the evaluator's row holds | marked sessions run only in a route's work, and Repair's steps "1, 3, 4, 6, 9" hold none; every route that can run them takes step 8 (:18, :19, :21), which starts the auditor "when the auditor's row holds" | :61, :20, :124 |
| the user gave an instruction after the plan's word | Repair skips step 2, so it has no plan's word; a Repair the gate turns into a Change returns to step 2 | :61, :20 (the gate's part rule is met by `user` in :61 alone) |

All five stand covered, level 2; none was kept in the row.

## Open

- The `:124` line is the weakest: its shared word "holds" belongs to the auditor's row, and the evaluator's case
  reaches it only through :20 and :21. If the dispositions reader marks it `does not hold`, the design's answer is
  `retired` by `N/messages.md` item 5 (design.md section 1, "What the applying change owes besides").
- The format check, the gate and `node scripts/skills.test.mjs` were not run. The body's character room was not
  measured; in the body A adds 32 characters and C removes 82, by hand count; B adds 87 to `reflection.md`.
