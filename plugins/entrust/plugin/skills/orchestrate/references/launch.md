# Launch

The coordinator reads this page at steps 4 and 5, before the first brief and when launching.

When to read each section:

- [Critics and briefs](#critics-and-briefs): when running the card's critics and writing the briefs.
- [Verification](#verification): when briefing the verifier, and before a fan-out.
- [Launching](#launching): when launching agents.
- [Environment and worktrees](#environment-and-worktrees): when an agent works in a worktree or outside the
  coordinator's working directory.
- [Skills per invocation](../../../modules/adapter/README.md#skills-per-invocation): when the user asks for an invocation without skills.

## Critics and briefs

Every brief names its row in
[roles.md](roles.md) by path, and the agent reads that row; each worker's brief carries the user's
words for its task verbatim, and a critic's and the verifier's brief carries the request verbatim. An objection counts when it cites a path:line, a named consumer or a failing check;
drop one that cites none. Apply one that cites a place only after reading that place, and overrule one only by
citing the place in the code or the request that refutes it, with its reason as a card decision; one you
can settle neither way stays a claim for the verifier, which marks whether its check failed. A change of scope or allocation goes to the user, and so does an architecture
verdict other than `keep`, with both approaches, before anyone else starts ([exception](roles.md#the-architecture-critic)).
Each brief is a file under the temporary directory; the agent's launch prompt is short and names that file, its
role row and where to return.
A brief has four parts, with plumbing (paths, the runner, the schema) apart from them: the goal and decisions
verbatim with their source (no relay noise, no "go" standing for the goal); the settled contract and precedent (the
consumer, the default call, the closest sibling file, non-goals); hypotheses marked check-only (measure and report,
never code around one without a decision); verification and the return.

## Verification

Before a fan-out, check one assembled brief's input paths, output rights and completion criteria. Verify with an
agent that wrote nothing of what it checks: give it the requirements in the user's words, the plan critic's objections
and acceptance checks (without one, the card's checks), and the raw artifacts. If a worker defended an addition
with a test, give the verifier the test and that defence as a claim to check, not the rest of the writer's return;
on read-only work, give it the workers' findings as claims to re-derive, never their judgement that they hold.
Give it and the workers the resolved
`<skill-dir>/../../modules/workspace/capture-check.mjs`; their rows say how to run it. A decisive check that could not run yields
`unknown`, not a refutation.

## Launching

Read [approvals.md](approvals.md)
when an agent needs a decision and [results.md](results.md) when work fails, a worktree needs
landing or writers collide. Continue or start fresh by [this table](results.md#continue-or-start-fresh). With several workers, a
[foreman](foreman.md) may run them where the host allows nested agents.

## Environment and worktrees

Check required commands, dependencies, writable roots and services in the agent's actual working
directory. A fresh worktree normally starts from a committed revision and lacks uncommitted files,
ignored dependencies and live daemons. Confirm the runtime's base and transfer mechanism; do not
use such a tree to verify live edits it cannot see. Testing uncommitted work requires an explicit
snapshot or access to that work, without implying authority to commit it.
