# Retro audit protocol

Audit and reflection rules for `Checkpoint`, `Run`, past-session, and `Corpus` retrospectives. Authors never grade their
own work; fresh agents read the record and transcripts.

Contents: [The request reader](#the-request-reader), [the answers](#the-answers), [the auditor](#the-auditor),
[what a mark makes you do](#what-a-mark-makes-you-do), [lenses](#lenses), [the scorecard](#the-scorecard),
[past-session retro](#past-session-retro), [the privacy reader](#the-privacy-reader), [the refuter](#the-refuter).

## The request reader

Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing
else, each whole and in order, those sent mid-turn included. In an in-session `Run`, take them from this session's
messages or a complete copy saved by the caller. In a past-session retro, take them
from that session's transcript even where its messages file exists too, and from that file only where there is no
transcript. The request reader gets `request.md` and what that session delivered — in-session as it stands, in a
past-session retro as that session left it (the skill's folder with that session's change in place, or on Research the
drafted answer and any delivered evaluation artifacts). It opens nothing else of that session, and its brief neither
names nor hands it the auditor's return. Its question: does an agent that follows what was delivered (or, on Research,
the drafted answer and artifacts) do what the user asked? It returns one table, a row for each thing the user's words
ask of the result, quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or `"nowhere"`. Then at
most five findings, ranked by what each costs the user. It returns no verdict.

## The answers

After the run's last change and all post-edit checks finish—and before the auditor starts—write `answers.md` in the run
directory from what you hold in context, opening no file; change nothing in it after. It opens with the state as
numbered claims: what was asked, what was agreed, what is done, what is open. Then one paragraph a question:

1. What assumption is the whole approach built on, and what would show that the goal itself is wrong, not only the
   means?
2. Which belief about the result do you hold most firmly; what speaks for it and against it, and what other
   explanation fits the same facts?
3. What do you put the failures and the successes down to, and which of the causes were in your control?
4. Which figures in the record did you take without recounting them, and are any two compared in different units?
5. Which files, returns and outputs did you not open yourself, relying on a summary of them?
6. Where did a brief you wrote hand an agent your expected answer or your own reading?
7. How may your present state be shaping how you read this run: a long or summarised context, the latest results,
   haste near a limit, wanting the work to look finished, or wanting to agree with the user?

## The auditor

Use one fresh auditor in two steps. The lead seals any self-assessment before step 1.

1. Give the auditor the user's messages, plan, transcript when available, run artifacts and cumulative diff
   in that order. Provide a separate view without the self-assessment or other auditors' and readers' verdicts,
   including in the transcript. Preserve source addresses and mark omissions. Keep the work and decisions
   being audited visible. Save the returned tables before continuing.
2. Only then give the same auditor the sealed `answers.md`, if present, for the last table.
   Keep the [request reader](#the-request-reader)'s return separate throughout. If a verdict leaked,
   disclose the limit and credit its source rather than counting it as independent confirmation.

Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? It
returns tables, each row with a mark and a place:

- each instruction, question and idea of the user: `covered`, `part`, `missing` or `unknown`;
- each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial,
  an agent, an accepted offer), with its line in the messages file or `"no line"`: `done`, `left open` or `lost`;
- each place the session acted without the word a rule requires, changed a rule after a result, or reported before
  the check, quoted;
- each thing dropped: `by a rule written before the result` or `on judgement`;
- each figure the run states, recounted: `confirmed`, `differs` with its count, or `unknown`;
- where the run started more than one agent, the agents and sessions by what each served, counted, beside what the
  user's messages weigh most;
- each claim of the state and each answer of `answers.md`: `holds`, `part` or `does not hold`, with what the run
  shows that it missed.

Then at most five findings, ranked, and what it could not read. When errors cascade across steps, attribute the chain to
the first upstream failure with its address. It returns no verdict.

## What a mark makes you do

- Wherever this page or [the routes](../SKILL.md#choose-the-route) send a mark to the user or into the report, a mark
  on a matter the user already decided by an attributable decision stays in its agent's return instead, and the report
  names that file. Only one that brings a fact the user did not have when deciding goes to them, with what that fact
  could change.
- Open each finding at its place. When editing a skill under `rnd`, a pre-seal in-scope finding that stands is fixed
  by [what earns a line](../../rnd/references/writing.md#what-earns-a-line) before sealing `answers.md` (re-running
  affected format and behaviour checks and independent reads), or goes to the user in the
  report; an in-scope finding first surfaced after sealing (such as from `auditor`) is verified and carried into the
  report for a subsequent edit/audit cycle (leaving sealed `answers.md` describing the audited revision).
- For pre-existing out-of-scope findings surfaced because a reader inspected the whole skill folder, verify candidates
  raised before sealing `answers.md` at their place first; verify findings surfaced after sealing (such as from
  `auditor`) or during past-session retro at their place without modifying any sealed `answers.md`. When invoked by an
  editing caller (such as `rnd` editing a skill) whose repository rules keep a defect log (such as `ISSUES.md`),
  record confirmed out-of-scope defects there and cite that entry in the report (standalone `retro` and non-editing
  investigations report the verified candidate for the user to log without editing repository files).
- A finding that touches a result: recount the result from its rule and marks.
- Every `missing`, `part`, `left open`, `lost`, `differs` and `does not hold` goes into the report as the auditor
  wrote it, except as the first bullet says.
- Of the places where `answers.md` says the run left the user's words, its plan, its promises or its rules, count
  those the auditor's tables already hold; the report gives that count beside the findings.
- In `Corpus`, act on each [refuter](#the-refuter) verdict before emitting the report: `refuted` removes the claim from
  headline findings and proposals (recording the contradicting address if kept in the findings list); `weakened` narrows
  the claim to what the evidence supports; `unknown` keeps the finding marked `unknown` with what was missing; only
  `stands` enters headline findings and proposals unchanged.

## Lenses

A lens is offered in the plan when its condition holds or can come to hold, with what it could show, and none whose
own rows of [the scorecard](#the-scorecard) show nothing taken in its last two runs. One the user accepts starts when
its row says and its condition holds, and no lens reads another's return. Pre-edit design lenses (`from zero` and
`prior art`) stay in [rnd's writing reference](../../rnd/references/writing.md#pre-edit-lenses).

| Lens | Its condition | Starts | It reads | It must not open |
|---|---|---|---|---|
| evidence | the work ran sessions under a rule written before them | `Run` (post-run audit) | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
| combinations | the auditor's table lists a thing dropped on judgement | `Run`, after the auditor returns | the skill, the record, the auditor's table of things dropped | nothing more |
| critic of direction | `Checkpoint`: a [round](../../rnd/references/writing.md#rounds)'s regressions are `>= 50%` of its findings, two consecutive rounds yield no clear gain, the baseline is at ceiling, the context/run budget is reached, or a planned zoom-out checkpoint; `Run`: a whole-skill rewrite meets the `evidence` condition | `Checkpoint`: fresh agent (never reused across rounds); if prior approval covers it, before another pass; else pause and offer before launching; `Run` | `Checkpoint` Step 1 (strictly blind): only the original request, later owner decisions, and agreed acceptance conditions only (never the full contract). Step 2 (after recording that bar): best delivery today, `<run>/state.md` (closed lines, stops, budget), failure class, lead's plan/proposal, `rounds.md`, rule and marks, session outputs/transcript, record; the skill last | `answers.md`; and in `Checkpoint` Step 1, neither the current deliverable nor the lead's proposed method |

The direction critic checks whether the work still serves the agreed outcome. Use a fresh context
for each checkpoint. Keep the same critic through its two steps.

1. Give only the request, confirmed owner decisions and agreed acceptance conditions. Withhold
   the full contract, lead's plan, current draft, proposed fix and later evaluations. Collect its
   own account of what would suffice before step 2.
2. Supply the available evidence, current deliverable, prior stops, budget and intended next action.
   Compare the standards and run an adversarial blind-spot pass.
   Independently challenge the lead's diagnosis. Agreement is valid when supported by evidence.
   What would the owner send back? Which observation could reverse the decision? Are environment,
   ambient-skill, model/effort, or test-harness confounds distorting the reading? Does the proposal
   contradict prior null results in the record or research index, overfit to one benchmark class
   (hurting trivial edits, other task types, interactive flows, or other models), or leave the same
   defect unaddressed in sibling rules or artifacts? Is the next action retrying an exhausted
   approach, repeating an unreliable measurement, adding a new condition, or introducing an overly
   broad rule? Can the proposed check detect a useful difference for its cost?

Return one reasoned verdict and the cheapest useful action. Use `deliver` when the result suffices,
`pivot-structure` for a change of mechanism, `narrow` for a smaller check, `continue` for useful work
and `stop` for an exhausted approach. Identify the specific scope of the verdict. The lead owns the
decision and proceeds autonomously within approval. Explain any disagreement with evidence.

A lens returns at most five hypotheses, ranked, its own top two marked, each with:

- the change;
- the result it would move, with its evidence: 1 the text says so, 2 an independent reader would agree, 3 it was
  seen;
- why the skill as it stands misses it, with file and line;
- the partner change without which it cannot work, or `"none"`;
- the cheapest test that could refute it;
- its cost.

Merge duplicate hypotheses, keeping every source, disagreement and each lens's top two.
At a checkpoint the lead may change course within approval. A new hypothesis grants no new scope.
Post-run proposals remain for the user to choose unless that decision was delegated.

## The scorecard

After acting on the marks in `Run` or past-session retro, add one row for each part that ran (`answers.md`, the
request reader, the auditor, each lens) to `scorecard.md` in the run directory:

`part | model | what it offered | what stood or was taken | what only this part found | outcome for the part: adopt, adjust or drop`

The `answers.md` row carries the auditor's mark of each answer by its number. Where repository rules keep a skill
record ([the record](../../rnd/references/research.md#the-record)), `scorecard.md` enters it in the repository's
storage format (distilled into a `## Scorecard` section inside a dated flat research note the run creates or updates
where mandated—otherwise it stays in the run directory—or copied where per-run files are kept) after passing
[the privacy reader](#the-privacy-reader), and later runs read prior lens outcomes there; otherwise it stays in the run
directory. The report names the file.

## Past-session retro

Start with the outcome the user wanted and the question the run actually tested. Would a favourable answer have
changed that outcome? If they diverge, use the original run to propose a question that could guide the user's
decision. For a speed claim, [bound the possible saving](../../rnd/references/research.md#frame-the-question) before
ranking changes.

When reviewing a past session (`Run` mode on an earlier session):

1. Use the [two-step audit](#the-auditor) on that session's records, including only that session's
   `answers.md` in step 2 if it exists. Never write a replacement self-assessment.
2. Offer the `evidence` lens when that session ran sessions under a pre-registered rule.
3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's return.
4. Put every `part`, `not met` and `unknown` row from the request reader into the report as written, listing first
   those on an instruction the auditor marks `covered`. Add a row for each agent to [the scorecard](#the-scorecard);
   there the request reader and the auditor are each a part.

## The privacy reader

The privacy reader reads whole each outgoing file or passage that is to enter a repository or leave the machine
(including distilled research notes, PR comments, passages attributed to the user, and any draft `Corpus` report)
before it goes out. Private scratch files that stay in the local `<run>` directory do not need a privacy reader. Its
question: does any line carry what the user has not already made public, alone or joined with what is public? It names
each line that carries something of the user or of the run, and marks it `private`, or `public` with the place the user
made it so. Each `private` line is removed or put to the user; summarize what was removed beside the report by category
and count (or local run-directory path and line), never echoing the redacted text into an outgoing response or repository
file.

## The refuter

In `Corpus`, run one refuter (`top` tier) per cluster of findings. Give it only the cluster's findings with their cited
addresses, the corresponding transcript paths from `corpus/index.json` (plus `corpus/timeline.jsonl`,
`corpus/turns.jsonl`, and `measures/process.json` when cited), and the version-matched skill and script files from
[step 4](../SKILL.md#reading-a-corpus) when available; never another cluster's findings or final proposals.

Its question: for each finding in this cluster, does the cited evidence actually establish the claimed behavior and
cause, or does the transcript contradict, narrow, or fail to support it? It marks each finding `stands`, `weakened`,
`refuted`, or `unknown` with the contradicting or supporting transcript address.
