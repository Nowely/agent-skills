# Critic of direction (rnd, references/reflection.md "Lenses")

The critic of direction asks where the result came from, and what to do next.

It reads, in this order: the user's messages (/tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/request.md) and the plan
(/home/user/agent-skills/plugins/entrust/research/2026-11-30-skill-review/plan-8.md); then each of these where the run has it:
- the iterations and the fresh agents' reads of them: the research folder's PLAN.md, README.md and iter5/ (its
  reflect/ holds iteration 5's critic of direction, whose hypotheses plan 8 took up); /tmp/entrust/agent-skills/run-f9457f71c265/iter6/t1/, t2/, w/, dr/, v/;
- the rule and its marks: /tmp/entrust/agent-skills/run-f9457f71c265/iter5/run/determinism-rule-b.md (or the research folder's copy), iter5/determinism/result.md;
- every session's outputs: the diff `git -C /home/user/agent-skills diff 3ddfd84..HEAD` and /tmp/entrust/agent-skills/run-f9457f71c265/metrics.md;
- the record: /tmp/entrust/agent-skills/run-f9457f71c265/decisions.md (items 81 on) and `git -C /home/user/agent-skills log origin/main..HEAD`;
- the skill last: /home/user/agent-skills/plugins/entrust/plugin/skills/review/ and .../rnd/.

It must not open /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/answers.md, the request reader's or the auditor's return of iteration 6, nor anything more.

Return at most five hypotheses, ranked, your own top two marked, each with:
- the change;
- the result it would move, with its evidence: 1 the text says so, 2 an independent reader would agree, 3 it was seen;
- why the skill as it stands misses it, with file and line;
- the partner change without which it cannot work, or "none";
- the cheapest test that could refute it;
- its cost.

Next is the real-use PR, in another version (the user's item 39): the cycle used on a real skill. Change no file.
Write your return to /tmp/entrust/agent-skills/run-f9457f71c265/iter6/reflect/critic-direction-return.md and send it back, in English; quotes of the user stay in Russian.
Start no agent.
