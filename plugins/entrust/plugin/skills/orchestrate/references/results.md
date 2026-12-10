# Results

## Reading the returns

When a worker's diff adds a concept,
brief one fresh plan critic, once the last worker has returned, for
[its second read](roles.md#its-second-read) of the combined diff before the verifier. A phase report, sent when a stage
changes state, says what is verified, pending and blocked, in the user's language, never the card, its link or its path.
Read a return file by range. A hand-back over its cap (status, one sentence, at most 10 lines, the path) is continued
once to shorten it, the continuation a card decision, and its content is read from the return file either way;
`unknown` is for a malformed return file.

## The agent's return

Ask every agent for these fields. A native agent writes them to a file and checks it as
[roles.md](roles.md#the-returns-file) says; external routes keep the driver's check and `ANSWER=`.

    status:    done | partial | blocked
    result:    one standalone sentence, then a summary of material findings
    evidence:  what ran, with exit status and counts; unknown where it could not run
    artifacts: paths to the full outputs under the agent's permitted roots
    open:      missing coverage, questions and risks

Each malformed return is continued once for these fields, then its result is `unknown`. The fields feed your
synthesis; never paste them into the answer.

## After the verifier

Open one complete return before trusting a unanimous tally of verifiers: agreement may
come from one broken prompt or prerequisite. After a fix, continue the verifier's thread with each fix as a claim
to check: what it changes, its test and the worker's ledger. Fix and re-verify at most two rounds; then use a stronger reviewer or
return the blocker to the user, and the same blocker in two rounds needs a revised plan. A stronger reviewer
uses a different model only when the user authorized it.
Where the user authorized commits, a change to code, scripts or a skill's pages is committed only after the verifier has run on it, and the answer reports the verifier's own run, not a worker's.
An `open` item that contradicts the user's goal is resolved (fixed, or put to the user) before a commit
or a push.

## Completion and failure

Use the native host's completion signal and read the agent's return. An integration's adapter
defines its report paths, exit codes and liveness checks. A missing return is unknown, not proof
that no side effect occurred: inspect any operations that may have run before retrying.

Continue unfinished work with its concrete error, once per failure, when the task and rights remain the same.
A rejected prerequisite or a gate verdict needs a decision, not a blind rerun. If the agent asks
for broader scope or rights, follow [approvals.md](approvals.md). Report a worker that stays blocked
or failed and preserve its evidence; do not silently replace its answer with your own.
A hand-off file is versioned by attempt and never overwritten in place.
A stopped arm is a cut-off task (the table's continue row); its `stopped` row, which `card.mjs check` lists, turns
`ended` once the continuation or a fresh replacement has delivered its work, and the stage is not `done` before that.

## Continue or start fresh

This table decides; the pages' other sentences that continue a thread are cases of its rows. A thread is continued
with the host's means ([Claude](../../claude/SKILL.md#agent-calls)); a fresh agent gets earlier work by path.

| The next piece of work | Thread |
| --- | --- |
| judges what the thread wrote, advised or judged (the plan critic's [second read](roles.md#its-second-read), verification); needs a reader without the earlier conversation; carries an approval given mid-run; must run without skills the thread read ([adapter module](../../../modules/adapter/README.md#skills-per-invocation)) | fresh, always |
| corrects the thread's own work, once per failure; answers a question on its own addition ([roles.md](roles.md#its-second-read)); re-checks fixes to what it verified, two rounds; supplies missing return fields; finishes its own cut-off task; the standing advisor's next question; reads the final draft when [answer.md](answer.md#the-read) says | continue, whatever the thread's size or pause |
| the next step of its own brief, or a new task on the same files | continue when the work needs most of what the thread read, is short and the thread is small or the host's adapter says it is still cheap to continue; otherwise fresh, with the earlier return's artifacts by path |
| more units of a batch | fresh, side by side ([plan-cases.md](plan-cases.md#model-fit-and-estimates)) |
| an agent's own thread that has compacted (the coordinator's compaction does not count), is near its limit, or whose plan changed under it | fresh, with the earlier return's artifacts by path |

## A worktree agent's harvest

The coordinator decides when a reviewed result lands, within existing authority; if the plan did not
authorise landing it, it proposes the concrete harvest and waits for that decision. A worker applies the
harvest: it inspects the actual diff, untracked artifacts and any authorised commits, and transfers
them, since a preserved tree alone does not prove the result was transferred. The verifier then checks
the combined tree, including inputs absent from an isolated worktree.

## Writers collided

Stop the writers, restate the shared contract, let each owner repair only its own files and have
an agent that wrote neither verify the combined tree. Avoid checkout-wide operations while
another writer or a command it started still uses the checkout.
