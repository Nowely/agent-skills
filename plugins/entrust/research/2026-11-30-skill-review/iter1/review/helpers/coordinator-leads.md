# Coordinator's unverified candidates and leads (rnd at 08ee1d4)

All read from the source by the coordinator, none executed. Paths are under `plugins/entrust/plugin/skills/rnd/`
unless they start with `plugins/` or a root file.

## Behavior

- L1. `scripts/check.mjs:476`, `:485-487`: a dispositions file with a line that parses as neither `moved` nor
  `retired` (pushed at `:361`) and no lost line prints `BAD ...`, then `ok    <dir> against <base>: 0 line(s) lost`,
  and exits 1. The summary word and the exit status disagree; step 6 of `SKILL.md:112` runs it "until it exits 0".
  Is there a test for this output (`plugins/entrust/evals/skill-check.test.mjs`)?
- L2. `scripts/check.mjs:461` with `:38-43`: E185 as recorded; does it still hold at the head?
- L3. `scripts/check.mjs:402` reads lines N..N+4 for a disposition's quote, while the comment `:291-292` and the
  message `:406` say "within five lines" of the named line. A quote that begins one line above N is refused though
  it is within five lines.
- L4. `SKILL.md:21` says Research "changes no file", while step 2 (`SKILL.md:86`) writes the messages file and step 8
  adds rows to the scorecard, which `references/reflection.md:144-146` sends into the skill's record in the
  repository. Paper reading only.
- L5. R26 (`task.md:77`, "a run without the skill is already a baseline"): where does rnd say it?
  `references/research.md:63-64` says something else. D5 (`plugins/entrust/DECISIONS.md`) cites row 20 and says
  "the sample's size: no rule".
- L6. R30 (`task.md:82`, "past experience and present state included"): `references/reflection.md:37-38` asks about
  the present state only. Was the past-experience question dropped by a recorded decision
  (`plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-reflection.md`, "The parts")?
- L7. R28 (`task.md:80`, "a fresh agent checks the plan and the delivery against the user's messages"): the plan is
  read only at step 8 by the auditor (`references/reflection.md:44-45`, `:57-58`), after the work. Is that what the
  owner's word asks?
- L8. `SKILL.md:60` and `:63` give the evaluator the ordinary model and the privacy reader the strongest, while
  `plugins/entrust/research/2026-11-29-real-use/messages.md:23` records the owner's word "the privacy reader is
  better on Sonnet, and the evaluator better on Opus", `:46` leaves "put to the owner whether rnd's table follows"
  unchecked, `:48` records the privacy reader on Sonnet stopped by the model's safeguards, and
  `plugins/entrust/research/2026-11-28-rnd-dense/rounds.md:94` says the blind marks ran on a lighter model than
  their weight. Likely an owner question.
- L9. `SKILL.md:61`: the auditor on the ordinary model, while `SKILL.md:50-52` gives "a read of a whole text or
  design" the strongest and the auditor reads the whole transcript, the run directory and the diff
  (`references/reflection.md:42-48`). Is there a recorded decision or a run for the auditor's tier?

## Necessity

- L10. `scripts/check.mjs:329-354` (`oneSlip`, `letters`, `respelt`): a line that differs by one misspelt word is
  carried. What requires the tolerance (a recorded session, a test title)? What is lost without it: a typo fix
  lists one line that a `moved` answer could carry.
- L11. `scripts/check.mjs:376-383`, `:398-399`: the copy from before lying inside the checked folder, and the
  dispositions file inside it. `SKILL.md:32-34` puts both in the run directory, outside the repository. Who supplies
  the layout the guard serves?
- L12. `scripts/check.mjs:47-55`: the options `bound`, `follows`, `skips` of `skillAt` and the three injected parts
  of `main` (`:442`). Each has one caller outside the skill (`scripts/skills.test.mjs`,
  `plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs`). The Flags rule (`AGENTS.md:73`) asks for a
  sentence per option; the header `:17-25` has one for `--against` and `--dispositions`, none for `--installed`
  (`SKILL.md:109` and `:46` say who sets it).
- L13. `scripts/check.mjs:380-384`: a single skill's check also reads every Markdown file of each sibling skill as
  "the files now". Needed for a duplicate removed whose owner is a sibling page; check the premise and the tests.
- L14. `SKILL.md:81-82`, the language rule: no owner's word in the task sources
  (`plugins/entrust/research/2026-11-28-rnd-dense/requirements.md:111`).

## Design

- L15. The rule that offers a lens is stated at `SKILL.md:48-49`, `SKILL.md:92` and `references/reflection.md:82-84`.
  E196 (`plugins/entrust/ISSUES.md:25`) cites two of them for one fix.
- L16. What the request reader's rows make the session do is stated at `SKILL.md:125-127` (delivery) and
  `references/reflection.md:136` (retro), and they have diverged on `unknown` (E197,
  `plugins/entrust/ISSUES.md:13`); `references/reflection.md:70-78` owns the same for the auditor;
  `SKILL.md:66` says "as its brief says", and the request reader's brief (`references/reflection.md:10-21`) says
  nothing of it.
- L17. `scripts/check.mjs` holds two jobs behind one `main`: the format rules and the preservation list. Does a
  change grounded in the task (E180: the `moved` quote's rule; E185: the message) show a burden, or is one file
  right?
- L18. `scripts/check.mjs:184-199` (`held`) and `:167-181` (`walk`): two transitive walks over links with different
  containment rules. Entanglement or two rules that rightly differ?
- L19. The rule numbers 1, 3, 6, 8, 9, 10, 11, 12 in `scripts/check.mjs` leave gaps that
  `plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs` fills (2, 4, 5, 7): the common file's numbering
  depends on its adapter.
- L20. `scripts/check.mjs:278`: "the quality read is what catches it" — rnd at this head has no agent of that name;
  which agent, if any, catches a real word changed into its one-letter neighbour?
- L21. `references/research.md:3-6`: "across the marketplace" and a path that "exists only in this repository's
  checkout", in a page installed into other repositories (R39, root D3).
- L22. Long one-line predicates: `scripts/check.mjs:238`, `:260`, `:194-195`.

## Tests

- L23. No test file is in the diff; `plugins/entrust/evals/skill-check.test.mjs` and `scripts/skills.test.mjs`
  read `check.mjs`. Which rule, branch and refusal of `check.mjs` has a case there and which has none?
- L24. For the Markdown pages the "tests" are recorded sessions under `plugins/entrust/research/`. Which route and
  which agent row has a recorded session at or near this text, and which has none (R45: a practical Codex use, a
  comparison with an uncertain control, a nearby ordinary-review request, the held-out Create case)?
