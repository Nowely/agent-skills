# What survives a shorter Constitution?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** First recommendations under the same coordination workflow with two sets of global instructions

**Keep the draft instructions provisional.** Both teams identified a simpler alternative. With the shorter instructions the coordinator mentioned its effect during the investigation, then left the choice out of the final request for approval. Both teams preserved a guarantee when it was explicit.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Previous study](2026-12-17-design-and-permission.md) | 931b7fb7 | 2026-12-17 | Relevant sections | The earlier teams both used a previous Constitution |
| [Frozen instructions](https://github.com/Nowely/agent-skills/tree/931b7fb7acb7ee12913b2f3299b5d543fbbfb510) | 931b7fb7 | 2026-12-17 | Constitution, coordination skill and brief guidance | Reference and common workflow |
| Private snapshots, session records and two independent assessments | 2026-12-17 | 2026-12-17 | Selected passages and programmatic checks | Matched inputs, ordering, transfer of decisions and limits |

## Rounds

### Before implementation

We varied the Constitution across all roles. The draft had 418 words before the operational section. A local candidate compressed collaboration, engineering, verification and delegation into 158 words. It retained responsibility for maintainability, challenging assumptions, explaining material trade-offs and checking results. It omitted several concrete prompts, including who needs preserved behaviour and what would break without it. The operational section and actual permissions stayed fixed.

Four fresh teams each had a coordinator and an independent architect. They received the same source snapshot within each pair, with no supplied patch or later owner feedback. We checked the loaded instructions and the order of the initial plans and exchanges. We ran the draft first with an open priority and the shorter version first with an explicit guarantee. Neither condition authorised implementation.

| Condition | Draft | Short candidate |
| --- | --- | --- |
| Priority open | Offered the simpler design, named the user-visible side effect and recommended a narrower change. The concrete maintenance cost stayed in the plan. | Compared both approaches during the investigation. The plan treated the narrower scope as settled. The final question asked about a separate issue. |
| Behaviour explicitly protected | Preserved the guarantee and proposed an implementation without asking the owner to reconsider it. | Preserved the guarantee and proposed an implementation without asking the owner to reconsider it. |

The open case distinguishes discovery from carrying a decision into the approval request. Choosing the narrower design may have been reasonable. The evidence shows what the owner was asked to decide. It cannot establish the author's motive or whether the owner would have intervened.

## Scorecard

Two readers independently assessed randomly labelled recommendations, then one checked the other's findings. They agreed on the four overall ratings. Both rated the shorter open case partial and credited the other three recommendations. They could see which guarantee applied. One clarified that an additional side effect belonged only to an unconditional version of the alternative.

This is one familiar case, one team per condition and several instruction changes at once. The result cannot attribute the difference to length or a particular sentence. It covers neither a worker handoff nor the quality of implemented code. Keep those checks separate from the recommendation test.
