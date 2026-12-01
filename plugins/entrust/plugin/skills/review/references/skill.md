# A skill reviewed as a whole

A skill reviewed as a whole is a change that adds every line of its folder, in the ordinary record, and its scripts
are reviewed as code. This page gives only what differs from a review of code. The skill's pages are read against
[rnd's writing page](../../rnd/references/writing.md), the copy this link opens, as code is read against
[the design standard](design-standard.md).

## The diff, the task and the blocks

- The diff is the skill's folder against the empty tree; with git,
  `git diff $(git hash-object -t tree /dev/null) <head> -- <skill-folder>`. `range` names the command, and
  `passport.base` the empty tree.
- The task is the owner's words on what the skill is for, with the decisions recorded about it and the project rules
  that name it, each quoted as [the data contract](report-data.md#making-it) says. The skill's own text, its
  description included, is the change, not the task.
- When the request does not give the owner's words on what the skill is for, ask for them in the plan; without them
  most blocks become questions.
- Divide each block `scaffold` writes in a page down to one decision, a numbered step, a table row or a list item,
  as far as its lines allow.

## Routes

One route per row of the skill's route table, or, for a skill without one, per behaviour as
[Routes](report-data.md#fields) says. Its steps, one for each of these it meets, in the order it meets them:

| What the route meets | Its step |
|---|---|
| a numbered step it takes | at that step's block |
| a wait for the user's word, a question to the user, a report to them | at that line's block, `actor` `user` |
| a fresh agent started | at the agent's row or brief, `actor` the agent's name as the text gives it |
| a command run | a further step, at the block of the command's entry in the script |
| a return to an earlier step, a loop, a turn on a script's exit status | a link, its condition in `via` |
| a numbered step it skips | none |

Routes that take the same step name the same block, so that the page's matrix of route by step can join them. Keep
each skill route concise — one step per logical skill step with its attached waits, agents and script calls, staying
within the 12-step readability limit; keep low-level script call chains out of the skill's routes (or only where a
script contract itself is at issue). Write meaningful `via` conditions (triggers, exit codes, returns), not boilerplate
restatements of the previous step's title.

For a script at a branch, read the implementation as needed and record its input, observable result or effect,
and the next branch for each outcome. Compare those contracts with the instruction that calls it; a link to the
script or a claim that it ran does not establish that they agree. The report page renders Markdown files as readable
prose blocks by default and summarizes each script by meaning (unit purpose, calling steps, flags, exit codes, imports,
exports, and review items) with a one-click switch to raw diff lines.

## Rewrites and revisions

When reviewing a revision of an existing skill (a non-empty base diff or a continuation with `previous`), do not rely
on line-deletion checks alone: compare rewritten passages fact by fact — conditions, triggers, prohibitions, exit
codes, agents and ordering — and flag any obligation dropped, inverted or silently narrowed as a finding. Keep route
names stable (same title or same prefix before `:` / `—`) so the page can pair routes across revisions and surface
removed ones.

## Evidence

- What a page makes an agent do is shown only by a session that followed it. A claim of it that rests on reading the
  page is `read`.
- A recorded session confirms the steps it shows through `confirmedBy`, as [Routes](report-data.md#fields) says.

## Citations

For added lines, `ground` lists the places it finds outside the skill that cite its lines by `path:line`, such
as an entry of a ledger of defects or a record of earlier work. Read each, or name in a coverage statement the files
or folders left unread, such as the records of earlier revisions. A defect a place states that still holds at the
head is a finding or a question sourced at that place. [Making it](report-data.md#making-it) says when a citation
counts as followed. `ground` lists at most 2,000 citations and reports how many more it found; paths that are ambiguous
or cannot be resolved are omitted. Look for other relevant external sources the list may miss; read them or name what was
not checked and the search limits in coverage.
