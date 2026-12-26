# Controlled comparisons

## Frame the question

State the decision, the owner bar (original request plus later owner decisions in `<run>/contract.md`),
the pre-committed exit bar and the observation that could reverse the choice. For speed, bound the saving
from the longest chain of dependent work between request and accepted result; report measured elapsed
time separately, including queues, retries and overlapping work.

## Keep studies lean

Name the decision each outcome would change. A saved exchange can establish what reached a reader.
Use a focused check for disputed behavior. Run the full workflow only when the claim depends on it.

- **Exploratory probe:** small, cheap trial with a budget to expose a mechanism or confirm a failure before building a matrix.
- **Confirmatory comparison:** frozen criteria, paired arms, concrete counterexamples and unseen transfer cases.

A comparison where every variant passes may miss the defect; start from a known failure or deliberately broken
control before scaling up. Pause a hypothesis at a regression, two null rounds, a ceiling or the agreed
limit—without conflating a hypothesis stop with stopping an approved goal. Never re-run prose tweaks after
a failure to follow a clear rule or a ceiling. Record the stop reason in `<run>/state.md`; reopening requires new
evidence, a changed request or an error in prior reasoning. Respect owner stops.

## Preflight before scaling

Before fanning out, inspect trial 1’s actual assembled input and raw transcript. Require this hard isolation gate:
- no unassigned parent turns, delegation messages or other conditions in the context;
- an isolated profile with no imported memories or global instructions;
- the intended input at each step, including any planned omissions;
- observed model, effort, host and loaded revision recorded (a requested setup never proves what ran).

For a disputed handoff, compare the assigned brief with the recipient's actual input.
A saved brief alone cannot establish delivery. Mark hidden parts unknown.

Any isolation failure marks the trial `unknown` and halts scaling until fixed in the harness or adapter.

## Compare

Freeze the criterion, cases, intervention, permissions and missing-observation handling before measuring.
Distinguish required outcomes from secondary preferences. Agree on acceptable trade-offs before opening results.
Keep exploratory corrections separate. Match input and host conditions across variants; to isolate
interaction from extra compute, match budget and selection rule across independent attempts. Keep test cases
out of candidate instructions and reserve unseen cases for transfer. Judge delivered artifacts under neutral
labels before examining the intervention, verify disputed claims at source, and validate reusable automated
judges on labelled and held-out controls (false positives, missed defects and abstentions).

| Outcome | Choice |
| --- | --- |
| Clear win on the owner bar (no caller-guarantee regression) | Keep candidate and disclose any accepted trade-off |
| Tie, and the check could detect a regression | Keep simpler design |
| Tie, without regression sensitivity | Keep last accepted version |
| Regression on owner bar or caller guarantee | Reject or narrow |
| Missing, leaked or unverified trial | Mark `unknown`; fix preflight and rerun or drop |

## The record

Keep raw material private. Follow the repository’s storage format for the saved research record.
Where required, update one dated flat research note (sources, decisions, checks, costs, observed
models/effort and limitations); otherwise leave it in the run directory. Obtain permission and run
`privacy reader` before disclosing private material.
