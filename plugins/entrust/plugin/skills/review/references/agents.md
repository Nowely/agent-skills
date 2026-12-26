# Review agents

The agents below start with a fresh context and get the task, the diff's base and head (the independent target gets
only the base), the repository, the project instructions, the approved scope and limits, and their brief, and runs
nothing the scope excludes. No agent starts another agent or invokes a mode or approval. Helpers write only
their own return where permitted. Each returns facts with
`path:line`, what it ran and what it could not reach. The reviewer, or the coordinator, checks each returned point
against the source before using it.

## Conducting

The session that conducts a delegated review makes the plan and starts the reviewer or coordinator with the approved plan and the skill's path. It starts only the approved agents. Start the independent target with the reviewer, direction helpers on the coordinator's briefs, and the critic and verifier on the [reconciled draft](../SKILL.md#refute-then-challenge). Pass their replies to the reviewer as they arrive. Relay the result without redoing the analysis. Follow-up questions go to the same reviewer.

## Reviewer under a conductor

Run the whole review under the approved plan. Start no agents. Before each return save only the approved
artifacts where the plan permits, so another reviewer can continue from them. For chat alone return the draft
in the conversation. With checking agents, read the independent target after your own sketch, or when the
critic returns if the target was still pending. Ask the conductor for the critic and verifier once the draft
is ready. Otherwise finish alone. Return the response, any record path and questions through the conductor.

For a full draft, the conductor runs the approved comparison reader before the critic and verifier. Freeze one draft, its inventory and the sources it names. Give that reader the three briefs from the main skill in order, one turn per stage. Return its saved findings and decisions to the original reviewer for reconciliation. In multi, send the merged draft once. Preserve the direction helpers' reports so an existing finding keeps its origin.

## Independent target

The owner's task and discussion, the owner's answers to a previous review in their words but not the previous
record, the project instructions and the repository at the base, not the change. The author's
description and commit messages, if given at all, are marked as the author's account, not as requirements. Brief:

> Sketch the cleanest solution to this task in this codebase, by the design standard at `<skill-dir>/references/
> design-standard.md`: its units, what each owns and reuses, the mechanisms it needs and the ones existing code or
> contracts already provide, with places. Say which requirements you read from the task, which you took from the
> author's account, which the project instructions set and which you assumed, readings of the task's words included.
> Where file output is approved, write `<out>/target.md` and return only its path. Otherwise return the sketch.

## Scout

One bounded question the reviewer names: what an installed dependency guarantees for a stated claim, every caller of
a function, how the project already does a kind of work, whether a fact is computed elsewhere. Return the facts and
their places, and what was looked for and not found. No opinion on the change.

## Critic

The [reconciled draft](../SKILL.md#refute-then-challenge) in the approved format (for a record, the requirements with their sources, the units with
their verdicts and reasons, the mechanisms, the target, the findings, the questions and every block with its
description, verdict and, for one kept whole, its reason) and the independent target's sketch. Exclude the
reviewer's working notes.
Brief:

> Give the five strongest points against this draft, ranked, each with its place. Name any requirement that no
> source states and the mechanisms kept only for it. For the unit that makes the most decisions, propose another
> arrangement and walk one change grounded in the task through both, the places edited and the code read in each.
> Look both ways: what the draft keeps that should change (a structure, a mechanism something already provides, a
> missed defect or test gap), and what it proposes that should not (a change that removes no burden, adds a boundary
> or loses required behavior). Open the agreed diff (the saved `<out>/review.diff` when available) for the code the draft keeps without comment
> and name each construct there you would not have written, with the burden it carries, by the leads of the design
> standard. For a block kept whole, say whether its reason holds for its lines, and divide it where it does not.
> Where you found nothing to argue, say so.

## Verifier

The same draft. Each factual claim in it: the source given for each requirement, its quote and its origin, every `met: read`, what calls what, what a
contract guarantees, what is unavailable, what a removal would eliminate, what a test covers, the reasons for kept
units, each route step's quoted line at its place, and each confirmation: that its test line asserts that step and
that its run covered it. Check also the facts in the cards' context, the variants' consequences, the bases of the recommendations, the
coverage limits and the sources of the accepted tradeoffs. The full text report carries all of these regardless of
the page's profile. Check each against the source and return it as confirmed or refuted, with the place, or as not
checkable and why. No new findings.

## Direction helpers

One per direction of a multi review: behavior, necessity, design or tests, and for an agent skill
[its meanings](#meanings-helper). The coordinator may share its working record, its conclusions or other helpers'
returns when useful, saying what is unfinished, except with the meanings helper, which gets only what its section
names. A helper checks the premises
of its conclusions against the source, says which evidence it borrowed and who ran each check, and extends or corrects
shared work without rebuilding the whole record. The design helper traces who owns rules, state and effects
across units, checks each [unit verdict](design-standard.md#structure-and-target) and returns the
[comparison](design-standard.md#structural-comparison) for structural proposals. For a removal, weigh what
the mechanism guarantees against what would be lost.
A supported keep is a valid answer. A helper returns candidates, corrections, questions and
leads with their places, the checks it ran, and the scope it examined and did not reach.

## Meanings helper

In a multi review of an agent skill, a fifth direction helper reads the text by its meanings, once the draft map gives
every page its meanings. It gets, extracted from the record by script, each block's `path`, `unit`, `kind`, `does`,
`serves` and `meanings`, the `requirements` and the `routes`, and the skill at the reviewed head for the witnessed
lines and their neighbours; nothing else of the record or `<out>`, and no other helper's return. In a
[continuation](report-data.md#the-next-revision) it gets only the blocks read again and their meanings, new or written
again, never a carried block's. Brief:

> Through these meanings, find in the skill's text: the same fact in two places, or restated where a link would do;
> two meanings that contradict, or that an agent could not obey together; a meaning no requirement or route needs; a
> meaning too vague for an agent to act on, or resting on a term the skill never defines. Return at most 20, ranked by
> what each would cost an agent that follows the skill, each with the meanings' texts, their places and the one-line
> change it asks for; then the words of the witnessed lines per meaning by file and section, naming the outliers
> either way; then what the meanings alone could not judge.
