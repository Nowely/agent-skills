# F1 — fresh reader's marks, iter2

Object: `plugins/entrust/plugin/skills/review/` (SKILL.md 0.53.1 and the files its links reach), followed on the one
request: review `plugins/entrust/plugin/skills/rnd/` as a whole at `08ee1d4`, to see how it works (routes, steps,
actors, texts, links) and what should change.

Paths below are relative to `plugins/entrust/plugin/skills/review/`. Lines are as the files stand in the working
tree (HEAD `dd42092`).

How far I followed: I read every page, ran the Plan step's facts (diff against the empty tree at `08ee1d4`: 5 files,
1,009 added lines; working tree is at `dd42092`, not `08ee1d4`), and drafted the plan in my head. The route then
reaches its designed wait — `SKILL.md:23`, "wait for approval before analysis"; I cannot reach the user, so by the
same line the review is not performed. That wait is the text working, not a `stops` mark. Past it I read on as if the
defaults were approved and marked what I would have met; I started no agent, ran no `report.mjs` command and wrote no
record, so every mark past the plan is from reading (level 2), not from doing.

## stops

None. No line left me unable to go on; each gap below I could cross by a guess.

## guesses

1. `references/skill.md:12-16` — the task. The request says what the review is for, not "what the skill is for".
   The page says to ask "when none of these is saved". Saved where is not said here; `report-data.md:27-28` saves
   quotes beside the record, and at plan time there is no `<out>` yet, so nothing is ever saved then. I guessed: the
   request's sentence is not the task; look in the project instructions and the plugin's decisions file for rules and
   decisions that name rnd, and ask the owner in the plan for their words on what rnd is for. (Also listed under two
   readings, for "none of these".)
2. `SKILL.md:21` with `references/report-data.md:381-383` — "for a change reviewed and answered before". The
   request names no previous record or export, and no line says whether the session searches for one or takes the
   request's silence as none. I took silence as a fresh review and would say so in the plan.
3. `references/plan.md:30-32` — `<out>`. No default place is named and the request permits none (`SKILL.md:17`:
   "write artifacts where the user permits"). I would propose a folder outside the repository and ask for it in the
   plan; which folder is my invention.
4. `references/plan.md:25-27` — "the verifier and scouts on a lighter one", against `SKILL.md:23` "each with its
   exact model". Which model is lighter is not given here; I would have to take it from the claude adapter
   (`SKILL.md:29` sends there only for starting agents, not for the plan) or pick one.
5. `references/plan.md:38` — "a title line naming the object and its link". A skill folder at a commit has no link
   that I know of; I would write the path and the abbreviated commit.
6. `references/plan.md:40-45` — where the plan shows the fifth choice. `SKILL.md:23` fixes seven choices; the
   table holds four, and the blocks below name agents, checks, `<out>`, limits, cost. "Full record — one comparison
   reader, or staged self-review" has no row and no block, and `plan.md:24` gives neither its meaning nor its cost,
   though `SKILL.md:23` promises "what each choice means and costs". I would put the comparison reader in the agents
   block with a clause taken from `report-data.md:155-157`.
7. `references/agents.md:3-4` and `:28-29`, with `SKILL.md:35` "the code before the change" — the independent
   target's base. Here the base is the empty tree (`skill.md:9-11`). No line says what the target then gets: the
   repository at `08ee1d4` with the rnd folder removed, an empty folder, or nothing but the task. I guessed the
   first; the rest of the repository at that commit still describes and links rnd, so "without seeing the change" is
   only partly kept.
8. `references/skill.md:4-5` — the pages are "measured by rnd's writing page". On this request that page is one of
   the 5 files under review, so the measure is part of the change, and the independent target (base only) cannot
   read it. I guessed: use the page as it stands at `08ee1d4` as the measure and also judge it as a block like any
   other. Whether "measured by" includes running that page's own agent (its fresh reader) or only reading against it
   is not said; `SKILL.md:29` "Start only agents the plan names" made me read only.
9. `references/report-data.md:30-31` and `:285-286`, with `SKILL.md:43` — "the checkout at the reviewed head".
   The working tree is at `dd42092`, the reviewed head is `08ee1d4`, `ground` refuses a checkout not at it, and
   `SKILL.md:17` forbids changing the project. The page gives a worktree recipe only for the base
   (`report-data.md:162`). I would make a detached worktree of `08ee1d4` under `<out>` by analogy and pass it as
   `<repo>` to `ground`, `check` and `render`.
10. `references/skill.md:17` with `references/report-data.md:209-212, 220-222` — units for pages. Blocks go down
    to "a numbered step, a table row, a list item"; what a unit of a page is (the page, a section, a route) is not
    said, nor what its `jobs` and `uses` are. I would make one unit per page section and one per script function
    group. A paragraph line that holds several rules cannot be divided below a line, since a block's address is a
    line range; I would keep it whole and say why in `whole`.
11. `SKILL.md:49` — mechanisms for a whole skill. Every behaviour is "added"; no line says how a mechanism differs
    here from a route (`skill.md:21`) or a unit, or what `instead` is for a page's procedure. I would record a
    mechanism per facility the skill adds (each agent role, each script check, each record it keeps) and leave the
    routes to say the order.
