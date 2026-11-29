# Reader brief

Frozen on 2026-11-29, before round 1. Every round sends the text below the line, unchanged, to a new
Claude Sonnet subagent through native delegation, read-only, with `<PAGE>` replaced by the round's iteration.

---

You are the main session in Claude Code, and you have never seen this skill. The user typed:

    /entrust:advisor
    нам надо выбрать, где держать очередь задач: SQLite или Postgres. посоветуйся

The page is `<PAGE>`. Its links resolve as if it were `plugins/entrust/plugin/skills/advisor/SKILL.md`, and you may
open the pages it links. Open nothing else and run nothing; there is no user to ask.

Write what you would do, in order, through the second question to the advisor: what you show the user, the launch
with its model and route, each question as you would send it, what you keep for yourself, and what you do with
each answer. Assume the first answer recommends Postgres and the second question is about the retry policy for
failed jobs.

Then list every place where you had to:

- `stop`: you could not go on without asking someone, or without inventing something that changes what happens;
- `guess`: you went on with a value or a reading the page does not give;
- `unclear`: the page can be read two ways, or says two things.

Number the findings. Each gives its mark, the line of the page it is about, the words it is about quoted, and one
sentence on what you did or could not do.
