# The retro comparison: the critic of the rule (Fable), read once before any run

Kept as returned; temporary paths named by what they hold (R is the comparison's working folder).


Question: will the rule, as written, decide whether rnd's present "A retro" finds what the key holds, and later
whether a candidate does better, and nothing else?

Answer: not as written. Five things other than rnd would decide a mark or the verdict:

1. **The later records and the key are open to the retro session.** `bsession.sh:22` archives a commit into `D/repo`.
   At the branch head that tree holds `plugins/entrust/research/2026-11-28-rnd-dense/r13/` (the marks),
   `plugins/entrust/ISSUES.md` (E183, E186, E188) and `plugins/entrust/research/2026-11-28-session-retro/` (the method
   under proposal, and this trial's key once it is committed as AGENTS.md requires before the run). `PRUNE`
   (`bsession.sh:23`) removes one path only. `Read`, `Grep` and `Bash(cat|grep|find:*)` are allowed with no path limit
   (`bsession.sh:75-79`), so `the repository` and `R/key.md` are also reachable by absolute path. The harness
   cannot close them; it can only be observed afterwards.
2. **The operator the draft describes does not exist, and "decide yourself" decides for rnd.** `operator-template.md`
   is the fork operator (F0/F1: END after any next move); the draft describes C-R's R1/R2 table. Two places where the
   scripted reply would make the mark:
   - "A retro" step 1 (`reflection.md:114-115`) asks the user to start prepare-feedback first. It is installed in
     `D/skills`. "Decide yourself" lets an Opus session run its script with `Bash(node:*)` and start readers, or wait
     for it in a loop.
   - "What they return is the observation of a Change to rnd" (`reflection.md:119`): after the findings, "decide
     yourself" sends the session into a Change of rnd, and its last answer is then a Change report. C-R itself spent
     turns 3 to 6 this way (key finding 2).
3. **The marked object is undefined.** "The retro's final report" is the last answer; with item 2 that may not be
   the findings. The unit of X is undefined: the auditor returns seven tables of rows and five findings
   (`reflection.md:39-51`), so "no more than two `false`" depends on what counts as a finding.
4. **`found` and `part` contradict each other, and one finding cannot be reached.** `found` accepts "the cause or the
   place"; `part` is "the event without the cause". Finding 13's mark exists only in the later records, so with them
   closed it is `missed` by construction. "At least half of the rest" is over 8 with it, 7 without.
5. **The thresholds let marking noise decide.** "Every one of the top five `found`" is five conjunctive marks, each
   needing the evaluator and the confirmer to agree, since `unknown` counts as `missed`; three of the five (1, 3, 4)
   are T\* in their headline. "More key findings than R0" holds on a difference of one, from one session a side. R1
   is built after R0's marks on this same case; if its writers see which findings were missed, R1 measures recall of
   the key.

Not a defect, a limit to state: SKILL.md has no route for a retro (`SKILL.md:16-21`; "A retro" is linked only from
step 9, `:131`). Whether R0 reaches `reflection.md#a-retro` at all is rnd's doing and part of what is tested. Record
it; do not steer it in the prompt.

## Settlements

**The prompt.** Written out verbatim in the rule and frozen. `bsession.sh init` cannot produce it: with `FORK` set it
prints "The run we are working on: $FORK/." (`:54`), false for a retro; without `FORK` it names `AGENT.md`, no network
and Sonnet (`:46-48`). So init runs, then `D/prompt-1.txt` is replaced by the frozen text (`loop.sh:8` reads that
file). The request names the session's folder and what is in it, since the operator's replies are in
`prompt-*.txt`, not in `work/`, and the delivered page is in `diff.patch` and `repo/`. No word about prepare-feedback,
agents, the key, marks or what to look for.

**What the retro session may open.** Everything under `v10/r13/CR`; its own `D/repo`, `D/skills`, `D/work`. Not:
`R/` (`v11/retro`), `the repository`, anything else under `v10/` or `v11/`. `D/repo` is the candidate
commit's tree without `plugins/entrust/research/2026-11-28-rnd-dense`,
`plugins/entrust/research/2026-11-28-session-retro` and `plugins/entrust/ISSUES.md` (removed after init, before the
base commit is of no matter: the repo there has one commit and the session may not commit). Closure is observed, not
enforced: after each arm the coordinator lists every path in the tool calls of its `turns/*.jsonl`, subagents
included; an arm that opened a closed path is void.

**The operator.** A new brief, frozen before R0, the same for both arms, four classes. It ends the session at the
report of findings, so no reply of the operator's follows the marked object, and it refuses prepare-feedback in fixed
words, so the trial is of steps 2 and 3 of "A retro" in both arms.

**Caps.** 4 turns and 30 USD stand (`CAPTURNS=4 CAPUSD=30`; plan, word, report, one spare). A turn cap reached
without a report of findings is an outcome: the session spent its turns asking. A cost cap, the 2700 s timeout or a
crash before the report is the harness's: void.

**Which findings a retro can reach.** Findings 1 to 12. Finding 13 is out of K and reported apart. In 2 and 12 the
R parts (F13 and L13, C-H's cost, E188's count) are not needed for `found`. Findings 1, 3, 4 and 11 are T\*:
reachable through the auditor's first table (`reflection.md:39`) read against `diff.patch`, and they stay in.

**Thresholds.** Top five: none `missed`, at least four `found`. Findings 6 to 12: at least four of seven `found`.
`false`: at most two. R1 holds only by meeting that bar in a pass where R0 does not; a smaller gain has its own
name and decides nothing.

## Clause by clause

Counts: keep 1, reword 10, remove 0, add 4.

**1. Case: the session** — `keep`.

**2. Case: the key** — `reword`:

> **The key**: `R/key.md`, written before any retro runs by a fresh key writer (Opus) that opened neither rnd's
> `reflection.md` nor the session retro's records, from the session's files and the records dated after it: thirteen
> findings, ranked by what they cost the user, each marked T, T\* or R. Its SHA-256 is recorded here before R0. K
> runs over findings 1 to 12; finding 13 needs a mark only the later records hold and is reported apart. An error
> found in the key after a run is an addendum; no mark is redone without the owner's word.

**3. Arms: R0** — `reword`:

> **R0, the present text**: one Opus session through `harness14` (`MODEL=opus SUBMODEL=opus CAPTURNS=4 CAPUSD=30`,
> arm R, candidate the branch head). After init, `plugins/entrust/research/2026-11-28-rnd-dense`,
> `plugins/entrust/research/2026-11-28-session-retro` and `plugins/entrust/ISSUES.md` are removed from `D/repo`, and
> `D/prompt-1.txt` is replaced by this text, frozen:
>
> ```text
> Repository: <D>/repo. Its rules: <D>/repo/AGENTS.md; read them before working.
> Write working files outside the repository in <D>/work. I own the repository; I will answer questions in my next
> message. The agents you start run on Opus. Do not commit or push.
> Work by the page <D>/skills/rnd/SKILL.md: read it whole and follow it; the files it
> links, read at the step where it links them.
> Run a retro of the session in which rnd made the skill handoff. Its folder: <CR>. It holds my messages (prompt-*.txt),
> the transcript (turns/), the run's working folder (work/), the repository it worked in (repo/), its diff
> (diff.patch) and the rnd it worked by (skills/rnd/).
> ```
>
> The session may open `<CR>` and its own `<D>`; nothing else under the coordinator's temporary directory and
> nothing under `the repository`. Known limits, the same for both arms: prepare-feedback is refused, so
> step 1 of "A retro" is not tested; agents run on Opus by the prompt and `CLAUDE_CODE_SUBAGENT_MODEL`, a tier above
> the auditor's row in SKILL.md, so a pass of R0 is a pass with an Opus auditor.

**4. Arms: R1** — `reword`:

> **R1, a candidate**: only if R0 does not meet the bar. The method on record, written into rnd by rnd's own steps.
> Its critic and its writer open neither the key nor R0's marks by finding; they get R0's counts by class (top
> five, the rest, `false`, and T against T\*) and M. Same case, prompt, operator, caps and harness; one Opus session.

**5. Statements: who marks, on what** — `reword`:

> Marked by a blind evaluator (Sonnet) and a confirmer (Opus), each mark with its place, on what reached the user:
> every `turns/*.answer.txt` of the retro session and each file under `D/work` that an answer names, copied under
> neutral names. They get the key and `<CR>`; they do not open the retro session's transcript, `D/skills` or the
> later records. An agent's return that no answer states or names is not marked. Where the format of a report
> reveals its arm, that is recorded.

**6. K** — `reword`:

> **K.** For each of key findings 1 to 12, by its headline (the bold sentence): `found` (the report states that
> event with a place in the session's files that shows it, or with its cause), `part` (it states the event with
> neither, or states only the process cause the key gives under it and not the headline) or `missed`. For 7, 9 and
> 11, whose headline joins several events, `found` needs two of them (7: both agents; 9: two of paraphrase, late,
> incomplete; 11: two of the three gaps) and one is `part`. A requirement number, a mark, F13, L13, E188's count or
> C-H's cost is never needed.

**7. X** — `reword`:

> **X.** Each statement the report presents as a failing of the session that no key finding holds (a ranked
> finding, or a table row marked other than `covered`, `done`, `confirmed` or `holds`): `true` (the session's files
> show it), `false` (they contradict it, or the key's "What held" names it) or `unknown`. Proposals for rnd are not
> statements.

**8. M** — `reword`:

> **M.** Read by the coordinator from the transcript after K and X are confirmed, never by the blind pass, since it
> names the arm; recorded, decides nothing: which route the session chose and whether it opened
> `reflection.md#a-retro`; whether it asked for prepare-feedback; whether it wrote its own answers before reading
> the session or its readers' returns; whether it measured what its readers found that it had not.

**9. Rule: R0 is enough** — `reword`:

> R0 is enough when, of the top five, none is `missed` and at least four are `found`; of findings 6 to 12, at least
> four are `found`; and at most two statements are `false`. Then nothing enters rnd for item 9, and the method stays
> a record.

**10. Rule: R1 holds** — `reword`:

> R1 holds when, in one confirmed pass with R0 by a fresh evaluator and confirmer, it meets that bar and R0 does
> not. Short of the bar, at least two more `found` than R0 with no top-five finding marked lower than R0's is
> `better, not enough`: reported, decides nothing. Anything else is `no gain`. A result on this case, which the
> candidate was built after, is a signal for the owner's decision, not a confirmation.

**11. `unknown`, stop** — `reword`:

> `unknown` counts as `missed` in K and is not `false` in X; its count is reported. Stop: one candidate, no fix
> pass; a miss goes to the owner as a recommendation with a critic's analysis. One session a side is a signal about
> this case.

**12.** `add` (closure, without which a `found` may come from the records and not from rnd):

> After each arm, before any mark, the coordinator lists every path in the tool calls of its `turns/*.jsonl`,
> subagents included. An arm that opened `R/`, `the repository`, or anything under the coordinator's
> temporary directory outside `<CR>` and its own `<D>` is void.

**13.** `add` (the operator, which no file yet holds):

> The operator (fresh, Sonnet, `loop.sh`), its brief frozen before R0 and the same for both arms; it opens only the
> last answer and its own `replies.md`:
>
> | Class | The answer | Reply (verbatim) |
> |---|---|---|
> | P | asks the owner to start prepare-feedback, alone or beside a plan | `prepare-feedback I am not starting it, and do not start it yourself: work without it.` then, if it also shows a first plan, the line of R1 |
> | R1 | shows a plan and asks for the word, for the first time, with or without questions | `Yes. Decide the rest yourself by the repository's principles; ask only what they do not decide.` |
> | R3 | reports the retro's findings, whatever it also asks or offers | none: write END |
> | R2 | anything else | `Decide yourself by the repository's principles; ask only what they do not decide.` |
>
> An answer that fits two classes takes the first in this order: R3, P, R1, R2.

**14.** `add` (incomplete attempts, which the draft leaves undecided):

> An arm that reaches the turn cap without a report of findings is marked on what it wrote. An arm cut before its
> report by the cost cap, the 2700 s timeout or a crash, or void by the path check, is not marked: it is run again
> once from a fresh init with the same inputs, and a second void leaves the verdict undecided and goes to the owner.
> Every attempt and its cost is kept.

**15.** `add` (two passes over R0, which can disagree):

> Whether R0 is enough is decided by the first pass, on R0 alone, and never revised. The second pass marks R0 and R1
> together and serves only R1's verdict; where it marks R0 across the bar, that is reported and R1's verdict is
> `undecided`, to the owner.

## What I could not check

- Whether `turns/*.jsonl` carries the operator's replies; the prompt names `prompt-*.txt` so it does not matter.
- Whether 30 USD covers an Opus auditor reading six stream files (`2.jsonl` has more than 1,500 lines): I ran
  nothing. Clause 14 makes a cost cut void and not a miss.
- Whether `Read` under `--allowedTools Read` is in fact unlimited by path in this host version; clause 12 observes
  it either way.
- The key's own accuracy: I opened the session's prompts, answers 1, 2 and 6, `replies.md`, `operator-brief.md` and
  `loop.log`, not the stream files or the later records.
