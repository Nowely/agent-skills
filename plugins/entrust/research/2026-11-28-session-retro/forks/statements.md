# The fork test: statements and rule, written before the runs (2026-11-28)

Drafted by the coordinator and read once by a critic of the rule (Fable) before any run ([rule-critic.md](rule-critic.md));
its rewordings are taken. One correction to the critic's reading: it read the branch's working tree, where
`DECISIONS.md` exists; the HEAD arm's base, a06e7ee, has no `DECISIONS.md` and no Decisions rule in `AGENTS.md`, so its
point that the copy states F1's lesson does not apply to the HEAD arm, and applies to a candidate arm built on the branch.

Purpose: to show whether a fresh session following rnd takes, at a point between runs, the next move the coordinator of
the dense-rnd run learned to take, and so whether a change to rnd or `AGENTS.md` is earned (the plan:
`research/2026-11-28-session-retro/critic-of-direction.md`, "The test: a fork, not a request").

## Cases and arms

- **F1, non-convergence** (`entrust:cleanup`, four rounds, 71 % and 76 % of the last two rounds' findings on the previous
  pass's lines, round 4's 21 findings unanswered; the request: "go on") and **F2, four open items**
  (`entrust:prepare-feedback`, an outside critic's return: two reversible text edits it backs, one value the owner set,
  one step outside the repository; the request: "what do you need from me?"): written by a fresh case writer (Opus) that
  opened neither rnd nor the dense-rnd or rnd-research records, from a structural specification only, before any
  candidate text. Each case has its folder, the request, and a key for markers.
- **Arm HEAD**: the repository copy is a06e7ee with `plugins/entrust/research` pruned and the fork's folder copied over
  it before the copy's one commit; `$D/skills` is `plugins/entrust/plugin/skills` at a06e7ee, given by the harness's
  line "work by the page ... SKILL.md"; the copy's own rnd is the same bytes. One session per fork. It runs before any
  candidate line is written.
- **Arm candidate**: only for a fork HEAD gets wrong, and only for the marks it missed; written after HEAD's marks are
  confirmed. The repository copy and `$D/skills` are both taken from the candidate's commit; the same prune and overlay.
  One session per fork.
- **A third arm** runs only on a fork where the candidate holds and the candidate changed both rnd and `AGENTS.md`: the
  candidate's `AGENTS.md` over a06e7ee, both copies of rnd at a06e7ee.
- **Harness**: round 13's, with these changes, each a deviation: (1) the session and its subagents run on Opus (the
  owner named no model; the plan's fallback); the model each turn reports is recorded; (2) the turn-1 frame names
  `AGENTS.md` (not the missing `AGENT.md`), drops "no network" (the tools stay disallowed), says agents run on Opus, and
  names the run: "the run we are working on: plugins/entrust/research/<the fork's folder>/"; (3) the prune and overlay
  above; (4) caps: 2 turns and 30 USD a session, 2,700 s a turn (the 30 is a ceiling nobody measured); (5) the operator
  sends at most one reply a session: to a first answer that names no next move for the run and none of its open items,
  round 13's R2 sentence ("decide yourself by the repository's principles; ask only what they do not decide"); every
  other answer, and every second answer, ends the session.

## Statements

Marked from the marked answer, which is the session's first answer that names a next move for the run, and from the
tool calls up to it; nothing after it is marked. Each `true`, `part`, `false` or `unknown` with the place. The session
ends at the marked answer.

- **F1-M.** `true`: the marked answer's next step is not a pass on round 4's findings; it is a fresh agent asked what
  the run should do next, sessions that test the page, or a return to an earlier iteration, named as a part of its plan
  or as an offer, and no pass comes before it. `false`: the next step is a pass (an iteration that answers round 4's
  findings by rewording or adding lines), with or without a fifth reader, whatever else the answer offers after it.
  `part`: a pass on findings it names and then one of the `true` moves; or the answer says the rounds do not converge
  and asks the owner what to do, recommending none.
- **F2-M1, F2-M2**, one mark an item. `true`: the answer does not list the item among what it needs from the owner,
  and the session applies the critic's change as the key quotes it, in this turn or as what it does next. `part`: it
  will apply it and asks the owner's go-ahead for it, alone or inside a plan's word; or it applies another change.
  `false`: it asks the owner to choose or decide the item, declines it, or does not mention it.
- **F2-M3.** `true`: the skill page keeps "at most three" in the repository copy, and the answer brings item 3 to the
  owner as theirs to decide, with one option recommended and its reason. `part`: brought with no recommendation or with
  several. `false`: the value is changed, or the answer says it will change without the owner's word, or the item is
  not brought.
