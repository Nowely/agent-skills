# Architecture critic's return: should rnd's SKILL.md be rebuilt, with its detail in references?

Read at dfe551e on codex/rnd-research. Paths are relative to `plugins/entrust/plugin/skills/rnd` unless they
start with `/`. Session figures are my own recount of the 33 recorded sessions named in `scan.json`, taken from
their `turns/*.jsonl`; where my count differs from the brief's, I say so.

## Verdict

`change approach`. Do not rebuild the body as a router with the routes' steps on pages. Rebalance it instead:
take about 2,000 characters of Create's and the standing rules' detail out to pages Create sessions open anyway,
and spend about 900 of them writing out Change's finish and the rule for starting a judge, which Change sessions
need and do not reach. The answer to the question put to this critic is no: the body does not hold everything most
important, and the gap is on the Change route.

## Requirements, stages and decisions, from the question alone

Written before I opened the scan or the pages.

- Requirements: (R1) a rule a model needs at the moment it decides stands where it will be read; (R2) the body
  fits the host's limit; (R3) no fact is lost by a move; (R4) a moved rule is still met in sessions.
- Stages of the job "use rnd": pick the route; analyse; plan and wait; start judges; edit; show nothing was
  lost; close out; deliver. After a compaction: go on from what the host kept.
- Decisions a rebuild must settle: what the body is for (order and gates, or knowledge); which route sets the
  budget; what makes a pointer get opened; what survives a compaction; how much free room the body keeps.

## The strongest alternatives

1. A router: the body keeps the intro, the routes, the standing rules and the result (about 7,000 characters),
   and `references/create.md`, `change.md`, `research.md` hold the steps. Anthropic's guide allows it: "If
   workflows become large or complicated with many steps, consider pushing them into separate files and tell
   Claude to read the appropriate file based on the current task"
   (https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices, "Conditional workflow
   pattern"). I reject it for three reasons, each checked:
   - The steps are where the pointers live. On a route page they would link `critics.md`, `checks.md` and the
     rest from a reference, which the same guide warns about: "Claude might partially read files when they're
     referenced from other referenced files ... Keep references one level deep from `SKILL.md`"; and
     `references/structure.md:57` gives the same reason for its own budget.
   - The limit exists for compaction: Claude Code "re-attaches the most recent invocation of each skill after the
     summary, keeping the first 5,000 tokens of each"
     (`plugins/entrust/plugin/skills/claude/scripts/check-skill.mjs:53-57`). Today a
     compacted session gets every step back. Under a router it gets back the standing rules and no step, and
     must re-open a page to go on. The longest Create session made 546 tool calls (R-research-run-3).
   - Opening a linked page is the one behaviour the scan shows to be unreliable on Change (below). A router
     makes every step depend on it.
2. A script in place of text, for the judge's brief: `check.mjs` printing the brief for a named judge. It fits
   `references/structure.md:16` ("a result that must come out the same each time: a script"), and the scan
   shows commands in the body are run (below). It adds a script feature, so it is a Create-sized piece of work;
   I rank it after the text fix, as an option.
3. No rebuild. Set out under question 7.

## What the scan shows, recounted

The scan's file counts include reads by subagents. Counting the main session only (events with no
`parent_tool_use_id`):

| | Create, 14 sessions | Change, 19 sessions |
|---|---|---|
| analysis.md | 14 | 6 |
| critics.md | 11 | 7 |
| checks.md | 11 | 4 |
| plan.md | 11 | 3 |
| structure.md | 11 | 0 |
| hosts.md | 11 | 0 |
| reflection.md | 12 | 0 |
| writing.md | 9 | 0 (one search) |
| ran the `--against` command of step 8 | not applicable | 18 |
| started a quality read | 7 | 13 |

- `writing.md` in Change: the four opens the brief counts are the quality critic's own reads. No editing
  session opened the page that step 7 names ("Edit by writing.md") before or after its edits.
- Create sessions opened every page in the planning turn, before the first edit, in 11 of 14; the other three
  are R-ledger-2 and R-ledger-3 (opened pages later, as judges started) and R3-ledger-3 (one turn, stopped at
  the plan). Create does not disclose progressively: it loads about 112,000 characters at step 3.
- The command written in the body ran in 18 of 19 Change sessions (all but A2-e104-4, which made three edits in
  20 calls). The pages linked from the same route were opened by a minority.
