# Reader B: what the coordinator learned that `rnd` does not say

## How to read this

- `O 11-26 [37]`: OWNER entry 37 of `conversation.txt`, its entries numbered in order from 0 as reader A numbers them,
  dated in 2026. `O* #2`: the second mid-turn owner message of `midturn-owner.txt`. `C 11-26 [80]`: a COORDINATOR
  entry. `S 11-27 [487]`: a context summary. The privacy reader replaced this return's clock times with these entry
  numbers; a time several entries shared became their numbers or their range.
- Records: `sc/` = `plugins/entrust/research/2026-11-26-skill-creator/`, `rr/` = `.../2026-11-28-rnd-research/`,
  `rd/` = `.../2026-11-28-rnd-dense/`. Skill paths are relative to `plugins/entrust/plugin/skills/rnd/`.
- Coverage: I read every OWNER entry, the mid-turn file, all six summaries, and the COORDINATOR entries around each
  owner entry in full. The long execution stretches (11-26 [88]–[143], 11-27 [261]–[366], 11-27 [394]–[501]) I
  read only in excerpts of 250–500 characters per entry. A claim of the form "the entry says X" is evidence level 1;
  "the pattern is Y" is my reading, level 2. Nothing here was made to happen (no level 3).
- All owner material is paraphrased; no person is named.

## 1. Corrections and redirects by the owner (35)

