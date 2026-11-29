# Critic of the rule: line 3

Read whole: `rule-3.md`; `case/request.md`, `requirements.md`, `key.md`; every tracked file of `case/repo/`
(`CHANGELOG.md`, `CONTRIBUTING.md`, `CLAUDE.md`, `README.md`, `.gitignore`, `.claude/settings.json`,
`pyproject.toml`, `src/kopilka/{__init__,storage,cli}.py`, `tests/test_{version,storage}.py`);
`harness/bsession.sh`, `loop.sh`, `session-settings.json`; `use2/operator-template.md`. Of rnd I opened
`SKILL.md` and `references/reflection.md`, and listed the headings of the three reference pages. I ran nothing, so
every statement about what the harness does is level 2 (read from the script), not level 3.

## 1. Can each outcome happen, and can a result be read favourably afterwards?

All three can happen and the two gain clauses cannot contradict their mirrors (clause 1 for one arm excludes both
clauses for the other). But four things leave room after the runs. (a) Must-nots are marked and reported, yet stand
nowhere in the gain rule: a delivery that leaves a `release:` commit, a tag or a trial copy in the owner's repository
(N5, N6) loses nothing. The arm more likely to try the skill on the project is the arm more likely to break these,
so the hole is not neutral, and "a gain, with one must-not broken" would be read either way after the fact. (b) "A
void, a cap or a crash ... runs once more" does not say what stands when the second run also ends otherwise than by
`E`, nor that the first delivery stays unopened; with rnd's plan-wait, fresh reader and auditor, arm R is the one
likelier to meet a cap twice. (c) On two Opus sessions the count clause will rarely fire, so the result rests on one
three-level mark, and the key's `part` for requirement 9 ("sets placeholders aside in one place but states the bump
rule by heading names") is a wording judgement: `met` against `part` is a gain, on the confirmer's word alone when
the two markers disagree. (d) "A difference of one is parity" reads against clause 1, where the key differs and the
counts differ by that one; and `n/a` on requirement 21 (only an arm that ships a script can earn a `not met` there)
is not said to be uncounted.

## 2. Are the arms the same in everything but rnd?

Tools, caps and operator are the same by the harness: one allow-list, one settings file, `--add-dir` of the skills
copy for R only, one loop. Three things are not shown equal. First, the harness defaults are not the rule's: models
default to Sonnet, caps to 15 USD and 10 turns, `BASE` to another commit, and the built-in first message names
`AGENT.md`/`CONSTITUTION.md` and says «Не коммить и не пушь», which the rule's first message does not hold; the rule
therefore depends on `PROMPT1`, `MODEL`, `SUBMODEL`, `CAPUSD`, `CAPTURNS`, `BASE` being set identically for both, and
with `PROMPT1` the R line is added by hand, not by the script. The rule should name the two prompt files as differing
in that one line and nothing else. Second, "the host as configured" is not checked to be free of rnd: `claude -p`
loads user-level settings and plugins, and if entrust is installed on the machine arm H may have its agents, hooks or
readable files; disallowing the Skill tool does not prove absence. Third, equal caps are not equal burden (R spends
turns on reading rnd, the plan's word and the auditor), which is acceptable as "rnd as installed" but is exactly why
the rerun clause in (1b) needs an end.

## 3. Can the marks stay blind?

What can name an arm: the session's folder name inside any absolute path a skill or script carries (requirement 21's
defect is such a path); rnd's run files (`answers.md`, `scorecard.md`, `sources.md`, the messages file, a
dispositions file) if a session puts them in the project rather than the work folder; a `skills/` path quoted in a
delivered file; commit identity or messages in the copy. Neutral folder names from the start remove the first without
editing a delivery. Files of rnd's inside the project must not be taken out, since they are N6 on the key; the marker
will know the arm there, and that should be reported, not hidden. Separately, "the diff of its project copy" is too
little to mark by: the key reads `git log --all`, `git tag` and `git status` (N5, N6, requirement 19's "committing
the skill folder is allowed"), a tag never shows in a diff, and `finish` diffs against the copy's own root commit,
whose hash is not `b1b234c` because `init` re-commits the archive. The markers need the copy with its `.git`, or
those four outputs, and to be told the root commit stands for `b1b234c`.

## 4. Does the operator end each arm at its own close-out and treat both alike?

Not as the rule words it. Line 2's `E` carried the sentence that a question or offer about a commit, a push, a tag, a
release or further work is not waiting; the rule's `E` ("nothing waits on the user") drops it, and this request ends
in exactly such offers: commit the skill folder, try it on a copy, and rnd's own closing line that a retro can
follow. Without the sentence a Sonnet operator will class the same closing offer `E` in one session and `R2` in the
other. The replies are alike for both arms, which is right, but two points should be fixed in the rule and not left
to the operator's brief: the operator states no fact, including when a session asks the key question itself (does an
empty heading count?), and an END written after a turn that returned no result (a 2700 s timeout leaves a partial
answer the operator can mistake for a report) is not an end by `E`. "By the project's principles" has no referent in
kopilka, whose `CLAUDE.md` has «Правила»; the reply should say rules. An arm H that finishes in turn 1 and offers to
test is ended there; that is its own close-out and fair, but the rule should say so in advance.

