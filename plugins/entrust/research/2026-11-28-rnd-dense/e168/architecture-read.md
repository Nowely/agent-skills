# Architecture read of the dense rnd (Fable), round 2; objections went to the open list, none blocked
# Architecture read of the dense rnd: return of critic C

Read: `wip/rnd-dense` (commits a623b96, 8d525c8, 4eb936d) against `origin/main`, under
`plugins/entrust/plugin/skills/rnd`; `v8/writerB-brief.md`; README.md, direction.md, messages.md, rounds.md,
statements.md and the file lists of e117's patches on `claude/wonderful-clarke-dcuqt2`; the architecture critic's
section of main's `references/critics.md`. Not opened: `plugins/entrust/ISSUES.md`, anything else under `v8`, any
session transcript. Edited nothing in the repository; the runs below were made on `git archive` copies under
its scratch copies (not kept).

Addresses: **N** = the file on `wip/rnd-dense`, **M** = the file on `origin/main`, both under
`plugins/entrust/plugin/skills/rnd/`; **D** = direction.md on the research branch. Levels as AGENTS.md defines them;
an unmarked claim is level 1.

## Verdict

**No `blocks`.** The four carriers are in the text, the four checks the writer's brief names pass (level 3:
`check-skill.mjs`, `check.mjs --installed`, `scripts/skills.test.mjs` 12 of 12, `evals/skill-check.test.mjs` 24 of
24), and nothing in the text is written toward a case. Sixteen objections go to the open list. L1 is the one to
weigh before the held-out case is spent, because a held-out case is spent once and L1 was made to happen on the
shape that case is said to have.

