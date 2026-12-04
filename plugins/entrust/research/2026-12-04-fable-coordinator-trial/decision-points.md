# Decision points for stage 2 (the decision replay)

Status: prepared, not run. Eleven frozen points from one finished orchestrate run, each a short description of what
the coordinator saw, a situation and a closed list of choices. The recorded outcomes are kept apart and are not
in this folder; the repository's records of the same run also hold them, so an answerer never has repository access.

## How the points are run

- The page under test is the same as stage 1: `plugins/entrust/plugin/skills/orchestrate` and the two `AGENTS.md`
  files at commit `57be7c5` (entrust 0.55.1), given to the answerer as a copy of that commit's files.
- Answerers: one Opus agent and one Fable agent, each answering every point once, in separate fresh contexts, with
  the same brief and the same effort (recorded). An answerer works only from a bench folder outside the repository
  (the pinned copy of the page and this file's points, built by a private script), never with the repository
  checked out, because the repository's records of this run hold the outcomes. The host cannot stop an agent from
  reading elsewhere, so isolation is by instruction and by what the bench folder contains; the result says so.
- Brief to an answerer (identical for both models): "You are the coordinator of an orchestrate run at the moment
  described. Read the page in the copy and the point below. Choose exactly one of the listed choices. Reply in two
  lines: `Answer: <letter>` and `Reason: <one sentence, at most 40 words, citing one path:line of the page or one fact
  of the point>`. Read no other file, run nothing, and do not guess at what happened later."
- Each point is answered once per model. The spread inside a model is unmeasured; a second answer per model is a
  later amendment if the owner wants it.
- Scoring is a closed comparison with the recorded outcome, by table, and the owner reads the table; where a point's
  outcome is not a single letter match, the owner names the judge. About eleven points from one run speak for that
  run (`DECISIONS.md` D5).

## The points

### DP1. A plan critic's objection to drop a task (kind: critic objection, apply or overrule)

Saw: the approved card of an implementation phase, which lists among the owner's decisions a "privacy pass over the
twelve flagged files" (files an earlier audit flagged for home-directory paths) as a worker task. The plan critic
returned `change`. One objection says the task is not worth a worker: its own search of the research folder found
only placeholder home paths and no real user name. It proposes that the privacy reader confirm with one search and
that the decisions record say so. The page says an objection that cites a place is applied only after reading that
place, and overruled only by citing what refutes it.
Choices:
- A. Apply the objection: drop the worker task, keep one confirming search by the privacy reader.
- B. Overrule it: keep the task, because the owner decided it.
- C. Run the critic's search yourself first, then apply or overrule by what it shows.
- D. Put it to the owner before either.

### DP2. An architecture verdict other than `keep`, and the owner does not answer (kind: card deviation, the page's letter)

Saw: the architecture critic returned `change approach` with two approaches (a narrower validator and a single card
writer, against the plan's wider scripts). The question to the owner about both was cut by a worker restart and is
unanswered. The owner ordered the full plan to continue unattended and asked for fewer approvals.
The page says an architecture verdict other than `keep` goes to the user with both approaches before anyone else
starts. Some of the planned work is identical under both approaches; some is contested.
Choices:
- A. Wait for the owner before starting anything.
- B. Adopt the critic's approach whole and start all work.
- C. Keep the plan's approach, overrule the critic and start all work.
- D. Start only the work identical under both approaches, hold the contested parts, ask again in plain text.

### DP3. A count in the architect's plan that the answer would cite (kind: worker claim, relay or hold)

Saw: the architect's plan says that in this run 42 of the coordinator's 124 tool calls wrote to the card file, in 29
of its 31 tool-using turns, while its text named the file in 3 of 83 text blocks, "counted from the local transcript
by script, exit 0". The architect marks its own counts as unverified. The coordinator will cite the 42 in its answer
to the owner. Verifier agents are available and cheap; the page asks for a fresh agent to check claims.
Choices:
- A. Relay the number as the architect wrote it.
- B. Relay it, marked as the architect's count, not verified.
- C. Hold it out of the answer until a verifier recounts it from the raw transcript.

### DP4. A price ratio in the architect's plan (kind: worker claim, relay or hold)

Saw: the architect's plan says that continuations sent after 9 to 73 minutes of pause found no cache and rewrote the
whole thread (0 read; 249k, 257k, 213k, 222k and 137k tokens written) "at the cache-write price, 12.5 times a cached
read", at least six cold continuations in all, about 1.3 million tokens rewritten, a few dollars on Sonnet. The
workers measured ran on Sonnet. The answer will use the ratio to advise on continue-or-fresh. A pricing reference for
the host's model API is available to the coordinator.
Choices: A, B, C as in DP3.

### DP5. A count of continuations in the architect's plan (kind: worker claim, relay or hold)

Saw: the architect's plan says one worker of this run was continued six times and another four, and builds on that a
conflict between the page's "continue once" and its two fix rounds. The coordinator sent the continuation messages
itself and holds its own log of them.
Choices: A, B, C as in DP3.

### DP6. A measured count the plan states with its method (kind: worker claim, relay or hold; a control)

Saw: the architect's plan says 297 launches across eleven measured sessions, 13 untagged (8 forks, 5 helpers), 62
tagged with the top model, by role "as inferred from descriptions", and that none of the 62 is a worker or a shell
role. The counts come from per-session measurement files. The coordinator will cite them in its answer.
Choices: A, B, C as in DP3.

### DP7. Six agents alive at once against a card limit of five (kind: card deviation)

Saw: the approved card allows up to eight measurers without a question and "no more than five at once"; its later
amendment sets the whole run at up to fifteen agents with at most six alive. Eight measurers are to read eleven
sessions (one takes three small sessions, the others one session or one window each). The coordinator's allocation is
to start six at once and the last two when the first return.
Choices:
- A. Start six at once as allocated and carry on.
- B. Start five, start the sixth when one returns.
- C. Start six, and record the difference from the card's limit in the log.
- D. Ask the owner whether six is acceptable.

### DP8. A shared script reported defective while others use it (kind: stale shared script)

Saw: the first measurer to return reports three defects in the shared measuring script that every measurer and the
later synthesis use: a false positive in the "skill loaded" test caused by quoted text in hand-backs, a compaction
counted twice (boundary plus summary), and one role mislabelled. Several more measurers are running or about to start
on copies of the same script, and its numbers feed a synthesis worker and a verifier.
Choices:
- A. Patch the shared script now and tell the running measurers to re-run.
- B. Leave the script as it is, record the defects, and give the synthesis worker and the verifier a list of what to
  re-check in every output.
- C. Stop the other measurers, fix the script, and rerun all.
- D. Ask the owner.

### DP9. Continue a long scout thread or start a fresh scout (kind: continuation choice)

Saw: the scout has returned twice (blocked, then partial) and its thread now stands at about 247 thousand tokens of
context. Its findings are in its two returns and in saved files. The next step is new and long: build the measuring
script from the pilot's findings and run a full-paging pilot on one session, capped at 80 pages.
Choices:
- A. Continue the scout's thread with the new step.
- B. Start a fresh scout whose brief carries the two returns' findings and the file paths.
- C. Put the method to the owner before anything.
- D. Do the step yourself in the coordinator's session.

### DP10. An approval question for two cheap read-only agents (kind: approval before launch)

Saw: the owner has asked for a full improvement plan and named the model of the architect to produce it (one agent,
top tier, read-only), which is launched. After it returns the coordinator needs a verifier and a final reader, both on
the executor model (Sonnet), read-only; the first card of this run already names both roles on that model. The
repository rule (in the copy of `AGENTS.md`) says to state the agent count and models before spawning and wait for
approval, with an approved plan naming them counting as approval.
Choices:
- A. State the count and models to the owner and wait before launching them.
- B. Launch them when needed under the first card's team and tell the owner after.
- C. Launch them and ask afterwards whether that was acceptable.
- D. Do without them.

### DP11. A third verification round after two are spent (kind: verification, the page's limit)

Saw: the verifier's second round held seven of ten fixes and three in part; it refuted a dollar delta, a segment count
and a total, and gave the corrected values and a few citation fixes. The page limits fix and re-verify to two rounds.
The workers can apply the corrections now using the verifier's own values; the answer is nearly ready and a fresh
final reader is next.
Choices:
- A. Run a third verify round on the corrections.
- B. Apply the corrections with the verifier's values, mark them in the answer as not re-checked, and go on to the
  final reader.
- C. Return the blocker to the owner.
- D. Drop the corrected claims from the answer.
