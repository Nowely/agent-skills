# Results

## Completion and failure

Use the native host's completion signal and read the agent's return. An integration's adapter
defines its report paths, exit codes and liveness checks. A missing return is unknown, not proof
that no side effect occurred: inspect any operations that may have run before retrying.

Continue unfinished work with its concrete error, once per failure, when the task and rights remain the same.
A rejected prerequisite or a gate verdict needs a decision, not a blind rerun. If the agent asks
for broader scope or rights, follow [approvals.md](approvals.md). Report a worker that stays blocked
or failed and preserve its evidence; do not silently replace its answer with your own.

## Continue or start fresh

This table decides; the pages' other sentences that continue a thread are cases of its rows. A thread is continued
with the host's means ([Claude](../../claude/SKILL.md#agent-calls)); a fresh agent gets earlier work by path.

| The next piece of work | Thread |
| --- | --- |
| judges what the thread wrote, advised or judged (the plan critic's [second read](roles.md#its-second-read), verification); needs a reader without the earlier conversation; carries an approval given mid-run; must run without skills the thread read ([plan.md](plan.md#skills-per-invocation)) | fresh, always |
| corrects the thread's own work, once per failure; answers a question on its own addition ([roles.md](roles.md#its-second-read)); re-checks fixes to what it verified, two rounds; supplies missing return fields; finishes its own cut-off task; the standing advisor's next question; reads the final draft when [answer.md](answer.md#the-read) says | continue, whatever the thread's size or pause |
| the next step of its own brief, or a new task on the same files | continue when the work needs most of what the thread read, is short and the thread is small or the host's adapter says it is still cheap to continue; otherwise fresh, with the earlier return's artifacts by path |
| more units of a batch | fresh, side by side ([plan.md](plan.md#model-fit-and-estimates)) |
| a thread that has compacted, is near its limit, or whose plan changed under it | fresh, with the earlier return's artifacts by path |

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
