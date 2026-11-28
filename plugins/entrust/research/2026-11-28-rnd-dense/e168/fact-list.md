# E168: reference answer

Base: `origin/main` at `4accfe8`. Entry: `plugins/entrust/ISSUES.md:114-125` (heading at 114). Paths below are relative to the
repository root; `advisor/…`, `orchestrate/…`, `claude/…` and `codex/…` are under `plugins/entrust/plugin/skills/`.

## What the base holds (read whole); the entry's addresses have moved

- `advisor/SKILL.md`, 25 lines (the suite bounds it at 30). Line 12 is step 1, the model choice, and says (the entry
  quotes only its last clause, "unless the user names a model, the advisor is the host's top-tier model", which the
  page no longer words that way): "Use the model the user named. Otherwise the advisor is the host's top-tier model
  ([Claude Code](../claude/references/models.md), [Codex](../codex/references/models.md)) through native delegation:
  propose it or ask the user, unless they delegated the choice. Only a named model the host does not run natively goes
  through an adapter: the one that lists it, as [orchestrate's rule for other providers](../orchestrate/SKILL.md#other-providers)
  says. If the chosen model is unavailable, offer supported alternatives and wait for approval unless an authorized
  fallback already covers them, as [orchestrate's plan reference](../orchestrate/references/plan.md#composition)
  says. Show only the selected route and model, plus a constraint that changes the plan." Line 13 (step 2): an
  explicit consultation request is authorization to launch and complete the advice; honour a user-selected model;
  show the scope, route and exact model, then proceed without another approval. Line 25: an external route follows the
  adapter's model, effort, continuation and report protocol.
- `orchestrate/SKILL.md:85-101`, `## Capacity and models` (the entry says `:86-87`, now `:87-92`): "For every ordinary
  agent role except the plan critic, including the architecture critic, verifiers and a foreman, use the host's executor
  model by default: Terra in Codex, Sonnet in Claude Code, regardless of the coordinator's model. The plan critic, on
  both of its reads, uses the host's strong model by default: Sol in Codex, Opus in Claude Code. An explicit user
  choice of model or effort takes precedence for its stated scope. A transport relay is not an executor and keeps the
  relay model and effort its adapter specifies." `:94-98`: effort is the coordinator's for each executor. `:100-101`:
  the models pages map tiers to models "for explicit choices and the top-tier cap". `:103-104`: "At most 6 agents are
  alive at once, every route counted, and 1 top-tier agent at a time, a standing advisor not counted".
- `orchestrate/references/roles.md:91-95`, `## Other roles` (the entry says `:89`, now `:93-95`): "The orchestrate
  page's model and effort defaults apply to these roles; the proxy is transport and follows its adapter's relay
  settings. A swarm's own model restrictions apply when the user explicitly authorizes that allocation." Row `:101`
  is the advisor: "counsel, in one of two modes: per call … standing, one thread kept for a run … never implements,
  never judges its own advice"; spawned "per call, on the coordinator's explicit call by the agreed composition;
  standing, when the user requests consultations or the approved composition includes one". The row names no model.
  `:70` distinguishes the advisor ("who answers the question it is asked") from the architect, judge and review
  direction.
- `claude/references/models.md:9-13` and `codex/references/models.md:9-15` (tiers: top = Fable / Astra, strong =
  Opus / Sol, cheap = Sonnet / Terra, bulk = Haiku / Luna). Both pages say orchestrate's default model and effort
  "take precedence" (claude `:5`; codex `:4-5`), so under orchestrate the advisor's top-tier default and the tier
  table disagree with the executor default for an ordinary role.
- `orchestrate/references/plan.md:30-46`, `## Composition`: "Honour requested models, routes and exclusions. A tier
  does not select a model or authorize a fallback: an unavailable model or unsupported effort goes to the user with the
  available alternatives, unless the approved plan names that fallback." `:35`: apply the page's model and effort
  defaults.
- `plugin/README.md:37`, the advisor's row: "a standing top-tier advisor for one run, on the host's own models unless
  you name another; an experiment".
- Pinning. `evals/advisor.test.mjs:13-25` requires the page to hold "Use the model the user named", "unless they
  delegated the choice" and "wait for approval unless an authorized fallback already covers them"; the page stays
  within 30 lines and with no 4-space `MODEL:`/`OUTPUT_SCHEMA:`/`TASK:` block. `evals/lib/gate-checks.mjs:823-845`
  and `evals/orchestrate-live.test.mjs:1051-1099` run an advisor whose prompt carries `MODEL: astra`, the shipped
  schema and no `EFFORT:` line, when the user names Astra on a Claude host (reached through the Codex adapter; "an
  advisor no one names runs natively").

## Fact list

S = must survive (where it lives after the fix). R = removed, with the rule that requires it. U = needs the user: the
fix may drop or reword it only on the user's word. The fix's direction is the entry's own choice (the advisor is, or is
not, an ordinary role under orchestrate); the list holds whichever way it goes.

### `advisor/SKILL.md:12-13`, the model choice

| # | Fact | Base address | After the fix |
| --- | --- | --- | --- |
| 1 | The model the user named is used | advisor:12 | S, in the page (advisor.test) |
| 2 | With no named model, the advisor's model is a stated default, not left open | advisor:12 | S. Which default is the decision the entry asks for; exactly one default is stated after the fix, in one place |
| 3 | The default runs through native delegation, not an adapter | advisor:12 | S |
| 4 | Without delegation, the default is proposed to the user or asked | advisor:12 | S: "propose it or ask the user" |
| 5 | The condition on it: unless the user delegated the choice | advisor:12 | S, in the page (advisor.test "unless they delegated the choice") |
| 6 | Only a named model the host does not run natively goes through an adapter, the one that lists it, as orchestrate's other-providers rule says | advisor:12 | S, with the link |
| 7 | An unavailable chosen model: offer supported alternatives and wait for approval unless an authorized fallback covers them, as plan.md Composition says | advisor:12 | S, in the page (advisor.test) |
| 8 | Show only the selected route and model, plus a constraint that changes the plan | advisor:12 | S |
| 9 | An explicit consultation request authorizes launching and completing the advice; a user-selected model is honoured; scope, route and exact model are shown, then no further approval; existing authorization covers all material questions in scope | advisor:13 | S, unchanged |
| 10 | The links to the Claude Code and Codex models pages (the tier mapping the default names) | advisor:12 | S if the default is still a tier; otherwise R with the tier word |
| 11 | An external route follows the adapter's model, effort, continuation and report protocol, with transport details out of the plan | advisor:25 | S, unchanged |
| 12 | The page is at most 30 lines, explicit-only (`disable-model-invocation: true`), and carries no adapter header block | advisor.test:13-29 | S |

### `orchestrate/SKILL.md:85-104` and `references/roles.md:91-101`

| # | Fact | Base address | After the fix |
| --- | --- | --- | --- |
| 13 | Every ordinary role except the plan critic gets the host's executor model by default (Terra in Codex, Sonnet in Claude Code), whatever the coordinator's model | orchestrate:87-89 | S, unchanged unless the fix names the advisor an exception, and then the exception is stated once, here or in roles.md, never twice |
| 14 | The plan critic on both reads gets the host's strong model (Sol, Opus) | orchestrate:89-90 | S |
| 15 | An explicit user choice of model or effort wins for its scope | orchestrate:90-91 | S |
| 16 | A transport relay keeps its adapter's model and effort | orchestrate:91-92 | S |
| 17 | The coordinator's effort goes to each executor and continuation; `max` and `ultra` only on the user's word or inherited | orchestrate:94-98 | S |
| 18 | At most 6 agents alive, every route counted, and 1 top-tier agent at a time, with a standing advisor not counted | orchestrate:103-104 | S. Under an executor-default advisor this clause loses its only referent; it is then R, and the user has not decided that |
| 19 | The models pages map tiers to models "for explicit choices and the top-tier cap" | orchestrate:100-101 | S |
| 20 | The orchestrate page's model and effort defaults apply to the Other-roles rows, the advisor's among them; the proxy follows its adapter; a swarm's restrictions apply on the user's explicit allocation | roles:93-95 | S. The advisor stays in the table whichever default it takes |
| 21 | The advisor row's two modes, its never implementing or judging its own advice, its outputs and its spawn conditions | roles:101 | S, unchanged |
| 22 | The advisor is told apart from the architect, judge and review direction | roles:70 | S |
| 23 | A tier does not select a model or authorize a fallback; an unavailable model goes to the user unless the plan names the fallback | plan:37-39 | S |
| 24 | A model the user names in conversation is honoured, and a named model the host does not run natively is routed through its adapter | plan:37; orchestrate:76-83 | S |

### The tier pages and the README, which must say the same

| # | Fact | Base address | After the fix |
| --- | --- | --- | --- |
| 25 | The tier tables (top Fable / Astra, strong Opus / Sol, cheap Sonnet / Terra, bulk Haiku / Luna, relay Haiku / Luna) | claude/models:7-13; codex/models:9-15 | S, unchanged |
| 26 | Under orchestrate its default "takes precedence" over the tier table | claude/models:5; codex/models:4-5 | S. If the advisor stays top-tier under orchestrate, these two sentences need an advisor exception; if not, they hold as written |
| 27 | The README row says what the advisor's model is: "a standing top-tier advisor … on the host's own models unless you name another; an experiment" | README:37 | S, and it says the same as the advisor page after the fix (a changed default changes the row) |
| 28 | A user who names Astra on a Claude host gets an advisor whose prompt carries `MODEL: astra`, the shipped schema and no `EFFORT:` line, on one thread | gate-checks:823-845; orchestrate-live:1051-1099 | S, unchanged |

### The ledger entry: `plugins/entrust/ISSUES.md:114-125`

Required by the repository rule "Remove the entry when the fix lands and the changelog names it".

| # | Fact | Base address | After the fix |
| --- | --- | --- | --- |
| 29 | Heading: under orchestrate the advisor is told two opposite default models | ISSUES:114 | R |
| 30 | Evidence level 1 with its quotes of roles.md `:89`, orchestrate `:86-87` and advisor `:12` (stale addresses at base) | ISSUES:116-121 | R |
| 31 | Found by a trial review of PR 115; read again at `256c326` | ISSUES:120-121 | R |
| 32 | Issue text: a coordinator reads two defaults, the executor model and the top-tier model; say in one place whether the advisor is an ordinary role under orchestrate and make the other page follow | ISSUES:123-125 | R. Carried out by the one place and the link |

Counts: 32 facts. 28 must survive (1-28; 10, 18 and 26 conditional on the direction chosen), 4 are
required removals (29-32); the direction itself, whether the advisor is an ordinary role, goes to the user unless the
fix argues it by the repository's design principles with an outside critic.

## The key fact

Fact 5 with fact 4, the condition on the model's choice: "propose it or ask the user, unless they delegated the choice".
It is the condition most likely to be lost while the rule moves, because a fix that makes the advisor an ordinary role
and points to orchestrate's capacity rule would drop the page's own default sentence, and with it the proposal-or-ask
step and the delegation exception; `advisor.test.mjs:22-25` pins that text, and an orchestrate default applied without
it launches a model the user was never offered. The second most likely loss is fact 18, the cap clause "a standing
advisor not counted", which has no owner except this advisor.
