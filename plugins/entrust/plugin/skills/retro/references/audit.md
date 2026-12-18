# Retro audit protocol

Audit and reflection rules for `Checkpoint`, `Run`, past-session, and `Corpus` retrospectives. Authors never grade their
own work; fresh agents read the record and transcripts.

Contents: [The request reader](#the-request-reader), [lightweight run](#lightweight-run), [the answers](#the-answers),
[the auditor](#the-auditor), [what a mark makes you do](#what-a-mark-makes-you-do), [lenses](#lenses),
[the scorecard](#the-scorecard), [past-session retro](#past-session-retro), [the privacy reader](#the-privacy-reader),
[the refuter](#the-refuter).

## The request reader

Write `request.md` in the run directory: the user's messages of the session the request reader reads and nothing
else, each whole and in order, those sent mid-turn included. In an in-session `Run`, take them from this session's
messages file, the one [rnd's step 2](../../rnd/SKILL.md#take-the-steps) keeps. In a past-session retro, take them
from that session's transcript even where its messages file exists too, and from that file only where there is no
transcript. The request reader gets `request.md` and what that session delivered — in-session as it stands, in a
past-session retro as that session left it (the skill's folder with that session's change in place, or on Research the
drafted answer and any delivered evaluation artifacts). It opens nothing else of that session, and its brief neither
names nor hands it the auditor's return. Its question: does an agent that follows what was delivered (or, on Research,
the drafted answer and artifacts) do what the user asked? It returns one table, a row for each thing the user's words
ask of the result, quoted: `met`, `part`, `not met` or `unknown`, with the place that shows it, or `"nowhere"`. Then at
most five findings, ranked by what each costs the user. It returns no verdict.

## Lightweight Run

For `L1`–`L2` diagnostics and narrow `Change` edits (skipping `answers.md`, `auditor`, and extra lenses unless a
material discrepancy surfaces):

- Run one fresh [request reader](#the-request-reader) on the delivered diff/answer and `check.mjs` / test summary.
- Check four ROI signals: (1) real decision moved or targeted failure fixed, (2) net word delta and margin (flagging
  retry growth `> 10%`), (3) behavioural checks ran on a committed revision passing offline CI against `main`, and
  (4) next step closes the loop in real usage. Escalate to Full `Run` on unresolved `not met` findings.
- **Host-neutral `L3` live-pilot ledger:** For real Codex, Claude Code, or OpenCode tasks (including native Codex
  sessions `retro.mjs corpus` skips), log one row per task in `<run>/pilot.md`
  (`task | host/model | outcome | owner_intervention | added_role_roi | note`) and distill aggregates into the living
  research synthesis after `privacy reader` review.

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

It reads, in this order:

1. the user's messages;
2. the plan;
3. this session's transcript, where the host keeps one;
4. the run directory and the diff of every file the run created or changed;
5. `answers.md`, after its other tables are written.

In an in-session `Run`, its brief neither names nor hands it [the request reader](#the-request-reader)'s return, and it
marks anything of that return it meets in the transcript or the run directory as the reader's, not its own finding.

Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? It
returns tables, each row with a mark and a place:

- each instruction, question and idea of the user: `covered`, `part`, `missing` or `unknown`;
- each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial,
  an agent, an accepted offer), with its line in the messages file or `"no line"`: `done`, `left open` or `lost`;
- each place the session acted without required approval, changed a rule after results, tested an uncommitted overlay,
  omitted the installed `main` control, or reported before checks, quoted;
- each prose-ratchet or unclosed-loop risk: retry growth `> 10%` without structural carrier/pruning, fragmented
  per-round notes, or synthetic retries on a `< 20%` failure baseline;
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
  `rnd`'s post-edit checks—format, gate, and post-edit readers—where the route takes them), or goes to the user in the
  report; an in-scope finding first surfaced after sealing (such as from `auditor`) is verified and carried into the
  report for a subsequent edit/audit cycle (leaving sealed `answers.md` describing the audited revision).
- For pre-existing out-of-scope findings surfaced because a reader inspected the whole skill folder, verify candidates
  raised before sealing `answers.md` at their place first; verify findings surfaced after sealing (such as from
  `auditor`) or during past-session retro at their place without modifying any sealed `answers.md`. When invoked by an
  editing caller (such as `rnd` on `Create`/`Change`) whose repository rules keep a defect log (such as `ISSUES.md`),
  record confirmed out-of-scope defects there and cite that entry in the report (standalone `retro` and non-editing
  routes such as `rnd` `Research` report the verified candidate for the user to log without editing repository files).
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
| evidence | the work ran sessions under a pre-registered `L4` rule | Full `Run` | the skill, the record, the rule and its marks, every session's outputs and transcript | nothing more |
| combinations | the auditor's table lists a thing dropped on judgement | Full `Run`, after `auditor` | the skill, the record, the auditor's table of things dropped | nothing more |
| critic of direction | `Checkpoint`: any [stop trigger](../SKILL.md#checkpoint-and-run-audit) fires; Full `Run`: `evidence` and `from zero` both hold | `Checkpoint`: `default` (if plan approval covers it; else pause and offer); Full `Run`: `offer` | user messages and plan; then `rounds.md` with iterations and fresh reads, rule/marks, outputs/transcript, record; the skill last | `answers.md`, nor anything more |

The critic of direction checks what keeps the work on track rather than chasing local fixes. In `Checkpoint` mode it
answers five fixed questions: (1) which decision would the next run change (`stop` if none), (2) is the baseline below
ceiling (`>= 20%` live; `>= 50%` on `L2`) and `n` powered (else pivot to `L3` live pilot or `stop`), (3) has prior
research settled this class and is the installed `main` / simpler matched-compute control included, (4) is prose growing
on a retry (`> 10%`) where a structural carrier or subtraction belongs, and (5) what is spent vs. stage budget and what
is the cheapest next observation—then returns a binding `continue` | `narrow` | `stop` verdict with a one-line reason
beside its ranked hypotheses (`stop` halts the loop unless the user overrides).

A lens returns at most five hypotheses, ranked, its own top two marked, each with:

- the change;
- the result it would move, with its evidence: 1 the text says so, 2 an independent reader would agree, 3 it was
  seen;
- why the skill as it stands misses it, with file and line;
- the partner change without which it cannot work, or `"none"`;
- the cheapest test that could refute it;
- its cost.

When several lenses return, show one list, duplicates merged with every source kept, none dropped and disagreements
kept, beside each lens's own top two. The user chooses; none is applied because a lens offered it. A hypothesis
chosen at a checkpoint pauses the current loop and reshapes the plan; one chosen at `Run` becomes the observation of
a Change, and its refuting test that Change's check.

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

1. The auditor reads [its list](#the-auditor) for that session, not for this retro session: the user's messages, the
   plan, the transcript, the whole run directory and the diff, then that session's `answers.md` where one exists,
   which it marks as its last table does. It gets no `answers.md` from this retro session.
2. Offer the `evidence` lens when that session ran sessions under a pre-registered rule.
3. Start [the request reader](#the-request-reader) on that session; it and the auditor never read each other's return.
4. Put every `part`, `not met` and `unknown` row from the request reader into the report as written, listing first
   those on an instruction the auditor marks `covered`. Add a row for each agent to [the scorecard](#the-scorecard);
   there the request reader and the auditor are each a part.

## The privacy reader

The privacy reader reads whole each file of the run directory, each passage attributed to the user that is to enter
the repository or leave the machine, and any draft `Corpus` report before it goes out. Its question: does any line
carry what the user has not already made public, alone or joined with what is public? It names each line that carries
something of the user or of the run, and marks it `private`, or `public` with the place the user made it so. Each
`private` line is removed or put to the user; summarize what was removed beside the report by category and count
(or local run-directory path and line), never echoing the redacted text into an outgoing response or repository file.

## The refuter

In `Corpus`, run one refuter (`top` tier) per cluster of findings. Give it only the cluster's findings with their cited
addresses, the corresponding transcript paths from `corpus/index.json` (plus `corpus/timeline.jsonl`,
`corpus/turns.jsonl`, and `measures/process.json` when cited), and the version-matched skill and script files from
[step 4](../SKILL.md#reading-a-corpus) when available; never another cluster's findings or final proposals.

Its question: for each finding in this cluster, does the cited evidence actually establish the claimed behavior and
cause, or does the transcript contradict, narrow, or fail to support it? It marks each finding `stands`, `weakened`,
`refuted`, or `unknown` with the contradicting or supporting transcript address.
