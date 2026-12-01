# The approved review plan (review v0 on rnd)

- Object: the skill `plugins/entrust/plugin/skills/rnd/` of `/home/user/agent-skills` at commit `08ee1d4`, reviewed as
  an all-added change: base = the empty tree, head = `08ee1d4`. The diff is frozen at
  `/tmp/entrust/agent-skills/run-f9457f71c265/v0/rnd.diff` (sha256 dc866aad6f1aedf15b30e009f3e59b5136e12669a6789e931b1dab8b94adf758),
  made by `git -C /home/user/agent-skills diff $(git hash-object -t tree /dev/null) 08ee1d4 -- plugins/entrust/plugin/skills/rnd`.
  The working tree is at `08ee1d4`.
- The task: `/tmp/entrust/agent-skills/run-f9457f71c265/v0/task/task.md` (the owner's words for what rnd is for) and
  `/tmp/entrust/agent-skills/run-f9457f71c265/v0/task/discussion.md` (the owner's decisions and project rules that
  name rnd). The skill's own text is the author's account, to test.
- Mode: multi. You are the reviewer under a conductor and the coordinator of the review; four direction helpers —
  behavior, necessity, design, tests — run on your briefs, started by the conducting session.
- Where: a subagent this session conducts.
- Checking agents: a critic and a verifier, on your saved draft's printout. No independent target.
- Result: the full record and its page.
- Full record: staged self-review (no comparison reader).
- Agents, started by the conducting session: behavior, necessity and design helpers on Opus; tests helper on Sonnet;
  critic on Fable; verifier on Sonnet.
- Scope and limits: read the whole repository at `08ee1d4`; run `report.mjs` commands and read-only git; write only
  under `<out>` = `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/`; change no file of the repository; post
  nothing. The record's language: Russian for what you write; quotes of the skill stay verbatim.
