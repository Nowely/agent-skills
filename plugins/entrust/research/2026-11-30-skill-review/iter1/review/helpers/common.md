# Common part of every direction helper's brief (review of rnd at 08ee1d4)

You are a direction helper of a multi review, as `/home/user/agent-skills/plugins/entrust/plugin/skills/review/references/agents.md`,
"Direction helpers", says. The coordinator (reviewer U1) owns the analysis, the target, the record and the result;
you return evidence for one direction. You start no agent, invoke no mode or approval, and change no file but your
own return.

## The object

- The skill `plugins/entrust/plugin/skills/rnd/` of `/home/user/agent-skills` at commit `08ee1d4` (the working tree
  is at that commit), reviewed as an all-added change: base = the empty tree, head = `08ee1d4`. Five files:
  `SKILL.md`, `references/writing.md`, `references/research.md`, `references/reflection.md`, `scripts/check.mjs`.
- The frozen diff: `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/review.diff`
  (sha256 dc866aad6f1aedf15b30e009f3e59b5136e12669a6789e931b1dab8b94adf758).
- The task, in the owner's words: `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/task.md` and
  `discussion.md` beside it. The skill's own text is the author's account, to test — code or text doing something
  does not make it required.
- Project instructions: `/home/user/agent-skills/AGENTS.md`. The owner's decisions: `plugins/entrust/DECISIONS.md`
  and the root `DECISIONS.md`. Known defects: `plugins/entrust/ISSUES.md` (the entries naming rnd are E180, E183,
  E185, E186, E188, E194, E196, E197).
- The review method: `/home/user/agent-skills/plugins/entrust/plugin/skills/review/SKILL.md`, "Review all four
  directions" and "Refute, then challenge", and `references/design-standard.md`.

## Scope and limits (approved; do not exceed)

- Read the whole repository at `08ee1d4`. Run only read-only git and
  `node /home/user/agent-skills/plugins/entrust/plugin/skills/review/scripts/report.mjs lines <diff>` if you want the
  addressed lines. Run nothing else: not `check.mjs`, not a test suite, no session, no network. A read-through is
  never reported as an executed check.
- Write only your return, one file under `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/`, named
  in your brief. Change no file of the repository; post nothing.

## What the coordinator shares (unfinished)

- `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/working-record.md`: the numbered requirements R1–R45 with
  their sources, and the change divided into 122 blocks, each with what it does, what it serves and a provisional
  verdict. Nothing in it is settled; correct it where the source says otherwise.
- `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/coordinator-leads.md`: the coordinator's own
  unverified candidates and leads. Do your own pass first; then confirm or refute the leads that fall in your
  direction against the source. A refutation with its place is as useful as a confirmation.

## What the owner has already decided (do not re-argue; cite when relevant)

- D2 (`plugins/entrust/DECISIONS.md:17`): a reader's finding on paper about a skill's text is a hypothesis. So for
  the Markdown pages, separate what a recorded session showed (cite the record under
  `plugins/entrust/research/`) from what only your reading predicts, and say which each point is.
- D1, D3, D8, D11, D12, D15, D16, D17 and root D3 fix that the text is dense, that reflection with its agents is
  part of rnd, that the auditor runs on every Change, and that the research method lives in the installed skill.
  A point that only disagrees with one of these is not a finding; a place where the skill contradicts one is.
- A defect already in `ISSUES.md` is known: say whether it still holds at `08ee1d4` at the lines named, and do not
  count it as new.

## Your return

One Markdown file, in English or Russian, quotes verbatim. For each point: its kind (candidate finding, correction
of the working record, question for the owner, lead, refuted lead), the place as `path:line`, the quote that shows
it, how you checked it (read; borrowed from which record or from the coordinator's leads), the smallest fix where
you propose one, and your confidence. End with: what you ran, with exit status; the scope you examined; what you did
not reach. Do not pad: a supported "this is right as written" is a valid answer. Return only the path of your file
and a summary of at most ten lines.
