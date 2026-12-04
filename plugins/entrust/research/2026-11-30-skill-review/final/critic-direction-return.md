# Critic of direction, final: return on the whole run

Read-only on the repository; the only file written is this one. No agent started. `review/` is
`plugins/entrust/plugin/skills/review/`, `rnd/` is `plugins/entrust/plugin/skills/rnd/`, both at the branch head
(`5d72276`, with the uncommitted edits of `AGENTS.md` and root `DECISIONS.md` D1 read as outputs); `R/` is
`plugins/entrust/research/2026-11-30-skill-review/`; `<run>` is the run directory. Evidence levels: 1 the text says
so, 2 an independent reader would agree, 3 it was seen.

Not opened: `<run>/final/answers.md`, the final request reader's and auditor's returns. Not read whole: `<run>/decisions.md`
(items 40-94 whole, the rest by the summaries in `R/PLAN.md`), `R/iter5/determinism/result.md` (the outcome and the
first unit lists), `iter6/t1`, `t2` returns (through the returns that count them), `iter2`-`iter4` (through `R/PLAN.md`
and `R/README.md`), `report-data.md` (sections "The next revision" and the heading list), orchestrate (the diff's stat
only), the code diff (stat and `review.mjs:291-303`).

One probe was run, with its outputs in my scratchpad and nothing in the repository: the head's `report.mjs scaffold`
on rnd at HEAD as an all-added diff, then `report.mjs carry` from `R/iter5/review/review.json`. No `check`, no reader.
Its result is point 1 below.

## Where the result came from

1. **The cheap update, the one figure the owner gave as the point of the idea (item 32), does not exist in the
   mechanism at the head; this was seen in two commands.** rnd changed by 42+/29- lines in four files since the v3
   record. `carry` returns: "2 kept blocks carried unchanged, not to be read again; 67 blocks of the previous record
   to judge again ...; 11 blocks new or changed. 252 meanings came with their blocks ... 0 of 6 routes came with
   them". `references/research.md` did not change by one line; its 15 `keep` blocks are all to judge again. The cause
   is the code rule of `review.mjs:291-303` ("a unit changed ... or uses, at any remove, a unit that changed is read
   again"): the v3 record has one unit a page, the pages use each other (research uses reflection, reflection uses
   writing and research, steps 1-9 use four), so any edit of rnd makes almost the whole skill stale. 99 of the 351
   meanings (28%) are to be written again, 68 of them in `SKILL.md`. Iteration 5's critic asked for this run as its
   top hypothesis, iteration 6's critic listed "whether iteration 5's record is accepted as `previous` by the head's
   `check` and `carry`" as not established, and the answer taken was a plan-only dry run by an agent (91k tokens) that
   reads the text and cannot see a script's output.
2. **The findings came from code review of one script in every measured run, and the run's price did not move.**
   v0, v1, v3: 59, 60, 58 minutes; 2.81M, 2.73M, 2.25M tokens (a lower bound). 11 of 18 `ran` findings in `check.mjs`
   at v0, 11 of 20 findings there at v3. What changed between versions is what the record holds (actors, citations,
   meanings), not what a review finds or costs.
3. **The one thing that judges a text was found in iteration 6 by a 205k-token test, not by a version.** T2, a blind
   reader of the 351 meanings: 20 findings; verified at the head, 12 confirmed (5 whole, 7 in part), 3 refuted, 3
   already decided by the owner, 2 fixed since; 2 would make an agent act wrongly. So it is a lead generator that
   needs its verifier, at about a quarter of a review's price (map turn 311k + reader 205k + verifier 195k).
