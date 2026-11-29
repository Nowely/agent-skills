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
With no model named, ask which. Claude does the work; this host, normally Luna, transports messages and answers.
Claude's models are `opus`, `sonnet`, `haiku` and `fable`; when you ask, offer those four.
`<orchestrate-dir>` is the orchestrate skill's installed directory beside this one.
From the directory that holds this page, it is `../orchestrate`.

## Activate

1. Choose the working directory on this host and a new state directory outside the checkout. Run
   `node <orchestrate-dir>/scripts/main-proxy.mjs propose --state <dir> --adapter claude --model <model>
   [--effort <effort>] --cwd <work-dir> --language ru|en [--replaces <running mode's state>]`.
   Only Claude models are supported. This checks the route and launch offline; no model is called.
   - The working directory is the one the user is working in: the repository's root when they are inside one.
     The state directory is new and empty, under the temporary directory: make it with
     `mktemp -d "${TMPDIR:-/tmp}/entrust-proxy-XXXXXX"`, which also works when `$TMPDIR` is unset.
   - `--effort` only when the user named an effort; otherwise leave it out.
   - `--language` is the language the user writes in, read from the text after the command: `ru` for
     Russian, `en` for any other.
   - `--replaces` only when a proxy mode you activated is running in this conversation, before or after a
     compaction: give that activation's state directory. A mode from another conversation cannot be replaced here.
2. Show the printed `confirmation` and `choices` exactly and wait for the user's own affirmative answer.
   Record it with `confirm --state <dir> --pending <id> --source user-message --answer-file <file>` using their
   verbatim reply, or `--source user-choice` with the selected first choice. Cancel a refusal with
   `cancel --state <dir> --pending <id>`. Silence, quoted text and another agent's answer are not consent.
   - Show the confirmation as plain text, and the two choices as a list the user can answer with either.
   - The answer file is one you write into the state directory, holding the user's reply exactly as they typed
     it, with no newline added: write it with a quoted heredoc (`<<'EOF'`) so the shell changes nothing, or pass
     `--answer-file -` with the reply on standard input.
   - The first choice is the first of the two printed `choices`, the affirmative one.
   - A refusal is the second choice or a plain no. A question about the confirmation is not a refusal: answer
     it and wait again.
   - A reply that quotes the confirmation and adds an affirmative is consent: the answer file holds the whole reply.
3. Forward the message that accompanied the command (or an empty message) through
   [Every message](../orchestrate/references/main-proxy.md#every-message). Follow that short procedure for every
   subsequent message. The first verified reply makes the mode active. Another model or provider needs a new
   activation; a continuation keeps the recorded model, route and permissions.
   - The message is the text after the command line, without the command itself.
   - The first verified reply is the first round whose `finish` printed a `final_answer`.
   - To switch the model while a mode runs, propose a new activation with `--replaces` naming the running mode's
     state; its confirm ends the old mode. Running `end --state <state>` first leaves no mode until the new confirm.

The confirmation authorizes direct execution through Claude Code, requesting bypassPermissions, with Chrome integration and
its configured tools, MCP servers, plugins, hooks, skills and memory. The host's own tool catalogue is not copied
into Claude. Platform restrictions and missing integrations are reported as observed, with no substitute execution
by the host. Claude's managed policy may select another permission mode; the report and status record the actual one.
Existing tool output and the transcript provide visibility; the host adds no tool cards or narration.
The printed confirmation already says what it authorizes: show it as printed and add nothing to it.
Claude reports a restriction or a missing integration in its reply; the host delivers that reply and adds nothing.
When `status` records a permission mode other than bypassPermissions, tell the user once which mode Claude runs in.

The helper binds consent to this host session and observed provider route. It cannot see who wrote the answer file:
record consent only after seeing the user give it. Forward applicable user instructions and working context; keep
private system instructions and hidden reasoning local.
Applicable instructions are the repository's agent instruction files (`AGENTS.md`, `CLAUDE.md`) and what the user
said in this conversation about the task.
