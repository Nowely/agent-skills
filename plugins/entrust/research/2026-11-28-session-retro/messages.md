# The owner's words for the session retro

Paraphrased in English by the coordinator from the owner's messages, never verbatim, as the owner allows (item 16).

## 2026-11-28

1. Beyond closing round 13, the owner cares most about rnd's effectiveness and the coordinator's experience that lives
   in its context: a skill run in a clean context would be worse because of the curse of knowledge, so that experience,
   the clarifications discussed included, should be put on paper. Points to take into account: a text need not be
   frozen to release, quality is the aim, and the owner may give a number of rounds; the insights of working together
   count, as with the critic of direction; too many decisions came to the owner, who then used the recommended ones;
   the skill should let a session correct the direction of the conversation; working well with text and wording is
   still to be learned, perhaps with something deterministic; a reflection on the session's experience should fix
   it; recording decisions as ADRs is right.
2. The owner approved closing PR 121 to its release package and the five agents of this retro (two session readers,
   the ADR critic, the critic of direction, the privacy reader).
3. The owner approved the merge of PR 121 and the critic of direction's plan, steps 1 to 8, with its agents; the model
   for the fork sessions was not named, so they run on Opus.
4. Leaving for some hours, the owner asked the coordinator to decide by the recommendations meanwhile and to
   continue once the usage quota is restored.
5. The owner asked for the goal of the absence to be stated, and added that it should also cover the further
   reflection and the rest of the experience put on paper, not only the fork test ([goal.md](goal.md)).
6. The owner framed the work: rnd is a meta-skill, a skill for developing a skill while working on it, which lets the
   agent improve itself, become aware of itself, and put that behaviour into text so it can be reproduced. Reflection
   is the most important part of the skill; effective work on a skill's development is the second.

## 2026-11-29

7. On the closing report, the owner asked why the stop lives in `AGENTS.md` when a session applying rnd elsewhere
   has no access to it, and reminded the coordinator that the decisions recommended and discussed with a critic are
   the coordinator's to take, so the owner is not needed for them.
8. The owner approved the next steps (the retro comparison) and asked for a pull request, which is
   [Nowely/agent-skills#123](https://github.com/Nowely/agent-skills/pull/123), opened as a draft while work continues.
9. The owner named the main problem: learning to move experience out of a session or a context onto paper
   effectively, keeping its essence. One idea: whether a compaction makes the agent regress, still doing its tasks as
   well, and so what a compaction keeps and what its summary says.
10. The owner's idea: knowing what a compaction loses of the current experience, build a mechanism against it, for
    example a subagent started right after the compaction to recover what was lost.
11. The owner does not want to be bound to one host, so no hooks, at least for now: a mechanism against what a
    compaction loses must work on any host.
12. The owner asked for the status against the goals, the progress, and a rough time to finish.
13. The owner gave the word for the recoverer's stage 2 as recommended: three arms of three Opus sessions, a
    preflight, a critic of the rule, an evaluator, a confirmer and a privacy reader.
14. The owner asked the coordinator not to think about the tag and the release, and to put out one more intermediate
    version soon.
15. The owner allowed a patch version for it.
16. The owner allows their messages to be saved in the records without asking, so long as it is not verbatim and is in
    English.
17. The owner had no objection to removing the prepare-feedback step from rnd's retro, and asked for it to be done as
    recommended.
18. The owner: in this session there is no need to compact before the quota ends, since compaction loses the
    experience itself; once that problem is solved, sessions will compact more often, because compaction saves
    context and so costs less quota at a cold start after the reset. No new session is started without need: when the
    quota fills, the work goes on in the current session, which holds a task still to be solved.
19. The owner: a separate requirements file read at the plan is not needed, since the coordinator already records the
    owner's words in the messages files; that debt is closed. The owner asked for the critic of direction.
20. The owner gave the word for the cold-start test of the goal (about 5 agents and 10 to 20 Opus sessions), and
    took the recommended values:
    - the threshold of half or more stays;
    - the model by weight stays, and goal item 4 is closed;
    - the auditor on a Change with no sessions stays as it is until the test shows a miss;
    - the number of rounds is named in the first plan, to be tested;
    - "the coordinator writes no skill text" stays a practice and does not become a rule;
    - the recoverer is closed as a mechanism;
    - the lines that round 10's fresh reader marked idle stay, and that debt is closed;
    - goal item 5 is deferred until after the test;
    - goal item 6 and the text-quality comparison are deferred, as a separate line of work after the test.
21. The owner gave the word to write the two candidate lines (the stop named before the run's next round, and the
    auditor on a Change), and to read the test's cases and marks for privacy and track them. Then comes a talk on the
    results and the next steps: a status, the results and recommendations, with a critic of direction recommended.
22. The owner suggested that this work also needs its reflection run.
23. The owner gave the word for the three next steps in order: close this run at round 17 and release 0.52.2; one
    real, unstaged use of rnd by a fresh session on owed work, then the Retro route on it; one design for the live
    half of reflection, with "nothing" as an option.
