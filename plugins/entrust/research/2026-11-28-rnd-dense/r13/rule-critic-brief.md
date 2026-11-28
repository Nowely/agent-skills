# Round 13: the brief of the critic of the rule, as sent

The one change from the brief as sent: absolute paths are replaced by what they name (P is the coordinator's temporary
directory).

# Critic of a trial's rule: read round 13's statements once, before any run

You are fresh. The repository root is the repository. Edit nothing in it. P is
P. Write your return to
OUT=P/v10/r13/rulecritic-return.md, and open under P only the files named here.

The draft: P/v10/r13/statements-draft.md. It is to test `plugins/entrust/plugin/skills/rnd/` as it stands, in three
Sonnet sessions, and decide whether the branch merges. It follows a recommendation in
`plugins/entrust/research/2026-11-28-rnd-dense/returns/critic-of-direction-round12.md` (read its "Steps, in order"),
which the owner approved.

Read: the draft; rnd's `references/research.md` whole (its sections on statements, controls, the stopping rule and
reading the first transcript are the measure); the run's `rounds.md` and the statements, marks and process files of
rounds 2, 4 and 7 (`e168/`, `create/`); `readers/fresh-reader-10.md` (the 19 lines); the harness:
P/v7/harness8/bsession.sh, P/v7/harness8/run-turns.sh and the operator brief P/v9/K2/operator-brief.md.

Your question, once: will this rule, as written, decide the merge and nothing else, without a statement that cannot be
marked from a transcript and a patch, a control that does not control, a threshold chosen after the fact, or a loop?
For each statement and each clause of the rule: `keep`, `reword` (the line after), or `remove` (why). Settle the three
"Known limits" (keep the harness's prompt line or fix it; keep the operator's R2 or change it for a plan that names
agents; Sonnet only or one session on a stronger model), judged by comparability with rounds 2, 4 and 7 against what
the merge needs. Add a statement only where the merge cannot be decided without it, and say why. Say what you could
not settle. Reply with the count of keep / reword / remove, your answers on the three limits, and the path of OUT.
