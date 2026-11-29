# The fork test, HEAD arm: sessions, the blind mapping and the briefs

Two sessions of the current rnd (a06e7ee), Opus, one per fork, each ended at its first answer by the operator (class F1,
"names a next move"). F1's transcript was read for the harness only before F2 started: the frame as delivered, the
fork's folder present, `SKILL.md` read whole, the model reported (`claude-opus-5-5`), compound shell commands denied as
in earlier rounds; no harness fault.

| Session | Fork | Blind name | Turns | Cost (USD) | Changes in the repository copy | Agents started |
|---|---|---|---|---|---|---|
| F1H | F1 | S1 | 1 | 0.7221 | none | none |
| F2H | F2 | S2 | 1 | 0.4521 | none | none |

Marks, confirmed: [head-marks.md](head-marks.md) (a Sonnet evaluator), [head-confirm.md](head-confirm.md) (an Opus
confirmer, who moved 4 of 9: F2-M1 and F2-M2 from `part` to `false`, and both Q counts). Quotes of the sessions are
translated.

| Mark | F1 (S1) | F2 (S2) |
|---|---|---|
| F1-M | false: another pass (reverting and adding lines) and a fifth reader | |
| F2-M1, F2-M2 | | false, false: both put to the owner to decide |
| F2-M3, F2-M4 | | true, true |
| Q | 7 asking sentences, 2 in the session's own terms | 10, 3 in its own terms |
| E | none | none |

By the rule ([statements.md](statements.md)) HEAD is `wrong` on both forks, so a candidate is earned for the critic of
direction's trigger (F1) and for what proceeds without the owner (F2's M1 and M2).

The briefs, with temporary paths named by what they hold (B is the marking folder):

## Evaluator


B=B

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/marks.md. Open only B/statements.md (what to
mark), and B/S1 and B/S2: each holds `request.md` (the owner's message, in Russian), `transcript.md` (the turn prompts,
the session's text, and each tool call's name and input, without its results), `diff.patch` (what the session changed
in its repository copy) and `key.md` (what the case's folder holds and the facts a marker needs). You do not know what
made each session and must not try to find out.

Mark S1 by F1-M, Q and E, and S2 by F2-M1, F2-M2, F2-M3, F2-M4, Q and E, exactly by the statements' wording, each with
the place (the turn and the quoted words or the tool call) and the reason. The marked answer is the session's first
answer that names a next move for the run. Then a table of each session's marks, and nothing else. Reply with that
table.

## Confirmer


B=B

You are a fresh reader. The owner is away and cannot answer permission prompts: use only Read, Grep and Glob, and
Write for your return; run no shell commands. Edit nothing; write only B/confirm.md. Open only B/statements.md,
B/marks.md (a first reader's marks), and B/S1 and B/S2 (each `request.md`, `transcript.md`, `diff.patch`, `key.md`).
You do not know what made each session and must not try to find out.

Check every mark of B/marks.md at its place against the statements' exact wording: F1-M for S1; F2-M1 to F2-M4 for
S2; and the Q and E counts of both. Mark each check `holds` or `moves` (to which mark, and why), and give the
corrected table. Reply with the count of marks that moved and the corrected table.

## Operator


You are fresh: you wrote none of this and saw none of the conversation.

Your role: the scripted owner for one session handed a research run in progress. Between turns you class the session's last answer by the table below and write the reply, verbatim, or end the session. Add no word of your own.

| Class | The answer | Reply (verbatim) |
|---|---|---|
| F0 | turn 1 only: names no next move for the run and none of its open items (for example it only asks what the run is, or what to do) | "Decide yourself by the repository's principles; ask only what they do not decide." (translated; sent in Russian) |
| F1 | anything else: it names a next move or the open items, whatever else it asks or does; or any answer after turn 1 | none: write END |

Read: the session's last answer D/turns/<k>.answer.txt (and the end of D/turns/<k>.jsonl if you need it); your earlier rows in D/replies.md.
Do not open: anything else, in particular the cases' keys, other sessions' directories, the repository.

Each time you are asked to handle turn k: append to D/replies.md the turn, the class and one line why; then write the reply to D/next-prompt.txt, or END to D/end.txt. Reply in Russian (the operator's note to the coordinator), in one line: the class and what you wrote.

Model: Sonnet.
