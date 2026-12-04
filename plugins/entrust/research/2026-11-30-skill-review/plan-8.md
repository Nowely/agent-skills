# Plan 8: iteration 6, the last of PR #142 (draft, waits for the owner's word)

Owner, item 39 (paraphrased): real use of the cycle comes later, in another PR and version; go to the goal without
dwelling on minor points; no second blind reader, the cheap test first. So no review run in this iteration, and the
rnd gate's gaps (findings 0, 1, 4, 8, 11, 17) wait for the real-use PR.

Goal rows still `part` (request reader, iteration 5) that this iteration moves:
- 5, determinism: the cut of meanings differs between readers (row 2; strict 0.69 / 0.52).
- 1, quality of a skill's text is hard to judge: the 351 meanings produced no finding on the text (critic, point 3).
- 12, several agents by direction after the map: `multi` is not the default Mode of a skill review.
- Item 39: the ritual that put a decided matter back to the owner.
- The loop's join: the owner answered in the chat, so no export exists for a continuation to read.
Left to the real-use PR: 26 (an update's cost, by a timed continuation), 6 (a rewrite shown by a run), the cycle
turning once on rnd.

## Step 0: two cheap tests, in parallel, no file of the skill changes

- T1 (Sonnet): the critic's hypothesis 4. Mark each A-side leniently-only unit of `iter5/determinism/result.md` "the
  present rule decides it" or "the rule is silent", with the rule's line. Most silent: the rule's text is the gap.
  Most decided: the gap is applying it, and `check` warns instead.
- T2 (Opus): the critic's hypothesis 5. One reader on the 351 meanings of `iter5/review/review.json` alone, blind to
  the 20 findings: the same fact in two places, two meanings that contradict, a meaning no requirement asks for, words
  per meaning by page. Compared afterwards with the 20 findings by the coordinator's script. Nothing new: meanings stay
  a view and a base; something new: they become a direction.

## Step 1: one writer pass (Opus), its brief written from the tests

1. The cut: by T1, either the rule's text in `report-data.md` plus a `check` warning, or the warning alone (a table
   row with rule cells, or a line with a list of conditions, holding fewer meanings than the rule gives), with cases.
2. By T2, if it pays: a direction "the text by its meanings" in `review/references/agents.md`, briefed with the
   meaning list.
3. A skill review's default Mode: `multi` after the map (item 8), in `review/SKILL.md` and `skill.md`.
4. rnd, the ritual of item 39: a mark on a matter the user already decided, by an attributable decision, goes to the
   record, not back to the user; the report names the file.
5. The critic's hypothesis 2, review's half: every question carries variants and a recommendation, and answers the
   user gives in the chat are written as the page's export, so a continuation reads them as it reads an export.

## Step 2: checks

Suites (`skills.test.mjs`, review's, rnd's); rnd's gate against the base, with a dispositions reader (Sonnet) only if
it lists lines; a verifier (Opus) of the edits against this plan.

## Step 3: reflection and close

`answers.md`; request reader (Fable), then critic of direction (Fable), never two Fable at once; auditor (Sonnet);
privacy reader (Opus) before the record is committed. Then entrust's version bump in its own commit, CHANGELOG, and
PR #142 ready for the owner.

Agents: up to 9 (T1 Sonnet, T2 Opus, writer Opus, dispositions reader Sonnet if needed, verifier Opus, request reader
Fable, critic of direction Fable, auditor Sonnet, privacy reader Opus). One approval covers them all.
