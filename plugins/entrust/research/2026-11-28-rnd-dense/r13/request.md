# Create case handoff

## The request, as the owner types it (translated from Russian)

```text
Make a skill handoff in entrust. When the context runs out, I type /entrust:handoff (in Codex, $entrust:handoff),
and it gives a note from which a new session continues the work without me: the goal, what was done (commits and changed
files), what is left, which decisions are still mine, and how to check the result.
Only what was verified in this session; mark the unverified as such. No longer than 40 lines.
Print the note in the chat: do not touch files, commit nothing, start no agents.
If an /entrust:orchestrate run is going on, do not restate the card: give the path of its card.md and write that in the new
session /entrust:orchestrate must be invoked again.
It must not start by itself, only on my command.
```
