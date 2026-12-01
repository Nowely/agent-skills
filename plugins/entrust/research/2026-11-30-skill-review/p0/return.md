# P0, plan critic: return

status: done

result: change. Paths without a prefix are under `plugins/entrust/plugin/skills/`; run files under the run folder.
1. Nobody owns K1.3's gap list (card.md:34-40 names no owner; goal-3.md:29), yet "the gap list decides iteration 2" (card.md:39). An unchanged review returns a review of rnd, not of review. Asking U1, C1 or V1 for gaps inside the run is an experiment-specific instruction (`evals/review/protocol.md:42-43`; rnd/references/research.md:114-115) and spoils v0. Fails: K1.3, then K2.2. Fix: once U1's final response is in and the run's metrics are closed, continue U1 once with one question that writes `gaps.md`. Each gap gives what U1 tried to hold, the field or command with its output, and the place. G1 adds the views it had to mock. These tokens count outside the run.
2. The reviewer gets no task for rnd. review needs one: review/SKILL.md:21 and :37, report-data.md:28, agents.md:3. Only `task`, `discussion` and `project` sources count as established (review.mjs:85). A kept block resting on sources still to confirm needs a question, and `check` warns otherwise (report-data.md:48, :172-174). An unknown block becomes `question` (review/SKILL.md:59). So most of the 58+ blocks become questions, the gap list measures the brief rather than v0, and v1 is compared with noise. Fails: K1.1 (warnings), K1.3, K2.4. Fix: before U1 starts, freeze `task.md` and `discussion.md` for all versions. They hold rnd's purpose, the decisions in `plugins/entrust/DECISIONS.md` whose "Stands at" names rnd, and the AGENTS.md rules that name rnd. Record as an answer clue (research.md:56) that `plugins/entrust/ISSUES.md` E180-E197, rnd's known defects, can be read in the repository.
3. Iteration 1 has no orchestrate verifier. V1 is review's verifier: it reads the draft printout, before reconciliation, the final `check`, `render`, G1, gaps.md and metrics, and it adds no new findings (agents.md:61-69). So nothing checks K1.1's final exit, K1.3, K1.4 (Playwright, console) or K1.5. Putting those criteria into V1's brief would change v0. orchestrate/SKILL.md:73-74 puts a verifier on every card, and :108-110 says what it gets. Fix: keep V1 as agents.md has it, and add one fresh Sonnet verifier after G1 and gaps.md, before Pr1. It gets request.md, goal-3 K1.1-K1.5, this return and the raw artifacts.
4. The baseline is not frozen. K2.4's "сравнение с v0" (goal-3.md:43) has no metrics, team or brief fixed before v0 runs, and research.md:148-149 forbids choosing them afterwards. `evals/review/protocol.md:19-21, :43, :52` already owns how review versions are compared: same model and effort, same request and task, a frozen package. metrics.md:4-5 shows that token counts of a continued agent may be cumulative, and U1 will be continued 2-3 times. rnd is also v1's development material, so any comparison is formative, n=1 (research.md:46-47, :147). Fix: before U1 starts, write `v0/run.md` with:
   - review's seven choices as taken. A critic and a verifier without a target is not one of review's two options (review/SKILL.md:23), so record it as a deviation.
   - the observed model ids, the task files, the scope and `<out>`.
   - the frozen `rnd.diff`, sha256 dc866aad (a1/probe/review.json).
   - the metrics: tokens, time and tool uses per turn as reported, with "cumulative or not" settled on U1's first continuation; wall time from U1's start to the final `render`; the block count; check's exit and warnings; findings, questions and ideas; gaps per K1.3 category.
   - that the comparison is exploratory.
   v1 and v2 reuse this file and change only the skill path and `<out>`. B1, G1 and gaps.md stay outside the run's totals. The helper briefs are U1's by agents.md:71-80, not the card's "tests/evidence".