Strongest alternative, stated before judging (critics.md's order): D:134-136, "keep the present body ... delete
step 9 and the pages nobody opened, and stop. That is one Change, not a rewrite". The held-out test has the present
rnd as an arm, so the test itself decides between the two; I do not hold it against the new text.

## 1. Does it keep what carried the outcome, in a form a model will act on?

| Carrier (D:53-58) | In the new text | Acts on it? |
|---|---|---|
| A value changes only on the user's words | N/SKILL.md:37 "A value changes only on the user's words naming the new value." | yes; same words C1 cited (D:31) |
| A fact is never removed to make the change smaller | **absent as a rule.** M/SKILL.md:168-169 "is never removed to make the change smaller" has no line in N. "removes no fact" stands only inside the delegated-choice bullet, N/SKILL.md:39 | see L2 |
| Delegated choice | N/SKILL.md:39 "A choice the user leaves to you keeps both and removes no fact." M/SKILL.md:173-174 said "keeps it" (the owning file's value) | "both" has no antecedent inside its own bullet; see L3 |
| Disagreeing places | N/SKILL.md:38 "Two places that disagree are a question for the user, never a merge." This **reverses** M/SKILL.md:171-172 "the owning file keeps its value and the other links it" | yes, and the reversal has a run behind it: M1 kept its value change by "one owner" and "do not contradict the owner" (D:24), which is what M's line and the gate's old print told it (level 2) |
| Reader with one question naming conditions | N/SKILL.md:61-63 "does every fact and condition of each listed line stand at the place its disposition names" | yes; the probe's question unchanged, which caught fact 23 (D:55) |
| Its loop closed | N/SKILL.md:63-65 "Restore each `does not hold`, or put it to the user as a question; your judgement keeps none. Rerun step 5; it, not a second reader, checks what you restored." | yes; this is D:83-85 exactly |
| The reader runs by default | N/SKILL.md:46 "step 6's reader included", :60 "the plan's word covers it" | yes on Change and Create; not on Repair, see L5 |
| Plan, then wait | N/SKILL.md:45-46 | yes |
| What did not run | N/SKILL.md:70 | yes |

One thing the new text does better than the record asked: commit 4eb936d removes from the gate's print "the owning
file's value stands" (M/scripts/check.mjs:481-482), which contradicted N/SKILL.md:38. Without it the script and the
page would have given two answers at the moment the session answers a listed line.

## 2. What a model could not do, would do two ways, or would skip

### Change

- **L1 `list` (weigh before the test). `<dir>` has one definition for two commands that accept different things.**
  N/SKILL.md:28 "the skill's folder, or the nearest folder holding every file to edit"; used at :49 (format check)
  and :53 (gate). M/SKILL.md:185-186 said "the skill's, or the folder of skills when the change spans several", and
  kept the format check on "the skill's directory" (M/SKILL.md:121). Every e117 patch edits
  `plugins/entrust/CHANGELOG.md` and `ISSUES.md` beside the skill pages (level 1, the `diff --git` lines of
  e117/C1.patch and M1.patch), so the nearest folder holding every file is `plugins/entrust`. Made to happen
  (level 3) on a copy of `wip/rnd-dense`:
  - step 4 with `<dir>` = `plugins/entrust` and `--installed plugins/entrust/plugin`: exit 2, "--installed does not
    contain plugins/entrust"; without `--installed`: "FAIL plugins/entrust: no SKILL.md", exit 1;
  - step 4 with `<dir>` = `plugins/entrust/plugin/skills`: "FAIL ... no SKILL.md", exit 1. "until it exits 0"
    (N/SKILL.md:49) cannot be met for any `<dir>` that is not one skill;
  - step 5 with `<dir>` = `plugins/entrust`, one line removed from one page: 2,447 `LOST` lines, every line of
    CHANGELOG.md among them, because a folder that is not a folder of skills carries no line;
  - step 5 with `<dir>` = one skill and `<base>` its copy, a sentence deleted from the sibling skill's SKILL.md:
    "ok ... 0 line(s) lost". With `<dir>` = the folder of skills the same deletion is listed.
  So the literal reading fails, and of the two fallbacks one (a single skill) leaves the other skill's lines outside
  the gate on a change that moves text between skills, which is C1's shape (its patch touches orchestrate and
  swarm). Not `blocks`: the session can recover from the script's usage line, and the probe had the same definition
  when M1 ran the gate to green. It is the open item most likely to show up in the test's two measures: cost
  (M1 was the dearest arm on "ten gate runs", D:68-70) and a fact lost outside the gate's sight.
- **L2 `list`. Half of the cited carrier is gone.** D:28-30 quotes three sentences as what produced the kept
  condition; the first, "is never removed to make the change smaller", is the one C2 cited before editing: "this is
  a separate fact of the swarm, and facts cannot be removed" (D:31-32). N defines a fact (N/SKILL.md:35) and then
  rules only values (:37), disagreement (:38) and delegation (:39). Not `blocks`, and by the owner's own rule not yet
  a line: no run shows its absence costing, since M1 and H1 lost 0 facts without it (README.md:14-16) and the gate
  plus N/SKILL.md:59 "Otherwise put the line back" hold removal after the fact. The writer's brief item 1 asked for
  exactly these three bullets. A `lost` in the new arm of the held-out test would be the run that decides it.
- **L3 `list`. "keeps both" reads two ways.** N/SKILL.md:39: both disagreeing places (reading it as the
  continuation of :38), or both options of any choice the user delegates. One condition per bullet (messages.md:7)
  means the bullet must be readable alone; it is not.
- **L4 `list`. The question has no moment.** M/SKILL.md:173 "the plan recommends none and asks", and C1 put it in
  its plan's item 3 (D:31). N/SKILL.md:38 makes it "a question for the user" and step 2 (:45-46) lists the plan's
  content as "the edits, the checks, and each agent"; a model can ask in the plan, or stop mid-edit, or ask in the
  report.
- **L6 `list`. The reader's trigger is the gate's list, not the file.** N/SKILL.md:60 "whenever the gate listed a
  line": when every listed line was put back, `<file>` is empty and the agent is started on nothing, or skipped
  against the text.
- **L7 `list`. No basis for the reader's model.** N/SKILL.md:45-46 "each agent with its model"; D:126 puts it on the
  executor tier, messages.md:14 "The weightier the decision, the stronger the model" is in neither N page.
- **L8 `list`. writing.md is opened after the plan it writes into.** N/references/writing.md:36 "The plan sets the
  budgets", :7-8 "an objection no run shows goes to the plan as an open question", :31 "named in the plan with its
  model"; the page is linked only from step 3 (N/SKILL.md:48), after step 2's plan has the user's word.

### Repair

- **L5 `list`. Step 6 rests on a plan Repair does not have.** N/SKILL.md:20 "all but 2"; :60 "the plan's word covers
  it". A Repair whose gate lists a line either starts an agent with no word (against AGENTS.md's fan-out rule in
  this repository) or stops with no instruction. M/SKILL.md:27-28 settled it: "one whose fact is gone makes the edit
  a Change"; that sentence has no line in N.

### Create

- **L9 `list`. A new skill has no folder to copy and nothing "beside it".** N/SKILL.md:18 excludes only steps 5 and
  6; step 3 (:47-48) still says "Copy `<dir>` to `<base>` ... and save the user's messages beside it".
- **L10 `list`. A new skill's lines have no source the steps produce.** N/references/writing.md:7 "A failure a run
  showed without it, or the user's words. Nothing else"; no step runs the job without the skill (M/SKILL.md:115-118
  did). A model writes only the user's words, or invents a run in the plan, or writes from what it knows against
  the rule.
- **L11 `list`. A rewrite stalls as D:107-110 foresaw.** The gate lists most of the old text; N/SKILL.md:58 takes
  `retired` "only when the user's saved words ask for it to go: quote them", one line at a time, then the reader
  reads each. The text has no form for a standing word such as messages.md:15-16.
  D:62 marks Create "unknown" and D:111-114 defers it; these three wait for Create's own run.

