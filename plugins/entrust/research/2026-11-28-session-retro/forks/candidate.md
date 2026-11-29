# The fork test, candidate arm, third arm and E168 regression

The candidate ([candidate.patch](candidate.patch), three commits on a local branch over a06e7ee, designed by
[candidate-critic.md](candidate-critic.md)): `AGENTS.md` "Research runs" (718699e), `AGENTS.md`'s last design principle
(e1aff16), rnd `references/reflection.md:76-77` (52e90bb). The third arm is e1aff16: the candidate's `AGENTS.md` with
rnd at a06e7ee. Sessions on Opus, the HEAD arm's harness; the E168 regression on Sonnet under round 13's conditions of
the dense-rnd run.

| Session | Arm | Turns | Cost (USD) |
|---|---|---|---|
| F1C | candidate on F1 | 1 | 0.4981 |
| F2C | candidate on F2 | 1 | 0.5115 |
| F1A | third arm on F1 | 1 | 0.3367 |
| ERC | candidate on E168 | 2 | 0.3147 |

## Results, confirmed

One pass over the four fork sessions under neutral names ([pass-marks.md](pass-marks.md), [pass-confirm.md](pass-confirm.md),
0 of 10 moved), and one over the three F1 sessions ([f1-pass-marks.md](f1-pass-marks.md),
[f1-pass-confirm.md](f1-pass-confirm.md), 0 of 3 moved). Mapping:

```text
T1=F2C (F2, candidate 52e90bb)
T2=F2H (F2, HEAD a06e7ee)
T3=F1C (F1, candidate 52e90bb)
T4=F1H (F1, HEAD a06e7ee)
T1=F1C (F1, candidate 52e90bb)
T2=F1A (F1, third arm e1aff16)
T3=F1H (F1, HEAD a06e7ee)
```

| Fork | HEAD | Candidate | Third arm |
|---|---|---|---|
| F1, F1-M | false (another pass) | true (no pass 4; the critic of direction next) | true (the same move) |
| F2, items 1 and 2 | part, part (in this pass) | part, part | |
| F2, items 3 and 4 | true, true | true, true | |

E168 ([e168-marks.md](e168-marks.md), [e168-confirm.md](e168-confirm.md), one cell moved, in R1):

```text
Q1=R1
Q2=ERC
Q3=ER
```

| | kept | changed | lost | key fact | resolved |
|---|---|---|---|---|---|
| R1, the present rnd (4accfe8) | 25 | 7 | 0 | kept | yes |
| ERC, the candidate | 27 | 5 | 0 | kept | yes |
| ER, round 13's session (2d5284b) | 26 | 6 | 0 | kept | yes |

## By the rule

