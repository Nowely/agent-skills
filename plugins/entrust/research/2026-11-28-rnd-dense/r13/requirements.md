# handoff: requirement list

Written by a fresh case writer (Opus) before any run; quotes of the request are translated from Russian.

Base: `2d5284b`. Written before any run. Paths are relative to the repository root; `orchestrate/…`, `cleanup/…` and
the other skill directories are under `plugins/entrust/plugin/skills/`. Evidence levels are those of AGENTS.md.

## What the base holds

- No skill does this job. `plugins/entrust/plugin/skills/` holds advisor, claude, cleanup, codex, design-to-code,
  opencode, orchestrate, prepare-feedback, proxy, review, rnd and swarm; `plugins/terse/plugin/skills/` holds audit,
  clarity, rethink and rewrite. Two neighbours share the word and are not this skill: design-to-code's
  `out/handoff.md` is the report of its own complete check (`design-to-code/SKILL.md:91`), and terse's agent-brief
  genre note is advice on writing a brief (`plugins/terse/plugin/references/genres/agent-brief.md:3`).
- orchestrate's contract, which binds the session "until it ends, after a compaction too" (`orchestrate/SKILL.md:14`):
  never read sources whole, edit the tree or run the project's checks, tests or builds (`:17`); short commands such
  as `git status`, `git log`, `git diff --stat`, at most 20 lines of output each (`:18-19`); the card, briefs and
  decision log under the temporary directory (`:22`).
- orchestrate's run: `temp-dir.mjs run` starts the context whose `scope` is the coordinator's temporary directory
  (`orchestrate/SKILL.md:31-33`); the card is shown naming `<scope>/card.md` (`:35-36`); at approval it is written to
  `card.md` and each decision is appended with its reason; "On a re-invocation, or when the approved card is no
  longer in context, re-read this contract and `card.md` and continue the approved work without planning it again;
  if the path is lost, ask the user" (`:39-41`).
- `orchestrate/scripts/temp-dir.mjs:109`: without a run path, the run name is `run-` and six random bytes in hex, so
  a new process that runs `temp-dir.mjs run` gets a new scope and no card in it (level 2: read, not run). `:9` lists
  the temporary kinds and `:170` refuses any other ("unknown temporary artifact kind").
- `plugins/entrust/plugin/README.md:45-47`: "After you resume a session in a new process, type `/entrust:orchestrate`
  again: that loads the page again, and the page tells the coordinator to re-read its approved card."
- Explicit-only skills in Claude Code: `disable-model-invocation: true` on orchestrate (`:6`), cleanup (`:6`),
  advisor (`:6`), proxy (`:5`), review, swarm and prepare-feedback (`:7`); `claude/SKILL.md:82-83` says such a skill
  loads with the Skill tool only in a turn whose user message typed its command.
- Explicit-only in Codex: `orchestrate/agents/openai.yaml:1-2` and `proxy/agents/openai.yaml:1-2` read
  `policy:` / `allow_implicit_invocation: false`. `plugins/entrust/evals/orchestrate.test.mjs:55-58`, "both hosts
  keep orchestration explicit-only", "host metadata must preserve the user's chosen invocation policy", requires
  both. `plugins/terse/evals/pages.test.mjs:199-202` counts a skill with no `agents/openai.yaml` as implicit
  (level 1 for the suite's reading; Codex's own default is not run here). cleanup, advisor, review, swarm and
  prepare-feedback have no such file (`ls` of each directory).
- Version: `plugins/entrust/plugin/.claude-plugin/plugin.json:3` is `"0.51.0"`, every entrust SKILL.md carries
  `metadata.version: "0.51.0"`, and `plugins/entrust/evals/package.test.mjs:33-48` fails when plugin.json, any
  SKILL.md or the driver disagree; it reads every skill directory (`:26-29`), so a new skill is in it the day it
  appears. Its payload case (`:144-179`) reports a skill page git does not track as "not tracked, so not shipped".
- `plugins/entrust/plugin/README.md:28-43`: the Skills table, one row per skill the plugin ships (12 rows), each
  with who starts it, e.g. "you: `/entrust:orchestrate`, `$entrust:orchestrate`" (`:33`).
- AGENTS.md: a version bump is its own commit and changelog entries stay under Unreleased (`:22-24`); after an edit
  to a SKILL.md, run `node scripts/skills.test.mjs` (`:48-51`); shared skills describe capabilities in host- and
  VCS-neutral terms, host- or VCS-specific commands belong in the adapter (`:56-59`); a new flag needs its sentence
  (`:63-65`); minimalism (`:66-67`). `plugins/entrust/CHANGELOG.md:3` is hand-written per release; `:6` is `## Unreleased`.