### Research

- **L12 `list`. research.md points at pages and roles that no longer exist.** N/references/research.md:16-19 "Of
  checks.md, the sessions (each its own copy; the plan's models for the sheet's) and what a check may spend hold on
  Research; a statement it marks takes the blind reader and the confirmer of test cases item 4"; :11 "judges (the
  reader of the user's words, and the blind reader and confirmer a marked statement takes, excepted), reflection".
  No file of N defines checks.md, the sheet, a blind reader, a confirmer, test cases, the reader of the user's words
  or reflection (level 1: N holds three pages). The model cannot do it and will skip it or invent it. Commit 8d525c8
  says so itself: "the four rules those links named now stand on no page and go to the owner as a question". The
  brief's item 4 fixed the page, so this is the owner's question, not the writer's fault.
- **L13 `list`. Research's steps are written for an edit.** N/SKILL.md:21 gives it steps 1, 2 and 7; step 2 says
  "Say what changes and why ... the edits" on a route that "changes no file", and step 3, which Research skips, is
  the only place the user's messages are saved (M/SKILL.md:67 saved them on Research).

## 3. Where it breaks the owner's principles or the repository's rules

- **L14 `list`. One fact, two owners: how a listed line is answered.** N/SKILL.md:57-59 restates what the gate
  prints at N/scripts/check.mjs:477-483, and the two differ: the page says "Otherwise put the line back", the script
  "put the line back, or move it to the file that owns the fact", and only the script says "A line that held two
  facts takes two". M/SKILL.md:188 had one owner: "Answer each as the script prints under its list". By messages.md
  item 1 and AGENTS.md's "each fact has one owner" the three bullets go; D:69-70 names the dispositions' format as
  "where the friction is, in every arm", so a run may yet show the bullets earn their place.
- **L15 `list`. research.md is the opposite of the form the skill now demands**: 9,776 characters of prose,
  caveats on most lines (:7, :11, :41-45), no numbered step, no run behind it ("Research: unknown; no session
  exists", D:63). It is three fifths of the installed text. Exempt by the brief; D:111-112 already plans the cut.
- **L16 `list`. Small breaches of form.**
  - N/SKILL.md:31: a condition ("added to the commands of steps 4 and 5 when the skill sits in a plugin") in the
    table of terms; "plugin-root" in this repository can be read as `plugins/entrust` or `plugins/entrust/plugin`.
  - N/SKILL.md:18: a reason inside a table cell ("so no 5 or 6").
  - N/SKILL.md:46 and :60 both say the plan's word covers the reader; N/references/writing.md:31-32 says it a third
    time as the general rule.
  - Commit a623b96's message claims "every line left has a run or the owner's words behind it". Not so for
    research.md (D:63), for N/SKILL.md:18 and :20 (no Create or Repair run), or for writing.md's budget lines; under
    AGENTS.md's evidence rule that sentence is a guess.
  - No entry under Unreleased in `plugins/entrust/CHANGELOG.md` for a change that removes seven installed pages
    (level 1: the branch's diff touches no CHANGELOG). Due before the PR, not before the test.

Kept rules, checked: every link and anchor opens, the Claude adapter anchor at N/SKILL.md:50 included; the plugin
README's row is rewritten to the new skill; no other skill links a removed page (the one outside link,
`evals/review/protocol.md:3`, is to research.md, which stays); body 3,402 characters against the 6,000 budget and
writing.md 1,689 against 3,000.

## 4. What it dropped that a run has shown matters

| Dropped | Run | What the run shows |
|---|---|---|
| "is never removed to make the change smaller" (M/SKILL.md:168-169) | C2 | cited before editing (D:31-32); its absence cost no `lost` in M1 or H1. L2 |
| "the plan recommends none and asks" (M/SKILL.md:173) | C1 | the question stood in the plan's item 3, before any edit (D:31). L4 |
| "the folder of skills when the change spans several" (M/SKILL.md:186) | C1 | a change across two skills, gate green with both in sight; my runs above show what the new definition does on that shape. L1 |
| "one whose fact is gone makes the edit a Change" (M/SKILL.md:27-28) | none | no Repair run in the record. L5 |
| Everything else: the judges, sheet, plan file, reflection, the seven pages | C1, C2 | absent from both runs at full outcome (D:59-61); nothing to restore |
| Create's baseline and pages; Research's judges | none | "unknown" (D:62-63); no run to name either way |

## What would change the verdict

- L1 becomes `blocks` if the held-out case's fix edits files in two skills, or the harness counts the format
  check's non-zero exit as a failed step.
- L2 becomes a line if the new arm loses a fact that the present arm keeps.
