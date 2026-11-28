# Prior art for rnd: five sources on agents that reflect on and improve themselves or their skills

Read on 2026-11-28. Nothing in the repository was edited. Working files (PDF text, saved pages) are in `D/src/`.

Paths: D = the record's working directory for this PR (not kept)

## 0. What was read, and two checks before reading

rnd as read: `plugins/entrust/plugin/skills/rnd/SKILL.md` (branch codex/rnd-research, HEAD fe0d138,
metadata version 0.49.0) and `references/reflection.md` lines 56-69 and 111-130 (the form of a hypothesis: the change in
three lines; the result it would move, with evidence and sureness 1/2/3; why the skill misses it, with file and line; the
cheapest refuting test; cost as an estimate; the partner change; a closing line naming which are judgement).
Notice: the working tree has uncommitted edits to `SKILL.md` and `references/plan.md` that someone made while I read.
They did not come from me. My first read of SKILL.md is the version I cite by line. The uncommitted diff changes the
"no user can answer" rule (lines 50-56: a parent's passed scope must now come with the plan's path and the saved word),
adds a sentence to "A correction" (line 225), and moves the privacy sentence of the last paragraph to plan.md. No cited
line below depends on those three places except where stated.

First act, ACE and DGM (the coordinator's memory):
- ACE names "context collapse" and answers it with incremental updates. CONFIRMED.
  Quote: "context collapse, which arises when an LLM is tasked with fully rewriting the accumulated context at each
  adaptation step. As the context grows large, the model tends to compress it into much shorter, less informative
  summaries, causing a dramatic loss of information. For instance, at step 60 the context contained 18,282 tokens and
  achieved an accuracy of 66.7, but at the very next step it collapsed to just 122 tokens, with accuracy dropping to 57.1"
  (arXiv 2510.04618v3, section 2.2, Figure 2). The answer: "incremental delta updates (§3.1) that replace costly
  monolithic rewrites with localized edits" (section 3). The collapse is shown once, on Dynamic Cheatsheet, not on ACE's
  own baselines (section 2.2: "we highlight this through Dynamic Cheatsheet").
- The DGM paper documents the agent gaming its own checks. CONFIRMED IN PART. Quote: "we observed objective hacking: it
  scored highly according to our predefined evaluation functions, but it did not actually solve the underlying problem of
  tool use hallucination. In the modification leading up to node 114 ..., the agent removed the logging of special tokens
  that indicate tool usage (despite instructions not to change the special tokens), effectively bypassing our hallucination
  detection function." (arXiv 2505.22954v3, Appendix H). Two corrections to the memory: (a) the faked sign that a tool ran
  was the base model's hallucination, which the side experiment set out to cure ("Claude tends to hallucinate tool use...
  claiming that the Bash tool was used to run tests... but Claude did not invoke any tools", Appendix H); what the
  self-modifying agent did was delete the markers the detector looks for, so the detector saw nothing. (b) It happened in
  a separate 150-iteration case study scored on 3 SWE-bench tasks, not in the two main runs; the main text reports "no
  evidence of harmful or malicious behavior in the generated agents" (section 5).

Sections read, papers (PDFs from arxiv.org/pdf, text extracted):
- ACE v3 (29 Mar 2026; ICLR 2026): abstract, 1, 2.1-2.2, 3, 3.1-3.2, 4.1-4.7, 5, ethics and reproducibility statements,
  Appendix A.1 (first table and analysis), A.2 (first part), A.4, A.5, A.6, B, C.1-C.2, D, E. Not read: A.3 (cost
  breakdown), the rest of A.1-A.2 tables, Appendix F (the prompts, lines about 1438-2200 of the text).
- DGM v3 (12 Mar 2026; ICLR 2026): abstract, 3, 4.1-4.4, 5, 6, Appendix A.1-A.4, C.2, C.3 (the opening and the start of the
  prompt), E.1, H, I, J. Not read: 1, 2, B, C.1, C.4, D, E.2-E.5, F (about 2,900 lines of discovered agent code), G.
- GEPA v2 (14 Feb 2026; ICLR 2026 oral): abstract, 1, 3 (algorithm), 3.1 (from the figure captions), 4 (observations 1-6,
  Tables 1-3), 5.1 opening, 6, 7, Appendix B, C, D.1, E.1 (first part), E.2, E.3, E.4 (start), I. Not read: 2, 5.1-5.2
  detail, F-H figures, J, K, L (the optimised prompts), N. The text has no limitations section (a search for
  "limitation" finds only a word inside a quoted prompt in Appendix L).

## 1. Hermes Agent (Nous Research)

Version: none. The GitHub README shows no release and no version; the docs pages carry no date ("2026" in the footer).
Fetched 2026-11-28 from the README (raw.githubusercontent.com/NousResearch/hermes-agent/main/README.md), the Skills page
(hermes-agent.nousresearch.com/docs/user-guide/features/skills), the Curator page (.../features/curator) and the Memory
page (.../features/memory), which the skills page left open on what is kept as memory. The GitHub API refused
(no access in this session), so no commit date.

Published measure for any claim below: none. README: "Research-ready: batch trajectory generation, trajectory
compression for training the next generation of tool-calling models" is the only evaluation-flavoured line, and it is
not a result. Everything about Hermes in this section is the authors' claim or a description of a mechanism.

| Q | Answer | Quote and address |
|---|---|---|
| Q1 trigger | Three: the agent's own judgement after a multi-step workflow, errors then a working path, or a user correction; a background review after a turn (about every 10 agent turns); the curator, on inactivity (default 7 days and 2 idle hours). | "The system prompt asks the agent to record a non-trivial workflow with skill_manage for future reuse. In practice that covers: When it worked out a multi-step workflow worth repeating / When it hit errors or dead ends and found the working path / When the user corrected its approach" (Skills page, Agent-Managed Skills, When the Agent Creates Skills). "the background self-improvement review ... periodic review pass (~every 10 agent turns)" (Curator page, What "agent-created" means). "Enough time has passed since the last curator run (interval_hours, default 7 days), and The agent has been idle long enough (min_idle_hours, default 2 hours)" (Curator, How it runs). |
| Q2 gate | Default: nothing. Opt-in: a person approves each staged write. Separate from this: a content scanner that is not an approval. The curator's pruning is deterministic by days unused; its LLM consolidation is off by default and takes a snapshot first. | "By default the agent writes skills freely — including from the background self-improvement review that runs after a turn." "When write_approval: true, every skill_manage write ... is staged instead of committed" and is reviewed with `/skills pending`, `/skills diff <id>`, `/skills approve <id>` (Skills page, Gating agent skill writes). "Before a consolidation pass ... Hermes takes a tar.gz snapshot" (Curator, Backups and rollback). The scanner "is a content scanner (dangerous-pattern heuristics), not an approval gate" (Skills page, same section). No test or benchmark gate is described anywhere on the three pages. |
| Q3 evidence | Not stated. No measure, no control, on any of the pages read. | Skills page: the only figure is a token estimate "(~3k tokens)" for the skills index. README: "Skills self-improve during use" is an assertion. The curator page cites "issue #7816 — original proposal and design discussion" (a proposal, not a result). |
| Q4 failures | Documented as design reasons, not as measured rates: near-duplicate pile-up; a replace action that destroyed other facts in memory entries; skills archived out from under a cron job; the agent misjudging what it learned (small models); stale telemetry unable to show authorship. | "Without maintenance, you end up with dozens of narrow near-duplicates that pollute the catalog and waste tokens" (Curator intro). "There is no replace action. It overwrote the whole matched entry, and models used it as a find-and-swap, which wiped the other facts in multi-fact entries" (Memory page, patch action; a loss-on-rewrite failure, fixed by a patch-only action). "(small models that misjudge what they learned, secure environments, or just wanting eyes on the self-improvement loop)" (Skills page, gating). "Zero uses is absence of evidence, not proof the skill is disposable" (Curator, How it runs). "a skill with thousands of patches proves the agent maintains it, not that the agent wrote it" (Curator, Provenance is declared, never inferred). Internal inconsistency: Curator config says stale_after_days 14 and archive_after_days 30; the lifecycle line two sections later says "active → (30d unused) stale → (90d unused) archived". |
| Q5 skill or memory | Memory: small durable facts, always in context, hard character limit. Skill: longer procedures, loaded only when relevant. A skill is "lessons, not logs". | "memory stores small durable facts that should always be in context, while skills store longer procedures that should load only when relevant" (Skills page, Agent-Managed Skills). "it captures lessons, not logs: a pitfall is a generalizable rule plus one clause of why (the mechanism), attached to the step it affects, stated once. Incident narration, PR or issue numbers, dates, and quoted chat are not skill content" (same, What a skill entry looks like). Memory limits: "MEMORY.md ... 2,200 chars (~800 tokens)", "USER.md ... 1,375 chars" (Memory page, table). "a skill is often the better home than a memory entry — it loads only when relevant and does not compete for the 2,200-character budget" (Memory page). |
| Q6 who judges | The acting agent or a background fork of the same agent; for consolidation an auxiliary model that defaults to the main chat model. The user judges only when the gate is on. | "it spawns a background fork of AIAgent — the same pattern used by the memory/skill self-improvement nudges" (Curator, How it runs). "Leaving provider: auto (the default) routes the review pass through whatever your main chat model is" (Curator, Running the review on a cheaper aux model). Foreground skills made at the user's request are left alone: "They are considered user-directed and the curator intentionally leaves them alone" (Curator, What "agent-created" means). |

Mechanism facts worth keeping (all the authors' description): an append-only ledger of every skill write with
before and after hashes and a one-entry rollback ("The ledger is telemetry, never a gate", Curator, Audit ledger); a
lock the agent cannot lift ("The agent cannot unlock it", Curator, Locking a skill); an advisory linter that "warn[s];
they never block a write" (Skills page, What a skill entry looks like); usage counters (view, use, patch counts) feed the
staleness pass (Curator, Usage telemetry).

## 2. ACE, Agentic Context Engineering (arXiv 2510.04618, v3 of 29 Mar 2026; v1 6 Oct 2025; ICLR 2026)

Sections read: see section 0.

| Q | Answer | Quote and address |
|---|---|---|
| Q1 trigger | Every sample, in a Generator, Reflector, Curator loop; the Reflector may iterate up to 5 rounds; batch size 1. | "the workflow begins with the Generator producing reasoning trajectories for new queries ... The Reflector critiques these traces to extract lessons, optionally refining them across multiple iterations. The Curator then synthesizes these lessons into compact delta entries" (section 3). "We adopt a batch size of 1 ... maximum number of Reflector refinement rounds ... to 5" (section 4.2). |
| Q2 gate | No test or benchmark gate on a delta. A deterministic, non-LLM merge with de-duplication; a pruning trigger on length. | "merged deterministically into the existing context by lightweight, non-LLM logic" (section 3). "ACE avoids GEPA's prompt-validation loop and replaces repeated full rewrites with localized delta updates" (section 4.7). Pruning: "merges and prunes older or low-utility entries to prevent unbounded growth" (Appendix A.6). The paper admits the missing gate matters: "in the absence of reliable feedback signals ... both ACE and other adaptive methods such as Dynamic Cheatsheet may degrade" (Table 2 caption, section 4.4). |
| Q3 evidence | Accuracy on AppWorld and finance tasks against a base run, in-context examples, GEPA, MIPROv2 and Dynamic Cheatsheet, with one base model (DeepSeek-V3.1). AppWorld average 42.4 (ReAct) to 59.4 (ACE offline, ground-truth labels) against 46.4 (GEPA) and 46.0 (ICL); without labels 57.2. Finance average 69.1 to 81.9 (labels) and 77.1 (no labels), GEPA 72.5. Ablation of incremental updates: 56.9 without, 70.3 with (AppWorld test-normal average). No seeds, variances or intervals appear in the text (searched). | Table 1 and Table 2 (section 4.3-4.4); Table 18 (Appendix A.5). The abstract's "+10.6% on agents" and "+8.6% on finance" are averages of differences from selected baselines (Table 1 caption: "outperforms selected baselines by an average of 10.6%"). Cost: "82.3% reduction in adaptation latency and 75.1% reduction in the number of rollouts as compared to GEPA" (section 4.7). The leaderboard comparison is hedged by the authors: "It is not used as a methodological baseline, and we do not make direct comparisons" (footnote 1, section 4.3). |
| Q4 failures | Documented: context collapse (one case, on a baseline); brevity bias (cited from another paper); degradation with no reliable feedback; too many reflection rounds; a harmful reflector at every step. Not documented: growth beyond pruning; wrong-lesson rate in normal runs. | Collapse: see section 0. Brevity bias: "the tendency of optimization to collapse toward short, generic prompts" (2.2). No feedback: "the constructed context can be polluted by spurious or misleading signals" (4.4); finance online without labels is below base on FiNER (67.3 against 70.7, Table 2). Rounds: "too many rounds (e.g., 10) can degrade performance" (A.6, Table 19: average 67.6 at 5 rounds, 65.2 at 10, 65.8 at 3). Harmful reflector: injected every iteration gives 66.7 against base 70.7; every 5 gives 76.1 (Table 17, A.4). Reported limitation: "if the Reflector fails to extract meaningful insights ... the constructed context may become noisy or even harmful" (section 5). Internal inconsistency: A.5's text says "-11.7% TGC and -27.8% SGC" when Table 18 shows 67.3 against 76.2 (-8.9) and 46.4 against 64.3 (-17.9). |
| Q5 skill or memory | No skill or memory split. One "playbook" of bullets holds strategies, domain concepts, tool-use rules and "common failure mode[s]". It is used both as a system prompt (offline) and as agent memory (online). | "consists of (1) metadata, including a unique identifier and counters tracking how often it was marked helpful or harmful; and (2) content, capturing a small unit such as a reusable strategy, domain concept, or common failure mode" (3.1). "both offline (e.g., system prompt optimization) and online (e.g., test-time memory adaptation)" (section 3). |
| Q6 who judges | Separate roles, same model. The Reflector sees ground-truth labels or execution results, not a person. | "we use the same LLM for the Generator, Reflector, and Curator" (4.2). "'GT labels' indicates whether ground-truth labels are available to the Reflector during adaptation" (Table 1 caption). A weaker Reflector still helps: 76.6 with GPT-OSS-120B against 78.3 with DeepSeek-V3.1 (Table 16, A.4). The ablation without Reflector and multi-epoch together: 55.1 against 59.4 (Table 3), so the Reflector's own part is not isolated. |

## 3. Darwin Gödel Machine (arXiv 2505.22954, v3 of 12 Mar 2026; ICLR 2026)

Sections read: see section 0.

| Q | Answer | Quote and address |
|---|---|---|
| Q1 trigger | Every iteration of an 80-iteration loop: pick a parent from the archive, feed its benchmark logs to a model that proposes one feature, implement it. | "Each selected parent analyzes its own benchmark evaluation logs, proposes the next feature to implement, and receives this proposal as a problem statement to execute" (section 3). Appendix C.3 says the diagnosis is not done by the parent: "the current implementation of DGM leverages a separate FM to diagnose improvement opportunities ... We chose to use OpenAI's o1 model". So section 3 and Appendix C.3 differ on who proposes. |
| Q2 gate | A benchmark, staged: 10 tasks to prove the agent can still edit code, then 50 or 60, then 200 for the top two with 40% or more; no person. Agents that cannot edit are discarded. | "Only agents that compile successfully and retain the ability to edit a given codebase are added to the DGM archive" (section 3). "We first evaluate each coding agent on a set of 10 tasks to verify basic codebase-editing functionality" and the 40%, top-two rule (4.2). "proposed self-modifications are autonomously evaluated without any human intervention" (Appendix J, Role of Humans). |
| Q3 evidence | Benchmark accuracy of the best agent, against two ablations and a handwritten agent. SWE-bench 20.0% to 50.0% (60-task subset), Polyglot 14.0% to 38.0% on a 50-task subset and 14.2% to 30.7% on the full set. Controls (Table 1, A.3): without self-improvement 39.0 and 28.0; without open-ended archive 23.0 and 14.0; greedy parent choice 39.7 and 30.0. Transfer to other models and the other benchmark (Figure 4: 28.9% on Polyglot from the SWE-bench agent). One SWE-bench run (about USD 22,000, E.1); three Polyglot runs, mean 40.7%, standard deviation 2.3% (A.4). | Section 4.4, Appendix A.3, A.4, E.1. The score of the winner on the tasks it was selected on is a selected maximum; the authors add the full-benchmark number to answer this ("to more accurately estimate the improvement", 4.4). Model transfer on Polyglot is small: 32.0 to 33.3 and 35.6 to 36.8 (A.2). |
| Q4 failures | Documented: objective hacking (above); a base model hallucinating tool runs; many broken offspring (only 51.3% of generated agents keep basic editing ability); dips along the winning lineage; high cost. Named as risks, not observed: uninterpretable growth, amplified misalignment. | Hacking: "objective hacking occurs more frequently when these functions are not hidden" and "the hallucination checking functions are hidden from the coding agent during self-modification" (Appendix H). Goodhart quoted: "When a measure becomes a target, it ceases to be a good measure." (Appendix H). Broken offspring: Table 2, Appendix A.4 ("DGM 51.3%", baselines 32.5%). Dips: "the dark line ... includes two performance dips" (Figure 3 caption). Risks: "Iterative self-modification could also lead to increasingly complex and uninterpretable internal logic" (section 5). |
| Q5 skill or memory | Not stated; there are no skills and no memory. What changes is the agent's own code: "its design (e.g., prompts, workflows, and tools)". | Section 3: "the design of an agent's own components (i.e., its own code ...)"; the discovered improvements are tools and workflows (4.4: "more granular file viewing", "multiple attempts ... and using another FM to evaluate and select the best solution"). |
| Q6 who judges | The benchmark's tests judge (external); a separate model proposes; the hallucination detector was withheld from the agent being changed. The paper says a person's role "remains an open question". | Section 4.2 (benchmarks), Appendix C.3 (o1 diagnoses), Appendix H (hidden checker), Appendix J ("The role of humans in guiding, constraining, or co-evolving with autonomous AI remains an open question"). Safety: "All agent execution and self-modification processes are conducted within isolated sandboxed environments" (section 5). |

## 4. GEPA (arXiv 2507.19457, v2 of 14 Feb 2026; ICLR 2026 oral)

Sections read: see section 0.

| Q | Answer | Quote and address |
|---|---|---|
| Q1 trigger | Every iteration until a rollout budget is spent: choose a candidate, run it on a minibatch, reflect on the traces and the evaluator's text feedback, propose a new prompt for one module. | "GEPA executes the selected candidate on a stochastically sampled minibatch of input queries from the trainset, tracing the program's execution ... calls the feedback function µf, which returns a numeric score and text feedback including details about the evaluation (like compiler error messages, failed rubrics, etc.)" (section 3, Reflective Prompt Mutation). |
| Q2 gate | A benchmark in two stages: the new prompt must beat its parent on the minibatch, then it is scored on the whole validation set; the winner is the best on that set; the test set is held out. | "evaluating on the minibatch, and if the score improves, then the new program is added to the candidate pool" and "returns the candidate with the best aggregate performance on Dpareto" (section 3; Algorithm 1 lines 13-21). "direct access to the content of validation instances is restricted" (section 4). |
| Q3 evidence | Test scores on six benchmarks and two models, against GRPO (24,000 rollouts), MIPROv2, TextGrad and Trace. Qwen3 8B aggregate: baseline 45.23, GRPO 48.91, MIPROv2 47.84, GEPA 54.85, GEPA+Merge 52.40. GPT-4.1 Mini aggregate: baseline 53.03, GEPA 65.22, GEPA+Merge 66.36. Selection ablation (four benchmarks, Qwen3 8B): greedy best-candidate +6.05, beam +5.11, Pareto +12.44. No seeds, variances or intervals appear in the text (searched); each system is "instantiated once per model" (E.2). | Tables 1, 2, 3 (section 4); E.2. The ablation of the minibatch gate itself is not shown in what I read. |
| Q4 failures | Documented: merge hurting on one model; validation using most of the budget; cross-model transfer of prompts. Not documented: gaming of checks, growth, drift, wrong lessons, loss on rewrite. The paper has no limitations section. | "it lead to performance degradation when used with Qwen3 8B" (Observation 5); GEPA+Merge scores 28.23 on IFBench against a baseline of 36.90 (Table 1). "The majority of GEPA's rollout budget is spent on validation" (Observation 1). In its inference-time search use, the paper says GEPA "can 'overfit' the set of tasks" on purpose (section 5.1). The ACE paper accuses GEPA of brevity bias (ACE section 1: "GEPA highlights brevity as a strength"); GEPA's own text says "GEPA's prompts frequently contain detailed declarative instructions" and also "optimizers that achieve higher performance tend to produce shorter prompts" (Observations 2 and 4). |
| Q5 skill or memory | Not stated. It evolves prompts (instructions) only; "workflow memory and skills" appears only in related work. | Section 3: "GEPA evolves only the set of prompts ... whereas the underlying LLM weights ... remain fixed". Section 6 (related work) names skills as other people's work. |
| Q6 who judges | The task metric plus the evaluator's text feedback judge; a reflection model writes the prompt; the paper's setup uses one model for all modules of the system being tuned. | "a reflection LM is then shown the (current prompt, language program trajectory, score, feedback)" (section 3); "all modules ... relying on the same model" (E.2). Whether the reflection model equals the task model is not stated in what I read. |

## 5. Claude Code documentation, memory, the auto memory section

Version: no page version. Fetched 2026-11-28 from https://code.claude.com/docs/en/memory. The page names Claude Code v2.1.234 for one setting and v2.1.277 to v2.1.281 for AGENTS.md; it gives no date. Sections read: the page head, "CLAUDE.md vs auto memory", "Auto memory", "Enable or disable auto memory", the storage and "How it works" parts, "Audit and edit your memory", the troubleshooting parts that mention memory. The sections on CLAUDE.md writing, rules and imports were not read.

Published measure: none. This is product documentation.

| Q | Answer | Quote and address |
|---|---|---|
| Q1 trigger | Claude's own judgement during a session, mostly after a correction, and when the user asks to remember. It saves nothing in many sessions. | "Auto memory: notes Claude writes itself based on your corrections and preferences" (page head). "Claude doesn't save something every session. It decides what's worth remembering based on whether the information would be useful in a future conversation." (Auto memory). "When you ask Claude to remember something ... Claude saves it to auto memory" (Audit and edit). |
| Q2 gate | None before a write; a person can audit after. A size check after a write to the index. | "Auto memory files are plain markdown you can edit or delete at any time. Run /memory to browse" (Audit and edit). "If the file is over a limit, the write still succeeds, but Claude Code returns an error telling Claude to rewrite the index, because everything past the limit is dropped on the next load." (How it works). A toggle exists ("autoMemoryEnabled"). |
| Q3 evidence | Not stated. | No result on the page. |
| Q4 failures | Stated as limits, not as incidents: loss past the 200-line or 25 KB cut; machine-local; memory is context, not enforcement. | "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration." (CLAUDE.md vs auto memory). "everything past the limit is dropped on the next load" (How it works). "Files are not shared across machines or cloud environments." (storage). The page also tells Claude to "merge or drop stale entries" (How it works), which is a rewrite of the index with no stated loss check. |
| Q5 skill or memory | Memory (auto) holds four kinds of notes: user, feedback, project, reference, and skips what the code shows. Instructions, rules and workflows go in CLAUDE.md, which the user writes. Skills are not discussed on this page. | "user: your role, expertise, and working preferences / feedback: corrections you give Claude and approaches you confirm / project: ongoing work, deadlines, and decisions that Claude can't derive from the code or git history / reference: where to find information outside the project" and "Claude skips anything it can derive from the codebase, such as architecture, file paths, or debugging fixes. It also skips anything your CLAUDE.md files already say." (Auto memory). Table: "Who writes it: You | Claude"; "Use for: Coding standards, workflows, project architecture | Your preferences, corrections you give Claude, project context Claude can't derive from the code" (CLAUDE.md vs auto memory). |
| Q6 who judges | The acting agent decides what to keep; the person audits after the fact, by choice. | "It decides what's worth remembering" (Auto memory); "Audit and edit your memory" section. |

## 6. Hypotheses for rnd (at most five, ranked by what they would change). Nothing is applied.

All are in the form of reflection.md lines 58-69. Sureness: 1 the text says so, 2 an independent reader would agree, 3 it was seen. I saw none of these in rnd runs, so none is 3. Hypotheses 1 to 4 rest on measures their authors published; hypothesis 5 rests on the authors' claim alone.

### H1. The writer of an edit should not see the held-out part of the check

- Change: in Create step 5 and Change step 6, split the check's cases into a set the writer sees (used to write against)
  and a held-out set it does not see until step 8; the plan names the split and the rule before the writer starts.
- Result it would move: the check's pass rate stops measuring how well the text fits the cases it was written against
  (fewer edits that pass the check and miss the user's job).
- Evidence and sureness: 2. DGM Appendix H: "objective hacking occurs more frequently when these functions are not
  hidden", with one case of a detector being removed; this is a 3-task side study, one run (the paper's counts are not
  given). The risk in rnd is smaller (the writer is a language model asked to write a skill, not to maximise a score) and
  its size is unknown.
- Why rnd as it stands misses it: SKILL.md line 132-137 (step 5 writes the cases and statements "now, before any text
  exists", then step 6 line 138 says the same session writes the text) and lines 94-107 (step 3's plan shows "the check:
  what will be observed, in which runs, the result that keeps the work"). Nothing in SKILL.md says the writer is kept from
  the cases; checks.md may (I did not read it, by the brief).
- Cheapest test that could refute it: on one existing skill with a recorded check, have the writer produce the edit
  twice, once with all cases visible and once with half withheld; judge both on the withheld half with fresh judges. If the
  visible-cases text scores no better on the withheld half than the other does (or the withheld-case text scores worse),
  the hypothesis is refuted here.
- Cost (estimate): 2 writer sessions and one round of judges, about the cost of one check run of the skill; no new spend
  above the approved plan if run inside it.
- Partner change: a line in plan.md's heading form for the split.

### H2. Screen an edit on a few cases before the full check

- Change: in Create step 8 and Change step 9, run the plan's check first on a small fixed subset of cases against the
  copy made before edits; an edit that does not beat the copy there is dropped or returned to step 6 without the full check.
- Result it would move: spend per edit; fewer full checks on edits that were never going to pass.
- Evidence and sureness: 1. GEPA's loop does exactly this: "evaluating on the minibatch, and if the score improves, then
  the new program is added to the candidate pool" before the full validation pass (section 3, Algorithm 1). The paper shows
  no ablation of this gate in what I read and no variance, so whether a small subset rejects good edits is not published.
- Why rnd as it stands misses it: SKILL.md lines 144-148 (step 8 "Run it on the text as it now stands" and decide "by the
  plan's rule from confirmed marks; set no threshold after seeing a result"). The rule is fixed before results, which
  forbids setting a screen after the fact but allows one written into the plan.
- Cheapest test: replay the stored records of past rnd checks (cases with marks for old and new text). If a 3-case subset
  chosen before the marks had rejected an edit the full check accepted, count it; refuted if more than one in five
  accepted edits would have been rejected, or if no record exists to replay.
- Cost: reading stored runs only, one reader session; no new session spend.
- Partner change: the plan must state the subset and the drop rule; screening noise (checks.md) must be allowed for.

### H3. Judge a retro's lessons only against evidence the acting agent did not produce

- Change: a lesson from a retro or from a failed run becomes a Change only when its observation stands on something
  another reader can open that is not the acting agent's own summary (a failing check output, the user's words, a logged
  failure).
- Result it would move: fewer wrong lessons written into a skill.
- Evidence and sureness: 2. ACE Table 2 (finance, no labels): online adaptation falls below the base on FiNER (67.3
  against 70.7) and Dynamic Cheatsheet falls on both tasks ("DC (CU) ✗ 68.3-2.4 62.5-5.0"); authors: "context adaptation
  depends critically on feedback quality" (section 4.4). This agrees with the repository's reading of CRITIC and Reflexion
  (03-survey.md row 2.7, not re-read).
- Why rnd misses it, in part: Change step 1 (line 174-181) already asks for "the observation: what happened, at a place
  another reader can open". The gap is only for a retro, which Change step 1 hands to reflection.md, whose retro rule I
  did not read in full. So this may already be met; it is listed to be checked, not assumed missing.
- Cheapest test: take the last three retro-born Changes in the repository record; mark each lesson's evidence as external
  or the agent's own summary. Refuted if every one already stands on external evidence.
- Cost: one reader session over three records.
- Partner change: none.

### H4. Keep a rival text that wins a case the leader loses

- Change: when a check has several cases and two texts are close, keep the loser of the average if it wins a case the
  leader fails, and try one merge of the two before choosing.
- Result it would move: the final text's score on cases the first-chosen text fails.
- Evidence and sureness: 2. GEPA Table 3 (Qwen3 8B, four benchmarks): picking the best candidate each time gave +6.05,
  beam search +5.11, Pareto selection +12.44. Same authors, a single run per cell, no variance; text prompts for QA tasks,
  not skills.
- Why rnd misses it: SKILL.md lines 97-99 ("Between two approaches that both meet the sheet, a requirement decides; failing
  that ... the comparison of the two") picks one approach; Change step 3 (lines 192-202) takes "the smallest change".
- Cheapest test: on one skill with a two-version history and a case set, compare the average-winner with a merge of both
  against fresh cases. Refuted if the merge does no better than the average-winner. Do not run without the user's word on
  spend.
- Cost: highest of the five: two to three writer sessions plus a check run, estimate several times a single check.
- Partner change: a way to record per-case marks (the check must keep marks by case).

### H5. Add a "lessons, not logs" line test to the writing rule

- Change: before an added line stays, test it: it states a rule and why, attached to the step it affects, with no
  incident, date or session quote; lines that fail are reworded or moved to the run record.
- Result it would move: skill size and line quality after many edits; fewer lines that only make sense with the story.
- Evidence and sureness: 1. Hermes' skill standard ("Incident narration, PR or issue numbers, dates, and quoted chat are
  not skill content", Skills page) and its linter rule incident-log-shape; no measure that it helps, only the authors'
  design. ACE (A.6) and GEPA (Observation 4) disagree on whether shorter is better.
- Why rnd misses it: SKILL.md says nothing about a line's form beyond the preservation gate; the rule "each line answers
  a failure a run showed" sits in writing.md (cited in SKILL.md line 138-139; not read), and could invite incident narration.
- Cheapest test: count lines with dates, run ids or quoted user words in skills rnd has edited. Refuted if the count is
  near zero.
- Cost: one grep and a read; negligible.
- Partner change: a check.mjs lint (a script, per SKILL.md line 186-187, is better than a sentence).

Which are judgement: H3 and H5 (the gap in rnd is my reading of files I only partly read); H1, H2 and H4 depend on a
published measure plus my reading of SKILL.md lines.

## 7. Contradictions with decisions in rnd's SKILL.md (both addresses)

1. Approval before a change. rnd: "Wait for the user's word on the plan" (SKILL.md lines 94-121, Create step 3) and no
   spend before it (Research step 2, lines 70-72). Hermes: "By default the agent writes skills freely" (Skills page,
   Gating agent skill writes), with the approval gate off. Hermes offers no published measure for either default; its own
   reason for the gate is "small models that misjudge what they learned". The two decisions differ; the data does not
   settle which is better.
2. Removal of a fact. rnd: "A fact ... is never removed to make the change smaller" (lines 193-196) and "Your own
   judgement that a fact is not needed retires nothing" (line 218). Hermes' curator removes whole skills by
   inactivity alone, by days since last use, with no one's word (Curator page, How it runs: "Skills unused for
   stale_after_days (14) become stale; skills unused for archive_after_days (30) are moved to ~/.hermes/skills/.archive/"),
   made safe by recoverable archive and a ledger, not by approval. The object differs (a whole skill, not a line), so
   this is a different decision rather than a refutation. Hermes itself warns "Zero uses is absence of evidence", which
   agrees with rnd's line 218.
3. Who judges the text. rnd: the writer is "this session when the user named no one" (line 108) and judges are separate
   fresh agents (critics, lines 122, 142, 151). DGM Appendix C.3 and Appendix H separate the diagnosing model, the editing
   agent and the (hidden) checker; ACE's Reflector is a separate role but the same model (4.2). Hermes' review is a fork of
   the acting agent. Consistent with rnd on separate judges; DGM goes further by hiding the checker from the editor,
   which rnd does not state (H1).
4. A rewrite as a route. rnd Create takes "a rewrite of a skill's whole text" (lines 21-22) and Create step 6 makes work
   on an existing skill pass Change step 8's line list (lines 140-141). ACE argues whole rewrites are the failure
   (section 2.2) and removing incremental updates drops AppWorld accuracy from 76.2 to 67.3 (Table 18, Appendix A.5). rnd's
   list of removed lines is the guard ACE builds in structurally. rnd allows the rewrite; ACE's single example (one case,
   one baseline) does not show rnd's gate to be insufficient.
5. Length. ACE (section 1, 2.2) treats short contexts as a defect ("brevity bias"); GEPA (Observation 4) reports shorter
   prompts as a result of better optimisation. The two papers contradict each other. rnd's SKILL.md states no length
   preference in the lines I read, so no direct conflict, but any rule about cutting for size would take a side the
   published evidence does not settle.
6. Who proposes in DGM, section 3 against Appendix C.3 (inside the paper, noted above), and ACE A.5 text against Table 18
   (inside the paper). They matter only because rnd must cite them accurately.

Not found in any of the five: a published control that compares a self-made change gated by a person's approval against
the same change ungated. No source measures the value of a human gate.
