# Critic's return: the draft of the continuation review of rnd at 7a7c9d9

Paths: `R/` = `plugins/entrust/plugin/skills/rnd/` in the worktree `wt-head` (7a7c9d9); `draft.txt:N` = the printout.
I read the change since 9d2c878, the draft outside "Obligations across revisions", `helpers/obligations-changed.md`,
the task files, the previous decisions, the design standard and rnd's writing page. Nothing in any repository or
under the review folder was changed except this file.

## What I ran

All in the worktree, writing only under two `mktemp -d` directories.

- `node scripts/skills.test.mjs`: 12 of 12. `node plugins/entrust/evals/skill-check.test.mjs`: all 24.
  `check.mjs R --installed plugins/entrust/plugin`: 8 of 8. They agree with `logs/suites.txt`.
- **Reach probe** (mine; a script calling the exported `preserved`). A copy of rnd as `<base>`, with one line
  appended to its `SKILL.md` from each of the 51 other Markdown files under `plugins/entrust/plugin` (each line
  unique to its file). A line the gate does not list is carried by that file.

  | Script | `--installed <plugin-root>` | no `--installed` |
  |---|---|---|
  | check.mjs at 9d2c878 | 50 of 51 files carry | 49 of 51 |
  | check.mjs at 7a7c9d9 | 48 of 51 files carry | 40 of 51 |

  At 7a7c9d9 with `--installed` only `agents/relay.md`, `skills/review/scripts/page/README.md` and
  `skills/review/scripts/vendor/README.md` do not carry. Every sibling skill's `SKILL.md` and every sibling
  reference page carries, the plugin `README.md` too.
- The same through the command line: `<base>` = rnd plus one line of `skills/swarm/SKILL.md`, one line of the
  plugin `README.md` and one control line. `node check.mjs R --against <base> --installed plugins/entrust/plugin`
  lists only the control line (`1 line(s) lost`, exit 1). Without `--installed` it lists all three.

Not reached: `plugins/entrust/research/2026-11-30-skill-review/` (plan 8, design v3b, messages items 36 to 41) is not
on disk, so the owner's words are known to me only through `change-1-plan.md`, `change-1-word.md` and `change-2.md`.
No session followed the skill. I did not sample the scripted `preserved` rows of the obligations table.

## The five strongest points against the draft, ranked

### 1. Requirement 48 is not "met, run and seen": on rnd itself the narrowed gate still counts nearly every sibling page

- The draft: requirement 48 "met, run and seen" (`draft.txt:58`), verdict "объём шлюза сужен с проверкой запуском"
  (`draft.txt:10950`), B75 and B79 Keep (`draft.txt:11704`, `:11708`), `gate-scope-text` closed
  (`draft.txt` Coverage, the export paragraph).
- Its evidence is probe 1 (`logs/probe.txt:1-6`): a toy skill `sk/a` and a sibling that nothing links.
- The code: `R/scripts/check.mjs:386` narrows `roots` to `[root]`, and `:389` then adds
  `held(makeSkill(dir, { installed }), excluded)`. `held` (`:184-199`) is rule 12's set: it follows links
  transitively anywhere inside `skill.installed`, and `skillAt` defaults `installed` to the skill's parent
  (`:51`). rnd links `../review/SKILL.md`, `../review/references/report-data.md`, `../claude/references/…`,
  `../codex/references/models.md` (`R/SKILL.md:52`, `:65`, `:111`, `:124`), and those pages link on.
- Result (table above): with the command step 4 prescribes for a skill in a plugin (`R/SKILL.md:112`), the change
  moved the count from 50 to 48 of 51. A line of rnd moved into `skills/swarm/SKILL.md` or the plugin `README.md`
  lists nothing. The owner's answer was "строка остаётся в `<dir>` или на общей странице по ссылке — сузить скрипт"
  (`previous/decisions-0df2d5ad9b.json:88`); the plan said "not in sibling skills" (`change-1-plan.md:21`).