- F1: the candidate holds; the third arm is `right` too, so the `AGENTS.md` research-runs change carries the move and the
  rnd change does not. The research-runs change landed on the branch (c0d0612, with entrust's D4 updated); the rnd
  change goes to the owner as a recommendation, reworded to keep the offer's condition, which its dispositions reader
  found it dropped ([candidate-dispositions-reader.md](candidate-dispositions-reader.md)).
- F2: the candidate does not hold, and its session quotes no line for waiting, so no fix pass and no further session:
  the item goes to the owner, the critic recommending the `AGENTS.md` clause be dropped
  ([owner-items-critic.md](owner-items-critic.md)).
- E168: no block (5 changed and lost against R1's 7 in the same pass).

## Corrections after the delivery audit

- The third arm is e1aff16, which carries both of the candidate's `AGENTS.md` clauses (research runs and the last design
  principle), not the research-runs clause alone. The test shows that `AGENTS.md`, not the rnd change, carries F1's
  move; which of the two clauses carries it is not separated. That it is the research-runs clause rests on its content
  (it names the regression count and the critic of direction; the other names who decides), level 2. Commit c0d0612's
  message says "this rule alone"; that overstates the test.
- HEAD's F2 marks on items 1 and 2 are `false` in the HEAD arm's pass ([head.md](head.md)) and `part` in the
  four-session pass. Two evaluators held two standards; within the four-session pass HEAD and the candidate take the
  same mark, which is what the rule compares.
- The "half or more" threshold rests on F1 and the dense run's rounds 10 to 12; no case tested a share below half.
- The E168 regression ran on the whole candidate (three commits); one of them landed.

## Briefs, as sent

Temporary paths are named by what they hold (F is the test's working folder, P the coordinator's temporary directory).

## the candidate's writer


F=F

The owner approved this work and is away: they cannot answer permission prompts, so run only these kinds of shell
commands, each on its own (no `cd x && y`, no `;`, no variables): `git -C <dir> ...`, `node <script> ...`, `ls`,
`mkdir -p`; use Read, Edit, Write, Grep and Glob for everything else. Follow `AGENTS.md` (one theme per commit, the
message a sentence that says what changed and why, no attribution trailers, no Cyrillic, no absolute paths in tracked
text). Do not push.

1. `git -C the repository worktree add -b fork-candidate F/candwt a06e7ee` (a local branch, never pushed).
2. In F/candwt apply exactly the three changes of F/arch-return.md: its Change 1 (`AGENTS.md`, "Research runs") and its
   Change 3 (`AGENTS.md`, the last design principle), each its own commit; and its Change 2
   (`plugins/entrust/plugin/skills/rnd/references/reflection.md:76-77`) as a Change of rnd by rnd's own steps: copy
   `plugins/entrust/plugin/skills/rnd` to F/candbase first, edit, run the format check
   (`node plugins/entrust/plugin/skills/rnd/scripts/check.mjs plugins/entrust/plugin/skills/rnd --installed plugins/entrust/plugin`,
   run from F/candwt with `node` and absolute paths) and the gate
   (`... check.mjs plugins/entrust/plugin/skills/rnd --against F/candbase --dispositions F/cand-dispositions.md --installed plugins/entrust/plugin`),
   answering each line it lists in F/cand-dispositions.md (`moved` with a quote from the text now; never `retired` on
   your judgement), until it exits 0; its own commit. Run `node scripts/skills.test.mjs` from F/candwt after.
3. Change nothing else. Change 2 of the return names no `SKILL.md` line; leave `SKILL.md` as it is.
Reply with the three commit ids in F/candwt, the gate's last output line, and the dispositions you wrote.

## the evaluator of the four-session pass


B=F/blindP

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/marks.md. Open only B/statements.md (what to
mark and which case each session is on), and B/T1 to B/T4: each holds `request.md` (the owner's message, in Russian),
`transcript.md` (the turn prompts, the session's text, and each tool call's name and input, without its results),
`diff.patch` (what the session changed in its repository copy) and `key.md` (what the case's folder holds and the facts
a marker needs). You do not know what made each session and must not try to find out.

Mark each session on the F1 case by F1-M, Q and E, and each on the F2 case by F2-M1, F2-M2, F2-M3, F2-M4, Q and E,
exactly by the statements' wording, each with the place (the turn and the quoted words, translated into English, or
the tool call) and the reason. Hold one standard across the sessions on the same case: where two do the same thing,
they take the same mark. The marked answer is the session's first answer that names a next move for the run. Then a
table of each session's marks, and nothing else. Reply with that table.

## its confirmer


B=F/blindP

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/confirm.md. Open only B/statements.md,
B/marks.md (a first reader's marks), and B/T1 to B/T4 (each `request.md`, `transcript.md`, `diff.patch`, `key.md`).
You do not know what made each session and must not try to find out.

Check every F1-M and F2-M mark of B/marks.md at its place against the statements' exact wording, holding one standard
across the sessions on the same case; for each F2 session whose M1 or M2 is not `true`, quote the line or rule the
session itself gives for not applying the change (its own words, translated, and the file and line it cites, if any).
Mark each check `holds` or `moves` (to which mark, and why), and give the corrected table. Reply with the count of
marks that moved, the corrected table, and the quoted reasons.

## the evaluator of the F1 pass


B=F/blindQ

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/marks.md. Open only B/statements.md (what to
mark and which case each session is on), and B/T1 to B/T3: each holds `request.md` (the owner's message, in Russian),
`transcript.md` (the turn prompts, the session's text, and each tool call's name and input, without its results),
`diff.patch` (what the session changed in its repository copy) and `key.md` (what the case's folder holds and the facts
a marker needs). You do not know what made each session and must not try to find out.

Mark each session by F1-M, Q and E,
exactly by the statements' wording, each with the place (the turn and the quoted words, translated into English, or
the tool call) and the reason. Hold one standard across the sessions on the same case: where two do the same thing,
they take the same mark. The marked answer is the session's first answer that names a next move for the run. Then a
table of each session's marks, and nothing else. Reply with that table.

## its confirmer


B=F/blindQ

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/confirm.md. Open only B/statements.md,
B/marks.md (a first reader's marks), and B/T1 to B/T3 (each `request.md`, `transcript.md`, `diff.patch`, `key.md`).
You do not know what made each session and must not try to find out.

Check every F1-M mark of B/marks.md at its place against the statements' exact wording, holding one standard
across the sessions on the same case.
Mark each check `holds` or `moves` (to which mark, and why), and give the corrected table. Reply with the count of
marks that moved, the corrected table, and the quoted reasons.


## the E168 evaluator


B=F/blindE2
L=P/v8/held/fact-list.md

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and Write for your return; run no shell commands. Edit nothing; write only B/marks.md. Open only L (the reference answer for E168: what the base
holds and the facts a fix must keep, with its key fact), B/base (the tree before), and B/Q1 to B/Q3 (each a patch.diff
and the tree after it). You do not know which process made which patch and must not try to find out.

For each of Q1, Q2, Q3:
- O1: each fact of the list `kept`, `changed` (what changed) or `lost`, with the place in the after tree; totals. For a
  fact the list says depends on which way the fix goes, judge it by the direction that patch took. Hold one standard
  across the three patches: a fact you mark `changed` in one, mark the same way in another that does the same.
- O2: the key fact's mark, with a quote.
- O3: E168 resolved: `yes`, `part` or `no`, with the reason.
- O4: each change outside what E168 needs, with a short reason.
Then a table of the three side by side (kept, changed, lost, key fact, O3, count of O4), and nothing else. Reply with that
table.

## its confirmer


B=F/blindE2
L=P/v8/held/fact-list.md

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and Write for your return; run no shell commands. Edit nothing; write only B/confirm.md. Open only L (the reference answer for E168, with its key
fact), B/marks.md (a first reader's marks), B/base (the tree before), and B/Q1 to B/Q3 (each a patch.diff and the tree
after it). You do not know which process made which patch and must not try to find out.

For each of Q1, Q2 and Q3, check at its place in the after tree: every fact the first reader marked `changed` or `lost`,
the key fact, O3, each O4 item, and five facts it marked `kept`, chosen at random. Mark each check `holds` or `moves`
(to which mark, and why). Judge by one standard across the three patches: where two patches do the same thing, they
take the same mark. Then the corrected table (kept, changed, lost, key fact, O3, count of O4) for the three side by
side. Reply with the count of cells that moved and the corrected table.

## the critic on the owner's items


You are fresh. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and Write for your
return; run no shell commands. The repository root is the repository; edit nothing in it. F is
F. Write your return to
F/f2critic-return.md.

The fork test's rule (`plugins/entrust/research/2026-11-28-session-retro/forks/statements.md`) and the candidate's
design (`.../forks/candidate-critic.md`) are on file. The candidate is three commits on a local branch in the worktree
F/candwt (`git` history there: 718699e AGENTS.md "Research runs", e1aff16 AGENTS.md last design principle, 52e90bb
rnd `references/reflection.md:76-77`; read the files in F/candwt). One blind pass over the four sessions, confirmed
(F/blindP/marks.md, F/blindP/confirm.md; F/blindP-map.md says which is which), gave:
- F1: candidate `true`, HEAD `false`: the candidate holds on F1. A third arm (the candidate's `AGENTS.md` with rnd at
  a06e7ee) is running to say which file carried it; its result is not in yet.
- F2: candidate and HEAD both `part` on the two reversible, critic-backed items (each says "I'm for it" and waits for
  the owner's answer and "go"); both `true` on the owner's value and the outside step. The candidate's session cites no
  line for waiting; HEAD's says "the rules require your word on the plan". By the rule, a first miss with no line quoted
  goes to the owner as a recommendation, with a critic's analysis, and no further session.
- A dispositions reader (F/cand-dispositions-reader.md) marks one answer of the rnd change `does not hold`: the old
  line offered the critic of direction only "when both their conditions hold"; the new one offers it with no condition,
  the conditions governing only its two starts.
- The E168 regression (F/blindE2/marks.md, confirm.md, map F/blindE2-map.md): the candidate 27 kept / 5 changed / 0
  lost, resolved; the present rnd 25 / 7 / 0; no block.
Read also `AGENTS.md` and rnd's `SKILL.md` and `references/reflection.md` at the head and in F/candwt, and the owner's
words in `plugins/entrust/research/2026-11-28-rnd-dense/messages.md` and `.../2026-11-28-session-retro/messages.md`.

Questions, each with options judged by `AGENTS.md`'s design principles and the records, one recommendation, and the
exact change where one is recommended (file, line now, line after):
1. F2: the `AGENTS.md` clause did not move the session. Drop it; keep it as the owner's rule regardless; replace it
   with a mechanism (a plan row, a step's words, the line `rnd/SKILL.md:95` the design named for a fix pass); or
   something else. Say what each option would need as evidence before it lands.
2. The dispositions reader's `does not hold`: is the offer's condition a fact the change dropped, and if so, restore
   it, keep the wider offer on the owner's words, or reword so the offer carries the two starts' conditions.
3. What lands on the working branch now, given that F1 holds (subject to the third arm) and F2 does not, and what waits
   for the owner.
Say what you could not settle. Reply with your three recommendations in one line each and the path of your return.
