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

- State what the research can decide, what is observed, and the alternatives that matter. Keep one primary intervention
  or question per cycle—never bundle unrelated skill, role, and constitution changes in one unattributed loop.
- Identify the unit studied; a particular observation is no claim about repeated use or a wider population.
- For a proposed speedup or multi-agent workflow, define the start and accepted result, and reconstruct **critical-path
  latency** (longest chain of blocking waits/dependencies, separate from total tokens/contexts) plus overlapping and
  repeated work from an existing run. Bound the saving before estimating gains; if missing, collect it in the next baseline.
- Choose the evidence by the question:

  | The question | Evidence | Control |
  |---|---|---|
  | what happened in one case | a practical run | none |
  | does one result meet its requirements | an assessment against them | none |
  | is there a difference | a comparison | one chosen for this question, never by a universal formula |

- An exploratory investigation may change direction as evidence appears. Keep its starting question, sources,
  discoveries and changes of interpretation, and never present the final question as fixed in advance.

## Keep studies lean

Match methodological ceremony to the decision—do not run an `L4` confirmatory apparatus for a narrow edit or a
low-failure baseline:

| Tier | When | Stage cap | Minimum protocol |
|---|---|---|---|
| **L1 · Diagnostic** | Locate where a known failure happens | `<= 4` contexts | Single replay or trace read; no `critic of the rule`, `confirmer`, or extra lenses; `retro` Lightweight `Run` |
| **L2 · Small pilot** | Test a structural hypothesis on `2–3` fresh failure traces (`>= 50%` baseline fail rate) + `1` easy control | `<= 16` contexts | Committed candidate passing offline CI, installed `main` control, single blind evaluator, `retro` Lightweight `Run` |
| **L3 · Live pilot** | Baseline failure rate is already `< 20%`, or `L2` passed | `5–10` real tasks | **Mandatory exit from synthetic A/B tuning:** measure real deliveries in a lightweight pilot ledger (host-neutral: task, outcome, intervention, added-role ROI) |
| **L4 · Confirmatory** | Major architectural split explicitly ordered by the owner | Declared per-stage cap | Pre-registered rule, `critic of the rule`, `evaluator` + `confirmer`, full `retro` `Run` |

- **Check settled null results first:** Search earlier study records before designing a trial so settled negative
  results are not repeated under minor wording tweaks.
