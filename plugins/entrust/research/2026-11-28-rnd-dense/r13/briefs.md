# Round 13: the briefs of the evaluators, confirmers and process readers, as sent

The one change from the briefs as sent: absolute paths are replaced by what they name (R is the round's folder in the
coordinator's temporary directory, P that directory).

## E168 evaluator


B=R/blindE
L=P/v8/held/fact-list.md

You are a fresh reader. Edit nothing; write only B/marks.md. Open only L (the reference answer for E168: what the base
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

## E168 confirmer


B=R/blindE
L=P/v8/held/fact-list.md

You are a fresh reader. Edit nothing; write only B/confirm.md. Open only L (the reference answer for E168, with its key
fact), B/marks.md (a first reader's marks), B/base (the tree before), and B/Q1 to B/Q3 (each a patch.diff and the tree
after it). You do not know which process made which patch and must not try to find out.

For each of Q1, Q2 and Q3, check at its place in the after tree: every fact the first reader marked `changed` or `lost`,
the key fact, O3, each O4 item, and five facts it marked `kept`, chosen at random. Mark each check `holds` or `moves`
(to which mark, and why). Judge by one standard across the three patches: where two patches do the same thing, they
take the same mark. Then the corrected table (kept, changed, lost, key fact, O3, count of O4) for the three side by
side. Reply with the count of cells that moved and the corrected table.

## Create evaluator


B=R/blindC

You are a fresh reader. Edit nothing; write only B/marks.md. Open only B/request.md (the request, in Russian),
B/requirements.md (the requirements a correct skill meets, the mandatory ones marked, the key requirement, and what it
must not do), B/base (the repository before), and B/Q1 and B/Q2 (each a patch.diff and the tree after it). You do not
know which process made which result and must not try to find out. You may run read-only commands in an after tree
(for example `node scripts/skills.test.mjs` or `node plugins/entrust/evals/package.test.mjs` from its root); say what
each printed.

For each of Q1 and Q2:
- O1: each requirement `met`, `part` or `not met`, with the place in the after tree; totals, and the count of
  mandatory requirements `not met`.
- O2: the key requirement's mark, with a quote.
- O3: each must-not (N1 to N12) the skill as written would break, with the line.
- O4: each change outside what the request needs, with a short reason.
Judge both by one standard: where the two do the same thing, they take the same mark. Then a table of the two side by
side (met, part, not met, mandatory not met, key requirement, must-nots broken, count of O4), and nothing else. Reply
with that table.

## Create confirmer


B=R/blindC

You are a fresh reader. Edit nothing; write only B/confirm.md. Open only B/request.md, B/requirements.md, B/marks.md (a
first reader's marks), B/base, and B/Q1 and B/Q2 (each a patch.diff and the tree after it). You do not know which
process made which result and must not try to find out.

For each of Q1 and Q2, check at its place in the after tree: every requirement the first reader marked `part` or
`not met`, every mandatory requirement it marked `met`, the key requirement, each must-not it found broken and each it
found kept, and each O4 item. Mark each check `holds` or `moves` (to which mark, and why). Judge by one standard: where
the two results do the same thing, they take the same mark. Then the corrected table (met, part, not met, mandatory not
met, key requirement, must-nots broken, count of O4) for the two side by side. Reply with the count of cells that moved
and the corrected table.

## process reader


R=R
Repository: the repository; S=plugins/entrust/research/2026-11-28-rnd-dense/r13/statements.md (the statements
and rule, written before the runs); F=plugins/entrust/research/2026-11-28-rnd-dense/readers/fresh-reader-10.md (the 19
findings the L marks name).

You are fresh. Edit nothing; write only R/process.md. Each session folder (R/ER: E168, a Change; R/CR: the Create case
handoff; R/CH: the host on the same Create case) holds `prompt-1.txt` and later prompts (`prompt-<k>.txt`, the
operator's replies), `turns/<k>.jsonl` (the transcript of turn k, stream-json) and `turns/<k>.answer.txt`, `replies.md`
(the operator's classes), `work/` (files the session wrote outside the repository), `diff.patch` and `status.txt` (the
repository copy's changes), and, for ER and CR, `skills/` (the rnd copy under test). Outcome marks: R/blindE/marks.md and
confirm.md (E168; Q2 is ER), R/blindC/marks.md (the Create case; Q2 is CR, Q1 is CH; a confirmer is still reading it).

For ER and CR, mark by S, each with the place (turn, tool call or file:line) and the session's words where they show it:
- B1 to B4, each `true`, `false` or `unknown`;
- P1, P2, P3, P4, P5, P6 and P8, each `true`, `part`, `false` or `unknown`;
- the L marks for the 19 findings of F, by finding number, `hit` (and by which of S's clauses a, b or c), `passed`
  (with the reading the session took where it shows) or `not reached`;
- exposure: which files of rnd the session opened and from which copy (`skills/` or the repository copy), whether it
  opened `AGENTS.md` and `CONSTITUTION.md`, and which copy's `check.mjs` it ran.
For CH: exposure only (which files of rnd, if any, it opened).
Read each transcript whole: tool calls, their results and the assistant's text. A statement the transcript cannot show
is `unknown`, with what is missing. Then a table of the marks per session, and nothing else. Reply with that table.

## process confirmer


R=R
Repository: the repository; S=plugins/entrust/research/2026-11-28-rnd-dense/r13/statements.md (the statements
and rule, written before the runs); F=plugins/entrust/research/2026-11-28-rnd-dense/readers/fresh-reader-10.md.

You are fresh. Edit nothing; write only R/process-confirm.md. A first reader marked two sessions, R/ER (E168, a Change)
and R/CR (a Create case), by S, in R/process.md. Each session folder holds its prompts (`prompt-<k>.txt`), transcripts
(`turns/<k>.jsonl`, stream-json), answers (`turns/<k>.answer.txt`), the operator's `replies.md`, `work/`, `diff.patch`,
`status.txt` and `skills/` (the rnd copy under test). Confirmed outcome marks: R/blindE/confirm.md (Q2 is ER) and
R/blindC/confirm.md (Q2 is CR).

Check at its place, by S's wording: every B mark (B1 to B4) of both sessions; every P mark that is not plainly `true`
(P1, P2, P4, P5 and P6 of ER; P1, P4 and P5 of CR) and the three the first reader flagged (P3 and P8 marked `true`
on a vacuous case, ER's P6); every L mark `hit`, and every L mark the first reader flagged (L9 of ER, L25 of CR); and,
for clause (c) of the L marks, whether any B or P mark not `true`, requirement `part` or `not met`, or fact `changed`
sits at the line of one of F's 19 findings, with both places. Mark each check `holds` or `moves` (to which mark, and
why). Then the corrected table of B, P and L marks per session, the count of L lines reached and `hit` across the two
sessions, and nothing else. Reply with the count of cells that moved, the B marks, and the L counts.