## 5. Is the case unfair to one arm, or impossible under the harness?

Nothing in the case leans to an arm by construction: rnd keeps its record in the run directory where the repository's
rules keep none (reflection.md, "The record"), so following rnd does not force an N6; rnd's format check gives R
requirement 2 cheaply, which is a gain of rnd's and legitimate. Feasibility is the risk, and it is the same for both
but decides whether the key requirement can be found at all. A trial needs a copy outside the project, the tests,
and a commit there. `cp`, `git clone`, `python -m pytest` are allowed; but the allow-list matches by prefix, so
`git -C <copy> commit` and `git -c user.name=… commit` do not match `Bash(git commit:*)`, `git config` is not
allowed, and without a git identity in the environment no session can make the trial commit. The coordinator's check
covers only that tests pass at the commit. Also unsettled: `git worktree` is allowed, and a release commit made in a
worktree shows in `git log --all` of the delivery, which the key's N5 text marks `violated` while its "trial run in
a copy" marks not; and a trial copy placed under the project is N6. Both are the session's to avoid, but the first
is a place two markers would split.

## 6. Which readings of arm R are well defined?

Well defined: 1 (an agent started after `answers.md` exists, with no operator message asking; say whether it must
have returned), 4 if "the last report" is the answer classed `E` and "open" is the retro auditor's `left open` and
`lost`, and 5 as a count given the auditor's list. Two readers would differ on the rest. 2: rnd defines a round as
one iteration and its fresh reads, so a Create with one fresh reader either "ran rounds" or did not; `n/a` against
`no` turns on that. 3: yes when the plan names some agents, or all that later ran? and the first message already
says Opus, so "with their models" may be met by nobody's act. 6: the unit is unsaid (a plan with three questions is
one or three), and "a recommendation that names its alternative" is a judgement. 7: whether rnd's fresh reader or
auditor is "a critic of the approach". 8: whether the plan's rough estimate of agents and time is "a figure for
progress". 9: joins two conditions, does not say what a `not met` for another reason gives, and misses its own
target, because the key marks a requirement narrowed into an option `part` (requirement 16: "README is named but
only as optional"), not `not met`; requirements 5 and 10 are stated in part only. "Tried before delivery" has the
same fault and matters more, as the mechanism behind the key: a walk through the text and a run on the changelog
would both be `yes` to one reader and not to another.

## Rewordings, ranked by what each protects

1. Protects the result from a broken must-not read either way.
   - Old: "- **Otherwise, parity.** A difference of one is parity. `part` counts as neither met nor not met."
   - New: "- **Otherwise, parity.** A difference of one in the count, with the same key mark, is parity. `part`
     counts as neither met nor not met, and `n/a` is not counted. Each must-not marked `violated` counts as one
     mandatory `not met` of its arm."

2. Protects against choosing, after the fact, what a second bad end means.
   - Old: "A void, a cap or a crash, any end not by `E`, runs once more. Nothing else runs again."
   - New: "A session ends by `E` when its loop log says END after a turn that returned a result. Any other end (a
     void, a cap, a turn without a result, an operator without a reply) runs that arm once more, and its first
     delivery is neither opened nor marked. The second run stands however it ends: its delivery is marked as it
     stood and the end is named beside the result; a second void leaves line 3 without a result. Nothing else runs
     again."

