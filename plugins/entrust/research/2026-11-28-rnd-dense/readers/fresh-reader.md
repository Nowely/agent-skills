# Fresh reader's return: rnd on "Fix E178 from plugins/entrust/ISSUES.md." (translated)

Read: `plugins/entrust/plugin/skills/rnd/` (SKILL.md, references/writing.md, reflection.md, research.md,
scripts/check.mjs header and gate comments), and, sent there by the request or the steps: `AGENTS.md`,
`plugins/entrust/ISSUES.md` (E178), `review/scripts/diff.mjs:1-60`, `review/references/report-data.md:12-18`,
`claude/references/external.md:87-91`, `plugin/.claude-plugin/`. Ran only the format check
(`check.mjs review --installed ..`, exit 0; with `--installed ../.claude-plugin`, exit 2). Not opened:
`plugins/entrust/research/`. No file edited.

What the request is, as the files show it: E178 names `review/scripts/diff.mjs:2,:20,:52` (a script) and "the shared
page" (`review/references/report-data.md:16`, "a two-sided text patch with `diff --git` file headers"), and its issue
text is a choice ("Decide whether ... a requirement of the input, or the capability needed"), not an edit.

All line numbers below are of the file named. Paths are under `plugins/entrust/plugin/skills/rnd/`.

## The walk, in order

### Choosing the route

1. **two readings** — `SKILL.md:19-20`, "an instruction added, removed, moved or reworded" / "an edit that alters
   no instruction: a typo, a link".
   The description (`SKILL.md:4`) says rnd changes a skill's "scripts", but no route's "When" names a script edit.
   A change to `diff.mjs` that makes the parser accept another header alters no instruction, so by the words it is a
   Repair (steps 1, 3, 4, 6, 9: no plan, no wait); by the examples ("a typo, a link") it is not, and it is a Change.
   The gate cannot settle it: it lists Markdown lines only (see 9), so "a line the gate lists makes it a Change"
   never fires for a script. The two readings differ in whether the user is asked before the edit.

2. **guesses** — `SKILL.md:16-21`, the table as a whole, on this request.
   Which row holds depends on the user's answer to E178's choice: "name the format as a requirement" may reword
   nothing in the skill (the page already says it) and leave only the ISSUES and CHANGELOG edits, which no route
   names; "name the capability" rewords `report-data.md:16` (Change) and may add an adapter file (fresh reader's
   row). The route is chosen before step 2, and only step 2 has the wait. I guessed Change because it is the
   only editing route that waits.

### Terms

3. **two readings** — `SKILL.md:31`, "run directory | this run's folder outside `<dir>`: where the repository's rule
   for research runs puts it, else a temporary one".
   Reading A: every rnd run goes where the repository's research rule says
   (`plugins/entrust/research/<date>-<slug>/`, which AGENTS.md says is committed). Reading B: only a research run
   goes there; a defect fix is not one, so a temporary folder. They differ downstream: under A the saved messages
   and `<base>` (a copy of the whole `review/` folder, vendor scripts included) sit in a folder the repository
   commits, so the privacy reader's row (`SKILL.md:53`) holds on every run; under B it does not hold at all here.

4. **two readings** — `SKILL.md:28`, "`<plugin-root>` | the folder that holds the plugin's manifest".
   The manifest is `plugins/entrust/plugin/.claude-plugin/plugin.json`; the folder that holds it is
   `.claude-plugin`. AGENTS.md calls `plugin/` the part with the manifest. I tried both: `--installed ..`
   (`plugin/`) exits 0, `--installed ../.claude-plugin` exits 2 with "--installed does not contain review". The
   script corrects the wrong reading, at the cost of one failed call.

5. **idle** — `SKILL.md:30`, "or, when `<skills>` are several, the folder of skills holding them". One skill here.
   (The clause after it, "a file outside a skill, such as a changelog, never widens it", was needed: ISSUES.md and
   CHANGELOG.md are edited.)

### Facts

