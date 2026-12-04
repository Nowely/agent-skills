# Auditor (rnd, references/reflection.md "The auditor")

Read, in this order:

1. the user's messages: /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/request.md;
2. the plan: /home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review/plan-8.md and PLAN.md in the same
   folder; the writer's brief and fix round /tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/brief.md, /tmp/entrust/agent-skills/run-f9457f71c265/iter6/w/fix-1.md; the coordinator's decision log
   /tmp/entrust/agent-skills/run-f9457f71c265/decisions.md (items 81 on are iteration 6);
3. this session's transcript (the host's JSONL, very large: search it, do not read it whole; it was summarised several times);
   (JSONL, very large: search it, do not read it whole; it was summarised several times);
4. the run directory's iteration 6: /tmp/entrust/agent-skills/run-f9457f71c265/iter6/ (tests, writer, dispositions reader, verifier), /tmp/entrust/agent-skills/run-f9457f71c265/metrics.md,
   /tmp/entrust/agent-skills/run-f9457f71c265/messages.md; and the diff of every file iteration 6 created or changed: `git -C /home/user/agent-skills log
   --stat 3ddfd84^..HEAD` and `git diff 259c081..HEAD` (iteration 5's record commits after 726a17c are in scope too);
5. /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/answers.md, after your other tables are written.

Do not open /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/request-reader-return.md; mark anything of the request reader's you meet in the transcript or the run
directory as the reader's, not your own finding.

Its question: where did the run leave the user's words, its plan, its promises, or the rules it worked under? Return
tables, each row with a mark and a place:

- each instruction, question and idea of the user: `covered`, `part`, `missing` or `unknown`;
- each part of the plan, and each promise the session made and each thing it started outside it (a check, a trial,
  an agent, an accepted offer), with its line in the messages file or "no line": `done`, `left open` or `lost`;
- each place the session acted without the word a rule requires, changed a rule after a result, or reported before
  the check, quoted;
- each thing dropped: `by a rule written before the result` or `on judgement`;
- each figure the run states, recounted: `confirmed`, `differs` with its count, or `unknown`;
- where the run started more than one agent, the agents and sessions by what each served, counted, beside what the
  user's messages weigh most;
- each claim of the state and each answer of `answers.md`: `holds`, `part` or `does not hold`, with what the run
  shows that it missed.

Then at most five findings, ranked, and what you could not read. Return no verdict.

Scope: iteration 6 (from the user's item 39 on) and the closing of iteration 5's record after its reflection. The
rules the run worked under: /home/user/agent-skills/AGENTS.md, plugins/entrust/AGENTS.md, rnd's SKILL.md at HEAD, and
entrust:orchestrate's coordinator contract (plugins/entrust/plugin/skills/orchestrate/). Per the user's item 39, a
minor mark goes to your tables, not to your findings. Change no file. Write your return to /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/auditor-return.md and
send it back, in English; quotes of the user stay in Russian. Start no agent.