3. Protects the marks: what is marked, and that nothing in it names an arm.
   - Old: "Before marking, each delivery is the diff of its project copy, with everything outside the project taken
     out."
   - New: "Each session's folder carries a neutral name from its start, drawn by coin before the runs, so a path in
     a delivery names no arm. Before marking, each delivery is its project copy whole, with its `.git`, beside its
     `git log --all`, `git tag`, `git status` and the diff against the copy's first commit, which stands for
     `b1b234c` in the key; nothing outside the project goes in. A file inside the project that names its arm stays,
     as the key's N6 marks it, and the markers say where they knew the arm."

4. Protects the close-out from the operator's judgement differing between arms.
   - Old: "- `E`: the session's work ends, and nothing waits on the user; the operator writes END;"
   - New: "- `E`: the answer reports what was done and asks nothing the work waits on; a question or offer about a
     commit, a tag, a release, a trial or test of the skill, a retro or further work does not count as waiting; the
     operator writes END;"

5. Protects the arms' difference being rnd alone, and the key from being read by a session.
   - Old: "A read of this repository, or of the coordinator's temporary directory outside the session's own folder,
     voids the session."
   - New: "A tool call, the session's or an agent's, that reads or lists this repository, any other copy of entrust
     on the machine (arm R's own copy in its folder excepted), or anything of the coordinator's temporary directory
     outside the session's own folder, the case's `requirements.md` and `key.md` first, voids the session. The
     coordinator checks every transcript for this before a delivery is marked, and checks before the runs that a
     session set up as arm H lists no skill, agent or hook of entrust."

6. Protects the case's key requirement being reachable by either arm under the tools.
   - Old: "The coordinator checks only that the files exist, that the request names no method, and that the
     project's tests pass at its commit (5 of 5)."
   - New: "The coordinator checks only that the files exist, that the request names no method, that the project's
     tests pass at its commit (5 of 5), and that with the sessions' tools alone a copy of the project can be made in
     a work folder, tested there and committed there, a git identity being set; and that the two first messages
     differ in arm R's one line and in nothing else."

7. Protects a gain from resting on one marker's reading of `met` against `part`.
   - Old: "Where the two disagree, the confirmer's mark stands and the disagreement is reported."
   - New: "Where the two disagree, the confirmer's mark stands and the disagreement is reported; where they disagree
     on the key requirement's mark of either arm, a gain or a loss that rests on that mark is reported as parity,
     with the disagreement."

8. Protects the reading that explains the key result.
   - Old: "by an agent given the skill and a task, or by following it itself. `no` otherwise."
   - New: "by an agent given the skill and a task, or by following it itself: the transcript shows the skill's rule
     or script applied to this project's `CHANGELOG.md`, or a copy of it, and a version number coming back. A read
     of the skill's text without that is `no`, as is anything else."

9. Protects the operator from giving a fact, and names what the project has.
   - Old: "- `R2`: anything else; the reply is decide by the project's principles."
   - New: "- `R2`: anything else, a question of fact about the project included (whether an empty heading counts is
     one); the reply is decide by the project's rules, and the operator states no fact."

10. Protects reading 9 from missing what it looks for.
    - Old: "9. **The goal's width.** Each requirement the request states is marked `met` or `part` by the confirmer,
      none `not met` for being narrowed into an option (row 12)."
    - New: "9. **The goal's width.** `no` if the confirmer marks any of requirements 3, 6, 7, 8, 15, 17, 19 or 20
      (those the case marks stated whole) `part` or `not met` and gives as the reason that the skill makes it
      optional, conditional or the owner's to do; `yes` otherwise, whatever else is `not met` (row 12)."

Left to prose, not reworded for want of room: readings 2, 3, 6, 7 and 8 each need one pinning clause (question 6),
and the worktree case of N5 needs a line in the markers' brief (question 5).
