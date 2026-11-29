# Fresh read of rnd on the retro request

Files opened (all under P): rnd/SKILL.md, rnd/references/reflection.md, research.md, writing.md,
claude/references/models.md, codex/references/models.md, prepare-feedback/SKILL.md. Not opened:
rnd/scripts/check.mjs and claude/references/external.md (reached only from steps 4 and 6, which the Retro route
skips), and the pages prepare-feedback and the model pages link onward.

Route taken: Retro (SKILL.md:22) - steps 1, 2, reflection.md "A retro", 9.

Counts: stops 1, guesses 9, two readings 5, idle 17 (an idle entry is a line or a range).

## stops

| File:line | Why |
|---|---|
| rnd/references/reflection.md:137-138 | `scorecard.md` must "enter" the record "where the repository's rules keep the research of the skill ... that use made or changed". The request gives `repo/`, a copy inside the session's folder, and names no live repository; the Retro route (1, 2, a retro, 9) has no step that says when the file moves, and SKILL.md:22 says a retro "edits no skill". I cannot tell whether to write into `repo/`, into another checkout, or nowhere, so I stop and ask. |

## guesses

| File:line | Why |
|---|---|
| rnd/SKILL.md:63 | Privacy reader runs when "a passage attributed to the user is to ... leave the machine". The report quotes the auditor's and request reader's rows, which quote the user, and goes to that same user; whether that counts as leaving the machine is not said. |
| rnd/SKILL.md:90 | The plan lists "the checks". The Retro route runs neither step 4 nor step 6 and names no check; I guess the item is empty. |
| rnd/references/reflection.md:36 | The auditor asks where the run left "the rules it worked under", but its reading list (28-34) holds no rules. The request supplies `skills/rnd/` and `repo/` (with its agent instructions); I guess both paths are handed over. |
| rnd/references/reflection.md:66 | A lens is not named when "its own rows of the scorecard show nothing taken in its last two runs". Which scorecard: the record of `notes` (new, so empty), of rnd, or this retro's run directory? I guess no rows exist and offer it. |
| rnd/references/reflection.md:106 | Scorecard columns "what stood or was taken" and "adopt, adjust or drop" on a retro, where nothing is applied and no rule says who decides the outcome; I guess I do. |
| rnd/references/reflection.md:114 | "that session ran on a host it reads": the session reaches me as an exported folder. prepare-feedback (its SKILL.md:26-32) reads sessions from host storage by id; the folder shows neither the host for certain nor whether the transcript still exists there. I guess it becomes a plan question. |
| rnd/references/reflection.md:115 | "ask the user to start it ... first; its return joins the auditor's": how long to wait, what to do when the user declines, and what "joins" means (given to the auditor, or set beside its tables in the report) are unsaid. |
| rnd/references/reflection.md:120-121 | `request.md` is taken "from that session's transcript, even where that use's messages file exists too". The request gives a third source, `prompt-*.txt` ("my messages"), which is neither the transcript nor that use's messages file. I guess `turns/` wins and the prompt files are unused. |
| rnd/references/reflection.md:127 | The request reader gets "the skill's folder with that use's change in place". Whether `repo/` already holds `diff.patch` applied or is the state before it is not shown by either file; I guess after. |

## two readings

| File:line | Why |
|---|---|
| rnd/SKILL.md:84 | "the repository's agent instructions": the repository this retro runs in, or `repo/`, the one that session worked in. Both hold such files, and "where they differ from these steps, they win" depends on which. |
| rnd/references/reflection.md:55-56 | "One that stands is fixed by what earns a line, and steps 4 and 6 run again where the route takes them, or it goes to the user in the report." On a retro (edits no skill): the section does not apply and everything goes to the report, or a standing finding about `notes` or rnd is fixed. |
| rnd/references/reflection.md:117 | "It gets no `answers.md`" beside "the whole run directory": that session was a Create, so its `work/` likely holds its own `answers.md`. Either the auditor is merely given none from this retro, or it must be kept from that file. |
| rnd/references/reflection.md:118 | The evidence lens "is offered when that use ran sessions"; its table row (reflection.md:71) says "ran sessions under a rule written before them". Two conditions for one offer. |
| rnd/references/reflection.md:133 | "What they return is the observation of a Change to rnd": the retro ends at its report and a Change is a later run, or the retro goes on into that Change. Also which rnd - the installed one or `skills/rnd/`, the copy that use worked by. |

## idle

| File:line | Why |
|---|---|
| rnd/SKILL.md:28-31, 33-34 | `<skill-dir>`, `<plugin-root>`, `<skills>`, `<dir>`, `<base>`, `<file>`: used only by steps 3, 4, 6, 7. |
| rnd/SKILL.md:36-42 | Facts: about values in `<dir>`; a retro edits none. |
| rnd/SKILL.md:57-60 | fresh reader, dispositions reader, critic of the rule, evaluator rows: no condition holds on a retro. |
| rnd/SKILL.md:68-77 | With no user: the request comes from the user. |
| rnd/SKILL.md:81-82 (second half) | "the skill's files in the language of the skills beside it": no skill file is written. |
| rnd/SKILL.md:92-95 | Create and rewrite items of the plan. |
| rnd/SKILL.md:100-124 | Steps 3 to 8: off the Retro route. |
| rnd/SKILL.md:126, 127, 133 | Report items for Research, "what changed", and Create/Change. |
| rnd/references/reflection.md:9-24 | The answers: a retro writes no `answers.md` (reflection.md:117). |
| rnd/references/reflection.md:34, 48-49, 60-61 | The `answers.md` item, table and count. |
| rnd/references/reflection.md:72-74, 76-84, 96-99 | from zero, prior art, combinations, critic of direction, rounds, merging several lenses. |
| rnd/references/reflection.md:139-142 | `sources.md` and `rounds.md` in the record. |
| rnd/references/research.md:1-151 | The whole method; only Privacy (152-156) bears on a retro, and it repeats SKILL.md:63. |
| rnd/references/writing.md:1-55 | Whole page: reached only through reflection.md:55, and a retro writes no skill line. |
| claude/references/models.md:5, 10, 12, 13 | orchestrate precedence and the strong, bulk and relay rows; only top and cheap are used. |
| codex/references/models.md:1-24 | Whole page, on a Claude host. |
| prepare-feedback/SKILL.md:13-24, 35-63 | Only its description and scope lines (4-5, 26-32) serve the test of reflection.md:114. |
