# Dispositions reader return

Read: step 7 of rnd/SKILL.md; `<file>` (1191 lines); `<base>` and `<dir>` as named; messages.md (35 lines).
Method: every `moved` line's old text opened at `<base>`, every cited place opened at `<dir>`, each cited quote
checked by script against its line. Where an old sentence wrapped, a fact standing on the line before or after the
cited one in the same sentence is counted as standing at the place.

## Counts

- `moved`: 152 entries over 104 old lines. `holds` 150, `does not hold` 2.
- `retired`: 1036 entries. Every one cites messages.md:15, and its quote
  ("lines of the old `rnd` may be retired by the rewrite unless the test on a held-out case shows that") stands at
  messages.md:15. Quotes all stand. No `retired` entry cites any other item.
- `retired` entries that should be `moved`: 1 in SKILL.md, 9 in reflection.md that are word for word, and about 40
  more in reflection.md, in the critics.md reader of the user's words and in research.md that are carried in
  whole or in part (below).

## `moved` lines that `do not hold`

1. `moved | SKILL.md:12 | SKILL.md:10`. The old line is `version: "0.50.0"`; the new line is `version: "0.51.0"`. The old
   value stands nowhere, and the Facts rule says a value changes only on the user's words naming it. This is a
   version bump, so the answer is wrong in kind: it is no `moved`, and the line is `retired` on the release's own
   word, or the entry is left out because the bump is its own commit.
2. `moved | references/writing.md:26 | references/writing.md:16`. The cited place, writing.md:16, is blank. The
   quoted sentence ("A sentence untrue in some case becomes a condition the agent can observe, or goes.") stands at
   writing.md:18. The fact stands, but the address does not resolve, so it fails evidence level 1. One part of the
   old line is gone: the named tail ban (`unless`, `usually`, `where appropriate`) survives only as "no caveat,
   hedge" at writing.md:17. That part rests on messages.md item 1 and should be said as a `retired` entry.

Judged `holds` with a note, not a defect:
- `SKILL.md:8 -> SKILL.md:6`. The cited line has only "Not for reviewing code, a pull request or a". The rest of
  the old line ("change to a skill's text, explaining how a skill works, running existing evals") is on line 7.
  Wording shifts: "a plain question of how a skill works" is now "explaining how a skill works", and "a skill's
  existing evals" is now "existing evals".
- `checks.md:41 -> research.md:71`. The old text is "When a control is unavailable, report observations and leave the
  comparison unknown". The new text is "A required control that is unknown leaves its comparison unestablished".
  "Report observations" is carried by research.md:140.
- `research.md:14/15 -> :107`. The old condition "For a research eval" is gone, so the rule now binds every session.
  That is wider, and the old fact stands inside it.
- Seven other cited quotes ("mismatches" in my script, e.g. SKILL.md:91, research.md:37, :39, :46, :53, :69, :114)
  are only wrapped lines; the fact stands on the cited line and the next.

## `retired` that should be `moved` (the new text now carries the fact)

Whole line carried

