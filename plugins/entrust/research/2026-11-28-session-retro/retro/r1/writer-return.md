# Writer's return: the request reader in rnd's "A retro"

`K` = `X/wt/plugins/entrust/plugin/skills/rnd`. Only additions were made. No existing line was reworded, moved or
removed. `X/base` was not touched. The two edits are the ones in `design.md` section 1, character for character
(with the `+ ` diff prefix and the two-space display indent removed).

## Each line as it now stands

### `K/SKILL.md`, "Agents" table

- 61: `| request reader | a retro | default | strongest | [reflection.md](references/reflection.md#a-retro) |`

It sits directly after the auditor's row (60) and before the privacy reader's row (now 62).

### `K/references/reflection.md`, "A retro"

- 118: `4. Write `request.md` in the run directory: the user's messages of that session and nothing else, each whole and in`
- 119: `   order, those sent mid-turn included, from its transcript, or from that use's messages file where the host keeps`
- 120: `   none. Then start the request reader; it and the auditor never read each other's return.`
- 121: `5. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an`
- 122: `   instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard).`
- 123: (blank)
- 124: `The request reader gets `request.md` and what that use delivered, as that use left it: the skill's folder, or on`
- 125: `Research the answer. It opens nothing else of that session. Its question: does an agent that follows what was`
- 126: `delivered do what the user asked? It returns one table, a row for each thing the user's words ask of the result,`
- 127: `quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at most five`
- 128: `findings, ranked by what each costs the user. It returns no verdict.`

The old line 117 (step 3) is still at 117. The old 118 (blank) is now 129, and the old 119 ("What they return is the
observation of a Change to rnd.") is now 130. Everything from the old 120 onwards is 11 lines further down. The design
predicted 12 lines added: 1 in `SKILL.md`, plus 10 lines of text and 1 blank line in `reflection.md`. That is what
was added.

## Where I changed the design's wording

Nowhere. I read every new line against `writing.md`, and none needed tightening by its rules:

- No line has a hedge, a tail or a story.
- Each step says what goes in and what must come out:
  - Step 4 takes in the transcript or the messages file and puts out `request.md` and a started reader.
  - Step 5 takes in the two readers' marks and puts out the report's order and the scorecard rows.
- The terms match their existing owners:
  - "messages file" is the term from `SKILL.md` step 2.
  - "that use" follows the section's own wording.
  - "goes into the report as it wrote it" mirrors `reflection.md:58`.
  - "Then at most five findings, ranked ... It returns no verdict." mirrors `:51`.

## The design's notes, followed

- The top list of sections (`reflection.md:6-7`) is unchanged. No new heading was added.
- The scorecard's parenthesis (`reflection.md:103`) is unchanged.
- The note that the fresh reader's row holds for this Change is for the session that runs the round. As writer, I did
  not start any agent.

## Left as designed, for the round to judge

- "the request reader" is first used in step 4 (`reflection.md:120`). Its brief comes four lines later (124-128).
  `writing.md` says to define a term "before their first use". I did not move the paragraph: the brief allows wording
  changes only, and `SKILL.md:61` already names the agent and links this section.
- Step 5 says "a row for each agent". The scorecard's own wording is "each part that ran" (`reflection.md:103`).
  `writing.md` asks for "one word for one thing", but the brief says to keep the scorecard rows as the design gives
  them, so I left this as it is.

## Pass on the fresh reader's rows 12, 13, 18 and 21

I made one fix for each of the four rows (`X/fresh.md`), by "what earns a line": I reworded lines this change wrote
and added none. All the fixes are in `K/references/reflection.md`. Nothing in `K/SKILL.md` changed; its line 61 still
stands as it did. Lines 1-117 of `reflection.md`, :103 among them, are unchanged, so these fixes put no line of
`X/base` on the gate's list. That is level 1 by reading the file; the gate itself was not run.

The lines as they now stand:

- 118: `4. Write `request.md` in this retro's run directory: the user's messages of that session and nothing else, each whole`
- 119: `   and in order, those sent mid-turn included. Take them from that session's transcript, even where that use's`
- 120: `   messages file exists too; from that file only where there is no transcript. Then start the request reader; it and`
- 121: `   the auditor never read each other's return.`
- 122: `5. Every `part` and `not met` of the request reader goes into the report as it wrote it, first those on an`
- 123: `   instruction the auditor marks `covered`. Then add a row for each agent to [the scorecard](#the-scorecard); there`
- 124: `   the request reader is a part, as the auditor is.`
- 125: (blank)
- 126: `The request reader gets `request.md` and what that use delivered, as that use left it: the skill's folder with that`
- 127: `use's change in place, or on Research the answer. It opens nothing else of that session. Its question: does an agent`
- 128: `that follows what was delivered do what the user asked? It returns one table, a row for each thing the user's words`
- 129: `ask of the result, quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or "nowhere". Then at`
- 130: `most five findings, ranked by what each costs the user. It returns no verdict.`

"What they return is the observation of a Change to rnd." is now at 132.

What each fix does, and why it keeps the design's reason (`design.md` section 2):

- **Row 12 (118-121).** The old text said the host decides ("where the host keeps none"). Now the files at hand
  decide:
  - The transcript is read even where the messages file also exists.
  - The messages file is read only where there is no transcript.

  This order is the design's own reason. The extract exists to carry the mid-turn messages, which an earlier extract
  dropped, and the design's gap 7 says a messages file can miss them. "whole and in order, those sent mid-turn
  included" stays word for word.
- **Row 18 (118).** "the run directory" is now "this retro's run directory", so it can no longer be read as :116's
  "its whole run directory", which is that session's. The design's reason (the file is what forces the session to
  write something of its own) needs it to be the retro's file.
- **Row 21 (123-124).** Added "there the request reader is a part, as the auditor is." This settles the reader's place
  in :103's list without touching :103. "a row for each agent" stays as the design gives it. The reason holds: the
  column "what only this part found" now has a row for this reader to fill.
- **Row 13 (126-127).** "the skill's folder" is now "the skill's folder with that use's change in place". "as that use
  left it" stays, so a later change is still excluded. The reason holds: the reader judges the product the user was
  given.
- **126-130.** The rest of the paragraph is only rewrapped after the addition at 126-127. These lines say the same
  words in the same order:
  - the question;
  - the table and its four marks, with a place or "nowhere";
  - at most five findings, ranked by cost to the user;
  - no verdict.

I left every other row of `fresh.md` alone.
