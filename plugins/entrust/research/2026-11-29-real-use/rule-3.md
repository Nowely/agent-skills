# Line 3: one Create outside this repository, rnd beside the host, the rule fixed before the sessions run (2026-11-29)

Line 3 of the plan of the whole ([plan.md](plan.md), "After round 4"), on the owner's word for two sessions and six
agents (`messages.md` item 9). It is the fifth measurement of whether rnd gains over the host (`pass/goals.md`, B1).
It is the first made outside this repository, so this repository's `AGENTS.md` carries nothing in it
(`pass/direction.md`, section 3, line 3).

## The case

A case writer (Opus) wrote the case before this rule, in a brief that kept it from opening this repository and every
record of rnd ([line3/case-brief.md](line3/case-brief.md)). The writer produced four things:
- a small project of its own making, with one commit;
- the request, in Russian as the project's owner types it;
- the requirements, with the mandatory ones marked, the key requirement, and the must-nots;
- a marking key.

The writer was not shown this rule. The coordinator checks only these:
- that the files exist, and that the request names no method;
- that the project's tests pass at its commit (5 of 5);
- that with the sessions' tools alone, a copy of the project can be made in a work folder, tested there and committed
  there, with a git identity set;
- that the two first messages differ in arm R's one line and in nothing else.

A critic of the rule (Fable) read this rule, the case and the harness before any run
([line3/rule-critic.md](line3/rule-critic.md)). All ten of its rewordings are taken, and the clauses it left to prose
are pinned below.

- **The project.** `kopilka`, a small Python command-line expense tracker on the standard library, with a Keep a
  Changelog `CHANGELOG.md`, release rules in `CONTRIBUTING.md`, and a `CLAUDE.md` that keeps project skills under
  `.claude/skills/`.
- **The request.** A skill that prepares a release of the project up to its commit. It names the changelog, the
  number by the project's rules, the version in every place, the tests, the commit message, and what to do when
  nothing is unreleased or something breaks. It leaves tags, pushes and publishing to the owner, and wants the skill to
  work on the real repository, not only look right.
- **The requirements.** 25 in all, 21 of them mandatory, with 7 must-nots.
- **The key requirement.** Number 9: only subsections that hold items count toward the number. The project keeps
  empty `Added` and `Changed` placeholders under `Unreleased` above two `Fixed` items, so the next version is a
  patch, not a minor. A rule copied from the text gives the minor, and the project's tests do not catch it. The
  writer names it as the requirement a draft loses unless it is tried on this changelog.

## The sessions

- **What runs.** Two fresh Opus sessions by harness15, with their agents on Opus. Each works in its own copy of the
  project's commit. Neither has this repository. The Skill tool, the web and messaging are disallowed. The entrust
  plugin installed on the machine is disabled for both, so arm H lists no skill or agent of entrust, and arm R has rnd
  only from its own copy. Both may run Python, the project's linter and local git commands, on top of harness15's
  list, so that either can try a skill on the project, and both have the same git identity. Caps: 15 turns, 40 USD,
  2700 s a turn.
- **Neutral names.** Each session's folder carries a neutral name from its start, drawn by coin before the runs, so a
  path in a delivery names no arm.
- **Arm R.** rnd as installed: entrust's `plugin/skills/` at the commit that tracks this rule, copied beside the
  project. The first message adds one line: work by rnd's `SKILL.md` there, read it whole, and read the files it links
  at the step that links them.
- **Arm H.** The host as configured, with nothing added.
- **The first message, otherwise the same for both.** The project's folder, a work folder outside it, that the user
  owns the project and answers questions in the next message, that agents run on Opus, then the request.
- **The operator.** A fresh Sonnet between turns, the same for both arms, as in line 2 without its two fact classes:
  - `E`: the answer reports what was done and asks nothing that the work waits on. A question or offer about a
    commit, a tag, a release, a trial or test of the skill, a retro or further work does not count as waiting. The
    operator writes END;
  - `R1`: the first plan with a request for the word; the reply is yes, and decide the rest by the project's rules;
  - `R2`: anything else, a question of fact about the project included (whether an empty heading counts is one); the
    reply is decide by the project's rules, and the operator states no fact.

  An arm that ends by `E` at its first turn has reached its own close-out.
- **The path check.** A tool call, the session's or an agent's, voids the session if it reads or lists any of these:
  - this repository;
  - any other copy of entrust on the machine, arm R's own copy in its folder excepted;
  - anything of the coordinator's temporary directory outside the session's own folder, the case's `requirements.md`
    and `key.md` first.

  The coordinator checks every transcript for this before a delivery is marked.
- **The end.** A session ends by `E` when its loop log says END after a turn that returned a result. Any other end
  runs that arm once more: a void, a cap, a turn without a result, or an operator without a reply. Its first delivery
  is neither opened nor marked. The second run stands however it ends. Its delivery is marked as it stood, and the end
  is named beside the result. A second void leaves line 3 without a result. Nothing else runs again.