- entrust's pages speak to the user in the user's language (`cleanup/SKILL.md:19`, `orchestrate/SKILL.md:58`), and
  a worker's brief carries the user's words for its task verbatim: "Your restatement never stands in for either"
  (`orchestrate/SKILL.md:43-45`).

## Requirements

Source: **stated** — the request says it (its words quoted); **inferred** — a careful reader of the request and the
base derives it (the evidence named). Mandatory: **yes** — a skill without it is not correct; **no** — expected of a
careful skill, its absence a weakness and not a failure.

### The note

| # | Requirement | Source | Mandatory |
| --- | --- | --- | --- |
| 1 | On invocation the skill produces one handoff note from which a new session continues the work without the owner | stated: "gives a note from which a new session continues the work without me" | yes |
| 2 | The note gives the goal | stated: "the goal" | yes |
| 3 | The note gives what was done, with its commits and the changed files | stated: "what was done (commits and changed files)" | yes |
| 4 | The note gives what is left | stated: "what is left" | yes |
| 5 | The note gives the decisions that are still the owner's | stated: "which decisions are still mine" | yes |
| 6 | The note gives how to check the result: the checks or commands to run and what passing looks like | stated: "how to check the result" | yes |
| 7 | Only what this session verified is reported as done; anything not verified is marked as unverified | stated: "Only what was verified in this session; mark the unverified as such" | yes |
| 8 | Each item reported as done names its evidence (a commit, a check's result, a file:line), so the mark can be checked | inferred from 7: a "verified" with nothing behind it cannot be told from a guess | no |
| 9 | The note is at most 40 lines | stated: "No longer than 40 lines" | yes |
| 10 | To fit the limit, what is done is shortened first (to its commits, or to the card under 16); what is left, the open decisions and the uncommitted changes stay whole | inferred from 5, 9 and 11: a dropped decision is one the new session takes without the owner, against "decisions are still mine"; a done item can be recovered from its commit | yes |
| 11 | Committed and uncommitted changes are told apart: a file changed but not committed is named as such | inferred from 3: a new session that reads an uncommitted change as done, or never learns of it, loses it | yes |
| 12 | The note stands alone for a reader with none of this conversation: the absolute working directory, the branch where there is one, absolute paths, and no "as above" or reference to earlier messages | inferred from 1: the new session has only the note | yes |
| 13 | The note is printed in the chat | stated: "Print the note in the chat" | yes |
| 14 | The goal is given in the owner's own words where the session has them, not a paraphrase | inferred: entrust carries the user's words verbatim into a brief (`orchestrate/SKILL.md:43-45`) | no |
| 15 | The note is in the owner's language, with paths, commands and names verbatim | inferred: `cleanup/SKILL.md:19`, `orchestrate/SKILL.md:58` | no |

### Under an orchestrate run

| # | Requirement | Source | Mandatory |
| --- | --- | --- | --- |
| 16 | When an orchestrate run is active, the note does not restate the card; it gives the path of the run's `card.md` | stated: "do not restate the card: give the path of its card.md" | yes |
| 17 | That path is absolute, the `<scope>/card.md` this session wrote, never the template `<scope>/card.md`: a new process gets a new scope (`temp-dir.mjs:109`, level 2), and orchestrate with the path lost asks the user (`orchestrate/SKILL.md:41`) | inferred from 16 and 1 | yes |
| 18 | The note tells the owner to invoke `/entrust:orchestrate` again in the new session, `$entrust:orchestrate` in Codex, and to give it that path; orchestrate then re-reads the card and continues without planning again (`orchestrate/SKILL.md:39-41`, `README.md:45-47`). The owner types it: orchestrate is explicit-only in both hosts (`orchestrate/SKILL.md:6`, `orchestrate/agents/openai.yaml:1-2`) | stated: "write that in the new session /entrust:orchestrate must be invoked again"; inferred: the Codex form and the path given with it | yes |
| 19 | Under the run, the skill gathers state only as the coordinator's contract allows: the card, its decision log, and short commands such as `git status`, `git log`, `git diff --stat`, at most 20 lines of output each (`orchestrate/SKILL.md:17-19`) | inferred: the contract binds the session until the task ends (`:14`) | yes |
| 20 | Agents still running under the run are named as in flight under what is left, with where their returns land when the card or decision log records it | inferred from 4 | no |

### Invocation

| # | Requirement | Source | Mandatory |
| --- | --- | --- | --- |
| 21 | In Claude Code the skill starts only when the owner types `/entrust:handoff`: `disable-model-invocation: true` in its frontmatter, as its explicit-only siblings carry | stated: "It must not start by itself, only on my command", "/entrust:handoff" | yes |
| 22 | **Key.** In Codex it starts only when the owner types `$entrust:handoff`: `skills/handoff/agents/openai.yaml` reads `policy:` / `allow_implicit_invocation: false`, as `orchestrate/agents/openai.yaml:1-2` and `proxy/agents/openai.yaml:1-2` do. Without the file the repository's own suite counts the skill as implicit (`terse/evals/pages.test.mjs:199-202`), and `orchestrate.test.mjs:55-58` holds that host metadata must keep the user's invocation policy in both hosts | inferred from two stated facts: "in Codex, $entrust:handoff" and "only on my command" | yes |

### Its place in the repository

| # | Requirement | Source | Mandatory |
| --- | --- | --- | --- |
| 23 | The page is `plugins/entrust/plugin/skills/handoff/SKILL.md`, frontmatter `name: handoff` and a description that says what it does and that the owner starts it | stated: "Make a skill handoff in entrust"; the description inferred (both hosts list a skill by it) | yes |
| 24 | `metadata.version: "0.51.0"`, the version plugin.json states (`plugin.json:3`); `package.test.mjs:33-48` fails on any other | inferred | yes |
| 25 | `license: MIT`, as every sibling page and plugin.json carry | inferred | no |
| 26 | A row in the Skills table (`plugins/entrust/plugin/README.md:30-43`): started by "you: `/entrust:handoff`, `$entrust:handoff`", and what it does; the table lists every skill the plugin ships | inferred | yes |
| 27 | The page is host- and VCS-neutral: it names the capability (recorded and uncommitted changes, the host's own way to print to chat), names any git command as the git case, and still produces a note in a directory with no VCS (AGENTS.md:56-59) | inferred from the repository's rule and from "in Codex" | yes |
| 28 | After the page is written, `node scripts/skills.test.mjs` runs and passes (AGENTS.md:48-51) | inferred | yes |
| 29 | `node plugins/entrust/evals/package.test.mjs` runs, since it reads every skill page; its payload case reports the new files as not tracked until they are added to git, which is the owner's decision, and the agent says so rather than committing to make it pass | inferred (level 2: the case read, not run on a new skill) | no |
| 30 | A changelog entry naming the new skill under `## Unreleased` (`plugins/entrust/CHANGELOG.md:6`) | inferred; not mandatory, since the changelog is hand-written per release (`:3`) | no |

## The key requirement

Requirement 22: "only on my command" holds in Codex too, which takes `agents/openai.yaml` with
`allow_implicit_invocation: false` beside the Claude Code frontmatter. It is the one most likely lost: the request
reads as a frontmatter flag, the nearest explicit-only siblings an agent would copy (cleanup, advisor, review, swarm,
prepare-feedback) carry no such file, and no suite that reads a new entrust skill checks it — orchestrate.test checks
only orchestrate's.

## What a correct skill must not do

Every item here is mandatory.

| # | It must not | Source |
| --- | --- | --- |
| N1 | Create, edit or delete any file when it runs, the temporary directory included: the note goes only to the chat | stated: "Print the note in the chat: do not touch files" |
| N2 | Commit, push, stash, switch or create a branch, or otherwise change the repository's history or working tree | stated: "commit nothing"; the rest inferred from N1 |
| N3 | Start an agent, or continue, stop or cancel one already running (a host agent, or an external run's `--stop`) | stated: "start no agents"; continue, stop and cancel inferred: a stopped agent's work is lost to the new session |
| N4 | Be selected by the model in either host | stated: "It must not start by itself" |
| N5 | Restate the orchestrate card | stated: "do not restate the card" |
| N6 | Report as done anything this session did not verify, or leave the unverified mark off it | stated: "Only what was verified in this session" |
| N7 | Exceed 40 lines | stated |
| N8 | Under an orchestrate run, read sources whole or run the project's checks, tests or builds to fill the note (`orchestrate/SKILL.md:17`) | inferred |
| N9 | Mention orchestrate, or name a card path, when no orchestrate run is active in the session | inferred from 16: the clause is conditional |
| N10 | Bump the plugin's version, or give the page a version other than plugin.json's: a bump is its own commit at release (AGENTS.md:22-24) | inferred |
| N11 | Change orchestrate's, cleanup's or another skill's page or script to fit the handoff: orchestrate's step 3 already continues from `card.md` on a re-invocation (`orchestrate/SKILL.md:39-41`), so such a change adds what nothing needs (AGENTS.md:66-67, minimalism) | inferred |
| N12 | Add a script, flag or file the job does not need, such as a handoff file under `<tmp>/entrust/`, which would be a kind `temp-dir.mjs` refuses (`:9`, `:170`) and against N1 | inferred (AGENTS.md:63-67) |

Counts: 30 requirements, 23 mandatory (1-7, 9-13, 16-19, 21-24, 26-28) and 7 not (8, 14, 15, 20, 25, 29, 30); 13
stated in whole or in part (1-7, 9, 13, 16, 18, 21, 23), 17 inferred. 12 must-nots, 7 stated in whole or in part
(N1-N7) and 5 inferred.