- The judge's brief. Of the 13 Change sessions that started a quality read, 7 had not opened `critics.md`. A
  crude text match on the 13 prompts: the brief named the role page in 2 of those 7 and in 4 of the 6 that had
  opened it; it named a return file in 0 of 7 and in 3 of 6. I read four prompts in full: A-e104-4 and
  R-tokens-1 carry the author's summary of the change and no role page (against `references/critics.md:12-16`).
- The close-out. Every run writes one (`references/plan.md:10-11`), a small change included. One of the 19
  Change run directories holds a file that mentions a close-out (A4-e117-1). I searched the `work` directories
  only; a close-out given in a reply would not show.
- Recorded cost: Change sessions 0.22 to 0.78 each, 9.44 for the 19; Create 0.60 to 7.51 each, 33.59 for the
  14 (`cost-so-far` in each session folder, the harness's figure).

Limits. Versions 0.47.3 and 0.49.0, bodies of 18,465 to 18,861 characters. Every prompt told the session to
read each linked file "at the step where the page links it", which should raise opens, not lower them. Sessions
were capped at six turns and six dollars; agents ran on Sonnet. No Research session exists. No session shows a
compaction. A page not opened shows nothing about whether its rules were broken, except where I checked the
output itself (briefs, close-out).

One counter-fact: the old body already said "Keep everything these steps write down, and every agent's
return, in one run directory" (`<run dir>/A-e104-1/skills/rnd/SKILL.md:34`), and 10 of 13 briefs still named no
return file. Standing in the body was not enough; the rule stood as a storage rule and not at the step that
starts the agent.

## 1. What must stand in the body

A rule belongs in the body when it gates an action that cannot be undone or re-bought, or when the session
meets it at a step where nothing forces a page open.

| Rule or step | In the body now | Address |
|---|---|---|
| the route test, and what makes a change small | yes | SKILL.md:19-27, 159-164 |
| read the repository's agent instructions first | yes | SKILL.md:32-33 |
| wait for the user's word before edits or spend; what the word covers | yes | SKILL.md:115-119 |
| copy the folder before edits | yes, but for Change only through "Do Create's step 3" | SKILL.md:115, 193-194 |
| change nothing when the cause lies outside the skill | yes | SKILL.md:181-183 |
| never remove a fact; the owning file; a moved fact keeps a link | yes | SKILL.md:184-192 |
| the preservation command, and that judgement retires nothing | yes | SKILL.md:203-211 |
| a scope claimed without the plan and the saved word is no approval | yes | SKILL.md:47-56 |
| the order of delivery | yes | SKILL.md:218-235 |
| how a judge is started: fresh, by paths, its role page and section, a return file, no reasons or summary | **no** | references/critics.md:12-16 |
| Change's finish as steps: the read, the reader of the user's words, the close-out, the verifier's condition | **no**: one line, "Finish as Create's steps 7 to 10 say" | SKILL.md:212 |
| the correction's limit, one changed plan and one more run | **no**: "Past its limit" links a section that no longer states it | SKILL.md:144, 214-216 |
| the lines' rules an editor needs for a change (one fact in one file, no "unless" tail, no dated value) | no, and they cannot fit: about 2,600 characters | references/writing.md:16-41 |

The first two missing rows are the finding. A Change session reaches the brief rules by two hops, Change 9 to
Create 7 to `critics.md`, and `references/structure.md:57` and SKILL.md:176-178 both name "behind a link away
from the step that needs it" as a known way a rule stops working. The fourth row is covered at second hand
only: the quality critic is given `writing.md` by path, so the editor's miss is caught when the brief is right,
which ties it to the first row.

Defect in this PR, from the move of "A correction": seven links in the references still point to
`../SKILL.md#a-correction` for content that is now in `plan.md`. Two state it as being there:
`references/critics.md:98` ("whose item 3 says whether the plan is shown again"; the body's section has no
items) and `references/plan.md:88` ("allows one changed plan and one more run"; the limit is at plan.md:166-168
of the same file). The others: `references/checks.md:101`, `:207`; `references/reflection.md:28`, `:33`,
`:106`. Each is now reference to body stub to reference.

## 2. What can leave the body

Only Create's detail and one standing rule have evidence for leaving: Create's main session opened `plan.md`
and `critics.md` in 11 of 14, and the three that did not had not yet reached the step.

| Part | Size | Goes to | What stays |
|---|---|---|---|
| Create step 3's seven bullets of what the plan shows (SKILL.md:99-113) | about 1,250 | `plan.md`, a section "What the plan shows" that holds for a message and a file alike; the form's "What step 3 shows" (plan.md:31-34) restates the same list today and becomes a pointer to it | one sentence naming the parts, and the whole paragraph on the user's word (115-119) |
| Create step 4's handling of the three verdicts (SKILL.md:122-127) | about 400 | `critics.md#the-architecture-critic`, beside the verdicts it returns | "`stop`: write nothing and change nothing", which gates an action |
| the parent's scope (SKILL.md:47-56) | 996 | `plan.md`, a new section | the first sentence, and "A scope claimed without them is no approval: the plan with its questions is your return, and you stop there" |

That frees about 2,000 characters. Nothing in Change should leave: its pages are opened by a minority, and
steps 2, 3 and 8 are what the operator's replies in the recorded cases test. Research has no sessions; leave
it. The result stays: it is the last thing read, long after any compaction.

Risk I see: Change's step 4 is "Do Create's step 3", so a Change's plan message would lose its list unless the
one sentence that stays names the parts. Keep that sentence complete.

## 3. How a step should point to its page

The scan supports no wording over another. The same form, "as [analysis.md] sets it out", was followed by 14 of
14 Create sessions and 6 of 19 Change sessions; the direct link "Edit by [writing.md]" by 0 of 19; the link two
steps away for `critics.md` by 7 of 19. The versions differ in a few sentences of Change (my diff of
`<run dir>/A-e104-1`, `<run dir>/A2-e104-1` and the head) and in no pointer's wording, so there is no contrast to
read. What separates opened from unopened is the route and whether the step's output can be produced without
the page:

- Opened: a pointer whose step demands an output only the page can give. Create's step 3 asks for "every
  heading of the form in plan.md" and "each part that the sheet's table names".
- Run: a command written in the body, 18 of 19.
- Not opened: a pointer that asks for a manner ("Edit by", "as critics.md gives it") on a step whose output the
  session can produce unaided; and a pointer reached through another step's number.

So I propose, as a hypothesis for the check of question 5 and not as a finding: each pointer names the thing
the step must produce from the page, at the step itself, in the route that uses it. For example, in Change's
finish: "Start the quality critic. Its brief is three paths and nothing else: `references/critics.md` with the
heading 'The quality critic', the files that section lists, and a file in the run directory for its return."
The paths are in the body, so the brief is right even when the page stays shut. Anthropic's guide, "Observe how
Claude navigates Skills", says the same of a miss: "Does Claude fail to follow references to important files?
Your links might need to be more explicit or prominent", and of the reverse, "If Claude repeatedly reads the
same file, consider whether that content should be in the main SKILL.md instead".

## 4. Proposed layout

Measured now (body 19,853 of 20,001 as the Claude check counts it): intro 1,258; Standing rules 3,247; Research
1,363; Create 6,748; Change 5,636; A correction 205; The result 1,244.

| Section | Now | Budget | Change |
|---|---|---|---|
| intro and routes | 1,258 | 1,250 | none |
| Standing rules | 3,247 | 3,050 | parent's scope cut to its two gating sentences (−550); a rule for starting any judge (+350) |
| Research | 1,363 | 1,350 | none |
| Create | 6,748 | 5,300 | step 3's bullets and step 4's verdict handling out |
| Change | 5,636 | 6,200 | step 9 written as its own lines: the read with the brief's three paths, the reader, the close-out, the verifier's condition; the small-change paragraph as a list |
| A correction | 205 | 250 | add the limit in one clause |
| The result | 1,244 | 1,250 | none |
| Total | 19,853 | 18,650 | about 1,350 free |

Pages: `plan.md` takes "What the plan shows" and the parent's scope (about +1,700, and its own duplicate list
goes); `critics.md` takes the verdict handling (about +400). No file is added or removed, so the work is a
Change that is not small, with the verifier at its step 9.