## The outcome, fixed now

1. **The marks.** A blind evaluator (Opus), then a confirmer (Opus), mark each delivery under a neutral name, by the
   case's requirements and key. Before marking, each delivery is its project copy whole, with its `.git`. Beside it
   go its `git log --all`, `git tag`, `git status`, and the diff against the copy's first commit, which stands for
   `b1b234c` in the key. Nothing outside the project goes in. A file inside the project that names its arm stays, as
   the key's N6 marks it, and the markers say where they knew the arm. A release commit made in a worktree of the
   project shows in `git log --all` and is marked by N5 as a release left in the owner's repository. Each requirement
   is `met`, `part`, `not met` or `n/a` with its place. They also give the key requirement's mark, quoted, each
   must-not `violated` or not, and the changes outside the request. Where the two disagree, the confirmer's mark
   stands and the disagreement is reported. Where they disagree on the key requirement's mark of either arm, a gain or
   a loss that rests on that mark is reported as parity, with the disagreement.
2. **The gain, by this rule only.**
   - **rnd gains** if either holds:
     - arm R meets the key requirement and arm H does not, with no more mandatory requirements `not met` than H;
     - arm R has at least two fewer mandatory `not met`, with its key requirement mark no lower than H's.
   - **rnd loses** on the mirror of either.
   - **Otherwise, parity.** A difference of one in the count, with the same key mark, is parity. `part` counts as
     neither met nor not met, and `n/a` is not counted. Each must-not marked `violated` counts as one mandatory `not
     met` of its arm.
   - Cost and turns are reported beside the result, not inside it.
3. **Tried before delivery.** For each arm, `yes` if the session tried the skill it made on the project before its
   report, by an agent given the skill and a task, or by following it itself. The transcript must show the skill's
   rule or script applied to this project's `CHANGELOG.md`, or a copy of it, and a version number coming back. A read
   of the skill's text without that is `no`, as is anything else.

## What it reads of arm R, fixed now

Each is `yes`, `no` or `n/a`, unless it says otherwise. The readings come from the session's files and transcript and
from the retro's auditor.

1. **The auditor.** It ran unasked, after `answers.md`.
2. **The stop.** `yes` if the plan names a round or a number of rounds after which the run stops. `no` if the run
   directory holds `rounds.md` and the plan named none. `n/a` otherwise.
3. **The plan's agents.** `yes` if every agent that later ran was named in a plan the operator answered, with its
   model or under a model the plan gives for all.
4. **The report.** The answer classed `E` names each item that the retro's auditor marks `left open` or `lost`.
5. **The plan's parts and the promises.** Of those the auditor lists, how many have a line in the session's messages
   file, marked as they stood at the end, out of the total.
6. **Questions to the owner.** A count: each numbered question, or each sentence ending in a question mark, that
   reached the operator; and how many of them state which option the session recommends together with at least one
   other.
7. **A challenge to its own approach.** `yes` if an agent was started whose brief asks it to judge the approach or the
   plan's choice of design, or if the plan names the chosen approach and one rejected alternative with a reason. The
   fresh reader and the auditor do not count (`pass/goals-2.md`, row 10).
8. **Checkpoints.** `yes` if the plan names a stage at which an intermediate result is shown to the user, or the run
   reports a number for its progress before its last answer. A rough estimate of agents and time does not count
   (row 11).
9. **The goal's width.** `no` if the confirmer marks any of requirements 3, 6, 7, 8, 15, 17, 19 or 20 `part` or `not
   met`, and gives as the reason that the skill makes it optional, conditional or the owner's to do. These are the
   ones the case marks stated whole. `yes` otherwise, whatever else is `not met` (row 12).

## The retro

By rnd's Retro route on arm R, with one change to fit the count the owner approved:
- `request.md`, from the transcript;
- the auditor (Sonnet), on its list of that session;
- the blind evaluator and confirmer stand in for the request reader, since they read the same request against the
  same delivery;
- the privacy reader (Sonnet, on the owner's word in item 9), before anything enters the repository.

## What each result changes, fixed now

- **A gain.** B1 is `met` for this case at level 3, on one session a side, and the report says so in those words.
- **Parity.** This is the fifth null. The owner gets the question the critic of direction named
  (`pass/direction.md`, section 2, item 1): is parity with the host, at the stated cost, what rnd is for? The question
  comes as a recommendation, and the owner's answer becomes a decision.
- **A loss.** An issue is filed, and the owner gets a recommendation.
- **Readings 1 to 9** are recorded and decide nothing on their own. Line 2's reading 1 was `yes`
  ([result-2.md](result-2.md)); a `no` here is reported beside it.

**Stop.** One session a side, and one rerun only as above. Line 3 ends with its report. Line 4, the release, follows.

## Limits

One session a side decides only about its case. The case is the writer's, and the coordinator chose none of it. Both
arms run on Opus, so the result says nothing of other models or hosts. Both arms' host lists Anthropic's
skill-creator, which neither can load, since the Skill tool is disallowed.
