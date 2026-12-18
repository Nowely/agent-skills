# How often did an owner have to revisit delivered work?

- **Date:** 2026-12-17
- **Models & Host:** Codex sessions led by GPT-6.3 Astra high. The historical teams and instructions varied. Independent readers used GPT-6.3 Astra high.
- **Scope:** Descriptive baseline for engineering judgment. No deployment comparison.

## Sources

| Source | Use |
| --- | --- |
| [Design through delivery](2026-12-17-design-through-delivery.md) | Earlier simulations could show a missed decision, but did not measure what happened after ordinary deliveries. |
| [Test coverage between attempts](2026-12-17-test-coverage-between-attempts.md) | Separate the decision to revisit work from the evidence behind the correction. |
| Retained native session records | One fixed calendar week, active and archived parent sessions from two product workspaces. Only aggregate observations are reported. |

## Rounds

Two readers independently screened shuffled final messages without their linked follow-ups. They nominated the same 47 candidates. Checking the earlier work removed five repeated or adjacent reports and added four deliveries initially classed as uncertain. The result was **46 deliveries in eight sessions**, including revisions. The first observed delivery in a session may fall partway through a longer task. Eight windows reached the observation boundary without another delivery. Absence of a later response in the available record does not rule one out.

Separate readers examined subsequent messages through the next delivery or the end of the observation window. Later technical checks covered 19 candidate episodes split between two readers. Both marked a substantive response in 32 windows. A response can itself be the objection, so these 32 are not an independent sample of reviewed work. Silence cannot establish success.

The readers initially agreed on nine apparent corrections. The later adjudication distinguished the authority to propose a change from permission to implement it. One of the three direct cases involved a consequence that required an owner decision. Checking what changed, who raised the concern and which revision it concerned reduced the strict count. Some comments concerned an older part of a larger change. A check failure first surfaced through automation. We also examined disagreements and broader prompts.

| Nested measure | All deliveries | First observed per session | Excluding the busiest session |
| --- | ---: | ---: | ---: |
| Owner identified a material issue in the delivered change and a correction followed | 3/46 | 2/8 | 2/32 |
| Also count a general follow-up that led to reproduction and repair of a disclosed risk | 4/46 | 2/8 | 2/32 |
| Also count two test revisions prompted by broader questions | 6/46 | 3/8 | 4/32 |

The last two revisions changed test structure. Their full coverage equivalence remains unverified. These distinctions were refined during adjudication. The broader rows are sensitivity checks, not additional independent observations. Two sessions supplied 27 deliveries. The sample is clustered, availability is incomplete and the observation window ends before some outcomes are known.

For future reviews, record the first point where the team had enough evidence to challenge a decision. Track corrections to the latest change separately from issues in the accumulated work. Record when an owner had to name the problem, when a general question triggered investigation and when the team acted first. Keep justified refusals and unnecessary requests for approval visible. This baseline does not estimate a model-wide error rate or the effect of this PR.

## Scorecard

| Part | Disposition | What mattered |
| --- | --- | --- |
| Criterion | Keep | Distinguish noticing a problem from the later correction. |
| Screening and response review | Adjust | Reconcile the final messages against work records. Separate earlier changes and outside findings before counting. |
| Technical review and challenge | Keep | Use a separate, broader measure for test changes whose overall benefit was not established. |
| Direction and examples of prevention | Keep | Check sensitivity to the busiest sessions. Record successful preventive work as examples without claiming a detection rate. |
| Request and privacy checks | Keep | Make the operational implication explicit and keep the case ledger private. |
| Self-assessment and audit | Adjust | Recount the nested groups separately. Mark the end of observation and permission evidence explicitly. A visible decision boundary alone does not establish authority to change behaviour. |
