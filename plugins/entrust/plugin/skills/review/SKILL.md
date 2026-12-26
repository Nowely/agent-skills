---
name: review
description: >-
  User-invoked review of a change, branch or PR, or of an agent skill (as a whole or a change to one): behavior,
  unnecessary code, responsibility boundaries and tests, challenged by fresh agents (an independent target, a critic,
  a verifier), alone or with direction helpers, here or in a subagent.
disable-model-invocation: true
metadata:
  version: "0.68.1"
license: MIT
---

# Review

Find the cleanest solution to the task in this codebase and say how the change compares with it. Cleanest is the result, not the diff: correct behavior, code a maintainer can read and change, each rule owned once and every concept justified, judged by [the design standard](references/design-standard.md). Code the change wrote may be reshaped toward that target; code it did not touch stays, and a problem there is pre-existing. A design problem can exist without a functional defect, and several related rules can rightly live in one function.

Review only: change no project code and post nothing unless asked; keep to the user's scope and execution limits, and write artifacts where the user permits. Never report a read-through or a proposed manual check as an executed check.

## Plan

Identify the diff (base and head, or uncommitted work), the task, the project instructions and the change's size, and for a change reviewed and answered before, the [previous record, its export and head](references/report-data.md#the-next-revision); analyse nothing yet. If the object cannot be identified, ask for it. If the author's description is the only statement of the task, say so in the approval question: approved, its goal is the task; its details stay the author's until confirmed. For an agent skill — reviewed as a whole or as a change/rewrite — [the skill reference](references/skill.md) gives the diff, the task and what else differs from a review of code.