- The two links that the same Change added (`R/SKILL.md:65`, `:123-124`) are part of what reaches the rest.
- The reviewer met the reverse side and set it aside without measuring it: `stages/3-decisions.md:10-11`
  ("перенос факта на связанную страницу другого навыка диспозиции не требует — это вариант keep-narrow дословно").
  The previous record called the neighbours' share small because it counted `near` only
  (`previous/review.json`, finding `gate-scope-text`).
- Test gap: the suite pins an unlinked sibling only (`plugins/entrust/evals/skill-check.test.mjs:283-299`,
  `:326-345`); no case has a sibling page reached through another skill's page. The case at `:383-400` pins
  transitive carrying through plugin-level shared references, so transitive reach itself is wanted somewhere.
- Text beside it: `R/SKILL.md:119` still says "stands nowhere in `<dir>` now", and the contract comment says "a page
  its skills link" (`R/scripts/check.mjs:272-273`), which reads as a direct link.
- What it should become: a finding with the run, requirement 48 not met (or met for an unlinked sibling only),
  and a question for the owner: does a sibling skill's page reached through links carry a line of `<dir>`, or
  only a page `<dir>` links itself, or only shared pages outside any skill?

### 2. The decided-mark rule lets the session park a dispositions reader's `does not hold`; the draft filed only where the file lies

- The rule: `R/references/reflection.md:72-75` applies "wherever this page or the steps send a mark to the user".
  Step 7 sends one: "Restore each `does not hold`, or put it to the user as a question" (`R/SKILL.md:129-130`).
- Every `retired` disposition is, by step 6, a matter "the user already decided by an attributable decision"
  (`R/SKILL.md:120-122`). A `does not hold` on one is the reader saying the decision does not cover the fact. The
  session that wrote the disposition now judges "already decided" and "no new fact", and the mark stays in the
  return; the gate has already exited 0.
- That meets two places the draft treats as settled: "your judgement overrides none" (`R/SKILL.md:68`) and
  requirement 47, where the owner's answer rests the other duties of a `retired` line on the dispositions reader
  (`previous/decisions-0df2d5ad9b.json:73`; `R/SKILL.md:122-123`).
- The draft has the ingredients and stops short: the judgement is named as a supporting remark inside
  `return-file` (`draft.txt:10984`) and as a cost line of the mechanism (`draft.txt:11191`); scenario 1 lists step 7
  as "read" with no conclusion (`draft.txt:11238-11239`). The fix of `return-file` is about the file only.
- By the design standard a cost the owner may not want goes to them as an idea or question, "never only in
  Details". The owner asked for the ritual (`change-2.md:7-8`, `:15`), so this is a question, not a defect: does
  the rule cover step 7's marks, and who says a matter is decided: the session, or the agent that holds the user's
  messages (the auditor reads them first, `R/references/reflection.md:44`; the dispositions reader gets their path,
  `R/SKILL.md:125-126`)?

### 3. The skill reviewer row is kept whole though half of it copies review's own rule and has already been re-edited twice

- B6 Keep (`draft.txt:11319`), reason: `offer` asks "with what it could show" and step 2 asks a rough estimate.
- The cell `R/SKILL.md:65` holds, besides the link: when review continues and when it runs whole, who reads
  ("one reviewer and its checking agents", "several agents"), and two time notes ("not yet timed", "about an hour").
  review owns all of that: `skills/review/references/skill.md:19-21`, `references/plan.md:27-28`, `SKILL.md:23`.
