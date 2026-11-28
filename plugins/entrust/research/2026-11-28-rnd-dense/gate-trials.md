# Trials made to happen before the text that rests on them (2026-11-28)

Run by the writer of [iteration 03](03-requirements-returned.md) on scratch copies, with `rnd`'s own
`scripts/check.mjs`. Each is level 3 for the copy it ran on.

## A `retired` answer that quotes an itemised list

A copy of `rnd` (renamed `demo`) with its section "Facts" removed, against a copy from before the edit. The messages
file held the plan's list of what goes, `- Goes: the section "Facts" of SKILL.md, whole.`, and the user's word
`2. Yes, go.` two lines below it.

| Answers given | The gate |
|---|---|
| none | 4 lines lost, exit 1 |
| four `retired` lines quoting the list's item | "0 line(s) lost, 4 answered by a disposition", exit 0 |
| the same four quoting the bare word `Yes, go.` | each refused: "the quote is too short to find" |

So step 2 saves the list with the user's word on it, and step 6's `retired` answer quotes the item. The gate cannot
tell that the item was approved; the dispositions reader of step 7 reads the word beneath it.

## The four commands of L1

The commands of [the architecture read](e168/architecture-read.md)'s L1, rerun on a `git archive` copy of the branch at
dc6f64e, whose `rnd` already split `<skills>` (the format check) from `<dir>` (the gate).

| Command | Result |
|---|---|
| format check, `<dir>` = `plugins/entrust`, `--installed plugins/entrust/plugin` | exit 2: "--installed does not contain plugins/entrust" |
| format check, `<dir>` = the folder of skills | exit 1: "no SKILL.md" |
| format check on `<skills>`, the folders of `rnd` and `review`, `--installed plugins/entrust/plugin` | both `ok`, exit 0 |
| gate, `<dir>` = `plugins/entrust`, one line removed from `rnd`'s `SKILL.md` | 1,043 lines listed, the changelog's among them |
| gate, `<dir>` = `rnd`, a sentence deleted from `review`'s `SKILL.md` | "0 line(s) lost": the deletion is out of sight |
| gate, `<dir>` = the folder of skills, the same deletion | the line is listed |

So the literal readings still fail, and the split gives commands that work: L1 is settled by the text as it stands.

## A Repair lists no line

On a copy, the copy from before the edit held a misspelt word (`qeustion`) and a changed link destination where the
edited copy held the right ones. The gate printed "0 line(s) lost, 0 answered by a disposition", exit 0. So a line the
gate lists on a Repair shows that an instruction changed, which is the Repair row's condition for returning to step 2.
