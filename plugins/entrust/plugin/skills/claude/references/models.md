# Claude's models by tier

This table names the Claude model for each tier, as an Agent call's
`model` takes it. Its last row is no tier: it is the host's smallest model, which relays an external agent's run.
The active workflow's `## Agents` table or [shared adapter policy](../../../modules/adapter/README.md#unavailability-tiers-and-effort) takes precedence.

| Tier | Model | Agent `model` |
| --- | --- | --- |
| top | Fable | `fable` |
| strong | Opus | `opus` |
| cheap | Sonnet | `sonnet` |
| bulk | Haiku | `haiku` |
| relay | Haiku | none: `entrust:relay`, which relays one external agent's run, pins its own |