- SKILL.md:32 (the language rule: "Write to the user in the language of their messages, and the skill's files in the
  language of the skills beside it, else the user's") -> SKILL.md:76-77, same text.
- references/reflection.md:90, 92, 93, 94, 95, 96, 97, 98, 99 (the seven questions) -> reflection.md:11-20, word for
  word.
- references/reflection.md:64 ("the cheapest test that could refute it") -> reflection.md:68, word for word.
- references/reflection.md:62 (the result it would move, evidence levels 1/2/3) -> reflection.md:66-67.
- references/reflection.md:84, 85, 86 (write the answers before the audit, one paragraph each, opening no file, change
  nothing after; the audit adds its table of them after its other tables) -> reflection.md:8-9, 30, 39 (the file is
  now `answers.md`).
- references/reflection.md:6 (the one part you do is the questions) -> reflection.md:3-4.
- references/reflection.md:47 (evidence reads) -> reflection.md:56; :48 (from zero reads, must not open) ->
  reflection.md:57.
- references/reflection.md:42 (no lens reads another's return) -> reflection.md:52; :43 (use no copy of this session;
  an agent is fresh) -> SKILL.md:45.
- references/reflection.md:37 (tier of each agent part) -> SKILL.md:58-60 and the Model column.
- references/reflection.md:140 (a retro reads a past session; its return is an observation of this skill) ->
  reflection.md:73-76. Also :141 (runs when the user asks) -> reflection.md:75.
- references/critics.md:170, 171, 174 (the reader of the user's words: checks the result against what the user said;
  fresh; reads the saved messages first) -> reflection.md:24-26, 32 and SKILL.md:45, 81.
- references/critics.md:176, 178, 179 (marks each instruction and question `covered`, `part`, `missing`, with its
  place) -> reflection.md:33-35; :181 (`unknown`) -> :35. "idea" and `answered only` are not carried.
- references/critics.md:183 (no verdict; every `missing` and `part` goes into the result) -> reflection.md:41, 47.
- references/critics.md:187, 188 (the audit's table of the user's instructions is this check; the reader does not run)
  -> reflection.md:32-35, SKILL.md:52.

Carried in part (the carried fact is listed; what drops is named)

- reflection.md:14 (each agent is on the plan with its model, run only the parts the plan names) -> SKILL.md:56-57, 85.
  Drops: `this session` on the Agents line.
- reflection.md:24, 25, 26, 28 (evidence / from zero / prior art / audit: what each looks for and when it runs) ->
  reflection.md:54-58, SKILL.md:52, :54. The conditions are reworded, not kept: the old "a new major version, once" and
  the old sources-table condition are now "a rewrite of a whole skill" and "a Create, or a source that is new or
  has changed".
- reflection.md:49, 51 (prior art reads; audit reads and must not open) -> reflection.md:24-30, 58. Drops: the sources
  table, the state statement, the log's `deviation` rows.
- reflection.md:58, 61, 65 (lens returns at most five hypotheses, ranked; the change; its cost) -> reflection.md:63-69.
  Drops: "marks its own top two", "three lines at most", "marked as an estimate".
- reflection.md:71-75 (audit tables: instruction and question; answer marks; dropped by rule or on judgement; rule
  changed after a result; five findings, what it could not read, no verdict) -> reflection.md:35-41. Drops: promises,
  state-statement claims, recounted figures, spend by requirement line.
- reflection.md:78, 79 (a row the work does not meet goes into the result) -> reflection.md:47.
- reflection.md:87 (not on a retro) -> reflection.md:75-76 (a retro has no `answers.md`).
- reflection.md:106 (a finding is opened at its place) -> reflection.md:45. Drops: the correction and the verdict
  recompute.
- reflection.md:110, 111 (an answer marked `part` or `does not hold` is a finding) -> reflection.md:47. Drops: "does not
  count toward its limit of five".
- reflection.md:115, 116 (the user chooses; a hypothesis is never applied because a lens offered it) ->
  reflection.md:71. Drops: the merged list, the lens's own top two.
- reflection.md:150, 152, 154, 155 (a retro: the audit reads that session's transcript, gets no state statement,
  returns an observation of a Change) -> reflection.md:73-76. Drops: the evidence part on a retro and the
  prepare-feedback collection (the prepare-feedback lines :144-149 are not carried).
- critics.md:172, 173 (reads the messages file, the plan, the diff) -> reflection.md:24-29. Drops: `result.md`, the sheet.
- critics.md:186 (the reader runs on every route but Repair, a small change included) is NOT carried: the
  auditor's row in SKILL.md:52 has different conditions. It is rightly `retired`, and the changed condition is item 1
  of the owner's words, not a move.
- research.md:11, 12, 13, 16, 17, 18, 19 (Research route: the plan and the user's word on it are never skipped; each
  session its own copy; a marked statement takes a blind reader and a confirmer) -> SKILL.md:21, 81-90, research.md:99,
  122-125. Drops: the line stating the plan file form and judges are not required by a session, and "what a check may
  spend".

## Not carried (rightly `retired`, no action)

The state statement (reflection.md:53-54), the scorecard (:101-102, :118-130), the sources table (:132-136),
combinations, the merge rule (:112-114), prepare-feedback (:144-149), and the questions' row on the plan (:88).
