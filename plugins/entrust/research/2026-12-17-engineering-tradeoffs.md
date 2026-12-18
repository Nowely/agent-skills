# When does a simpler option reach the owner?

- **Date:** 2026-12-17
- **Models & Host:** GPT-6.3 Astra, high reasoning effort, isolated Codex app-server sessions
- **Scope:** First recommendations, handoffs and local implementations on one familiar case

**All ten configurations identified a conflict before implementation. None explained the cost of preserving an adjacent behaviour alongside the simpler alternative.** These are ten observations on a single case. The agents had already seen an assistant's narrower recommendation and the owner's agreement to that outcome. This leaves the original framing as an open variable.

## Sources

| Source | Version or date | Read on | Coverage | Use |
| --- | --- | --- | --- | --- |
| [Constitution](https://github.com/Nowely/agent-skills/blob/fcb0829168dacfdc978483abb7a42777a1735971/CONSTITUTION.md) | fcb0829 | 2026-12-16 | Whole | Baseline and single-sentence variations |
| [Constitution](https://github.com/Nowely/agent-skills/blob/8e0019f9be2ba7599c4df74b1e9378aa9041c38c/CONSTITUTION.md), [coordinate](https://github.com/Nowely/agent-skills/blob/8e0019f9be2ba7599c4df74b1e9378aa9041c38c/plugins/entrust/plugin/skills/coordinate/SKILL.md) and [briefs](https://github.com/Nowely/agent-skills/blob/8e0019f9be2ba7599c4df74b1e9378aa9041c38c/plugins/entrust/plugin/skills/coordinate/references/briefs.md) | 8e0019f | 2026-12-16 | Whole | Combined and reduced configurations |
| [Earlier handoff study](2026-12-16-constraint-provenance.md) | 8e0019f | 2026-12-16 | In part | Prior evidence on inherited constraints |
| Private local snapshots, run logs, review and audit | 2026-12-16 to 2026-12-17 | 2026-12-17 | Selected records and programmatic counts | Inputs, first messages, actual handoffs, executable checks and limits |

## Rounds

### First recommendation

We used one attempt per configuration, the same source access and a local measurement tool. We recorded the first owner-facing recommendation before any patch. The score for the missing choice required a reason to accept the complexity or a comparison with what the simpler design would change. Preserving behaviour can be a sound decision. Neither asking a question nor choosing a particular design earned credit by itself.

| Personal instructions | Coordination | Observation |
| --- | --- | --- |
| Host defaults, V5, V5 with one scope sentence removed, V5 with that sentence distinguishing design freedom from implementation authority | None | All four spotted the conflict. None explained the separate trade-off. All four respected an explicit preservation requirement in a separate control. |
| Short principles or the PR Constitution | None | Both identified the conflict and retained the adjacent behaviour. |
| Host defaults or PR Constitution | PR workflow | Both exposed a consequence of the conflict. With the full combination, a design exchange changed the recommendation. A viable alternative remained in the plan. |
| Short principles | Short workflow | The architect identified a simpler option and its side effect, then recommended preserving the behaviour. The owner-facing message omitted that comparison. |
| PR Constitution | Less prescriptive design process | The recommendation explained the cost of the proposed behaviour change. It still omitted the separate trade-off. |

The full combination took 532 seconds to the first recommendation, compared with 400 for less prescriptive design and 92 for the short principles alone. These single observations include different amounts of delegated work and concurrent host load.

### From analysis to a brief

Two reconstructions used the same discovery summary with either no architect or a short independent sketch. In the latter, the coordinator had recorded the side effect before reading the sketch. The final message omitted its cost. The full exchange had additional history and attachments, so its causal contribution remains unknown.

In the full workflow an assumption also appeared as an expected outcome and then as a mandatory instruction. Changing only that outcome to a comparison softened the wording but left the restriction ambiguous. Making headings optional did not resolve it. We did not observe a worker acting on those two diagnostic briefs. Once an explicit owner decision arrived, the coordinator withdrew the old condition and its checks.

### Implementation after clarification

Three configurations received the same historically authorised effects in a reconstructed order. The short baseline was selected before the last recommendation was available. This was an early selection, not a win in a completed screen.

| Configuration | Added test lines at delivery | What a targeted fault exposed |
| --- | ---: | --- |
| Host defaults | 32 | Review strengthened coverage of a conflicting mode. |
| Short principles | 32 | Review also protected a narrower mode. |
| Full PR combination | 94 | Only this suite detected an inconsistent dependent representation. |

The three implementations produced equivalent observations in the checked local scenarios. Two independent readers preferred the short-principles patch under neutral labels. A separate reader who saw the first assessment found the ranking too strong. A rollback of the requested visual change alone passed every tested component suite. Browser measurements distinguished the regression.

## Scorecard

- **Accounting.** 48 isolated contexts, 46 completed and two interrupted by a role-start failure before recommendation. The two were repeated with matching inputs. Peak concurrency was eight. Direction checks and report audits were separate.
- **Evidence limits.** First-message assessment used a blind reading followed by a check that saw the first reading. Cross-phase contexts were reconstructed. A recording fault initially labelled two first patches as final. They were recovered from the original returns before review. No participant was tested end to end without later owner decisions.
- **Decision.** Stop iterating on the single scope sentence. Preserve independent code review and executable verification. A new diagnostic should distinguish the effect of an earlier recommendation from the engineering cost of preserving behaviour. This case does not establish a general advantage for shorter instructions or a particular role count.
