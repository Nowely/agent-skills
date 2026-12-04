# Curse of knowledge in the orchestrate skill (public record)

Sessions are unnamed and carry no id, title, call index or quote; figures are aggregated or per session class.

Every path:line below is a HEAD line (`plugins/entrust/plugin/skills/`), re-checked by script against the file's length and spot-read.
The skill the coordinators ran is the installed copy under the plugin cache. `references/*` are byte-identical at I and H; `orchestrate/SKILL.md` and
`claude/SKILL.md` differ only in a folded `description`, so HEAD line = installed line + 2 for lines after 3.
Coverage: this run's coordinator (Opus 5.5, transcript lines 1-450; verifier and final reader not yet launched, so
critic handling at the second read and verifier briefs are not covered) and items 9 and 11 of 11 sessions
(excerpt-based, so a decision absent from them is unknown). No coordinator of a weaker model (Sonnet) exists in the
data: ten coordinators were Opus 5.5, one Fable 5.2 (effort medium). Claims about a weaker model are therefore
predictions from where the page leaves a choice, not observations. Only one session besides this run loaded the
skill (Opus, 50 agents); the other ten show what coordinators do without its text.

## 1. This run's coordinator decisions

Tags: PRES = prescribed; IMPR = improvised; AMBIG = several readings; CONTR = contradicts the page.