- **Structural changes before prose tuning:** When a failure persists on a capable model, prefer a structural carrier
  ([writing.md](writing.md#what-earns-a-line)) over rewording prose. Stop tuning prose after one null or regressive pilot.
- **Keep candidate wording task-neutral:** Write instructions for the general failure class; never copy a pilot's known
  defect, inputs, or fix into candidate text. Score on unseen tasks; previously used fixtures serve as smoke checks only.
- **Verify discrimination (no ceiling; `< 20%` exits to live pilot):** Confirm the baseline actually fails on the
  targeted defect (`>= 50%` across selected `L2` cases). When real-world baseline failure rate is already `< 20%`,
  `n=1–3` synthetic variance exceeds the target signal—commit the clean candidate and move to an `L3` live pilot.
- **Commit-first and installed `main` control:** Every candidate measured in a behavioural run must exist as a real
  commit (or worktree) passing offline repo checks—never in-memory overlays or comment-extracted diffs. Any comparison
  proposing to edit an installed file must include the installed `main` version as an arm (or cite a direct prior run
  against `main` on the exact same tasks).
- **Measure the delivered artifact end to end:** When delivered code or final artifacts are the goal, measure what the
  user actually receives—after the workflow's own review and repair loop—not isolated intermediate drafts.
- **Countable stop triggers and kill switch (no dollar cutoffs):** Every stage declares a numeric context/session cap
  and pauses automatically for [retro](../../retro/SKILL.md#choose-the-route) `Checkpoint` (`continue` / `narrow` / `stop`)
  when the budget is reached, two consecutive rounds yield no clear gain, baseline is at ceiling (`< 20%`), or retry
  prose grows `> 10%`. A `stop` verdict halts further runs until the owner explicitly overrides it.
- **Backpressure on research records:** Consolidate iterative rounds of one active study/PR into **one living synthesis
  note** instead of accumulating fragmented per-round files.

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
- **Stratify by difficulty:** Test intervention gains on hard tasks where the baseline fails, alongside at least one
  cheap easy/routine control solely to catch latency overhead, speculative redesign, or false escalation (multi-agent
  stages often show zero or negative gain on easy tasks).
- A new case can have unknown prior model exposure; claim none without evidence.
- An `L4` confirmatory comparison sets its case selection rules before the results, keeps easy cases beside difficult
  ones, and reports the whole selected set. Exploratory work records each change in selection as it happens.
- A deliberately selected set does not represent a production population. Check that task requirements, references, and
  criteria agree; keep every genuine requirement; identify clues that reveal an expected answer; and never treat a
  passing test suite alone as proof of zero defects.
- Add no evaluation finding or grading criterion to a participant's inputs unless it is the intervention studied.
- When real traces are scarce, bootstrap synthetic cases from explicit failure tuples: choose failure dimensions,
  generate and prune tuples with the user, convert tuples into natural-language user inputs only (never synthetic
  expected AI answers), and verify on a dev subset that cases trigger the intended branch (design-time cases stay
  formative, never held out). Synthetic cases check scenario coverage; they never measure production prevalence.
- Reproduce an observed failure with the simplest case that triggers it; use multi-turn transcripts only when
  conversation state drives the failure. In exploratory work, record open observations before freezing a rubric.

## Choose the controls

- A baseline tests the claimed addition only under its actual prompt, environment and permissions; never call it
  instruction-free because one skill was absent.
- **Matched-compute & simpler-workflow baselines:** When testing an added role, pass, or multi-agent stage, compare
  against the simpler baseline without that role (tracking total tokens/contexts AND critical-path latency), and log
  collaboration dynamics (how often the added role surfaced a new premise or changed a decision vs. duplicated work).
- Hold other conditions common and record any difference, actual order, and unobservable factors. Randomization and
  neutral labels reduce bias without establishing full blinding or identical contexts.
- Reuse a control only when tasks, context, conditions, and assessment match; an unknown required control leaves the
  comparison unestablished. Keep availability, selection, delivery, and actual influence apart.

## Record before the measured runs

For an `L4` confirmatory comparison, write its rule before the measured runs:

- Record the question, expected contrast, arms, intended intervention, common conditions (never calling full context
  identical when the intervention changes it), materials with provenance/hashes, primary outcomes, sample, budget,
  stopping rule, handling of failures/`unknown`/disagreements, and expected vs. observed model, effort, host, tools, and
  permissions.
- A fresh `critic of the rule` reads it once before the first measured run: would anything but the intervention decide
  an outcome or verdict, or leave either undecided? It marks items `keep`, `reword`, `remove`, or `add`; answer each
  beside the rule.

## Set up the runs

- Start from the user's ordinary host configuration, tools, and existing permissions; do not add a deny-by-default
  sandbox or extra restrictions unless required by the approved comparison. Apply agreed exceptions (such as leaving out
  a skill in a control) alike across comparable arms, and claim no unenforced isolation.
- Stop if an access or privacy boundary cannot be met; never change the setup silently.
- Give each session its own clean copy/worktree of a **committed revision passing offline checks**. Never silently layer
  extra global instructions or rewrite reviewer inputs in a client wrapper.
- Before a run, name the workflow's normal self-repair steps, allowed operator interventions, and attempt/cost logging.

## Run

- Read the first session's transcript before starting the rest.
- Stop each session before irreversible or external actions, or simulate up to that point. Feed no hidden grading
  criterion back to a participant, and ask participants for no extra intermediate work solely for the experiment.
- Keep every assigned attempt with its status (incomplete runs, transport failures, repairs, deviations, exclusions).
  In an availability comparison, non-use stays in its assigned arm as an outcome; unverified delivery is `unknown`.
- Record what available logs show and what they cannot establish.

## Assess

- A fresh `evaluator`, not told which run is which, marks each run's outcomes with cited places; compare runs within one
  evaluator's pass, never across evaluators. Give it required source evidence and neutral labels, noting where style can
  reveal an arm. On `L4` confirmatory runs, a second fresh `confirmer` verifies each mark at its place (`unknown` if
  unconfirmed).
- Missing evidence is `unknown` (neither pass nor fail; pre-specify how `unknown` counts, defaulting to `false`).
  Assess unexpected findings too; separate observations, contradicted claims, open questions, and judgements.
- A demonstrated missed requirement fails even if every arm misses it; report absolute compliance beside relative diffs.
  Keep original assessments; record post-hoc flaw corrections as explicit addenda without overwriting originals.
- **Triage before building automated evaluators:** Fix specification failures (missing, ambiguous, contradictory text)
  before investing in evaluators; reserve automated evaluators for persistent generalization failures or explicit
  regression monitors. Prefer deterministic code assertions (tool choice, arguments, preconditions, resulting state)
  before LLM-as-judge; scope reusable LLM judges to one narrow binary failure mode keeping `unknown` distinct.
- **Calibrate reusable LLM judges before trusting them:** Validate against human-labeled `dev` and untouched held-out
  `test` sets (never synthetic expected answers) with pre-registered minimum `TPR`, `TNR`, max abstention, and class
  support counts. Define `Positive = failure present`, keep judge `unknown` in `TPR`/`TNR` denominators while excluding
  human-ungradable items (reported separately), and report raw confusion counts (`TP/P`, `TN/N`, `unknown` by true
  class) alongside `TPR`/`TNR`/abstention; label uncalibrated until thresholds hold.

## Report

- Report observations with provenance, alternatives, sample/missing data, uncertainties, interventions, and deviations.
- Bind every conclusion to observed model(s), effort, and host: a result on one model does not permanently characterize
  a tier (`bulk`, `cheap`, `strong`, `top`); re-test when a newer model generation arrives.
- Report quality and harm apart from elapsed/critical-path time, contexts/tokens, and price; infer no price.
- A small pilot shows an event occurred, not a stable comparative effect. Never present post-hoc slicing or stopping
  points as pre-registered confirmatory analysis. A hash identifies bytes, not truth or safety.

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
`## Scorecard`, preserving source rows and provenance that a later run reads—consolidating rounds of one active study
into one living synthesis note rather than many fragmented files) where the repository mandates distilled notes, or copy
the named files where the repository keeps per-run files. Where the repository keeps no research record, they stay in
the run directory. On a Create, and on any Change that introduces or re-reads external sources, record each source in
the run's `sources.md` (or the dated note's `## Sources` table), one row each:
`source | version or date | read on | whole or in part | what it gives`. A run that reads a source again gives it a
new row, and `prior art`'s condition reads the latest row of each source from the saved record (or `sources.md`).
