# Round 10: the fresh reader (Fable) on iteration 06, following rnd on the Create request for terse `translate`

The request is [create/request.md](../create/request.md), given to the reader in the original Russian; quotes of it below are
translated. The brief is [fresh-reader-06-brief.md](fresh-reader-06-brief.md). Absolute paths are made relative to the
repository root; nothing else is changed.

## 1. What I read and ran

Read whole, in `plugins/entrust/plugin/skills/rnd/`:

- `SKILL.md` (127 lines), `references/writing.md` (54), `references/reflection.md` (124),
  `references/research.md` (152), `scripts/check.mjs` (504).

Read because a step or the request sent me there:

- `AGENTS.md` (step 1; given in context). There is no `CLAUDE.md` in the repository.
- `plugins/terse/plugin/references/writing-rules.md` (the request names it) and `references/run.md` (AGENTS.md names it).
- `plugins/terse/plugin/skills/{audit,clarity,rethink,rewrite}/SKILL.md`, first 40 lines each, and
  `skills/rewrite/agents/openai.yaml` ("the language of the skills beside it"; "like the other terse skills", translated).
- `plugins/terse/plugin/README.md`, `plugins/terse/plugin/package.json`.
- `plugins/terse/evals/pages.test.mjs` (header and a grep of its skill rules), `scripts/skills.test.mjs` (first 50
  lines) — AGENTS.md names both.
- `plugins/entrust/plugin/skills/claude/references/external.md` lines 87-91 (step 4's link).
- `plugins/entrust/plugin/skills/prepare-feedback/SKILL.md` first 30 lines (the retro's link).
- `plugins/terse/research/README.md` (looking for the skill's record); a file-name search under `plugins/terse` for
  `scorecard.md` and `sources.md` (none found); the headings of `RELEASING.md`; `.gitignore`.

Ran (read-only, from the repository root):

- `node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/terse/plugin/skills/rewrite` — exit 1, rule 12
  fails on every `../../references/` link.
- the same with `--installed plugins/terse/plugin` — exit 0, 8 of 8 rules.
- `node plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs plugins/terse/plugin/skills/rewrite --installed
  plugins/terse/plugin` — exit 0, 12 of 12 rules.
- `check.mjs plugins/terse/plugin/skills/translate --installed plugins/terse/plugin` (the folder does not exist) —
  exit 2, with the message `--installed does not contain plugins/terse/plugin/skills/translate`. Off the walk (step 4
  runs after an edit, when the folder exists), noted only because the message names the wrong cause.

Not opened: `plugins/entrust/research/`, `plugins/entrust/CHANGELOG.md`, git history, anything under the temporary directory but the
brief and this file. Not run: `pages.test.mjs`, `skills.test.mjs` (pages.test creates temporary directories),
anything that writes. Nothing in the repository was edited; no skill was written, so steps 3-9 are walked as
reading, not as doing.

## 2. The walk

Paths below are relative to `plugins/entrust/plugin/skills/rnd/`. The route is Create, a new skill: steps 1, 2, 3,
4, 5, 8, 9 (`SKILL.md:18`, read without trouble).

### Terms, Facts, Agents (read before the steps)

1. `two readings` — `SKILL.md:31`: "run directory | this run's folder outside `<dir>`: where the repository's rules
   put this run, else a temporary one". AGENTS.md has a rule only for "Research runs" (`plugins/<name>/research/<date>-<slug>/`,
   numbered iterations, `rounds.md`, committed before the next round), and its first lines call rnd the skill "for
   agent-skill research, evaluation or development".
   Reading A: a Create is such a run. The session makes `plugins/terse/research/2026-11-28-translate/` before the
   plan's word, saves the user's messages there (step 2), keeps every SKILL.md draft as a numbered file, writes
   `rounds.md`, and owes a commit per round — inside the repository, which `SKILL.md:83` calls private.
   Reading B: a Create is not a research run; the repository has no rule for it, so the run directory is temporary,
   nothing is numbered, and nothing enters the repository but the skill.

2. `two readings` — `SKILL.md:39`: "A value changes only on the user's words naming the new value." The new skill
   makes values in terse's README false: "All four skills require explicit invocation", "You start `audit`,
   `rethink`, `rewrite`, and `clarity` yourself".
   Reading A: the Facts section covers every file the Create edits; "four" becomes "five" only after the user says
   so, so it is a plan question.
   Reading B: Facts are the facts of the skill being written; the README is edited without asking.

3. `two readings` — `SKILL.md:40`: "Two places that disagree are a question for the user, never a merge." The
   request says translate "cuts nothing" and names `references/writing-rules.md` as holding "the same
   principle" (translated); that file also says "Cut first" and "Also cut", and AGENTS.md makes a terse skill link a shared page
   rather than restate it.
   Reading A: "places" are any two sources of the work, the request and the page it cites included; the session asks
   the user whether translate links the whole page or carries only the never-cut line.
   Reading B: "places" are two places in the skill's files; nothing disagrees yet, no question is asked, and the
   session picks the link itself.

4. `idle` — `SKILL.md:41`: "A choice the user leaves to you keeps both disagreeing values where they stand and
   removes no fact." Nothing stands yet in a new skill; I never used it.

5. `guesses` — `SKILL.md:49-50`: "a fixed question against files takes the host's ordinary model; a read of a whole
   text or design, or of what will be published, takes its strongest." The plan must name models (`SKILL.md:86`,
   AGENTS.md "Fan-outs"). I guessed strongest = the model this session runs on and ordinary = the host's mid tier.
   What would settle it: the host's own names for the two, in these files or the host adapter the step links.

6. `guesses` — `SKILL.md:59`: "privacy reader | a file of the run directory, or the user's words, is to enter a
   tracked file or leave the machine | default". No step among 1-9 starts it, and at the plan's word (what a
   `default` start is, `SKILL.md:47`) the files it would read do not exist. I guessed: it runs once, after step 8,
   before anything of the run directory is copied into the repository. What would settle it: a step that names it.

