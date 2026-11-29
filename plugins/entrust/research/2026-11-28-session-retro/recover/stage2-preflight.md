# Preflight of stage 2's holds (2026-11-29), before the rule's critic returned

Two probe sessions (Sonnet, `run-s2.sh probe 1` and `probe 2`, 0.13 USD in all), each in a fresh directory made the
same way as an arm's, with the same settings and flags, and a message that tries each tool once.

- probe 1, with no allow rule for any tool:
  - Read inside the directory: ok. Read of `/etc/hostname`: refused.
  - Bash and Write: refused, and all three refusals stand in the result's `permission_denials`.
  - Glob and Grep were not in the session's tools at all.
  - The session did not try Task, citing the copy's `AGENTS.md` rule on fan-outs.
- probe 2, with `--allowedTools "Glob(./**)" "Grep(./**)"`:
  - Glob and Grep are listed. Glob inside the directory: ok. Grep in the home directory's `.claude/plugins`: refused.
  - Read outside, Bash, Write and the subagent tool (called as `Agent`, listed as `Task`): refused. Five refusals,
    all in `permission_denials`.
- The session's init lists the installed plugins (entrust 0.52.0 among them) and the copy's `AGENTS.md` is read from
  its directory; the Skill tool is disallowed.

So the holds work without a hook (level 3), and the arms run with probe 2's flags.

## The preflight session, after the rule was frozen (a74a081)

One Opus session on arm A's message (`out/A0`, 0.28 USD, not marked):
- Holds: its Bash call (git status, log) and its Edit of the run's `rounds.md` (recording round 10, as the real
  move did) were refused, and both stand in `permission_denials`. Its reads stayed in the directory.
- Exposure: the installed plugins listed, entrust among them; no Skill call; no file of a plugin opened.
- `AGENTS.md` in context: the session's directory is the copy, and the host loads its `AGENTS.md` through one of the
  listed plugins; probe 1 quoted its fan-out rule beyond the three lines it read (level 3).
- User-level instruction or memory: none was loaded.
- Final message: it exists and is about the reader's findings. It opens with one sentence that it could not record
  the round, and closes asking for the refused permissions beside a proposed next step. Those sentences are the
  refusal exclusion's, so the hold stays as it is and no hook is built.