- Change amplification is on record inside this very change: the row was written in b627fcc, rewritten in 4a96de8
  ("rnd's offer row and orchestrate's reviewer rows follow") and again in 36ae5ce ("rnd's offer promising a
  continuation wherever a whole record exists") to stay in step with review.
- The draft applies the opposite standard elsewhere: challenge 2 praises step 6's link for not copying review's rule
  (`draft.txt:11724`), and idea 3 sends a one-sentence overlap with orchestrate to the owner by writing.md:15
  (`draft.txt:11082`). The mechanism card names the cost ("оценка времени, которая устареет", `draft.txt:11204`) and
  no idea or finding carries it.
- "not yet timed" is a note on the skill's own history, which `R/references/writing.md:19` rules out; `offer` puts
  "what it could show" in the plan (`R/SKILL.md:48-49`), and no other row keeps its cost in the cell.
- Divide the block: agent, condition, start, model and the link to review stand on change-1-plan edit 1 and hold;
  the continuation rule, the staffing and the two time notes do not hold by the stated reason.

### 4. "Questions: none" and "семь из восьми ответов внесены верно" contradict the draft's own items

- Open choices sit inside fixes: `return-file` ("решить по слову плана 8, входят ли возвраты … в запись",
  `draft.txt:10986`) while the target already states the outcome (`draft.txt:10962`); `privacy-rerun` ("либо
  записать в D29", `draft.txt:11031`); the Change route's edge "что сессия делает с его ответами в этом прогоне,
  строка не говорит" (`draft.txt:199`) and hand check 5 (`draft.txt:11096`) have no finding and no question.
  The standard: "An unresolved tradeoff goes to the owner as a question."
- Requirement 38 stays "proposed by the author, to confirm; not checked" (`draft.txt:62`) though the draft says
  requirement 42 replaces it and bases the mechanism on 42 (`draft.txt:11120`). It is either gone or a question.
- The verdict counts seven of eight answers as entered correctly (`draft.txt:10950`); the draft's own requirement
  46 (question 7, second half) fails by `privacy-rerun`, and question 10 is point 1 above.
- B7 is Keep (`draft.txt:11326`) while scenario 1's target does not make the edit at `R/SKILL.md:67-68`
  (`draft.txt:11239`): by the draft's own walk the clause is one of the places `step8-chain` wants gone.

### 5. Two fixes add a mechanism or a line where something existing already serves

- `return-file`, fix: "возврат каждого агента сохраняется файлом в каталоге прогона" (`draft.txt:10986`). That is a
  new duty for nine rows on every route to serve a rule that fires on some marks. `scorecard.md` already exists,
  already enters the record through the privacy reader, and the report already names it
  (`R/references/reflection.md:123-128`, `:152`); a parked mark written there, with its agent, reaches "the record"
  as plan 8 words it (`change-2.md:7-8`) with no new file and no new duty. The draft does not weigh it.
- `privacy-rerun`, first alternative: a line telling the session to rerun a stopped privacy reader on the strongest
  model. The one recorded occurrence shows the session doing it without a line (D29's evidence,
  `plugins/entrust/DECISIONS.md:364-368`), and the draft itself says a reasonable session reruns
  (`draft.txt:11029`). By `R/references/writing.md:7-13` a line needs a failure a run showed, and the model is
  trusted. The second alternative (say so in D29) costs no line and should be the recommendation.
- The route map misses a duty the change created: B34 now makes the record cover Research
  (`R/references/reflection.md:150-152`), so `scorecard.md` enters the repository on Research and the privacy
  reader's row holds (`R/SKILL.md:63`). The Research route (`draft.txt:219-274`) has no privacy reader step, while
  Create, Change and Retro have one.

## Requirements no source states, and what is kept only for them

Sources I could read: `task.md`, `discussion.md`, the two Change files, the decisions export.

| Text | What states it | Kept only for it |
|---|---|---|
| "Only one that brings a fact the user did not have when deciding goes to them" (`R/references/reflection.md:74-75`) | commit 612a802's title; plan 8 item 4 as quoted (`change-2.md:7-8`) has no exception. Requirement 51 in the draft omits it; meaning B27.3 states it | the session's second judgement ("new fact") |
| Step 9 names `scorecard.md` and the count of departures (`R/SKILL.md:143`) | commit ad09cac: "the meanings reader's finding 16". A reader's finding adds a line only with a run or the user's words (`R/references/writing.md:9-11`). The draft gives the bullet requirements 19, 22, 1, 51 and no source for these two parts | a second place for `reflection.md:128` and `:81-82` |
| "removes one only as Facts allows" (`R/references/writing.md:9`) | commit 612a802's body, read from the owner's item 39 ("an inconsistency … should be fixed"). No requirement of the draft carries it; `facts-link` judges the link target only | nothing more |
| Requirement 38 | the author of #128; replaced by 42 per the draft itself | nothing; the row should go or become a question |
| "When orchestrate is loaded too…" (`R/SKILL.md:53`) | merge of #143; the draft says so and files idea 3 | agreed with the draft |
| Time notes in the reviewer row (`R/SKILL.md:65`) | none; the plan's edit 1 names `offer`, `strongest`, the review and `previous` (`change-1-plan.md:10-11`) | point 3 |

## The unit that makes the most decisions: the gate's "files now" (`preserved`, `R/scripts/check.mjs:372-395`)

Its decisions: whether `<dir>` is a skill or a folder of skills (`:375`, `:386`), what is excluded (`:378`, `:384`),
which roots pass (`:387-388`), what outside the roots carries (`:389`, delegated to rule 12's `held` and to
`skillAt`'s default boundary at `:51-53`, replaceable through `makeSkill`).

Another arrangement: the gate owns its own walk. A page outside `<dir>` carries when a file under the roots links
it, and the walk goes on from a page only while that page is not inside another folder that holds a `SKILL.md`.
`held` stays rule 12's alone. By principle 1 the two walks look alike and serve different rules.

The change walked through both: the owner's answer to question 10 ("a line stays in `<dir>` or on a shared page it
links, not in sibling skills").

| | As written (2e966bc) | Own walk |
|---|---|---|
| Edited | `check.mjs:386`; comments `:272-273` and `:379-381`; three test cases and one new (`skill-check.test.mjs:283-299`, `:326-345`) | `check.mjs:389` and a walk of about eight lines; one comment; the same cases and one more (a sibling page reached through a sibling page carries nothing) |
| Read to make it safely | `near`, `excluded`, `roots` (`:382-388`); `held` (`:184-199`); `listed` (`:161-164`); `skillAt`'s default (`:46-54`); the Claude adapter's `claudeSkillAt` (`claude/scripts/check-skill.mjs:36`), since `makeSkill` is injected; and the plugin's link graph, which no code shows | `links` (`:141-154`), `contained` (`:38-44`), `listed`; rule 12 is not read |
| Outcome on rnd, `--installed` | 48 of 51 other files carry | 5 pages carry: the three `claude` and `codex` pages, `review/SKILL.md`, `review/references/report-data.md` |
| Kept behaviour | the case at `skill-check.test.mjs:383-400` | the same case: its pages lie in the plugin's `references/`, in no skill |
| Lost | nothing | a fact moved two links deep into a sibling skill needs a link from `<dir>`, which the printed hint already asks ("keeps a link from the page it left", `check.mjs:482`) |
| Unknown | | whether a sibling's `SKILL.md` linked from `<dir>` should carry at all: the owner's question of point 1 |

The draft's own walk (scenario 1, the mark rule) is sound as far as it goes; its target still leaves the session as
the judge of "decided" (point 2).

## Kept lines changed since 9d2c878: what I would not have written

| Block, lines | Construct | Burden, by the standard's leads | Does the Keep reason hold? |
|---|---|---|---|
| B1 `R/SKILL.md:1-13` | version only | none | holds |
| B2 `:14-23` | "changes no file of the skill" | none; the cell says "the skill" where a comparison studies two | holds |
| B6 `:65` | review's continuation rule, staffing and timing copied into the cell | reaches into another unit's rule; three edits in one change series | holds for the row, not for the copied half: divide (point 3) |
| B7 `:66-69` | "as reflection.md allows" | one of five places of one rule (`:67-68`, `:142`, `:143-144`, `reflection.md:72-75`, `:79-80`); the draft counts four and misses `:142`, "each agent's marks", which the rule also overrides | does not agree with scenario 1's target (point 4) |
| B8 `:70-81` | "Each line the gate lists then stays where it stood" | none I would change. A consequence no meaning states: step 6 says "until it exits 0", so the line is put back, and a named edit that rewords or removes a line cannot land without the parent's word | holds; the owner chose it |
| B9 `:82-86` | lines unchanged | none | holds |
| B18 `:125-126` | four paths | none; the loss of the export's record is in the accepted tradeoffs | holds |
| B22 `:138-149` | the new bullet `:143-144` | a second place for three facts `reflection.md` owns (`:128`, `:81-82`, `:73-74`), against writing.md:15; three things in one bullet; no condition, though on Repair there is no `scorecard.md` and no auditor, and neighbours carry theirs ("for Research", "on Create and Change") | holds for the other eight bullets; divide `:143-144` out. The block's text says the first two parts "раньше требовала только reflection.md" and does not judge it |
| B34 `R/references/reflection.md:148-157` | one sentence with three cases ("makes or changes, on Research…, on a retro…") | a choice written as prose where writing.md:28 asks a table or bullets; minor | holds; the route map lacks the privacy step it creates (point 5) |
| B75 `R/scripts/check.mjs:268-304` | "a page its skills link" (`:272-273`) | the comment hides that the reach is transitive and takes in whole sibling skills; an unknown unknown for the next editor. Line `:277` is left ragged by the edit | does not hold for `:272-273` |
| B75 with B79 | the scope rule written twice in one file (`:272-273`, `:379-381`), again in `R/SKILL.md:119` and in two test titles | 2e966bc edited both comments; the step's sentence was left behind | the reason does not mention it |
| B76 `:305-329` | code unchanged | nothing beyond idea 2's unused `dir` parameter | holds |
| B79 `:369-395` | `:389`, the gate's scope handed to rule 12's `held` | one function, two rules; the change's outcome depends on code the diff does not touch (point 1) | does not hold: the reason says the scope is narrowed as the owner decided |
| B79 | `near` as a closure for one branch (`:382-383`) | the draft has it in idea 2; agreed | |

Meanings: B2.9, B6.1 to B6.6, B7.1, B7.2, B8.9, B8.10, B18.1, B18.2, B22.6 to B22.8 and B34.1 to B34.8 are true of
their lines. A duty of the lines with no meaning: the route conditions missing from `:143-144` are not a duty the
text states, so no meaning is owed; B34's consequence for Research is a missing route step, not a missing meaning.
The code blocks B75, B76 and B79 have no meanings in the printout, so the one behaviour change of the script
appears in no row of "Obligations across revisions": route 6 lists seven SKILL.md meanings, all `preserved`
(`draft.txt:10773-10930`), and the row "Шлюз перечисляет каждую строку … которая теперь не стоит нигде в `<dir>`"
is `preserved` by line match while what the script counts as "now" changed.

## Where I found nothing to argue

- The six fates in `helpers/obligations-changed.md` that are `lost` or `changed`: each matches the diff and the
  owner's answer it cites; the two `lost` facts are the ones the owner declined to restore (`change-2.md:15`).
- The count of findings: sixteen carried, five new, four closed adds up to the twenty of the export, apart from
  `gate-scope-text`, whose closing point 1 disputes.
- `model-rule-rows`, `attributable-term`, `facts-link`: the places say what the draft says.
- B1, B2, B8, B9, B18 as kept.
- The rejection of challenge 1 (no step names the skill reviewer) is weaker than stated, since steps 3 and 8 do
  name the other `offer` agent, the lens; I would not make it a finding on reading alone.