| # | Decision | Skill sentence (HEAD path:line) | Tag |
|---|---|---|---|
| 1 | Loaded `entrust:claude` first, ran `temp-dir.mjs run` | SKILL.md:31-34 | PRES |
| 2 | Read plan.md whole, roles.md by headings then ranges, answer.md and models.md before the card | SKILL.md:35-36 (index says when); answer.md read at card time is not asked until :59 | IMPR (reason: the card must name the final reader, answer.md:19-22) |
| 3 | Listed neighbour sessions with MCP `list_sessions`/`get_session` itself | contract :16-19 lists shell commands only | AMBIG (MCP read of a brief's inputs: allowed by analogy with `ls`, or not) |
| 4 | Card: goal, work, team with `xhigh` per agent, bounds, checks; shown in Russian; waited for the user's approval | SKILL.md:35-38; plan.md:16-46 | PRES |
| 5 | Showed `xhigh` for Sonnet and Opus agents, taken from `get_session`; Agent calls carry no effort field | SKILL.md:107-111; plan.md:36-39 ("not presented as confirmed") | AMBIG/CONTR: the page wants a concrete value, the host cannot apply or confirm it; the log later says `unknown` |
| 6 | No architecture critic, reason logged | SKILL.md:68 (triggers) | PRES |
| 7 | Plan critic (Opus) on card plus draft briefs before the first worker | SKILL.md:42-43, :69; roles.md:44 | PRES |
| 8 | Read each cited place (34-36 lines by `sed`) before applying objections; logged each | SKILL.md:46-48, :23-24 | PRES; the 40-line allowance and the 20-line Bash cap (:17-20) collide (AMBIG) |
| 9 | Briefs as files under `<scope>/briefs/`; Agent prompt = 300-400 chars naming the file, role line, return fields | :20 allows writing briefs; nothing on form or handover | IMPR |
| 10 | Brief carries request verbatim, role row by path, `ENTRUST_TEMP_CONTEXT`, capture-check path | SKILL.md:42-45, :31-33, :126-127 | PRES |
| 11 | Eight measurer briefs by script from one template plus per-session text | none | IMPR |
| 12 | Checked one assembled brief before the fan-out; found a race in a shared script by reading it (13 lines); overrode it in the briefs | SKILL.md:121-122 | PRES |
| 13 | Pilot with a scout before the bulk; paged data by script into files, never read into context | plan.md:110-115, :131-137 (pilot, fixed return shape) | PRES (pilot); data access and schema are IMPR (page has no rule for analysing other sessions) |
| 14 | Request saved verbatim in card.md; later additions saved as paraphrase | :39-41 says "write the card, append decisions" only | IMPR (verbatim); the paraphrase of the amendment is the gap |
| 15 | Launch lines in card.md without agent ids (0 of 3 continued agents' ids logged) | :39-41; answer.md:8 checks "every launch" against card.md | IMPR/gap |
| 16 | Continued the scout twice by SendMessage, the second for the next steps of its brief | results.md:9 and SKILL.md:145 "continue once" | AMBIG (once per error, or once in all) |
| 17 | Loaded SendMessage with ToolSearch | claude/SKILL.md:47 "continue with SendMessage" | IMPR (deferred tool, page silent) |
| 18 | Stopped and put a method change to the user when the scout was blocked | SKILL.md:48; card checks | PRES |
| 19 | Mid-run scope addition: showed the delta, waited for the user's approval of the delta | SKILL.md:37-38, :48 | PRES |
| 20 | Launched six measurers at once while the approved card said at most five at once | SKILL.md:116 (cap 6); :37-38, :54-56 (deviation from card) | CONTR with the card, within the page's cap; the decision log named a different launch order |
| 21 | Ended turns with agents alive; waited for notifications | claude/SKILL.md:51-56 | PRES |
| 22 | A user update after each of nine returns, with interim numbers | SKILL.md:57-58 "at each phase" | AMBIG (per phase or per return); no user complaint here |
| 23 | Eleven Stop-hook nudges to commit untracked files, each answered by a one-line refusal | SKILL.md:37-38 (commits need own authority) | PRES in content; the cost is the call, see 3.6 |
| 24 | Worker brief addendum: coordinator's paraphrase of measurer findings, marked as unverified | :25 (artifacts by path); :123-125 (claims to check) | AMBIG: allowed as claims, not as artifacts |
| 25 | Narration between tool calls: 14 of 47 text blocks in English to a Russian-speaking user | :55-56 and plan.md:18 name language for updates and the card only | AMBIG (no complaint) |
| 26 | Bash outputs over 20 lines: 12 of this run's Bash calls (4 skill-page reads, 2 cited ranges, one whole `cat` of the 18 KB plugin AGENTS.md) | :17-20 (never read sources whole; 20 lines) | AMBIG: skill pages and project instruction files are neither listed nor "sources" |

## 2. Other sessions (items 9 and 11), by what the skill did or would have said

- Opus, loaded the skill (50 agents, 19 continuations, ~$328): agents Opus 23, Fable 11, Sonnet 16 against the
  page's Sonnet default (SKILL.md:100-105; architecture critics and writers on Fable/Opus). The session also loaded
  rnd, whose table says "strongest" (rnd SKILL.md:50-52), and `claude/references/models.md:5` says orchestrate's
  default wins. Reading: AMBIG when two skills load; D6 (the weightier the decision, the stronger the model) is an
  owner decision, so no proposal. 9 owner corrections, on scope, goal and acceptance criteria, and on keeping the plan and drafts outside the
  temporary run directory (plan.md:32 already requires completion criteria; card text not in the data, so CONTR is
  unverified; the run directory is temporary, DECISIONS D7; user effort, no proposal). Continued writers for new iterations 19 times
  (SKILL.md:52 says continue "to correct its own work": AMBIG). Seven Bash check runs flagged by a detector were
  not individually verified.
- Opus, skill never loaded (the skill was not loaded because the command was not at the start of the first message): implemented all
  twelve steps itself, critic and verifier only on the owner's request, with 8 owner corrections, one about the
  model of a later round, which matches SKILL.md:100-103. The skill's text is not reachable when
  the command does not load; nothing in an orchestrate page can fix that.
- Fable (medium), skill used as material to edit: edited the skill itself and ran 11 checks; 5 owner corrections, one on whether
  critic and verifier had run on its own work (they had not). SKILL.md:17, :26-27, :73 cover it if loaded.
- Opus sessions that applied critic/verifier from habit: six to ten fix-and-reverify rounds; 1 to 9 owner corrections per
  session, on goal, scope, CI waiting and quota; one case of goal drift after a compaction, noticed by the owner (longest session); six, four and two compactions in three sessions, context up to 901 k.
  None of these coordinators had the page, so they show the need, not a divergence from it.

## 3. Ranked proposals

Cost is characters added to a page re-attached after compaction. HEAD lines.

### 3.1 The card survives compaction (highest)
Gap: after a compaction the coordinator holds the contract and card.md (SKILL.md:39-41 H), but nothing says card.md
holds the user's words, later additions, standing authority or agent ids. Briefs need the user's words verbatim
(H :42-44), continuing a thread needs the id (H :52, :129-130; roles.md:63-64, :94), and the lint needs every launch
(answer.md:8).
Evidence: this run saved the request verbatim by its own habit, but the two later tasks only as paraphrase and no
agent id (0 of 3 continuations); 17 and 19 SendMessage continuations in two sessions; compactions 6, 4, 2; one
owner-noticed goal drift after a compaction.
Options:
- (a) text at H SKILL.md:39-40, after "write the card to `card.md`": "with the user's request and every later
  addition verbatim, and the words that grant standing authority; then append each launch (id, role, model, brief
  path) and each decision with its reason" (about +190 chars).
- (b) script: `temp-dir.mjs` also writes `card.md` with headings Request, Standing words, Launches, Decisions; text
  shrinks to "fill the headings of card.md" (about +60 chars page, +30 lines script; D8 prefers a command to a sentence).
- (c) no change: costs a user round on each drift; no measured Sonnet coordinator.
Recommend (b), (a) if no script. D10 (DECISIONS.md:128: what a fresh agent recovers after a compaction is material for an observable condition, not a note a session is given) rejected a recovered summary as a carrier of behaviour. This proposal differs in kind: the card is the coordinator's own file that the page already tells it to re-read (:39-41), and the added parts are facts (words, ids), not behaviour. D8 is met by (b), a command that writes the headings, and not by (a), a sentence. If D10 is read to cover any note after a compaction, (c) stands.

### 3.2 Returns: the cap is exceeded and its cost is the largest item of coordinator context after its own output
Gap: H SKILL.md:139 "at most 30 lines" and :144-146 "a large result goes into an artifact" (large undefined);
the five-fields schema caps `result` at 4,800 chars but only external runs validate it.
Evidence (this run, Sonnet workers and an Opus critic): 14 hand-backs, 115,941 chars (counter: the whole text of each hand-back turn in the transcript, harness envelope included, records up to 454, so it includes about 673 chars of harness boilerplate per turn; the verifier's 106,505 counts the message frame only; read it as about 107-116 KB depending on counter); `result` over 31 non-blank lines
in 6 of 13 (41, 38, 36, 43, 65, 32) and over 4,800 chars in 2; whole returns over 6,000 chars in 12 of 14.
Context growth across the hand-back arrivals, as the verifier recomputed it (my own 54 k of 177 k was not reproduced and is dropped): 51.9 k of 167.4 k tokens (31 %) anchored at the hand-back turn, 45.4 k of 167.4 k (27 %) anchored at the enqueue. Neither is exact (each delta includes the coordinator's own small text); read it as 27-31 %, about 3 k per return. The skill-loaded Opus session:
returns 39 % of context added, 31 % of token-calls.
Options:
- (a) H :139: "at most 30 lines and 4,800 characters" and :145-146 "a return over either is continued once to move the
  surplus into the artifact" (+~110 chars). Trims 2 of 13 results: small effect.
- (b) whole return at most 6,000 characters, rest in the artifact (+~130 chars): would have cut about 36 KB (about
  20 k tokens, a third of return volume); risk: findings must stay in the summary (:144).
- (d) a carrier D8 accepts: a command. `check-return` over the return's text, run by the coordinator on each hand-back (lines, characters, five fields), or a size column in the efficiency report, so the item that broke the cap is seen and continued once under the existing rule at :145 (about +70 chars naming it; script about 40 lines).
- (c) no change: returns are 27-31 % of growth but the run ended at 260 k.
D8 (DECISIONS.md:101-111: behaviour a session must show is carried by a narrow agent, a plan row or a command, not by a sentence that asks for it; its evidence is a sentence the sessions skipped) bears on (a) and (b): both are sentences, and the cap sentence already exists at :139 and was skipped in 6 of 13 returns here, which is D8's own case. So (a) and (b) are weak by D8; (d) squares with it. Disagreement: the run's efficiency answers (their P2) recommends no change on returns now and the size report as the carrier, on the evidence that one run kept returns at 2.6 k tokens per agent with the same text. I agree with that report's carrier and not with its "no change": here six of thirteen Sonnet returns broke the line cap with the sentence in place, so I rank (d) first and (c) as that report's reading of the evidence. Which holds depends on whether the 2.6 k run is a different worker model or a different brief; the data does not separate them.

### 3.3 Final reader and the second read on the default-team table
Gap: the table (H SKILL.md:65-71) lists no final reader; answer.md:19-22 requires one when the answer is a
publication, an architecture critic ran or no verifier did; a role absent from the approved card needs a new user
decision (H :37-38). This coordinator avoided it only by reading answer.md before the card (decision 2).
Options: (a) a table row "final reader | after the draft, when [the read](../../plugin/skills/orchestrate/references/answer.md#the-read) says"
(+~110 chars); (b) at H :35-36 "name the final reader the answer page requires" (+~55); (c) no change.
Evidence: decision 2; predicted for a weaker model reading answer.md at step 7 only; no failure observed.

### 3.4 Effort on the card where the host cannot apply it
Gap: H claude/SKILL.md:33 and SKILL.md:107-111 ask for a concrete effort; Agent has no effort field; plan.md:37-39
forbids presenting an unknown as confirmed.
Evidence: this card showed `xhigh` for 8 Sonnet launches, applied to none; 50 of 50 launches of the skill-loaded
session carry "effort not given"; the decision log ends with the effective effort as unknown.
Options: (a) claude/SKILL.md:33 add "Agent takes no effort: show the session's effort on the card as its upper
bound and report `unknown` in the launch check" (+~150 chars, adapter page); (b) no change.

### 3.5 The three-times-pilot pause cannot be run on the native figure
Gap: plan.md:118-120 counts "the host's figure for a native one"; that figure is the last call's context, not
spend (ISSUES E96, median 2.8x). This coordinator replaced it with pages on the plan critic's objection.
Options: (a) plan.md:118-120 add "a native agent's figure is its last call's context, not its spend: budget a native
batch in its input units (pages, files)" (+~150 chars; closes E96, entry then moves to CHANGELOG); (b) no change.

### 3.6 Hook nudges: do not change the skill
11 of 78 calls (14 %), 2.42 M of 13.44 M context reads (18 %): each turn end re-read ~220 k after an untracked
deliverable was written into the tree early. Another session: 14 replies, 2.3 % of its calls. The hook and the tree
are repository matters (root AGENTS.md portability rule); candidate for AGENTS.md or the hook, not the page.

### 3.7 Small items
- SendMessage is deferred in Claude Code (decision 17): claude/SKILL.md:47 add "load it with ToolSearch when
  deferred" (+~45 chars). Risk without it: a fresh agent in place of a thread the page requires continued.
- Continuation "once" (results.md:9) vs the scout's second continuation: say "once per failure" (+~15 chars).
- Contract: one clause "skill pages and the files your card names are read by range or whole" at H :18-20
  (+~80 chars) removes decisions 8 and 26's collision; no harm observed, rank last.
- Do not change: update cadence (no complaint in this run; D14 style), the card's own concurrency limit (cap 6 in
  the page is enough; deviation is already H :52-54), language of narration.

## 4. Not in the page's reach
Command not loaded (the skill was not loaded because the command was not at the start of the message): the page is not read; the description is the
only text seen and cannot repair an unloaded skill.

## 5. Evidence and limits
Counts from this run's transcript by script (assistant usage deduplicated by message id; hand-back size and
`result` lines by regex; ctx = input + cache read + cache creation), and from items 9 and 11 in the sessions'
`metrics.json`. Qualitative items come from truncated excerpts. The 27-31 % share uses deltas between the API calls around
each arrival (verifier's recomputation) and so includes the coordinator's small text.