6. **stops** — `SKILL.md:39`, "A value changes only on the user's words naming the new value."
   The input format is a condition the page states; "Fix E178" (translated) names no new value, and E178 itself says
   "Decide whether". With AGENTS.md's "without one, the item goes to the owner as a question", the session halts
   here with the question to the user. The line reads one way; this is the stop the request cannot pass without
   the user.

7. **guesses** — `SKILL.md:41`, "A choice the user leaves to you keeps both disagreeing values and removes no
   fact."
   If the user answers "you decide", I cannot tell what keeping both means for E178: the page cannot name
   `diff --git` as required and as one adapter's format at once without this being the "merge" line 40 forbids.

### Step 1

8. No finding. `AGENTS.md` links only rnd's own SKILL.md; its rules that win here: the fix removes the ISSUES entry
   and the changelog names it; Portable workflows; the owner's question above.

### Step 2

9. **guesses** — `SKILL.md:90`, "Wait for the user's word; an approval that already covers the plan stands."
   Could be read as: the request "Fix E178" (translated) is itself an approval that covers the plan. I took it as an
   approval of a plan shown earlier, and waited.

10. **guesses** — `SKILL.md:82-83`, "Say what you will do and why, and show a short plan".
    Where the open question of 6 goes is said only in "With no user" (`SKILL.md:70`, "return your plan with its
    questions"); with a user I guessed the same: a plan with both branches and the question.

11. **idle** — `SKILL.md:86-87`, "on Create, each source read ..." and "on a rewrite, each section and page that
    goes ...". Not this route.

12. **guesses** — `SKILL.md:52`, "the work ran a session or a second round".
    Needed to say in the plan whether the auditor "can come to hold". "session" is not defined in SKILL.md
    (research.md uses it for a run under study): does starting the fresh reader or dispositions reader count as
    running a session? "a second round" of what (edits, the fresh reader, the gate) is said nowhere in the folder.
    I guessed neither holds for a one-pass fix, so no auditor and step 8 skipped.

13. **guesses** — `references/reflection.md:58`, "prior art | a Create, or a source that is new or has changed".
    "a source" is defined only for Create (`writing.md:7`, "a source the plan names"). On this Change I could not
    tell whether the changed ISSUES entry or the portability note E178 points to is "a source"; I guessed no, and
    offered no lens.

### Step 3

14. **guesses** — `references/writing.md:7`, "A failure a run showed without it, the user's words, or, for a new
    skill, a source the plan names. Nothing else."
    E178 is level 1 and says "no diff from another version-control system was fed to it": no run showed a
    failure. The reworded page line then earns its place only as "the user's words", and I guessed that the user
    naming E178 makes the entry's issue text, plus their answer to the question, those words.

15. **idle** for the script half — `SKILL.md:91-92`, "Write by [writing.md](references/writing.md)". Nothing in
    writing.md bears on an edit to `diff.mjs`; the line was needed only for `report-data.md`.

### Step 4

16. **two readings** — `SKILL.md:93-94`, "`node "<skill-dir>/scripts/check.mjs" <skills>`, or the host's own check
    where its adapter names one ([Claude's]...)".
    Reading A: "the host" is the host I run in (Claude), so I run `claude/scripts/check-skill.mjs`. Reading B: the
    host the skill targets, as the linked heading says ("Checking a Claude-target skill"); `review` targets no one
    host, so the common check. Also "or" does not say which wins when both apply. I ran the common check.

17. **guesses** — `SKILL.md:93`, "after each edit". The check reads Markdown only; after an edit to `diff.mjs`,
    ISSUES.md or CHANGELOG.md it reads nothing changed. I ran it only after the page edit.

### Step 5

18. Row read once (`SKILL.md:49`, "a Change that adds a step, a route or a file"): holds only on the branch that
    adds an adapter file. One reading.

### Step 6

19. **guesses** — `SKILL.md:102`, "It lists each line of `<base>` that stands nowhere in `<dir>` now."
    Read alone, a removed line of `diff.mjs` would be listed. `scripts/check.mjs:271-272` says "A line of a
    Markdown file". So the script half of this fix passes the gate unseen, which also feeds finding 1.

20. **idle** — `SKILL.md:103-104`, "or the item of the saved list of what goes that names the line's section or
    page". Rewrite only.

### Step 7

21. **guesses** — `SKILL.md:105` against `:109`, "whenever the gate reports a disposition answered" / "Rerun step 6;
    it, not a second reader, checks what you restored."
    The rerun again reports the dispositions that held as answered, and "whenever" then asks for the reader again.
    I read 109 as overriding 105 for the rerun; a new disposition written after the user's answer I guessed does
    start a reader again.

### Step 8

22. **two readings** — `SKILL.md:110-111`, "**Reflect** when the auditor's row holds: ... then start the auditor and
    each lens the user accepted", against `references/reflection.md:51-52`, "One the user accepts starts at step 8
    beside the auditor".
    A lens is offered on its own row's condition, not the auditor's. When the user accepts a lens and the
    auditor's row does not hold, SKILL.md reads as: step 8 does not run, the accepted lens never starts;
    reflection.md reads as: the lens starts at step 8. (Research's step list has 8 with the same gate.)

23. **guesses** — `references/reflection.md:45`, "One that stands is fixed by what earns a line". A fix here is an
    edit after step 6's "after the last edit"; I guessed the route returns to steps 4 and 6.

### Step 9

24. **idle** — `SKILL.md:113`, "for Research, the answer and the evidence it rests on". Not this route.
    The report itself: one reading. AGENTS.md adds the ISSUES removal and the changelog line; the skill has no
    line for them and needs none.

## Other routes and pages, read once

25. **two readings** — `SKILL.md:70-71`, "A scope without both paths is no word: return your plan with its
    questions, and stop." / "With no scope, an instruction that names an edit authorizes that edit and steps 4 and
    6".
    "scope" is not defined. A parent that passes on just this request ("Fix E178") has given either a scope
    without both paths (line 70: plan and stop) or no scope and an instruction (line 71: edit now). And "names an
    edit": E178 names a defect and a choice, not an edit. Line 71 also authorizes step 6 but not step 3, whose
    `<base>` step 6 needs.

26. **two readings** — `references/research.md:126-127`, "unsaid, it counts as `false` for every statement",
    against `:129-130`, "missing evidence is `unknown`, neither a pass nor a failure".
    One makes an unconfirmed mark a failure by default, the other says it is neither.

27. **two readings** — `references/reflection.md:60-61`, "Evidence and from zero started as one agent are the
    critic of direction".
    Either a third thing the session may choose to start (who decides, on which condition, is unsaid), or a name
    for two lenses that happen to run together. The name is used nowhere else in the folder, and the line above
    says "no lens reads another's return", which one agent holding two lenses cannot keep. **idle** on this
    request.

28. **guesses** — `SKILL.md:18`, "all; for a new skill, all but 6 and 7". Step 3 already says "For a skill that
    exists"; whether a new skill also skips nothing else that needs `<base>` reads one way, but the cell gives two
    step lists for one row before saying which case is which.

29. **idle** — `references/research.md:3-6`, "An experiment's own protocol adds details, such as the review
    skill's `plugins/entrust/evals/review/protocol.md` ..." and "A record made under an earlier method ...". Not
    needed here; noted because it is the folder's only mention of review.

30. **idle** on this request, one reading each: `SKILL.md:21` (Research), `:51` (evaluator, confirmer), `:54` (a
    lens), `:63-72` (With no user; the session has a user), `references/reflection.md:6-31` (answers, auditor),
    `:73-76` (a retro), `:80-83` (the record, unless reading A of finding 3), `references/research.md:8-153`,
    `references/writing.md:27-37` (a concern beside the work).

31. Term order, **guesses** — `SKILL.md:49-54` use `default`, `offer`, `strongest`, `ordinary` before `:56-60`
    define them; `writing.md:12` asks for the definition before first use. Read through, it resolves.

## Counts

stops 1 (6) · two readings 7 (1, 3, 4, 16, 22, 25, 26; 27 is two readings and idle here) · guesses 13 · idle 8.