Settle the seven [plan choices](references/plan.md#choices), defaults first:

1. **Mode** — one reviewer, or a coordinator with direction helpers, the default for [a first whole-skill review](references/skill.md#routes-and-map-order).
2. **Where** — this session, or a subagent this session conducts.
3. **Checking agents** — an independent target, a critic and a verifier, or none.
4. **Result** — full record with a page, [continuation](references/report-data.md#the-next-revision) for a previous review (default for [eligible skills](references/skill.md#diff-task-and-blocks)), or chat alone for a small code change or on request. If a code review excludes HTML but leaves the record undecided, ask in chat whether to save `review.json` and the diff or answer only in chat. Keep the same reading and four directions.
5. **Full record** — one comparison reader, or staged self-review. Skip this choice for chat alone.
6. **Agents** — each agent's exact model and the session that starts it.
7. **Scope and limits** — what is read and run, what is out of reach and where approved files go. For `<out>` reuse an active [workspace](../../modules/workspace/README.md) via `latest` or `init` a new one. For a separate `<out>`, [copy the handoff](../../modules/workspace/README.md#copying-a-handoff) beside `review.json` before quoting it.

A choice is fixed when the user names it or says to use the defaults. If the request or parent brief fixes all applicable choices, show the plan in the first lines and start. Otherwise [show the plan](references/plan.md#showing-the-plan) and wait for approval before analysis. A bare review request is insufficient. If the user cannot answer or a reviewer lacks an approved plan, return the plan, say the review was not performed, and stop.

Recheck the diff before starting; if it, the scope or the agents must change, ask again. If a direction helper fails or is blocked, stop and ask; never switch mode silently. If a checking agent fails, finish without it and say which check did not run. Approving a review approves no edit or comment.

## Agents

The review's agents are briefed by [the agents reference](references/agents.md): an independent target, scouts, a critic, a verifier and, in multi mode, direction helpers. Start only agents the plan names. The session that can start agents starts all of them: in Claude Code load [the claude adapter](../claude/SKILL.md) first; an outside critic on another provider runs through [codex](../codex/SKILL.md) or [opencode](../opencode/SKILL.md). Where no session can start agents, the plan says so and the checks are none. An agent's return is evidence to check against the source, never a conclusion to copy.

**Conducting.** When the review runs in a subagent, this session conducts it as [the agents reference](references/agents.md#conducting) says.

## Read

If the plan includes the independent target, start it now (under a conductor it already runs), with the owner's task and discussion, the project instructions and the code before the change. The author's description, commit messages and any hand-off from the session that made the change go to it, if at all, marked as the author's account to test. It writes its sketch to `<out>/target.md` and returns only the path, so its sketch reaches no one before the reviewer has made its own; where no `<out>` is allowed, it returns the sketch, and the reviewer sets it aside until its own sketch is done.

Read any linked `requirements.md` with the contract. State the goal and its source. Number the requirements, each with where it comes from and the words that state it, as [the data contract](references/report-data.md#fields) says: established — the task, verbatim owner-confirmed decisions in `<run>/contract.md` (`task`/`discussion`), the owner's decision, a project rule — or to confirm: open choices, analyst proposals or unverified contract entries at any status (`author`/`assumption`), the author's account (a hand-off from the authoring session included, an input to check), an existing behaviour to keep, your reading of the task's words (naming them, such as keeping the old way beside a new default) or an open point. Code doing something does not make it required. A confirmed decision in the task stays binding when the code contradicts its premise: record the contradiction and the decision needed. An unapproved author rationale or a stale doc is an assumption; where an authoritative contract refutes it, recommend removing the mechanism resting on it.

Read the whole diff, the base version of rewritten logic, the producers of changed inputs, the consumers of changed outputs, the callers of changed functions, and existing code that already does this work or computes the same fact. At each boundary, establish who guarantees what and cite the code or type; for a dependency, the installed version's types or implementation; for stored data, older writers too while their data remains; for test data, the same contracts as for real inputs. An unavailable contract stays unknown; a neighbouring function or another version does not establish it. A scout can fetch a contract, a set of callers or a precedent.

## Analyse

For the full record, obtain the diff for the agreed scope and start it with `node "<skill-dir>/scripts/report.mjs" scaffold <diff-file> <out>/review.json`, as [the data contract](references/report-data.md) says, and write in `range` how the diff was obtained and the state its files are read at. Read the change's files at that state, not a working tree that may differ. Its blocks are the decisions to judge: divide one that holds two, so that each block is a branch, guard, parameter, request, constant, test or cohesive body that could go on its own. A block kept whole over several decisions defeats the necessity check; a [generated file](references/report-data.md#generated-files) is the exception. Each block says what it does and why it is there, kept or not, and each behaviour that runs through several blocks gets a [route](references/report-data.md#fields). A step or link that a run shows cites the run as `confirmedBy`: a test you ran, or for a skill's text a recorded session; one no run shows is where a [check](references/report-data.md#fields) belongs. Once routes are written, run `report.mjs ground <out>/review.json <repo>` at the reviewed head: then `check <out>/review.json <repo>` refuses a quote not at its place and names the entry points no route follows. Pass the same trusted repository to `render` too.

The record's fields are the data contract's. What they mean here:

- A block's missing requirement link is a lead, not proof of redundancy.
- A unit that decides is judged by its rules with inputs, outcomes and precedence, and by the shared state and the timed or external effects that connect them; its verdict follows its least settled block.
- A mechanism is each meaningful behavior the change adds or alters, an existing path it keeps beside a new default included, with what it adds to keep that path working, as one lifecycle, with its purpose, basis, benefit and cost, and `instead`: where what it does is already available, read from the code and installed contracts, or the places read that do not supply it. Weigh the mechanisms the user asks about, those a step removes and those that go to the owner because nobody required them, by listing each one's blocks; the report gives each one's weight and, for two or more, the lines they touch together.

Then assess the grouping and sketch the target as [the design standard](references/design-standard.md#structure-and-target) says, after reading [the structural examples](references/structure-examples.md). If the plan includes the independent target, only then read `<out>/target.md` and record each difference between the two targets that could change a requirement, a verdict, a finding or a question as a challenge; if the file is not there yet, read it when the critic's return comes.

## Review all four directions

Finish every direction, even after a serious finding; collect candidates now and refute them later.

**Behavior.** Trace each requirement through affected paths. Read and apply the [review cases](../../modules/engineering/README.md#review) to the smallest group sharing the invariant, including unchanged peers. Check concrete values at boundaries, empty and single inputs, allowed absence, repetition, pending states and partial failure. Follow errors and fallbacks to what the caller or user sees. A log or fallback alone proves neither correctness nor a defect. Check security, integrity, concurrency and performance where relevant. For visual questions, follow [visual evidence](references/report-data.md#visual-evidence).

**Necessity.** For each mechanism and block (guard, fallback, catch, retry, cache, conversion, option, wrapper, registry, configuration, state), state the premise that requires it and check it against producers, callers and contracts: `needed` with evidence, `contradicted` with what can go, or `unknown` with what is missing; an `unknown` block or unit takes the verdict `question`, never `keep`. Settle `instead` from the code, not from the change's account of itself; an unsettled `instead` is an unread boundary, not a needed mechanism. Before recommending a new mechanism, name the required behavior the existing ones cannot express. A behavior nobody required, one whose basis holds only assumptions, is recorded as a mechanism whose basis says so, with its cost and what is lost without it, and goes to the owner as a question or an idea: never kept silently, never removed as mandatory. For a proposed removal, follow everything that exists only for it (requests, intermediate values, state, error paths, timers, tests) and keep the parts with an independent job.

**Design.** Sweep for [the standard's leads](references/design-standard.md#leads). Apply the principles without reporting a checklist. Put a proven defect at its owner and keep a necessary adaptation at its boundary. A documented format is not a dependency bug. Judge a workaround for an upstream defect on its own need and record the upstream fix separately.

**Tests.** For each requirement and risky branch, name the test and the regression it catches, or the gap and the smallest check that would catch it. Use a level the project supports. Verify that reused utilities fit the task.

Collect comparable sources: promises and consumers, paths for the same case, and assertions that distinguish outcomes. Include removed paths and unchanged consumers.

<a id="refuting-a-candidate"></a>

## Refute, then challenge

Reopen the code and seek a reason each candidate is wrong: an upstream guarantee, a caller's actual input, a required lifecycle, an owner-accepted tradeoff, an existing test, unchanged base behavior.

- **Behavioral defect:** a reachable entry, its path and the wrong observable result. A conceivable input nothing supplies is a question.
- **Unnecessary mechanism:** what makes it unnecessary, and the required behavior the whole removal preserves, over time too. Without the key contract it stays a question.
- **Design finding:** cite the burden and smallest fix. For structural proposals give the [comparison](references/design-standard.md#structural-comparison). The burden must remain after fixing every behavior finding in place. Label it `judgment`. A shape preference is an idea.
- **Tests:** for a misleading name, compare what the name promises with what the test exercises and asserts. For a gap, show the meaningful regression the current tests miss.

Scrutinise the fixes the same way, and after a large removal reassess what remains. Reconcile into one target and trace every requirement and rule through it. A confirmed problem is a finding. Keep it at its actual impact, with minor findings that do not affect the verdict marked non-blocking. A missing fact, evidence or choice becomes an owner question when it could change a conclusion or next action. An improvement the change does not need is an idea. An owner-accepted omission is a tradeoff with its source and consequence. A proposal to drop a binding requirement stays a question until its owner accepts it. Mark pre-existing problems apart unless the change worsens or relies on them; an old implementation the new requirement depends on and that does not meet it is in scope.

**Full record only.** Save, check and freeze one [comparison inventory](references/report-data.md#comparison-pass). Give the same reader the full draft and three successive briefs: [structure](references/comparison-structure.md), [paths](references/comparison-paths.md), then [decisions](references/comparison-decisions.md). Deliver each after the previous return is saved. Verify and reconcile the results into the record before challenge.

When checking agents are approved, give the critic and verifier the same reconciled draft at once and the critic the independent target's sketch. For a page use the printout from `report.mjs render <out>/review.json <repo>`. Without HTML give them the checked JSON and its grounding results, or the draft response for chat alone. A record's block lines come from `report.mjs lines <out>/review.json`.

A challenge is a point that could change a requirement, a verdict, a finding or its rank, or a question. A point two agents raise is one challenge; a citation the verifier corrects is fixed in place. Record no agreement; a point its own agent argued against is an agreement.

- **Accept** a point that holds, and name what it changed. One that adds, promotes or drops a finding, or changes the verdict, is accepted only after you have read the place it rests on and it shows what the point says.
- **Reject** a point only on a place in the code or the task's sources that refutes it: name the place, quote what it says and why that contradicts the point.
- **Send to the owner** every other point, naming the fact, evidence or decision that would settle it and what depends on it.

For a finding passed to a fix plan, state the reproducing action and what the next consumer should read after it. If you cannot trace that result, state where the trace stops.

When reconciling rewritten or merged points, ask “Could the author follow this recommendation exactly and still leave the original discrepancy in place?” If so, restore the missing action or choice.

## Record and respond

Before a point goes to the owner, settle by reading or a scout what the scope readily supplies that could change its options, as the card's context lists, and name what stays out of reach; a point that needs the owner's intent stays a question. Classify each question as a choice, a fact to settle, or evidence to obtain, and write it as a card by [the data contract](references/report-data.md#decision-cards): for a choice, a self-contained context, at least two variants, each with its confirmed consequences, a recommendation that names its variant or says there is none, with its basis, and the checks the choice does not replace. Never turn a permission into an obligation, an opinion into a fact, or an owner's mark into a checked result.

For a record, run `node "<skill-dir>/scripts/report.mjs" check <out>/review.json <repo>` until it passes and its warnings are answered. Read the record back as the data contract says. Only for a page, render with the same trusted repository and link `review.html`. Chat alone skips the record, block map and page.

Link the saved record and its diff for [the next revision](references/report-data.md#the-next-revision) when present. Process page exports and capture chat answers to the record in [the same format](references/report-data.md#the-page). Every question from the record carries variants and a recommendation in either medium. Plan questions are separate.

Respond from the record or, for chat alone, the analysis. Lead with the verdict and recommendation (accept, fix in place, or reshape toward the target), what decides it, and its material limits. Give the ordered steps with the burden each structural change removes. List findings once by impact, with direction, evidence, place, problem and smallest fix. Include questions, ideas, open owner tradeoffs and their consequences, rejected or escalated challenges with reasons, what accepted challenges changed, checks skipped and unread material.

If the diff or a requested direction, a helper's included, could not be covered, review the bounded parts in order of risk and return a partial review: what was compared, grounded findings, what was not read or reviewed, the checks run, and that no complete record exists. Unread code is never `keep`.

**PR comments, only on request.** Match each requested point from the review and follow-up to the current diff. Treat a point as already covered only if addressing the existing thread would resolve it too. Check that the actual comment carries the concern, evidence, qualifications and action or question, even when combining points. Account for omissions and respect the requested format. Verify saved text, location and draft status. Preparing drafts never authorizes publication.

## Modes

In multi mode the coordinator reads the whole diff and owns the analysis, the target, the record and the result; it briefs one helper per direction by [the agents reference](references/agents.md#direction-helpers), and settles disagreements from evidence, not agreement. In a parent workflow such as [orchestrate](../orchestrate/SKILL.md), the parent makes the plan and conducts, and the reviewer is a fresh independent agent. A session that changed a skill under [rnd](../rnd/SKILL.md) is such a parent when its user takes the review it offers: the user's yes to its plan, which fixes the seven choices, invokes this skill; the session conducts, and the reviewer is a fresh agent that wrote none of the change.