4. **The loop closed through question cards and the chat.** Eleven questions, answered with "by your recommendations, and give me again with variants those without one" (items 36-37)
   and five dialogs; eight edits of rnd by rnd's own gate. No
   meaning, flow or page took part. In 44 items the owner says nothing about any page of any version; his one long
   comment (PR #128) reviews code and the record. The goal's centre, seeing visually how a skill works (item 1), has no
   observation of him behind it in the record (the request reader of iteration 6: "met by the page's description,
   unknown as seen").
5. **Each decisive turn of direction came from a cheap fixed-question test or a lens, each under 0.8M tokens:**
   the determinism measurement (0.79M: row 2), T1 (114k: warn, do not reword), T2 (205k), the three critics of
   direction (166k, 191k, 219k; their top hypotheses were taken each time). The dear parts (three review runs 7.8M,
   writers 8.5M) produced the versions; they did not say whether a version was better.
6. **Everything measured is n = 1 on rnd,** a skill the run was itself working under and editing; `ground` still reads
   only rnd's option loop (`review/references/skill.md:39-40`).

In two lines: the run built a record and a page that hold a skill by meaning, a question loop that works in the chat,
and a text reader worth keeping. It did not build the update, and it does not know whether the owner looks at the page.

## Hypotheses, ranked (my top two: 1 and 2)

### 1. (top) For a skill, a block goes stale by its own lines and the lines its meanings cite, not by its unit's `uses`; a route whose steps' blocks stand comes with them

- **The change.** In a continuation of a skill review: a Markdown block is read again only when its lines changed, or
  a place one of its meanings or links cites changed; a unit's `uses` does not spread staleness between pages; a route
  is carried when every step's block is carried or keeps its lines; `carry`'s message names every meaning to write
  again, not one. Then time the continuation.
- **The result it would move.** Item 32 (a full report takes an hour, its update fifteen minutes), the
  request reader's rows 1, 20, 22. Evidence: 3 for the failure (point 1: 2 of 80 blocks carried, 0 of 6 routes, on a
  71-line change); 1 for the fix.
- **Why the skill as it stands misses it.** `review/scripts/review.mjs:291-303` and `report-data.md:579-583` ("A
  block is kept for the code around it too ... a block of a unit that changed ... or that uses one that did, at any
  remove") are code's rule; `skill.md:15-16` promises "`carry` brings each unchanged block with its meanings" and
  `:19-20` makes the continuation the default with one reviewer; `rnd/SKILL.md:65` offers "one reviewer and its
  checking agents read what changed since, not yet timed". No sentence says how a skill's units should be cut for
  carrying, and the map made one a page.
- **The partner change.** The determinism rule's row 2 action, "fates are matched by witness lines with containment"
  (`R/iter5/run/determinism-rule-b.md`, the table), so that a block read again does not lose the meanings whose lines
  stand; and a suite case from this very pair of revisions.
- **The cheapest test that could refute it.** A script, no agent: from the two records and the diff, count the blocks
  whose lines changed plus those whose meanings cite a changed line. If that is still most of the 80, the block cut,
  not the rule, is the gap. After the fix, the timed run: above 30 minutes, or a fate that misses one of the 6
  `retired` facts of `R/iter5/loop/dispositions.txt`, refutes "a cheap, correct update".
- **Its cost.** One function and its cases, three sentences of `report-data.md` and `skill.md`, an rnd Change of
  review with its gate; the timed run 0.5-0.8M tokens.

### 2. (top) Before any more page work, see the owner use a page once; until then the response in the chat is the surface that steers

- **The change.** The real-use PR's first act with the owner is one page given alone, with no question dialog beside
  it, for a skill he is about to change; the record keeps what he opened, asked and answered there. The response
  gains what the page was to give him for the changed part: the meanings added, written again and gone, each with its
  lines' address. Page defects (VQ 5, VQ 10, fates view) wait for that observation.
- **The result it would move.** Items 1 and 5 (a large emphasis on the visual side), row 5
  of the request reader. Evidence: 3 that the steering so far went around the page (point 4); nothing seen for the
  page itself.
- **Why the skill as it stands misses it.** `review/SKILL.md:100` "Give the owner the page ... they answer there";
  `SKILL.md:102` builds the response from verdict, steps and findings, with no word of meanings or flow. Iteration 5's
  critic proposed exactly this test ("give the page alone, with no question dialog"); the coordinator's dialogs of
  items 36-37 ran instead, so it has never been run.
- **The partner change.** None for the test. For the response: hypothesis 1, so that "changed meanings" is a short
  list.
- **The cheapest test that could refute it.** The test is the change. If he answers on the page and exports, the page
  is his channel and page work is justified by his own marks; if he again answers in the chat, the visual goal needs
  his word on what he wants to see, before a line of `page/` changes.
- **Its cost.** No agent. Two sentences in `SKILL.md` if the response part is taken.

### 3. A light review of a skill's text, "by its meanings": map, meanings helper, verifier; first on a skill that is not rnd

- **The change.** A Mode between one reviewer and `multi` for a skill with no script in the diff, or as the first
  review of any skill: the map, the meanings helper, a verifier of its leads; no code directions.
- **The result it would move.** Item 1's opening (the quality of a text is hard to judge); and whether anything holds off
  rnd. Evidence: 3 for cost and yield on rnd (point 3); 1 for any other skill.
- **Why the skill as it stands misses it.** `references/agents.md:84` gives the meanings helper only "in a multi
  review of an agent skill", the dearest mode; `references/plan.md:11-15` knows one reviewer or four helpers plus it.
  Iteration 6's critic proposed it; only its verification half was taken (item 41).
- **The partner change.** A rule that the helper's leads are findings only after the verifier (5 of 20 stood whole).
- **The cheapest test that could refute it.** The map turn and the helper on one other skill of the repository, then
  `check`: an error the text cannot answer for a skill unlike rnd, or fewer than a quarter of the leads confirmed,
  refutes it. About 0.7M tokens, under half an hour.
- **Its cost.** A paragraph in `plan.md` and `agents.md`, one line in `SKILL.md:23`.

### 4. Size the reflection and the fix rounds to the change, and give a small fix to a fresh worker, not to a continued writer

- **The change.** In rnd: the plan states the reflection's parts by the size of the change (a Change of a few lines
  takes the request reader; the auditor and a lens when the work ran agents or sessions), and the report compares the
  plan's estimate of agents with what ran. In orchestrate: a fix of a few lines goes to a fresh worker with the place
  and the mark, not to the writer continued with its whole context. The privacy reader runs on the model its row
  names and on the diff to be committed.
- **The result it would move.** Item 39 (effective continuation and reaching the goal, not looping on the unimportant; the rituals may need editing as they are inefficient).
  Evidence: 3 from
  `R/metrics.md`: iteration 6's reflection, its fixes and the close 2.35M against 1.35M of work; continued-writer
  answer and fix turns about 4.6M over iterations 2 and 5 (for example R5 t4: 507k tokens, 5 tool uses; T5 t6: 296k,
  5 tool uses); nine privacy turns 2.18M, all on Opus while `rnd/SKILL.md:63` says `ordinary`, the owner's own pick
  at item 39 (keep ordinary). The host's token figure may count context read again, so the ratio, not the
  absolute, is the evidence.
- **Why the skill as it stands misses it.** `rnd/SKILL.md:61-62` start the auditor on every route but Repair and the
  request reader on every Change, whatever its size; `:102` asks for an estimate that step 9 (`:138-149`) never sets
  beside what ran; `reflection.md:72-75` fixed one ritual by reading, none by count.
- **The partner change.** None.
- **The cheapest test that could refute it.** Free in the real-use PR: for each reflection part and each fix round,
  the scorecard's "what only this part found" beside its tokens. If the auditor on a small Change keeps finding what
  nothing else does (as it did with Q7's omitted fact and orchestrate's contradiction), its row stays.
- **Its cost.** Three sentences in rnd, one in orchestrate's roles, through an rnd Change and the owner's word, since
  two of them narrow a `default` row.

### 5. Measure determinism where the owner meets it: two readers' fates of one edit, after hypothesis 1

- **The change.** No second blind pass of the cut. In the timed continuation, start the second reader of
  `skill.md:85-88` and report agreement of fates, with `dispositions.txt` as a third reading; a meaning of a block on
  no route gets a fate too.
- **The result it would move.** Item 1, steering its development more deterministically; row 6. Evidence: 3 that the
  cut differs (strict 0.689 / 0.522) and was not measured again; 1 that fates are what a continuation inherits.
- **Why the skill as it stands misses it.** `skill.md:76-78` makes the previous meanings the list only for "the
  blocks of a route's steps"; iteration 6's critic counted 124 of 351 meanings on no route. `check` warns of two cuts
  only (`report-data.md`, "Meanings").
- **The partner change.** Hypothesis 1: with 0 of 6 routes carried there is no list to give fates to.
- **The cheapest test that could refute it.** If two readers' fates differ on more than a fifth of the changed
  meanings, meanings are not yet a base for steering, whatever the cut.
- **Its cost.** One agent, about 200k tokens, inside the timed run.

## The real-use PR (item 39): what its plan should measure first, and what it should not repeat

**Measure first, in this order, each frozen before it runs.**
1. Mechanical, no agent: `carry` from the last whole record onto the skill's head; blocks carried, to judge again and
   new, meanings to write again, routes carried. Today's figures are the baseline: 2 / 67 / 11, 99 of 351, 0 of 6.
   Nothing else of the cycle is worth timing until this moves.
2. The whole turn by part, wall time from the owner's answer to the next page: the Change, its gate and readers, the
   reflection, the continuation; beside each, what only it found. The target is the owner's own: a quarter of an hour
   against an hour, for the review part.
3. The owner's channel: one page given alone; did he answer on it; how many questions were put, taken as recommended,
   changed, left open.
4. Fates by two readers on the changed meanings, against the dispositions.
5. One skill that is not rnd, by the light review.

**Not repeat.**
- A whole `multi` review of rnd: three gave the same hour and the same kind of finding.
- A plan-only dry run, or any agent's reading, where a script's output answers in seconds.
- A version judged by the suites and readers of its text alone: v4 changed three defaults and no run used them.
- Page work ahead of an observation of the owner.
- A matter the owner decided put to him again; minor marks answered by a continued writer's fix round.
- E232's leads and the gate's six gaps as the agenda: they are rnd's wording, each needs his word, and he called such
  edits minor (item 39).
- A count told to the owner with no kept script (iteration 6's "8 of 20").
- Two runs changing the same rule from opposite words: #143 wrote "commit and push only on the owner's word" into
  `AGENTS.md` against item 23, the fix cost a refused writer turn (149k) and items 42-45.

## What the run's process cost against what it found

`R/metrics.md` and the run directory's copy hold 124 turns and 30.6M tokens, about 17.6 agent-hours; iterations 3 and
4, run by another session, have no figures. By iteration: planning before the first run 0.85M (three architect plans;
the card took the two critics' objections instead); iteration 1, 5.28M, of which the v0 run 2.81M gave the baseline
and the gap list, and the critic of direction (166k) gave the four hypotheses iteration 2 was built from; iteration
2, 7.78M, of which writers 3.31M and the v1 run 2.73M, and what it found about v1's code the owner found himself in
his PR comment (six defects); iteration 5, 12.94M, of which writers 4.31M, the v3 run 2.25M, the reflection 1.62M,
design and its critics 1.15M, the determinism measurement 0.79M and the loop's Change 0.77M, the last two being the
iteration's two results; iteration 6, 3.71M, of which the two tests (0.32M) decided the writer's brief and the
reflection with its fixes and close (2.35M) was larger than the work (1.35M). By kind: writers about 28%, the three
review runs 26%, reflection, record and privacy about 17%. The rituals that paid, by what only they found: the
critic of direction after an iteration (three turns, 0.58M; every plan after it started from its hypotheses); a
refuting test on artifacts that already exist, before a writer (T1, T2, T2V, the determinism pass); the rule frozen
before the measurement; the dispositions reader (about 90k a turn; it caught the dropped condition at `skill.md:50`
and the narrowed `skill.md:13`); the request reader once an iteration (the missing export, the Mode default). Those
that did not pay their price: fix rounds through continued writers (about 4.6M for small edits); the privacy reader
as run (2.18M, on a dearer model than its row names; 23 private lines once, nothing on the last pass); the auditor's
minor marks sent to the owner, which produced item 39; the whole review repeated a version as the measure of
progress; and the plan-only dry run, which reported "the text is enough" for a mechanism that two commands show
carries 2 blocks of 80.

## Not established

Whether `check` accepts the carried record (the probe stopped at `carry`). Whether the probe's diff command matches
the protocol's in every byte (the previous record's 82 blocks against 80 here suggest it does in substance). Whether
row 2's matching by containment exists in `skill-comparison.mjs`. Whether the owner opened any page. Token figures are
the host's per turn and may count context read again.