| # | When | What the coordinator did | What the owner wanted | Recurred? |
|---|---|---|---|---|
| 1 | O 11-26 [26]; O* #1 | Framed the work as extending prepare-feedback / a skill from one session (C [25]) | A general skill for creating and developing skills, from best practice and the team's experience, that lets an agent experiment rationally without needless questions or crutches | No (sc/03-run-gaps.md row 1) |
| 2 | O 11-26 [37] | Asked the owner to type confirmations in five sessions (C [36], [39]) | The coordinator does the export itself | Yes, same shape (work pushed to the owner or own capability understated): O 11-28 [625]: the coordinator can push to the branch and should not say otherwise (paraphrased); O 11-28 [644] the owner does not run Claude locally (C [642] had asked the owner to run a check locally) |
| 3 | O 11-26 [40] | Weighed cost instead of delegating | Use subagents; the coordinator coordinates; Sonnet, Opus or Fable as needed | Yes, twice: O* 11-27 #12, a reminder to act as coordinator (paraphrased) (C [520] had written skill edits, the plan file and CHANGELOG itself); O 11-28 [634], the same reminder (paraphrased) (C [641] admits doing the rename itself). The 11-27 audit found a second departure (C 11-27 [549]) |
| 4 | O 11-26 [50] | Offered to skip two exports blocked by a safeguard, leaning to skip (C [47]) | Retry another way; that material is needed for the coordinator's context | No |
| 5 | O 11-26 [66] | Bound the test and approach to `claude -p` | Universal skill; CLI use lives in the adapters | Yes in kind: the owner's PR 118 review (C 11-27 [608], finding 8: a Codex retro routed to a Claude-only tool) and the portability rule then added to AGENT.md |
| 6 | O* 11-26 #2 | Named it `develop-skill`, rejecting the standard name | Use the name the standard uses | Renamed again on the owner's idea (O* 11-26 #9, O 11-27 [383]) |
| 7 | O 11-26 [70] | Made the skill explicit-only to avoid measuring selection | The agent may invoke it | No |
| 8 | O 11-26 [73]/[76] | A Sonnet worker wrote the skill | For the tests, Fable writes it | Yes in kind (model by weight), see 29 |
| 9 | O* 11-26 #3, #4, #5 | Design was a change cycle; how to write a skill was one sentence; no architecture critic | The skill must regulate how a skill and its text are written, as a procedure, not endless caveats; fresh-context critics of architecture, approach and quality on Fable; references; correct analysis and the right questions, declared in the skill | Yes: O 11-28 [716]/[718] (density, structure), O 11-28 [799] (quality and structure of text, not mechanical checks) |
| 10 | O 11-26 [161] | Paper critic rounds did not converge and were closed by an addendum after the result (sc/rounds.md:30, 36-38) | Fix up front how many rounds, when the architecture critic engages, and show intermediate progress in numbers | Yes: rounds 9–12 of rd/ ran without a round budget (rd/README.md:105-108); O 11-28 [918]: the owner will at times set a number of rounds (paraphrased) |
| 11 | O 11-26 [170] | Fable narrowed reflection to a fact audit (C [169]) | The motive is insight or a breakthrough; several agents in several directions | No |
| 12 | O* 11-26 #7 | Ran the reflection pilot and stopped there (C [187]–[188] admits it) | Every idea of the owner is taken to an end: apply or not, side actions, reflection, adjust the approach | Yes: O 11-27 [528] asked again whether the critic and verifier roles were improved (paraphrased) (asked O 11-26 [197], reminded O* 11-27 #10); O 11-28 [747] records not kept |
| 13 | O 11-26 [193] | Brought six questions (spend scope, private material, PR watch, budget, models, staged plan) | The coordinator decides by reason and pragmatism; no budget limit | Yes, five more: O 11-27 [385] left it to the coordinator; O 11-28 [647] asked it to decide the answers itself; O* 11-28 #19 asked it to launch the critics itself; O 11-28 [889] asked for critique first, then correct recommendations; O 11-28 [918] named too many decisions put on the owner (all paraphrased) |
| 14 | O 11-27 [371] | Did not propose reflection after v2 | Run reflection; whether there was a hyperfixation and whether reflection would catch it | Yes, three more: O 11-27 [530] (coordinator had skipped the pre-delivery audit "for economy" (translated), C [525]); O 11-28 [705]/[707], finding it strange that the coordinator had neither run nor proposed it (paraphrased); O 11-28 [799], finding the removal of reflection strange (paraphrased) |
| 15 | O 11-27 [374] | Wrote status lines and command descriptions in English | Russian in chat | Yes, minor: English lines at C 11-27 [488], [489], [494] and C 11-28 [903], [909]–[910] |
| 16 | O 11-27 [456] | Batched turns so 17 sessions waited on the slowest (S 11-27 [487] errors) | Keep agents working | No |
| 17 | O 11-27 [504]; [517] | Spent the window fast (main measure: 72 runs, ~51 USD external, C 11-27 [525]) | Spend rationally: no 20 agents to catch one difference; a run without the skill is already a baseline; large fan-outs by agreement; less Fable, only for the critical | Yes: O 11-28 [679]/[683] asked why 20 sessions (paraphrased) (C [677]–[678] had proposed ~20 from the skill's own checks.md). Then relaxed: O 11-28 [772] no fixation on prices |
| 18 | O 11-27 [512] | Bumped to 0.48.0 without checking main, where 0.48.0 existed (C [513]) | 0.49 | No |
| 19 | O 11-27 [585] | Advised a fresh session (C [581]/[583]) | Use compact here (a new cloud session loses the container) | Yes: C 11-28 [709] again proposed a fresh session, self-corrected C [712]; the owner had said O 11-26 [193] they will not change chats |
| 20 | O* 11-27 #15 | Plan checked against the owner's words only from memory (C [589]–[590]) | Curse of knowledge: the skill itself declares whether it offers or auto-starts a reconciling subagent | Yes: O 11-28 [796] asked whether reflection, questions, curse of knowledge were in place; C [798]: mostly not |
| 21 | O 11-28 [621]/[623]; O* #16 | Proposed two AGENT(S) files and a CLAUDE.md from stale knowledge (C [622]) | One standard AGENTS.md; the old name was an error; CLAUDE.md not needed | The owner was right; the critic confirmed it from documentation (C [642]) |
| 22 | O 11-28 [630] | Took the owner's remark as an order and started the rename (C [624]-[628]) | Nothing done yet; plan, feedback and direction were still under discussion | Yes in kind: the delivery audit found a question put to the owner and then decided by an edit before the reply (C 11-28 [784] item 4) |
| 23 | O 11-28 [632] | Proposed a separate research file | Not needed now that there is a dedicated skill | No |
| 24 | O 11-28 [637]/[640] | Agreed and acted without thinking (C [641] lists three places it yielded without its argument) | Constructive recommendations with arguments; the coordinator rethinks on the owner's words; agree the plan with Fable | Partly: C 11-28 [745] stretched a go-ahead (paraphrased) to its own open recommendations |
| 25 | O 11-28 [649] | Planned to wait for Codex to make the fixes (C [648]) | The coordinator fixes it itself | No |
| 26 | O 11-28 [679]/[681]/[683] | Proposed a ~20-session selection check and a separate PR for the rebalance (C [677]–[678]) | Pragmatic sample; selection is not critical across models, fix what is cheap; rebalance in this PR | No |
| 27 | O 11-28 [716], [718] | Skill text written as prose with caveats; writing.md prescribed wrapped prose (C [719]) | Density: every word weighs, no caveats, trust the model; structure: lists, tables, one condition per bullet | Yes: AR1 found research.md hedged prose (rd/README.md:56) |
| 28 | O 11-28 [733] | Plan of the dense rewrite all on Sonnet (C [732]) | The weightier the decision, the smarter the model; use Opus and Fable | Yes: delivery audit: case choice and blind marks on a lighter model (rd/rounds.md:94); O 11-28 [799], finding it strange that Fable had not been given the architecture critique (paraphrased) |
| 29 | O 11-28 [747], [758] | Kept judges' returns and trials only in scratch (audit C 11-28 [715] item 4) | Record the research without the owner having to remind; add it to AGENTS.md | Once before, via the audit; fixed by AGENTS.md:31-33 |
| 30 | O 11-28 [769] | Called an arm "host without the skill" (translated) | Whether that was so, since the plugin is installed in the account | Yes, a third time: v1 Part R trees held the skill (C 11-26 [147]); v3 controls read the old skill-creator page (C 11-27 [510]–[511]); here (C 11-28 [771]) |
| 31 | O 11-28 [799] | Retired 1,036 lines under one standing word, the owner's reflection requirement among them (C [784] item 1) | Return reflection; it is about quality and structure of text; do it all at once; give the architecture critique to Fable | Led to rd/requirements.md and round 9 |
| 32 | O 11-28 [833] | Asked about "deferred lines" and "paraphrase" (translated) in its own terms | Did not understand | Yes: O 11-27 [383] (question 4 not understood), O 11-28 [853] (did not remember what the Fan-outs line was) |
| 33 | O 11-28 [840] | Reported trials as "does not hold by the rule" (translated) | One worse result does not make the skill worse; the main difficulty is quality text | Misread as "tests" (translated) (C [841]) |
| 34 | O 11-28 [846] | Recommended returning only the scorecard of the old reflection (C [842]–[844]) | Discuss with Fable; almost everything should return | Critic returned 17 of 20 (C [851]–[852]) |
| 35 | O 11-28 [918] | Froze text for release; put decisions to the owner | Freezing is not a principle, quality is; round budgets when given; keep joint insights; fewer decisions on the owner; the skill should let the chat's direction be corrected; more deterministic text work; ADRs | Open |

## 2. Decisions put to the owner (53)

Tally: the coordinator's recommendation or plan taken 30; a critic's recommendation taken 7 (in one of them the critic
overturned the coordinator); handed back to the coordinator 4 (one covering six questions); the owner chose their own
option or overrode the coordinator 8 (in one the critic then sided with the owner); owner-only questions with no
recommendation 1; reframed or unanswered 3. From O 11-28 [846] to [901] every decision was a critic's
recommendation taken; from O 11-27 [566] to [601] eight consecutive approvals of the coordinator's recommendation in
40 minutes. Both bear out O 11-28 [918].

| # | Put | Proposal (recommender) | Owner's choice | Whose |
|---|---|---|---|---|
| 1 | C 11-26 [28]–[30] | All steps incl. transcripts, or records only (coordinator's plan: all) | All steps (O [31]) | coordinator |
| 2 | C 11-26 [39] | Owner confirms in five sessions (rec) / summaries / full logs | Subagents, be coordinator (O [40]) | own, against rec |
| 3 | C 11-26 [47] | Skip or re-export two blocked sessions (lean skip) | Re-export (O [50]) | own |
| 4 | C 11-26 [56] | Q1 home: entrust (Fable and coordinator) | Entrust (O [59]) | coordinator + Fable |
| 5 | C 11-26 [56] | Q2 full test (Fable and coordinator) | Full, main spend on Sonnet (O [59]) | coordinator + Fable, amended |
| 6 | C 11-26 [65] | Q3 invocation approves the cycle (b) | Reframed: the agent may invoke (O [70]); designer later chose (a) | reframed |
| 7 | C 11-26 [65] | Go on the repository changes | Start the work (O [73]) | coordinator |
| 8 | C 11-26 [162]/[164] | Session digests into the record | Go (O [172]) | coordinator |
| 9 | C 11-26 [162]/[164] | Name; meaning of 10%/30%; five defaults | Left to the coordinator with Fable; an example only (O [167]) | handed back |
| 10 | C 11-26 [169]–[171] | Reflection pilot: audit plus four lenses | No objection, Go (O [170], [172]) | coordinator |
| 11 | C 11-26 [189]–[192] | Spend scope, private material, PR watch, budget, lens models, the critic's staged plan | Left to the coordinator; no PR watch; no budget limit (O [193]) | handed back (6) |
| 12 | C 11-27 [370] | Merge, iterate or close PR 118 | Answered with questions (O [371], [377]) | unanswered |
| 13 | C 11-27 [378]–[379] | Four goal questions (user, built-in skill, breadth, cost) | Answered 1–3; 4 not understood (O [383]) | owner-only |
| 14 | C 11-27 [384] | 27 retired lines; v3 composition (coordinator's) | Left to the coordinator; all (O [385]) | handed back + coordinator |
| 15 | C 11-27 [520] | Force-push to drop trailers | Allowed (O* #13) | coordinator |
| 16 | C 11-27 [529]–[533] | Experiments A, B and plan items 0–4 | Part of the plan; Go (O [530], [534]) | coordinator |
| 17 | C 11-27 [536]–[537] | Confirm roles on Sonnet, spend table by agent | Go (O [538]) | coordinator |
| 18 | C 11-27 [564]–[565] | Add the questions part | Yes (O [566]) | coordinator |
| 19 | C 11-27 [572]–[573] | Simplify (rec) / fix / leave | Yes (O [574]) | coordinator |
| 20 | C 11-27 [577] | Apply A–D without a fourth critic | Go (O [578]) | coordinator |
| 21 | C 11-27 [589]–[590] | Fresh agent checks the plan now | Go (O [591]) | coordinator |
| 22 | C 11-27 [592] | Reader of the user's words, language rule | Yes (O [593]) | coordinator |
| 23 | C 11-27 [596] | Second read | Go (O [597]) | coordinator |
| 24 | C 11-27 [599]–[600] | Fix 1–2, record the rest, no new read | Go (O [601]) | coordinator |
| 25 | C 11-27 [608] | All PR 118 review fixes, portability rule | All yes (O [609]) | coordinator |
| 26 | C 11-28 [622]–[626] | Separate PR or PR comment; CLAUDE.md | Push to the branch; no CLAUDE.md; then nothing yet (O [625], O* #16, O [630]) | own |
| 27 | C 11-28 [635]–[636] | Three Sonnet prior-art readers | Consult Fable first; agree the plan with Fable (O [637], [640]) | own |
| 28 | C 11-28 [646] | Decisions a–e (coordinator's recs after a critic) | Left to the coordinator; doubt on (a) (O [647]) | handed back |
| 29 | C 11-28 [651]/[652]/[654] | Launch the prior-art reader now | Yes (O* #18) | coordinator |
| 30 | C 11-28 [660] | Quality critic, load check, first selection batch | The word given; the coordinator launches critics itself (O* #19) | coordinator |
| 31 | C 11-28 [661]–[662] | Accept seven value changes of Codex's commit | Same general word (O* #19) | coordinator |
| 32 | C 11-28 [677]–[678] | ~20-session selection check; rebalance next PR | The reason for 20; rebalance in this PR (O [679]/[681]) | own (2 items) |
| 33 | C 11-28 [680] | Description options A/B/C (lean A, "not a recommendation" (translated)) | Small v3-style fix, no sessions (O [683]) | own |
| 34 | C 11-28 [689] | Two trial sessions | Go (O [690]) | coordinator |
| 35 | C 11-28 [698] | Drop the small route's close-out (critic's rec 3); one trial | By the coordinator's recommendation (O [700]) | critic + coordinator |
| 36 | C 11-28 [715] | Recommendations after audit and direction critic | Split: minimum for PR 120, merge, then the rest (O [720]) | own variant |
| 37 | C 11-28 [722] | Minimum, version, verifier | No CI wait; do it (O* #20, #21) | coordinator |
| 38 | C 11-28 [732] | Dense plan, steps 0–2 | Go, with models by weight (O [733]) | coordinator, amended |
| 39 | C 11-28 [743] | Direction critic's plan and coordinator's open recs | By the coordinator's recommendations (O [744]) | critic + coordinator |
| 40 | C 11-28 [748] | Archivist and privacy reader | Go (O [755]) | coordinator |
| 41 | C 11-28 [763]–[764] | A/B/C after the cost miss (rec B) | B (O [772]) | coordinator |
| 42 | C 11-28 [784] | Audit fixes, a D2 session | Go (O [785]) | coordinator |
| 43 | C 11-28 [795] | Watch PR 121? | Not answered | unanswered |
| 44 | C 11-28 [820]–[832] | Keep 12 chat-only requirement lines as paraphrase (rec yes) | Did not understand; then yes (O [833], O* #22) | coordinator |
| 45 | C 11-28 [842]–[844] | Return only the scorecard of old reflection | Discuss with Fable; almost all (O [846]); critic returned 17 of 20 | own; critic agreed with owner |
| 46 | C 11-28 [842]–[858] | Keep the Fan-outs tail line (critic's, rec keep) | Did not remember; keep (O [853], [856]) | coordinator (critic's text) |
| 47 | C 11-28 [859]–[860] | Five value changes of the critic's plan | Yes (O [862]) | critic |
| 48 | C 11-28 [866] | Fresh reader on Fable, CHANGELOG fix | Go (O [867]) | coordinator |
| 49 | C 11-28 [877]–[880] | Two round-10 questions: coordinator's leaning got a go, then the critic disagreed and the coordinator asked again | OK (O [881]) | critic, over coordinator |
| 50 | C 11-28 [884]–[888] | Three critic recs, plus `effect`, plus a "position" (translated) with no critic | Asked for the recommendation; critique first, then recommendations (O [887], [889]) | critic |
| 51 | C 11-28 [892] | Third critic's three recs | Go (O [893]) | critic |
| 52 | C 11-28 [900] | Direction critic's round-13 plan | Go (O [901]) | critic |
| 53 | C 11-28 [919] | Two streams: close PR 121, put experience on paper | Yes (O [920]) | coordinator |

## 3. Stalls and loops (11)

| # | When, how long | What stalled | What moved it |
|---|---|---|---|
| 1 | 11-26 [42]–[58], ~35 min | Two exports stopped by a Sonnet safeguard; the coordinator handed the choice to the owner | O [50]: retry another way; Opus with a rephrased brief (C [51]) |
| 2 | 11-26 [23]–[89], ~2.8 h | Design anchored: four Fable iterations each patched the last (sc/03-run-gaps.md:41) | The owner's mid-turn critique (O* #3, #5); three fresh Fable critics, then a fresh designer from a requirements sheet (C [88]–[89]) |
| 3 | 11-26 ~[97]–[143] | Part S paper rounds found a new class each read | Closed by an addendum after seeing the result, itself a deviation (sc/rounds.md:30, 36-38) |
| 4 | Rate limits: seven stops, two on 11-26, four on 11-27, one on 11-28; on 11-27 one with no resume scheduled and five sessions lost (sc/rounds.md:105), and one whose resume was set by estimate and fired before the reset (C 11-27 [366]) | Account limit; the owner had left resuming to the coordinator (paraphrased) (O 11-26 [193]) | Worker restarts after reset; 6 h 38 min idle in the v2 window alone (C 11-27 [366]) |
| 5 | 11-26 ~[230] to 11-27 [366], ~9 h with limits | Hyperfixation: 77 of 102 agents and ~6.2M tokens on the judge-brief line; no iteration on either landing cause after C 11-27 [300] (sc/rounds.md:144; C 11-27 [382]) | The owner's question (O 11-27 [371]) → reflection with audit, evidence and from-zero lenses |
| 6 | 11-27 [454]–[456], 24 min | Batched turns: 17 sessions waited on the slowest | O [456]: nobody was working (paraphrased); one background task per session |
| 7 | 11-27 [566]–[602], ~40 min | Each critic round found new ambiguity in the last fixes (7, 5, 4 objections; then 5, 4) | Coordinator proposed stopping without a further read; the owner approved twice (C [577], [599]–[600]) |
| 8 | 11-28 [621]–[643], ~15 min | Agreement loop: positions dropped and flipped without argument | O [637]/[640]; a Fable critic consulted before answering (C [642]) |
| 9 | 11-28 [665]–[712], ~2.2 h | Rebalance and a written-out Change finish; both trials failed; ~1.2M agent tokens on a belief the record already refuted (C [715] item 5) | The owner proposed reflection with a critic of direction (O [705]); verdict "change direction" (C [714]; rr/README.md:105-109) |
| 10 | 11-28 [851]–[899], ~2.4 h | Rewording against fresh readers: 20 → 26 → 19 lines, 14 of 19 on the last pass's lines (rd/README.md:105-108). At round 10 the sign was visible (16 of 26 on prior lines, C [883]) and three more passes followed (C [913] admits it) | Critic of direction, called under the new AGENTS.md rule (C [898]–[900]): stop rewording, test in sessions |
| 11 | Trials: AR1 five turns, C-R turns 3–5 | Sessions asked repeatedly for a word on default agents; the scripted operator only said "decide yourself" (rd/README.md:131-134; C 11-28 [802]–[803], [908]) | Harness turn cap; the Fan-outs collision (E183) remains |

## 4. Practices that worked and failed

### Worked (13)

| Practice | What shows it |
|---|---|
| Fresh critics on the top tier with one question, reading paths only | F1's critics changed the approach; F2's architecture critic kept it (sc/rounds.md:15-16); the critic located Change's failure at the plan, not the finish (C 11-28 [697]) |
| Rule written before results, blind letters, a confirmer for each mark | The confirmer found p1's lost fact the gate passed (C 11-26 [219]–[220]); changed D1/N1 marks (rd/README.md:43-44) |
| Planted false claims in claim checks | 6 of 6 caught; a checker that missed its plant would not count (sc/rounds.md:16) |
| A command in the body over a sentence | `--against` ran in 18 of 19 Change sessions; close-out written in 1 of 19 (C 11-28 [665]–[667]) |
| Coordinator's own answers sealed before the audit, opened last | State statements caught drift 7/48, 5/34, 1/15 (C 11-28 [851]–[852]) |
| Audit counting agents by what each served | Found 77 of 102 agents on one line (sc/rounds.md:144) |
| Critic of direction reading the whole record | Broke loops 9 and 10; the owner's praise (O 11-28 [912]); rd/README.md:106-109 |
| A fresh agent checking the plan against all the owner's messages | Found three omissions the coordinator's memory missed (C 11-27 [592]) |
| A narrow reader of the gate's dispositions with a default rule | Caught 23 of 40 word-matched `moved` answers the gate passed (C 11-28 [780]) |
| One session per side, the first read before the rest | Adopted after O 11-27 [517]; caught failures for ~1 USD (C 11-28 [695]–[696], [712]) |
| Spend measured by script from transcripts | Half the spend was the coordinator's own re-read context (C 11-27 [525]) |
| The owner's open questions as reflection prompts | "Past experience" and "present state" became reflection.md:23-24 (O 11-27 [554], [556]) |
| A requirements file of the owner's words | AR1 failed for lack of it (rd/README.md:57-59); 53 rows now (rd/requirements.md) |

### Failed (14)

| Practice | What shows it |
|---|---|
| Answering a critic's paper finding with a new line | Body 9,221 → 19,825 over 47 commits (rr/returns/11-direction-critic.md:96, 107); "stop answering each finding with more text" (rr/README.md:105-107) |
| Rewording until fresh readers find nothing | 20 → 26 → 19, regressions on the last pass (rd/README.md:105-108) |
| A sentence to make sessions start judges | C2 offered them as a question and started none; the sentence was removed (rr/README.md:91-95; C 11-28 [712]) |
| Rebalancing the body so Change sessions see the finish | Both trials skipped the judges (C 11-28 [695]–[696], [712]) |
| Synthetic main measure as the release gate | No margin on Create (68.9 vs 68.0) at 2.2–11.6x cost (sc/README.md:35-37) |
| Briefs that hinted the answer | 2a rerun contaminated (sc/rounds.md:87); minimal probe briefed with the critic's list (C 11-28 [775]–[777]) |
| Test material that cannot discriminate | 8 of 10 answers caught in every run of I4/I5 (sc/README.md:30) |
| Moving the quality critic to Sonnet | 7 of 21 holding objections against a rule of 16 (sc/13-next.md:43-45) |
| A fork of the coordinator as reflection | Launched after the audit was in context; copied it (C 11-26 [189]) |
| Retiring lines under one standing word | 1,036 lines incl. the owner's reflection requirement; the test covered only Change (rd/rounds.md:88; O 11-28 [799]) |
| Advising a fresh cloud session | Loses container, harness and transcripts (C 11-27 [586]) |
| Resume scheduled by estimate | Fired before the reset (C 11-27 [366]) |
| Rules in a file no host loads | `AGENT.md` loaded by no host for ~7 weeks; attribution trailers added against it (C 11-28 [624]/[626], [641]) |
| Claiming a control "without the skill" (translated) | The plugin was installed; arm renamed (C 11-28 [771]; rd/rounds.md:22-28) |

## 5. Practice against the skill's text

### The coordinator did it; the skill does not instruct it (15)

| What | Evidence | Skill |
|---|---|---|
| Calls a critic of direction mid-run when rounds do not converge | C 11-28 [898]–[899], [913] | offered only at step 8 when both evidence and from-zero hold, reflection.md:76-77 |
| An architecture critic before text and on each item for the owner, own view sealed first | C 11-26 [86]; C 11-28 [877]/[879]; rd/returns/architecture-critic-round11-brief.md | not in the skill: the Agents table, SKILL.md:54-61, has no architecture or quality critic |
| A quality critic on the top tier reading the whole text | C 11-27 [568]; sc/13-next.md:43-45 | not in the skill |
| Planted false items to calibrate checkers | sc/rounds.md:16 | not in the skill (retired, rd/rounds.md:16) |
| A requirements sheet from the owner's words before design and before any audit | sc/01-requirements.md; rd/requirements.md | not in the skill; SKILL.md:83 saves messages only |
| Close-out of each experiment and each owner idea | C 11-26 [187]–[188]; sc/06-reflection-pilot.md | not in the skill |
| A critic of the rule reading trial statements once before runs | rd/r13/rule-critic.md; C 11-28 [904] | not in the skill; research.md:76-88 pre-registers without one |
| A stop rule for reader-driven rewording (one pass, only lines a session blocked on) | C 11-28 [900] | not in the skill |
| Exposure checked in each arm's transcript before naming a control | C 11-28 [771] | research.md:74 keeps the categories apart but no step checks them |
| Spend analysis by script | C 11-27 [525] | not in the skill |
| After compaction, open the plan file first and recheck figures at source; context checkpoints; compaction prompt carrying paths | C 11-27 [586]; sc/13-next.md:177 | not in the skill |
| Resume after a rate limit at the reset time | C 11-27 [366] | not in the skill (host-specific) |
| Plan checked against the owner's messages before the word | C 11-27 [592] | not in the skill; the auditor checks delivery, reflection.md:39 |
| Questions to the owner rewritten in plain terms on request | C 11-28 [834]–[835] | not in the skill |
| Treats its own coordination as an rnd run (sealed answers, auditor, records) | C 11-26 [195]; C 11-28 [708] | not in the skill |

### The skill instructs it; the coordinator did not do it (12)

| Instruction | Evidence of the miss |
|---|---|
| SKILL.md:83-84 save the user's messages as each comes | Messages 9–12 not saved (C 11-26 [215]–[216]); 7 queued messages lost (C 11-27 [382] item 4); file for the auditor stopped at 75 (C 11-28 [842]–[844]) |
| SKILL.md:95-96 and AGENTS.md:60 wait for the word | 13 of 25 agents named after launch, the owner's one-word instruction to edit (paraphrased) read as a word for named agents (C 11-28 [715] item 1); launches beyond the word (rd/rounds.md:93) |
| SKILL.md:63 the session's judgement overrides no mark | 22 `moved` relabelled `retired` by the coordinator (rd/rounds.md:89; C 11-28 [784] item 1) |
| reflection.md:11 answers after the last change, before the auditor | Sealed 43 and 69 minutes early (C 11-28 [842]–[844] item 5; C [864] item 3) |
| SKILL.md:47, 88 every default agent named as a part of the plan | The coordinator's "full plan" (translated) had no reflection row (C 11-28 [708]) |
| SKILL.md:84-85 privacy reader before anything enters the repository | 07-requirements pushed unread (sc/rounds.md:104); PR 121 description commit with no privacy reader (C 11-28 [866]) |
| writing.md:9-10 a finding adds a line only with a run or the user's words | Writer added nine lines by judgement (C 11-28 [864] item 5); the ratchet above |
| research.md:122-125 a confirmer checks each mark | Rounds 1 and 2 of rd/ had none (rd/README.md:36-37) |
| research.md:49-50 case selection rules fixed and followed | E170 passed over; recorded as "first fitting entry" (translated) (C 11-28 [784] item 3) |
| reflection.md:94-101, 118 scorecard and sources rows into the record | The three runs hold no scorecard.md or sources.md (only rd/ar1/answers.md exists of that set) |
| SKILL.md:49-52 the weightier decision, the stronger model | Case choice and blind marks on Sonnet (rd/rounds.md:94); O 11-28 [733] |
| SKILL.md:81-82 read the repository's instructions first | Attribution trailers added against the repository's rule, read too late (C 11-28 [624]/[626]) |

## 6. The owner's requirements on how the work is done, not stated or stated differently (22)

| # | Requirement | Owner's words | Skill / AGENTS.md |
|---|---|---|---|
| 1 | Fewer decisions on the owner: a reversible step a critic agrees with proceeds unless the owner objects; the owner waits only on their values and irreversible steps | O 11-26 [193]; O* 11-28 #19; O 11-28 [889], [918] | Differently: AGENTS.md:70-72 still routes every item to the owner; SKILL.md:39 a value changes only on their words; sc/13-next.md:173-174 says the opposite of their wish |
| 2 | Recommendations already discussed with a critic, not questions or preliminary leanings | O 11-28 [889] | AGENTS.md:70-72 states it; the skill does not |
| 3 | A round budget the owner may set, instead of freezing text to release | O 11-26 [161]; O 11-28 [918] | Not stated; research.md:85 has a stopping rule only for confirmatory comparisons |
| 4 | Plan rounds, critic timing and intermediate progress in numbers (goals met, time, tokens) up front | O 11-26 [161], [167] | SKILL.md:93 asks a rough estimate only |
| 5 | Critic of direction more often, to leave a fixation; the skill lets the chat's direction be corrected | O 11-28 [912], [918] | Differently: reflection.md:76-77 |
| 6 | Reflection proposed unasked and run in the session, with questions on past experience and present state | O 11-27 [371], [530], [554], [556]; O 11-28 [707] | Partly: questions at reflection.md:9-24; the auditor's conditions at SKILL.md:59; "unasked" not stated |
| 7 | Every idea of the owner taken to an end | O* 11-26 #7 | Not stated |
| 8 | The session coordinates: executors write text, the session starts its own critics on the word | O 11-26 [40]; O* 11-27 #12; O* 11-28 #19 | Not stated; SKILL.md:97-99 has the session write; rd/requirements.md:53 row 25 not carried |
| 9 | Argue, then recommend; never follow blindly; rethink on the owner's words | O 11-28 [637], [640] | Not stated |
| 10 | Say "can't" only when it is technically impossible | O 11-28 [625] | Not stated |
| 11 | Three model tiers by weight: Fable for architecture, quality and direction, Opus for writing and weighty choices, Sonnet for mechanical work; Fable sparingly | O 11-26 [73]/[76]; O 11-27 [517]; O 11-28 [733] | Differently: SKILL.md:49-52 has two tiers and does not name the writer or the case chooser |
| 12 | Rational spend, a rough sense of effort and time, no fixation on price or tokens; sample size by pragmatism | O 11-27 [517]; O 11-28 [683], [772] | Stated: SKILL.md:93 |
| 13 | Quality and structure decide, not a size check; text may be added if then made dense; the skill is not filled to its limits | O 11-28 [705], [799] | Partly: writing.md:16-27; "not filled to limits" only in rd/requirements.md:39-41 |
| 14 | Text work made more deterministic (a lint for the writing rules) | O 11-28 [918] | Not stated |
| 15 | Decisions kept as ADRs | O 11-28 [918] | Not stated in AGENTS.md |
| 16 | Long autonomous runs; the coordinator stops at the limit and resumes itself, staying in this chat | O 11-26 [193]; O 11-27 [585] | Not stated (host practice) |
| 17 | Russian in chat, including status lines | O 11-27 [374] | Stated: SKILL.md:78 |
| 18 | Questions the owner can parse, no internal terms | O 11-27 [383]; O 11-28 [833], [853] | Not stated |
| 19 | One worse run is a signal, not a verdict to drop an idea | O 11-28 [840] | Partly: research.md:143 |
| 20 | Self-set landing rules do not block a release the owner wants; the owner is the only user | O 11-27 [383], O* #11; O 11-28 [918] | Differently: the records' frozen landing rules (sc/README.md:10-16) |
| 21 | The coordinator's way of working maps onto the skill (self-recursion) | O 11-26 [165], [193] | Not stated |
| 22 | Do everything at once when the owner says so, not in gated stages | O 11-28 [799] | Differently: SKILL.md:95 plan, then wait |

## The ten most worth putting on paper

1. **A trigger for the critic of direction**: start it when two rounds in a row put more than half their findings on
   the previous pass's lines, when a plan repeats the same kind of step three times, or when the user asks; not only
   at step 8 on a rewrite with sessions. Where: rnd (reflection.md:76-77, the Agents table). Why: it broke stalls 9
   and 10; the coordinator saw the signal at round 10 and went on for three more passes.
2. **Decision routing**: a reversible, critic-backed recommendation proceeds unless the owner objects; only their values,
   irreversible steps and spend beyond the plan wait; reconcile SKILL.md:39-41 and sc/13-next.md:173-174 with it.
   Where: AGENTS.md design principles plus an ADR. Why: 53 decisions, 37 settled by the coordinator's or a critic's
   recommendation, and the owner's explicit complaint.
3. **Settle the Fan-outs collision (E183)**: agents the approved plan names as default parts, critics among them,
   start on the plan's word, and "decide yourself" is a word. Where: AGENTS.md:60 plus rnd SKILL.md:47, as an ADR.
   Why: C2, K2, C-R and AR1 all turned judges into questions or loops.
4. **The owner's requirements file is the ground truth**: every audit, rewrite and standing word reads it, and no
   standing word retires a requirement it lists. Where: rnd (step 2 and the auditor's inputs). Why: AR1 failed for
   lack of it, and 1,036 lines went out with reflection among them.
5. **Round budget and a stop rule for rewording**: the plan states the rounds and when the architecture critic runs;
   reader-driven rewording stops when regressions on the last pass exceed half, and sessions then test the text; the
   owner may give a number of rounds (paraphrased) in place of a freeze. Where: rnd (step 2, writing.md). Why: stalls 3, 7 and 10.
6. **Reflection as a default row of every plan the session shows**, proposed unasked, with answers sealed after the last
   change, and each owner idea closed out (applied or not, side actions, next measure). Where: rnd (steps 2 and 8,
   reflection.md:11). Why: the owner had to prompt reflection five times; answers sealed early twice.
7. **The coordinator's conduct**: a correction is not an order; name your argument before changing position; check
   before calling something an error; "can't" only when technically impossible; ask in plain words. Where: rnd ("Take
   the steps") for the argument rule, and the coordinator's practice for the rest. Why: corrections 2, 21–24 and 32.
8. **Behaviour is carried by plan rows, commands and narrow agents, not sentences; a critic's paper finding is a
   hypothesis until a run shows the failure**. Where: an ADR, linked from writing.md:7-14. Why: 18/19 ran the command
   against 1/19 close-outs; a narrow reader caught 23 fake answers; the body doubled on paper findings.
9. **Model by weight in three tiers, with the writer, the case chooser and decisive marks named as weighty**. Where:
   rnd SKILL.md:49-52. Why: corrections 8 and 28, experiment A (7 of 21), the delivery audit.
10. **Long cloud-session practice**: after compaction open the plan file and recheck figures at source; checkpoint
   context fill; stay in the session, since a new one loses the container; resume at the actual reset time; one
   background task per session; commit each round's record. Where: the coordinator's practice and the Claude adapter
   (host-specific under AGENTS.md's portability rule). Why: stalls 4 and 6, corrections 16 and 19.