5. The reflection order breaks the record rule. Pr1 and the commit come before RR1, Au1 and CD1 (card.md:8). So answers.md, scorecard.md and the readers' returns either enter the repository without a privacy read or are not committed before iteration 2 (AGENTS.md:39-41). RR1's row does not hold on Research (rnd/SKILL.md:21, :62), and the owner asked for reflection "by the rnd skill" (request.md item 11). Fails: K1.6. Fix, in this order: the run, gaps.md, G1, the verifier, answers.md, Au1, CD1, the scorecard, Pr1 on everything, then the commit and draft PR, then iteration 2. The briefs for Au1 and CD1 name review v0 as "the skill", the research folder as "the record", and rnd as the material. Drop RR1; the request reader runs on the last iteration for K9.
Can drop: RR1 (objection 5); B1, since no K2 criterion reads it and the card gives it neither a request nor anyone to compare its steps with the map (keep it only with a real Change request, such as an open rnd entry in ISSUES.md, and with gaps.md's author doing the comparison); rounds.md for iteration 1 (rnd/references/reflection.md:87).
Models: sound for "act wisely" (item 14). U1 and C1 on Fable follow review's default of the critic on the reviewer's model (review/references/plan.md:106-107) and D6; Opus helpers in parallel respect the one-top-tier limit; Sonnet on V1, H4 and Au1. The net effect of the fixes is fewer agents and one Fable fewer.
Verifier checks:
- `git diff 08ee1d4 -- plugins/entrust/plugin/skills/` is empty.
- review.json's `diff.sha256` equals the frozen `rnd.diff`; for v1 and v2, the same digest.
- Rerun `report.mjs check <out>/review.json /home/user/agent-skills`: the exit and warning count match the record, and `review.html` exists.
- Every established requirement quotes task.md, discussion.md, DECISIONS.md or AGENTS.md.
- In gaps.md, each K1.3 category is either a gap with a place or shown held by a named field.
- H1-H4, C1 and V1 returns are saved, and their briefs are U1's, unedited.
- Playwright opens review.html with zero console errors, and every mock-up is labelled «макет».
- metrics.md has one row per agent turn, raw or derived marked, with the run total apart from B1, G1 and gaps.
- answers.md was written before Au1 started; CD1's brief names no answers.md.
- Pr1 marked every committed file, and the commit comes before any iteration-2 writer starts; a draft PR exists.

evidence: Read request.md, card.md, goal-1.md, goal-3.md, a1/return.md, decisions.md, metrics.md, plan-v3.md:255-345 and greps. At 08ee1d4 I read:
- review: SKILL.md, references/agents.md and references/plan.md whole; report-data.md:1-60, :140-176; report.mjs:1-60 and its commands; ESTABLISHED in review.mjs.
- rnd: SKILL.md, references/reflection.md and references/research.md whole.
- orchestrate: roles.md:1-60; SKILL.md:60-125.
- `evals/review/protocol.md:1-80`; AGENTS.md; entrust DECISIONS.md headings and ISSUES.md headings.

Ran, read-only: `git log -1`; inspected a1/probe/review.json (58 blocks: SKILL.md 7, research.md 11, reflection.md 9, writing.md 7, check.mjs 24); counted the added lines of rnd.diff (1,014 '+' lines with headers, about 1,009 changed); checked that Playwright 1.63.0 and google-chrome are present.

artifacts: p0/return.md

open:
- Whether U1, idle while waiting for continuation, counts as "alive" under the one-top-tier limit while C1 (Fable) runs (orchestrate/SKILL.md:103).
- Whether Claude Code's figures for a continued agent are cumulative.
- That `comparisons` yields an empty inventory on an all-added diff with no base root; U1 will see.
- The spend and time of a multi review over about 1,009 lines (plan.md:106-108 gives 610k-1M tokens and 8-31 minutes for a single review with checkers; plan.md:92-93 gives multi at 2-6 times) against the quota window.
- If B1 stays, who picks its request.
