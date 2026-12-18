# Research method

The general method for research across the marketplace. Exploratory work develops a question; a confirmatory
comparison tests one fixed before its results. An experiment's own protocol adds details when the target project keeps
one beside its evaluation suite. A record made under an earlier method stays a record of that method: none of its
results counts as obtained under this one.

On the Research route, follow it within the permissions and budget that actually apply: choose the work the question
needs, sessions included when authorized, and record their scope and cost. The work goes in this order:
[frame the question](#frame-the-question), [keep studies lean](#keep-studies-lean), [review prior work](#review-prior-work),
[choose the material](#choose-the-material), [choose the controls](#choose-the-controls),
[record before the measured runs](#record-before-the-measured-runs), [set up the runs](#set-up-the-runs),
[run](#run), [assess](#assess), [report](#report) and [the record](#the-record), inside the bounds of [privacy](#privacy).

## Frame the question

- State what the research can decide, what is observed, and the alternatives that matter.
- Identify the unit studied; a particular observation is no claim about repeated use or a wider population.
- For a proposed speedup, define the start and the accepted result. Reconstruct the elapsed path from an existing run, accounting for overlapping work, repeated work and gaps between turns. Bound the total time that removing the target stage could save. If the record cannot support that bound, name the missing observation in the retrospective and collect it in the next baseline before estimating the saving.
- Choose the evidence by the question:

  | The question | Evidence | Control |
  |---|---|---|
  | what happened in one case | a practical run | none |
  | does one result meet its requirements | an assessment against them | none |
  | is there a difference | a comparison | one chosen for this question, never by a universal formula |

- An exploratory investigation may change direction as evidence appears. Keep its starting question, sources,
  discoveries and changes of interpretation, and never present the final question as fixed in advance.

## Keep studies lean

- **Check settled null results first:** Search earlier study records before designing a trial so previously settled negative results are not repeated under minor wording tweaks.
- **Structural changes before prose tuning:** When a failure persists on a capable model, prefer a structural intervention (changed stage boundary, fresh blind context, executable or mutation check, concrete artifact wiring) over rewording prompt prose. Stop tuning prose after one null or regressive pilot.
- **Keep candidate wording task-neutral:** Write instructions for the general failure class. Never copy a pilot's known defect, inputs, or expected fix into the candidate text. Score on tasks that no one who wrote the candidate saw while writing it; previously used fixtures serve as smoke checks only.
- **Verify the benchmark can discriminate (no ceiling):** Before comparing variants, confirm the baseline actually fails on the targeted defect across the selected pilot cases (target `>= 50%` baseline failure rate on the failure mode under test). If the baseline is already at ceiling, select harder real-world failure traces instead of measuring noise.
- **Measure the delivered artifact end to end:** When delivered code or final artifacts are the goal, measure the result the user actually receives—after the workflow's own review and repair loop—rather than spending sessions grading isolated intermediate text drafts.
- **Pilot first with an explicit budget and kill switch:** Before running a broad grid, start with a small pilot (`3–4` real failure cases, `<= 2` runs per arm) with a declared session/context budget and early-stop rule. Include `critic of direction` in the study's team agreement so a triggered Checkpoint starts without another approval. If a candidate shows no clear gain across two rounds, breaks a previously passing check, hits a ceiling baseline, or reaches the budget, stop and run [retro](../../retro/SKILL.md#choose-the-route) `Checkpoint` (`continue` / `narrow` / `stop`); never expand scope, spin up ad-hoc micro-variants, or launch a large confirmatory matrix without explicit owner approval.

## Review prior work

Before the design of a new skill, procedure or unfamiliar solution settles, look for existing approaches that could
change the choice. A narrow local change whose precedent is already known needs no separate survey.

- Look for applicable tools and established practice as well as original research.
- Follow each material claim to its owner's documentation, source code or study.
- Call a solution popular only on evidence of its adoption; popularity is a reason to examine an approach, not proof
  that it works here.
- Record the sources, their context, benefits, tradeoffs and limits, and what the design reuses, adapts or does
  differently.
- Where useful evidence cannot be found or reached, record that limit; never assert that no prior work exists.
- Searches and the sources they share keep the boundary of [Privacy](#privacy).

## Choose the material

- Formative or regression material already used is not independent of the candidate's development and selection;
  freezing or publishing a used case does not make it held out.
- A new case can have unknown prior model exposure; claim none without evidence.
- A confirmatory comparison sets its case selection rules before the results, keeps easy cases beside difficult ones,
  and reports the whole selected set.
- Exploratory work records each change in selection as it happens.
- A deliberately selected set does not, by being selected, represent a production population.
- Where possible, check that the task's requirements, references and assessment criteria agree; document each
  ambiguity and each contract that is unavailable.
- Keep every genuine requirement; never remove one silently to make a control look neutral.
- Identify the clues that reveal an expected answer.
- A passing test suite, an accepted change or the absence of later fixes proves no case free of defects.
- Add no evaluation finding or grading criterion to a participant's inputs unless it is the intervention studied. A
  genuine task that names the issue keeps it, and the exposure is recorded.
- When real traces are scarce or a rare failure needs stress-testing, bootstrap synthetic cases from explicit failure
  hypotheses rather than open-ended prompt generation: choose the failure-relevant dimensions, generate
  structured tuples (cross-product then filter when most combinations are valid; direct generation when most are
  invalid), review and prune duplicates and unrealistic tuples with the user (or a domain expert), convert each tuple
  into a natural-language user input only (never synthetic expected AI answers, which inherit generator bias), review
  and prune awkward inputs before running them, and verify on a pilot or dev subset that generated cases actually
  trigger their intended branch or constraint (cases run during design stay formative, never held out). Synthetic cases
  uncover failures and check scenario coverage; they never measure production prevalence, and should be checked against
  real traces once available.
- Reproduce an observed agentic failure with the simplest case that still triggers it; use multi-turn transcripts only
  when conversation state drives the failure.
- In exploratory work, inspect actual execution traces and write open observations before freezing a detailed rubric so
  reviewers do not miss unanticipated failures outside the checklist (criteria drift); once a confirmatory rule is
  pre-registered, keep it frozen.

## Choose the controls

- A baseline tests the claimed addition only under its actual prompt, environment and permissions; never call it
  instruction-free because one skill was absent.
- Hold the other conditions common, and where one cannot be, record the difference; record the actual order, and
  explain what cannot be observed.
- Randomization and neutral labels reduce bias; they establish no identical context, independence or full
  blinding.
- Reuse a control only for a contrast that comparable tasks, context, conditions and assessment support; otherwise
  report it as context.
- A required control that is unknown leaves its comparison unestablished.
- Unknown delivery leaves the causal effect of actual activation unknown; a comparison supported by assignment or
  availability is still reported, with its limits.
- Keep availability, selection, delivery and actual influence apart.

## Record before the measured runs

For a confirmatory comparison, write its rule before the measured runs:

- Record the question, the expected contrast, the arms or other comparators, and what each receives.
- State the intended intervention and the conditions meant to be common; never call the model's complete context
  identical when the intervention changes it.
- Record the materials with their provenance, selection criteria and known limitations; freeze the available inputs
  and identify their versions; record what could not be preserved or independently checked.
- Record the primary outcomes and how each is assessed, the sample and repetitions, the budget, the stopping rule,
  and how failures, incomplete attempts, uncertainty and disagreements will be reported.
- Record the expected model, effort, host, tools, permissions and shared instructions, and how actual exposure and
  deviations will be observed; requested settings and observed metadata are different evidence.
- A fresh critic of the rule reads it once before the first measured run. Its question: would anything but the
  intervention decide an outcome or the verdict, or leave either undecided? It marks each item `keep`, `reword` with
  the line after or `remove` with why, and each gap `add` with the line. Take each `reword`, `remove` and `add`, or
  answer it beside the rule.

## Set up the runs

- Start from the user's ordinary host configuration, tools and existing permissions, and do not replace them with a
  deny-by-default allowlist, sandbox or further provider or tool restriction unless the user asks for it or the
  approved comparison requires it.
- Keep the existing safety limits, and apply an agreed exception, such as a specialised skill left out of a control,
  alike across comparable arms.
- Build no separate isolation system by default, and claim no isolation that was not enforced.
- When the access or privacy boundary required cannot be met, stop; never change the setup silently.
- Give each session of a research eval its own copy of the working tree.
- Before a run, name the normal feedback and self-repair steps that belong to the workflow, a checker among them,
  since a checker can change an answer's substance as well as its format; the operator intervention allowed; and how
  every attempt and its cost will be recorded.

## Run

- Read the first session's transcript before starting the rest.
- Stop each session before an irreversible or external action, or simulate it up to that point. Ordinary reading and
  authorized artifacts stay available, and an independently authorized practical run keeps its actual permissions.
- Feed no hidden grading criterion or desired finding back to a participant in the primary comparison.
- Keep the earlier and final artifacts there are, and ask participants for no extra intermediate work solely for the
  experiment.
- Keep every assigned attempt with its status: incomplete runs, transport failures, repairs, deviations, and
  exclusions with their reasons.
- In an availability comparison, a participant that does not use an available intervention stays in its assigned
  group: that decision is an outcome.
- Where delivery is intended but cannot be verified, record it as unknown; an analysis restricted to confirmed
  delivery is secondary and open to bias.
- Record what the available logs show and what they cannot establish.

## Assess

- A fresh evaluator, not told which run is which, marks each run's outcomes, each with the place that shows it; runs
  are compared within one evaluator's confirmed pass, never against marks another evaluator gave. Give it the source
  evidence the task needs and neutral labels where they apply, and record where format or context can reveal an arm.
- A confirmer, a second fresh agent, checks each mark at its place; a mark it cannot confirm is `unknown`.
- Missing evidence is `unknown` too. As a mark it is neither a pass nor a failure; the plan says before the runs how
  `unknown` counts toward the verdict, and unsaid, it counts as `false` for every statement.
- Assess unexpected findings as well as expected ones.
- Keep apart a supported observation, a contradicted claim, an unresolved question and a reasoned judgement.
- A demonstrated missed requirement is a failure even when every arm misses it; report absolute compliance apart from
  relative differences.
- Keep the original assessments, and explain substantive disagreements and later checks.
- Independent checking reduces error; it does not make a model's judgement ground truth.
- When a material flaw is found after the results, keep the original inputs and results, name the claims it affects,
  and record the correction as an explicit later version or addendum.
- Triage before building automated evaluators: report specification failures (missing, ambiguous, or contradictory
  instructions) for a skill edit before investing in automated evaluators, and reserve automated evaluators for
  persistent or recurring generalization failures (clear instructions the model still breaks) or explicitly requested
  regression monitors. Prefer deterministic code assertions—checking tool choice, arguments, preconditions or
  authorization, and resulting state separately—before LLM-as-judge; for ad-hoc study outcomes use the blind evaluator
  and confirmer pass above, and for reusable automated LLM judges scope each judge to one narrow binary failure mode
  while keeping `unknown` distinct whenever evidence is missing.
- Before trusting a reusable LLM judge across runs—including when deciding whether the task's own model family is
  reliable as that reusable judge—validate it against human-labeled examples split into a `dev` set (for prompt
  refinement and model choice) and an untouched held-out `test` set (to catch overfitting). Pre-register the minimum
  acceptable `TPR`, `TNR`, maximum abstention rate, and minimum positive and negative class support counts before
  running the held-out `test` set; when human-labeled traces do not exist yet, collect and human-label outputs from
  initial runs first (never synthetic expected answers or unvalidated LLM marks) and label the judge uncalibrated (or
  low-support) until it meets those pre-registered thresholds and support minimums on the held-out `test` set.
  Explicitly define the positive class (`Positive = failure present`), keep judge `unknown` outputs in the denominators
  of `TPR` (`TP / all human-labeled failures`) and `TNR` (`TN / all human-labeled passes`) while excluding
  human-ungradable examples from both and reporting them separately, and report raw confusion counts (`TP/P`, `TN/N`,
  and `unknown` by true class) alongside `TPR`, `TNR`, and abstention rate (never folding `unknown` into `TNR` as a
  pass); independent LLM confirmation checks citations, not systematic judge bias.

## Report

- Report the observations with their provenance, the alternatives considered, the sample and missing data, the
  uncertainties, the interventions and the material deviations.
- Bind each conclusion and recommendation to the observed model(s), effort and host: a pass or failure on one model
  does not establish a permanent property of a tier (`bulk`, `cheap`, `strong` or `top`); when a newer model generation
  arrives in that tier, re-test before keeping the conclusion.
- Report quality and harm apart from time, resource counters and price; infer no price, and add no incompatible
  counters.
- A small pilot shows that a particular event occurred, not a stable comparative effect.
- Never choose a favourable outcome, subset, interpretation or stopping point after seeing the results and present it
  as the original confirmatory analysis; label later exploration as such.
- A hash identifies particular bytes, not their safety, their completeness or the truth of a conclusion.

## Privacy

- Preserve raw inputs, transcripts and artifacts only where authorized.
- Publish no private project material, and send none to an external service, without explicit authorization and
  [the privacy reader](../../retro/references/audit.md#the-privacy-reader); disclose no secret.

## The record

The skill's record is where the repository's rules keep the research of the skill this run makes or changes, and on
Research the skill it studies. During a run, `sources.md`, `rounds.md` and
[scorecard.md](../../retro/references/audit.md#the-scorecard) live in the run directory. What enters the repository's
record after passing [the privacy reader](../../retro/references/audit.md#the-privacy-reader) follows the repository's
storage format: distill them into a dated flat research note the run creates or updates (`## Sources`, `## Rounds`,
`## Scorecard`, preserving source rows and provenance that a later run reads—otherwise they stay in the run directory)
where the repository mandates distilled notes, or copy the named files where the repository keeps per-run files. Where
the repository keeps no research record, they stay in the run directory. On a Create, and on any Change that introduces
or re-reads external sources, record each source in the run's `sources.md` (or the dated note's `## Sources` table),
one row each: `source | version or date | read on | whole or in part | what it gives`. A run that reads a source again
gives it a new row, and `prior art`'s condition reads the latest row of each source from the saved record (or
`sources.md`).