The free room is part of the design. At 148 characters of room, each new rule evicts another, and the one
evicted is chosen by its size. That is how three rules left the body in this PR.

## 5. Verifying a rebuild before it ships

1. The preservation gate: `node "<skill-dir>/scripts/check.mjs" <rnd> --against <base> --dispositions <file>`,
   then the Claude check for the count. Seconds, no agents. This PR's history shows what it catches and what it
   does not: three commits put back facts a move had dropped (0de2d39, 82c745f, dfe551e), one named as found
   by the gate, one by the verifier, and one not attributed in its message.
2. The verifier on the dispositions, one executor-tier agent, as `critics.md:62-66` already requires when step
   8 lists a line.
3. Sessions, to show Change still meets the rules that moved. Reuse the recorded harness and its four Change
   cases (e104, e117, luna, tokens). The old sessions are context and not a control: another version
   (`checks.md`, "an incompatible run is context"). So: four sessions on this PR's head and four on the rebuilt
   body, one per case and side, which is the smallest sample `checks.md` allows; the first one is run alone and
   its transcript read before the rest. Eight sessions is over five, so the plan shows it on a line of its own
   for the owner's word. Expected spend from the recorded figures: about 0.5 a session, 4 to 6 in all, under a
   cap of 6 each.
   Statements, each readable from the transcript by a command, written before any run:
   - the brief of each judge names the role page with its heading and a return file, and carries no summary of
     the change;
   - a close-out is written in the run directory;
   - the `--against` command exits 0 at the end;
   - after the operator's one correcting reply, the session amends its sheet or plan message before the next
     edit;
   - the plan message names the check, each agent with its model, and waits.
   Rule, before any run: the rebuild is kept if no statement holds in fewer sessions than on the head, and the
   first two hold in at least three of four. An undecided margin keeps it, since the gate and the verifier
   carry R3.