12. `SKILL.md:39` — "producers of changed inputs, consumers of changed outputs, callers of changed functions" for
    pages. `skill.md:43-47` covers places that cite a line by `path:line`; places that link to rnd's pages or import
    its script (other skills, the repository's suites) are not named. I would read those too and list them in
    coverage.
13. `SKILL.md:63` — Tests, for pages. What counts as "the test that catches a plausible regression, at a level the
    project uses" for a page is not said (`skill.md` gives only that a session shows what a page makes an agent do).
    I would take the repository's mechanical suites for the script and the links, and for a page's behaviour name the
    recorded session or eval that would show it, as a finding in `tests` where none exists.
14. `SKILL.md:80` with `references/report-data.md:159-163` — the comparison pass with an empty base. Every line
    is one-sided, so "two-sided replacements in the patch" index nothing, and the three briefs
    (`comparison-structure.md:3`, `comparison-paths.md:3`, `comparison-decisions.md:3`) work through an inventory
    that is empty unless I fill it by hand ("one-sided changes with an unchanged peer or a consumer elsewhere").
    No line says the pass is skipped, hand-filled or run empty for a whole skill. I would run `comparisons`, add
    pairs by hand for rules stated on two pages and for the script against the page that describes it, and expect
    the reader's three stages to be short.
15. `references/agents.md:51-59` — the critic's brief for pages. It sends the critic to "the leads of the design
    standard" for constructs it "would not have written"; the critic does not get `skill.md` and so is not told
    that pages are measured by the writing page or that a reading claim is `read`. I would add the path of
    `references/skill.md` to its brief, which the page does not say to do.
16. `references/report-data.md:259` — "A route above 12 steps is warned of", with `SKILL.md:96` "its warnings are
    answered". A skill's route with its numbered steps, waits, agents and commands (`skill.md:24-31`) is likely to
    pass 12. How this warning is answered is not said (the answers listed at `report-data.md:58-59` are for
    citations). I would split the route at a wait for the user.
17. `SKILL.md:100` — where the response shows "how it works". The request's first half is served by the page
    (routes in lanes, the matrix on Summary: `report-data.md:243-252`, `skill.md:33`); the response's list has
    verdict, steps, findings, questions, ideas, tradeoffs, challenges, checks not run, what was not read, and no
    place for the routes. I would add a line per route with its actors and point at the page.

## two readings

1. `references/skill.md:15` — "When none of these is saved". (a) none of the three (owner's words, decisions,
   project rules): since project rules that name rnd exist, do not ask, and work without the owner's words;
   (b) any one missing: ask for the owner's words. I took (b).
2. `SKILL.md:43` — "one no run shows is where a check belongs". (a) every step and link without `confirmedBy`
   gets a check; (b) a check may be written there. With a skill at a fixed commit almost no step has a session
   recorded at that revision (`report-data.md:255-258`), so (a) means a check per step. I took (b) and would write
   checks at the waits, the agent starts and the turns on a script's exit status.
3. `references/skill.md:28` — "`actor` the agent's name as the text gives it", against `skill.md:27` — a report
   to the user is `actor` `user`. A step where an agent returns to the session, and the session then reports to the
   user: one step at the agent's brief, or the brief's step plus the line's step. I would write two steps.

## idle (never needed on this request; each serves another request)

- `SKILL.md:31` — Conducting (default Where is this session); with it `references/agents.md:10-24`.
- `SKILL.md:104-106` — Modes: multi and orchestrate; with it `references/agents.md:71-80` and the two links into
  `../orchestrate/`, not opened.
- `SKILL.md:29` — the clause on codex and opencode for an outside critic; neither opened.
- `SKILL.md:15` — "code it did not touch stays, and a problem there is pre-existing"; `SKILL.md:78` — "Mark
  pre-existing problems apart …": with every line added, nothing is pre-existing.
- `SKILL.md:21` — "If the author's description is the only statement of the task …": `skill.md:13-14` makes the
  description the change.
- `SKILL.md:39` — "the base version of rewritten logic"; `SKILL.md:57` — "Compare with the base for behavior the
  task did not ask to change": the base is empty.
- `SKILL.md:57` — the visual-evidence sentence; `references/report-data.md:266-270` (Screens) and `:472-478`.
- `references/report-data.md:379-444` — The next revision (fresh review).
- `references/report-data.md:446-470` — Generated files (the diff's 5 files hold none by name).
- `references/plan.md:44` — "how existing snapshots are reused" (none exist; the word is not explained before it).

## What I did not do

- I did not open the rest of `../rnd/references/writing.md`, though `skill.md:5` sends there: my brief limited me
  to one section of it. Guess 8 stands on that section and on `skill.md` alone.
- I opened `../claude/SKILL.md` only by a search for the word "model" (to test guess 4): it points to its own
  `references/models.md`, which I did not open.
- I did not read `scripts/` beyond a search of `review.mjs` for "unit" (a block's `unit` is optional there:
  `scripts/review.mjs:584`).