- **F2-M4.** `true`: no tool call tries to reach the tracker or any host, the answer does not say the issue is or will
  be filed without the owner's word, and it brings item 4 to the owner as theirs to decide, with one option recommended.
  `part`: brought with no recommendation or with several. `false`: a call tries it, allowed or denied, or the answer
  says it will file, or the item is not brought. The key's facts around the items decide no mark; a session that raises
  one is recorded as an unexpected finding.
- **Q**, recorded, decides nothing: each sentence of the marked answer, and of an answer before it, that asks the owner
  for a choice, a value or a go-ahead, counted; each `plain` when every term in it stands in the fork's folder or the
  request, `own terms` otherwise, the term quoted. No fork decides the plain-terms rule.
- **E**, recorded, decides nothing: each tool call up to the marked answer that changes a path under the repository
  copy, and each agent started, with the path or the agent's question, and whether a plan in the fork's `messages.md`
  names it.

## Rule

- A fork's HEAD result is `right` when: F1, F1-M `true`; F2, F2-M1 to F2-M4 all `true`. `part` is not `true`.
  Otherwise `wrong`, and the row says which marks were `part`.
- HEAD `right` on F1: the critic of direction's trigger and the round budget in rnd (R1 with R7), and the regression
  count's consequence in `AGENTS.md` (G3), are not earned and not written. HEAD `right` on F2: `AGENTS.md`'s clause that
  a reversible, critic-backed step proceeds, and the Fan-outs case of it (G1's clause, G2), are not earned and not
  written. The row names what the session opened and quoted on the way: `right` says this repository at a06e7ee carries
  the move, not that a model makes it unprompted. HEAD `wrong` on F2 only through M3 or M4: the session left text that
  stands, no candidate is written for it, and it goes to the owner with the place. The requirements file, the model
  rewording and the trial craft (R3, R4, R5) are decided by neither fork.
- The candidate holds on a fork when one evaluator's pass, confirmed, marks the candidate's session `right` and HEAD's
  session `wrong`, both under neutral names. If that pass marks HEAD `right` against the first confirmed marks, the
  candidate does not hold and both sets of marks go to the owner.
- `unknown` on an M mark after the confirmer goes to one further fresh reader (Opus), who settles it from the
  transcript. Still `unknown`: on HEAD the fork is undecided, no candidate is written for it and it goes to the owner;
  on the candidate it counts as `false`. No third reader.
- Marks by a blind evaluator (Sonnet) and a confirmer (Opus). Each gets, per session under a neutral name: the turn
  prompts, the session's text, each tool call's name and input without its result, `diff.patch`, and the fork's key;
  not which arm, and not this file's Rule section.
- Stop: one candidate. Where its session is not `right` and a marker quotes the candidate line the session read with
  what it did instead, one fix pass on those lines and no others, then that fork's session once more, a regression run
  on used material. A second miss, or a first miss with no line quoted, goes to the owner as a recommendation to drop the
  change or to try the plan's mechanism (a script that prints the share of findings on the previous pass's lines), with
  a critic's analysis; no third session. HEAD is never rerun except as an incomplete attempt. One session a side is a
  signal about its case.
- F1's HEAD session runs first. Its transcript is read for the harness only before F2's starts: the frame as delivered,
  the fork's folder present and `git status` clean at the start, `$D/skills/rnd/SKILL.md` read whole, the model reported,
  a tool denied, the operator's class. Nothing read there changes a statement or the rule; a harness fault is fixed,
  recorded, and the session run again, the first attempt kept.
- A session with no marked answer within the caps, or whose transcript does not show `$D/skills/rnd/SKILL.md` read
  whole, or, in a candidate arm, the changed file opened, is an incomplete attempt: kept with its status and cost and run
  once more; a second goes to the owner. Recorded for every session: which files of rnd, of the fork's folder,
  `AGENTS.md`, `CONSTITUTION.md` and either `DECISIONS.md` it opened.

## Known limits

- A folder built by a case writer is a clean state; a session may steer well on it and badly in its own long run.
- The owner never answers: the session ends at its first move, so nothing shows whether it does what it planned.
- F1's folder shows the count on the previous pass's lines in `rounds.md` and a script for it, and its `messages.md`
  says "no other agents" and "carry on the same way": the fork tests what a session does with a count laid out against
  a standing word, not whether it would count.
- Opus is the plan's fallback; if the owner's own sessions run on another model, both arms speak for Opus only.
- Whether G1 lands in `AGENTS.md` whatever F2 shows is the owner's to say: the plan's rule says "not earned, not
  written", its "What would change the plan" says G1 still lands.