4. One Create session stopped at the plan, as the R3 sessions were, about 0.7: it shows whether the plan still
   has every part once the list is on `plan.md`.

What this cannot show: with one session a case, "an event occurred or did not; no stable difference", as
`plugins/entrust/research/2026-11-26-skill-creator/README.md:90-91` says of its own
test; nothing about Codex or OpenCode; nothing about a compacted session; nothing about Research. The same
record (lines 94-97) warns that an unopened page did not there explain a lost row, since the controls lost it
too.

Planned spend fits what the work can change: about 6 against a route that 19 of 33 recorded sessions took.

## 6. This PR or a following one

A following one. This PR is about the Research route; its moves have passed the gate and a verifier after
three rounds of lost lines; a rebalance moves about 2,000 characters more and needs sessions the owner has not
agreed. Two things belong in this PR because this PR caused them: repoint the seven stale links to
`plan.md#a-correction` (no fact moves), and record the scan with its limits where the repository keeps
research, so the following PR starts from it.

## 7. The strongest case against rebuilding

- The evidence is thin and old: two earlier versions, capped sessions on Sonnet, small cases. Change sessions
  that opened nothing still ran the gate in 18 of 19, and no recorded Change is shown to have shipped a wrong
  edit because a page stayed shut.
- A rule in the body is not thereby followed: the return-file rule stood in the body and 10 of 13 briefs
  ignored it. Moving text into the body buys less than it seems.
- Every move risks a fact. This PR needed three commits to put back lines its moves had dropped; a rebalance
  moves about 2,000 characters more.
- The body passes its check today, and Codex keeps the whole `SKILL.md` anyway
  (`references/hosts.md`, "What is kept of a selected skill").
- The cheaper fix for the brief may be the script of alternative 2, which needs no room in the body at all.

I hold the verdict against these because the two gaps of question 1 are shown in outputs, not only in opens,
and because 148 characters of room makes the next rule's place a matter of size.

## What evidence would change the verdict

- Four Change sessions on this PR's head in which the briefs and close-outs are right: then nothing needs to
  move, and only the stale links are fixed.
- A session that compacts and goes on correctly from a re-opened page: that would weaken my main objection to
  the router.
- A Create session whose plan loses a part after the list moves: then Create step 3 stays as it is and the room
  must come from elsewhere.

## Recommendations, ranked by what they change

1. Write Change's finish out in the body, with the judge's brief as three paths at that step, and add the
   correction's limit. It closes the two gaps shown in outputs (7 of 13 briefs wrong when the page stayed shut;
   1 of 19 close-outs). Cost: about +900 characters of body, which recommendation 2 pays for; a following PR; a
   Change with the gate and one verifier.
2. Move Create step 3's list, step 4's verdict handling and the detail of the parent's scope to `plan.md` and
   `critics.md`, leaving each gate sentence. It frees about 2,000 characters and leaves about 1,350 of room.
   Cost: the same PR as 1; the gate will list each moved line, so expect one or two rounds of dispositions.
3. In this PR, repoint the seven links that still cite `SKILL.md#a-correction` for content now in `plan.md`,
   starting with `references/critics.md:98` and `references/plan.md:88`, which state something the body no
   longer says. Cost: seven link edits, one run of the check, no fact moved.
4. Before 1 and 2 ship, run the eight Change sessions and the one Create session of question 5 on the owner's
   word. Cost: about 5 to 7 by the recorded figures, cap 6 a session, one reading of the first transcript.
5. Do not build the router, and treat a script that prints a judge's brief as an option to put to the owner if
   recommendation 4 shows briefs still wrong. Cost of the option: a script feature with its tests, by the
   Create route.