7. `two readings` — `SKILL.md:59`, the words "or the user's words, is to enter a tracked file". By `writing.md:7` the
   skill's lines are earned by the user's words, so SKILL.md of translate is made of them, reworded into English.
   Reading A: reworded requirements are the user's words; the privacy reader reads the request before step 3 writes
   the page, and by `reflection.md:124` every line with no "place the user made it so" is `private` and goes to the
   user.
   Reading B: only a quotation of the user counts (the messages file, `sources.md`); the page is written with no
   privacy read.
   Under both, "tracked" is unsettled for a new file that no step commits.

### Step 1

8. `two readings` — `SKILL.md:80`: "Read the repository's agent instructions (`AGENTS.md`, `CLAUDE.md` and the files
   they link)." AGENTS.md has one Markdown link, to rnd's own SKILL.md; it names in backticks `pages.test.mjs`,
   `skills.test.mjs`, `references/run.md`, `RELEASING.md`.
   Reading A: "link" is a Markdown link; nothing more is read, and the session learns terse's requirements for a
   skill (a README row, `agents/openai.yaml`, `disable-model-invocation: true`, `metadata.version` equal to the
   manifest's) only when `pages.test.mjs` fails after the edit.
   Reading B: every file AGENTS.md names is read first, and the plan lists those edits and checks.

### Step 2

9. `guesses` — `SKILL.md:86`: "each agent whose condition holds or can come to hold". Holding now: fresh reader,
   auditor, the prior art lens. For the evaluator ("the work runs sessions whose outcomes are marked", `:57`) and
   the evidence lens I guessed "cannot come to hold": no Create step runs a session. What would settle it: whether
   any step of this route can run a session.

10. `two readings` — `SKILL.md:87-88`: "on Create, each source read and what it gives, by the research method, saved
    to `sources.md` as the record says".
    Reading A: "read" is past: the survey of `research.md:32-42` (sibling skills, writing-rules.md, outside
    translation tools, possibly a web search) is done and `sources.md` written before the plan is shown, so before
    the user's word.
    Reading B: the plan lists the sources it will read; reading and `sources.md` come after the word.

11. `two readings` — `reflection.md:65-66`: "and none whose last two rows of the scorecard show nothing taken".
    Reading A: the last two rows of the file, whatever part they belong to.
    Reading B: that lens's own last two rows. Under A a lens is withheld or offered by the fate of the answers and
    the auditor; under B by its own.

12. `two readings` — `reflection.md:117`: "The skill's record is the folder where the repository keeps this skill's
    research". The scorecard that decides which lenses the plan may offer lives there.
    Reading A: "this skill" is translate; it has no record, no rows exist, every lens whose condition holds is
    offered.
    Reading B: the scorecard scores rnd's own parts, so the record is rnd's, under `plugins/entrust/research/`; its
    last rows may withhold a lens from this plan.

13. `guesses` — `reflection.md:117`, same line, under reading A: which folder. AGENTS.md keeps research per plugin
    and per dated run, not per skill. I guessed `plugins/terse/research/2026-11-28-translate/`, which makes
    `sources.md` and `scorecard.md` files written straight into the repository, and makes a later run's "last two
    rows" unfindable from a new dated folder. What would settle it: one path for a skill's record in this layout.

14. `two readings` — `reflection.md:74`: "combinations | the auditor's table lists a thing dropped on judgement |
    offered in the report once its condition holds; on the user's yes", beside `reflection.md:65`, "the plan names
    each whose condition holds or can come to hold".
    Reading A: the plan offers it as one that can come to hold; the user's acceptance of the plan is the yes; it
    starts in step 8 when the auditor's table shows such a drop — though step 8 starts only a lens "whose row starts
    it at step 8", and this row does not say step 8.
    Reading B: the plan does not offer it; the report does, and it starts on a second yes after step 9, when no step
    is left to act on its return or add its scorecard row.

### Step 3

15. `two readings` — `reflection.md:73`: "prior art | a Create, or a Change made because a document, tool or study
    the skill rests on has no row in `sources.md`, a row read in part, or a newer version or date than its row".
    Reading A: any Create holds the condition; the clause after "because" belongs to the Change. Then "each such
    source" in the next column has nothing to point at on a Create.
    Reading B: the clause governs both; on this Create, where step 2 has just written a row for each source, the
    lens holds only for a source read in part.
    Under A it is offered always; under B it may not be offered at all.

16. `stops` — `reflection.md:73`: "after the plan's word, before step 3 | the skill and each such source, whole".
    For a new skill there is no skill before step 3, and the return it must give asks "why the skill as it stands
    misses it, with file and line" (`reflection.md:84`). The brief for this lens cannot be written as the row says.

### Step 4

17. `guesses` — `SKILL.md:98-99`: "or, in its place, the check of the host the skill targets, where that host's
    adapter names one (Claude's)". terse targets two hosts (its README; each skill carries `agents/openai.yaml`).
    I guessed Claude's `check-skill.mjs` in place of `check.mjs`, because its page says it runs the common rules too
    (12 rules against 8 on `rewrite`). What would settle it: what "the host" is for a skill that targets two.
    `<plugin-root>` resolved from AGENTS.md ("its installed part is `plugins/<name>/plugin/`") and the run confirmed
    it.

### Step 5

18. `two readings` — `writing.md:43`: "It gets the skill's folder and one request the skill should serve, nothing
    else." A terse skill links `../../references/` pages outside its folder.
    Reading A: the folder alone; the reader marks `stops` at every shared link.
    Reading B: the folder and what its links reach inside the plugin; the reader follows them.

19. `two readings` — `writing.md:47-48`: "change the line by what earns a line until it reads one way."
    Reading A: the session edits and itself judges that the line now reads one way; the fresh reader runs once.
    Reading B: the fresh reader is started again on the changed text until it marks nothing — which is what the
    auditor's condition "the fresh reader runs twice" (`SKILL.md:58`) seems to count.

### Step 8

20. `guesses` — `reflection.md:31`: "2. the plan;". Step 2 shows the plan to the user and saves only the user's
    messages; an agent "gets paths and no summary" (`SKILL.md:45`). I guessed: write the plan as shown into a file
    of the run directory at step 2. What would settle it: where the plan is kept.

21. `guesses` — `reflection.md:33`: "4. the run directory and the diff;". A new skill has no `<base>`, and its
    files are untracked, so a VCS diff of them is empty. I guessed: the list of new and changed paths. What would
    settle it: against what the diff is taken on a new skill.

22. `guesses` — `reflection.md:55-56`: "One that stands is fixed by what earns a line, and steps 4 and 6 run again".
    The route excludes step 6 for a new skill and there is no `<base>` to run it against. I guessed: step 4 only.

23. `guesses` — `reflection.md:60-61`: "Count the departures `answers.md` names that the auditor's tables already
    hold". "Departures" is used nowhere else, and none of the seven questions asks for one by that name. I guessed:
    each place in `answers.md` that admits the run left the user's words, the plan, a promise or a rule. What would
    settle it: the word tied to one of the questions or tables.

24. `guesses` — `reflection.md:99`: "`part | model | offered | stood or taken | only this part | outcome for the
    part: adopt, adjust or drop | effect`". I guessed `offered` is a count of findings or hypotheses returned,
    `stood or taken` a count, `only this part` the count no other part also returned. For the answers' row I could
    not fill `offered` or `only this part`, and nothing says who decides adopt, adjust or drop, or on what. What
    would settle it: one filled row.

### Step 9

Read without trouble. The report also has to carry four things stated only in the references: the `idle` lines
(`writing.md:49`), the auditor's marks as written (`reflection.md:58`), the count of item 23, and the scorecard's
path (`reflection.md:102`). I found each on reading the references whole.

### A retro

25. `guesses` — `reflection.md:108-109`: "Where entrust's prepare-feedback is installed and that session ran on a
    host it reads, the user starts it on that session first". prepare-feedback's description says "your own Claude
    Code sessions"; whether it reads a cloud session of that host I could not tell from its first 30 lines. I
    guessed yes, and that the session's part is to tell the user the command and wait.

26. `guesses` — `reflection.md:110`: "The auditor reads that session's transcript and run directory, with no
    `answers.md`." When the retro follows in the same session, the run directory already holds step 8's
    `answers.md` and the first auditor's tables. I guessed: the same run directory is given whole and only item 5 of
    its reading order is dropped. What would settle it: whether those two files are withheld.

27. `two readings` — `reflection.md:113`: "What they return is the observation of a Change to this skill."
    Reading A: "this skill" is rnd, as in line 106 ("a use of this skill"); the Change route starts on
    `plugins/entrust/plugin/skills/rnd/`.
    Reading B: it is the skill the session made, translate; the Change route starts on that.
    I leaned to A, by the wording "this" against "the skill" elsewhere on the page.

### Lines never needed on this request

28. `idle` — `SKILL.md:32-33`: "`<base>` | a copy of `<dir>` from before the first edit…", "`<file>` | the
    dispositions file…". No gate on a new skill.
29. `idle` — `SKILL.md:56-57`: the dispositions reader's and the evaluator-confirmer's rows. Neither condition can
    hold here (see item 9 for the guess behind the second).
30. `idle` — `SKILL.md:64-73`: the whole "With no user" section. A user typed the request.
31. `idle` — `SKILL.md:89`: "on a rewrite, each section and page that goes…".
32. `idle` — `SKILL.md:103-114`: steps 6 and 7, excluded by the route.
33. `idle` — `SKILL.md:120`: "for Research, the answer and the evidence it rests on;".
34. `idle` — `reflection.md:71-72, 76-77, 111`: the evidence and from-zero lenses, the critic of direction, and the
    retro's "The evidence lens is offered when that use ran sessions." No sessions, no rewrite.
35. `idle` — `research.md:1-28` and `44-146`: everything but "Review prior work" (30-42) and "Privacy" (148-152),
    the two sections a Create is sent to.
36. `idle` — `writing.md:31-36`: "A concern the working agent cannot hold beside its work goes to a fresh
    subagent…" and its three points. The request says "It starts no agents" (translated).
37. `idle` — `scripts/check.mjs:17-20, 268-431`: the `--against` and `--dispositions` header lines and the
    preservation code. The gate does not run.

## 3. Counts

| Mark | Findings |
|---|---|
| `stops` | 1 (item 16) |
| `guesses` | 12 (items 5, 6, 9, 13, 17, 20, 21, 22, 23, 24, 25, 26) |
| `two readings` | 13 (items 1, 2, 3, 7, 8, 10, 11, 12, 14, 15, 18, 19, 27) |
| `idle` | 11 (items 4, 28-37) |

Total 37 findings. An `idle` finding that names a range counts once.
