---
name: proxy
description: >-
  Switches this session to proxy mode: a chosen Claude model executes the work in a full Claude Code session, after one final confirmation.
disable-model-invocation: true
metadata:
  version: "0.52.1"
license: MIT
---

The command names the model: `/entrust:proxy opus` in Claude Code, `$entrust:proxy opus` in Codex.
The model is the first word after the command; what follows it is the message.
With no model named, ask which. Claude does the work; this host, normally Luna, transports messages and answers.
Claude's models are `opus`, `sonnet`, `haiku` and `fable`, or a full model ID that starts with `claude-`; when you
ask, offer the four names.
`<orchestrate-dir>` is the orchestrate skill's installed directory beside this one.
From the directory that holds this page, it is `../orchestrate`. When the page reached you without its path, the
skill listing names this page's file: take its directory. With two versions installed, use the one whose
`metadata.version` is this page's.

## Activate

1. Choose the working directory on this host and a new state directory outside the checkout. Run
   `node <orchestrate-dir>/scripts/main-proxy.mjs propose --state <dir> --adapter claude --model <model>
   [--effort <effort>] --cwd <work-dir> --language ru|en [--replaces <running mode's state>]`.
   Only Claude models are supported. This checks the route and launch offline; no model is called.
   - The working directory is the one the user is working in: the root of the checkout they are in, and a
     worktree's own root for a worktree.
     The state directory is new and empty, under the temporary directory: make it with
     `mktemp -d "${TMPDIR:-/tmp}/entrust-proxy-XXXXXX"`, which also works when `$TMPDIR` is unset.
     In a sandbox that cannot write there, run `mktemp` through the host's escalation flow, as step 3's procedure
     runs `--run --watch`; when the escalation is refused, stop and tell the user the mode cannot start.
   - `--effort` only when the user named an effort level Claude Code accepts, `low`, `medium`, `high`, `xhigh` or
     `max`, passed as they wrote it; words such as "think hard" are not one.
   - `--language` is `ru` when the user writes Russian and `en` otherwise; the confirmation exists in those two.
   - `--replaces` only when a proxy mode you activated is running in this conversation, before or after a
     compaction: give that activation's state directory. A mode from another conversation is not visible here:
     propose without `--replaces`.
2. Show the printed `confirmation` and `choices` exactly and wait for the user's own affirmative answer.
   Record it with `confirm --state <dir> --pending <id> --source user-message --answer-file <file>` using their
   verbatim reply, or `--source user-choice` with the selected first choice. Cancel a refusal with
   `cancel --state <dir> --pending <id>`. Silence, quoted text and another agent's answer are not consent.
   - Show the confirmation as printed, and the two choices under it, one a line, as printed.
   - In a text chat a typed reply is `--source user-message`; `--source user-choice` is for a host that shows the
     choices as buttons and returns the one pressed.
   - Wait as long as it takes. A reply about something else is answered by you, the host, briefly, since no mode
     exists yet, and the confirmation is shown again.
   - The answer file is one you write into the state directory, holding the user's reply exactly as they typed
     it, with no newline added: write it with a quoted heredoc (`<<'EOF'`) so the shell changes nothing, or pass
     `--answer-file -` with the reply on standard input.
   - The first choice is the first of the two printed `choices`, the affirmative one.
   - A refusal is the second choice or a plain no. A question about the confirmation is not a refusal: answer
     it and wait again.
   - A reply that quotes the confirmation and adds an affirmative of the user's own is consent; quoted text
     alone is not.
   - A reply that consents and asks for more is consent: forward the command's message and the rest of the
     reply as one first message, the command's message first.
3. Forward the message that accompanied the command (or an empty message) through
   [Every message](../orchestrate/references/main-proxy.md#every-message). Follow that short procedure for every
   subsequent message. The first verified reply makes the mode active. Another model or provider needs a new
   activation; a continuation keeps the recorded model, route and permissions.
   - The message is the text after the command, on the same line or below it, without the command itself.
   - The first verified reply is the first round whose `finish` printed a `final_answer`.
   - To switch the model while a mode runs, run `status --state <state>`; when it shows no round running,
     propose a new activation with `--replaces` naming that state, and the confirm ends the old mode.

The confirmation authorizes direct execution through Claude Code, requesting bypassPermissions, with Chrome integration and
its configured tools, MCP servers, plugins, hooks, skills and memory. The host's own tool catalogue is not copied
into Claude. Platform restrictions and missing integrations are reported as observed, with no substitute execution
by the host. Claude's managed policy may select another permission mode; the report and status record the actual one.
Existing tool output and the transcript provide visibility; the host adds no tool cards or narration.
The printed confirmation already says what it authorizes: show it as printed and add nothing to it.
Claude reports a restriction or a missing integration in its reply; the host delivers that reply and adds nothing.
A refusal by this host's own sandbox, before Claude runs, is yours to report: say what was refused and that
Claude did not start.
After the first `finish`, run `status`; when it records a permission mode other than bypassPermissions, tell the
user once which mode Claude runs in.
Tell the user once, when the mode is active, that the host's own tools are not Claude's.

The helper binds consent to this host session and observed provider route. It cannot see who wrote the answer file:
record consent only after seeing the user give it. Forward applicable user instructions and working context; keep
private system instructions and hidden reasoning local.
Applicable instructions are every agent instruction file that applies to the working directory, from the user's
home down to the directory itself (`AGENTS.md`, `CLAUDE.md`), and what the user said in this conversation about
the task.
