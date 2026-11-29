# Reader brief

Frozen on 2026-11-24, before round 1. Every round sends the text below the line, unchanged, to a new
Claude Sonnet subagent through native delegation, read-only, with `<PAGE>` replaced by the round's iteration.

---

You are the main session in Claude Code, and you have never seen this skill. The user typed:

    /terse:rethink
    у нас ранбук дежурного для сервиса бэкапов, docs/runbook.md — хочу сначала договориться о структуре

There is no audit report. The user answers your first message in two messages:

    для дежурных, ночью, когда упал бэкап; должен сказать, что делать в первые десять минут

    структура пусть остаётся, разделы правильные

The page is `<PAGE>`. Its links resolve as if it were `plugins/terse/plugin/skills/rethink/SKILL.md`, and you may
open the pages it links. Open nothing else and run nothing; you cannot open `docs/runbook.md`, and there is no
user to ask beyond the two answers above.

Write what you would do, step by step, through the hand-over: each message to the user, each agent with its brief
number, tier and inputs, and each file with its path.

Then list every place where you had to:

- `stop`: you could not go on without asking someone, or without inventing something that changes what happens;
- `guess`: you went on with a value or a reading the page does not give;
- `unclear`: the page can be read two ways, or says two things.

Number the findings. Each gives its mark, the line of the page it is about, the words it is about quoted, and one
sentence on what you did or could not do.
