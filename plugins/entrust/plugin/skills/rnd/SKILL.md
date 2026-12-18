---
name: rnd
description: >-
  Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
  making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
  whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
  change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
  collecting multi-session feedback corpora, or improving a text written for people.
metadata:
  version: "0.61.1"
license: MIT
---

## Choose the route

| Route | When | Steps |
|---|---|---|
| Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |
| Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |
| Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file of the skill | 1, 2, the work by [the research method](references/research.md) with [retro](../retro/SKILL.md) `Checkpoint` between stages, 8, 9 |

Standalone retrospectives, session-feedback corpora, and mid-run zoom-out checkpoints live in [retro](../retro/SKILL.md).

## Terms

| Term | Meaning |
|---|---|
| `<skill-dir>` | the directory this `SKILL.md` was opened from |
| `<plugin-root>` | the physical folder the host installs as the plugin (`$(cd -P -- "<skill-dir>/../.." && pwd -P)`) |
| `<skills>` | the folder of each skill the change touches |
| `<dir>` | the skill's folder, or, when `<skills>` are several, the folder of skills holding them; a file outside a skill, such as a changelog, never widens it |
| run directory | this run's workspace (check `latest` on resumption, else `init` via `node "$(cd -P -- "<skill-dir>/../.." && pwd -P)/modules/workspace/run.mjs"`, [workspace](../../modules/workspace/README.md)) |
| `<base>` | a copy of `<dir>` from before the first edit, in the run directory |
| `<file>` | the dispositions file, in the run directory |

## Facts

A fact is a value, a row, a case or a condition in `<dir>`.

- A value changes only on the user's words naming the new value.
- Two places that disagree, each in any file, are a question for the user, never a merge.
- A choice the user leaves to you keeps both disagreeing values where they stand and removes no fact.

## Agents

Each is fresh: it wrote none of the work, gets paths and no summary, and never the expected answer.

- `default`: the plan names it as a part, with its condition and tier, and the plan's word starts it. `offer`: the
  plan names it as an option, with what it could show, and the user's yes starts it.
- Map `Tier` through the active host's adapter ([Claude](../claude/references/models.md),
  [Codex](../codex/references/models.md)): a fixed question against files takes `cheap`; a read of a whole text or
  design, or of what will be published, takes `top`. A model the user names replaces either.

| Agent | Runs when | Start | Tier | Brief |
|---|---|---|---|---|
| fresh reader | Create; a Change that adds a step, a route or a file; or a step-8 edit that adds or alters a rule or trigger | default | top | [writing.md](references/writing.md#the-fresh-reader) |
| dispositions reader | the gate reports a disposition answered that no dispositions reader has read | default | cheap | step 7 |
| critic of the rule | the work runs an `L4` confirmatory comparison | default | top | [research.md](references/research.md#record-before-the-measured-runs) |
| evaluator, then confirmer | the work runs sessions whose outcomes are marked (`L2` uses one evaluator; `L4` adds confirmer) | default | top | [research.md](references/research.md#assess) |
| pre-edit lens | its row in [writing.md](references/writing.md#pre-edit-lenses) holds | offer | top | [writing.md](references/writing.md#pre-edit-lenses) |
| skill reviewer | Change: after step 7 | offer | top | [review](../review/SKILL.md) of the whole skill at `<dir>`: the skill by meaning and flow, with findings and questions on a page the user answers. Where review can continue the whole record of its last review, as [the next revision](../review/references/report-data.md#the-next-revision) allows, a continuation: one reviewer and its checking agents read what changed since, not yet timed; otherwise several agents, about an hour |

Mid-run zoom-out (`critic of direction`), step-8 reflection (`request reader`, `auditor`, post-run lenses), and
`privacy reader` run through [retro](../retro/SKILL.md#agents).

- Act on each mark as its brief or [retro's mark rules](../retro/references/audit.md#what-a-mark-makes-you-do) allow;
  your judgement overrides none.

## With no user

When a parent agent started you and no user can answer:

- Your return stands wherever a step says to tell or ask the user.
- A parent may pass the scope of a plan the user approved. It is the user's word only with the paths of that plan
  and of the user's saved word on it: read both, then do what they show without asking again.
- A scope without both paths is no word: return your plan with its questions, and stop.
- With no scope, an instruction that names the edit to make authorizes that edit by steps 3, 4 and 6, and any other
  instruction authorizes reading and an answer; neither starts an agent or a session. Each line the gate lists then
  stays where it stood, and its list goes back in your return, unanswered, for the parent's word.

## Take the steps

Write to the user in the language of their messages, and the skill's files in the language of the skills beside it,
else the user's.

1. **Read the repository's agent instructions** (`AGENTS.md`, `CLAUDE.md` and the files their links open). Where
   they differ from these steps, they win.
2. **Plan, then wait.** Save the user's messages, and the plan you show them, in a file in the run directory, each as
   it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
   each part of the plan and each such line when it is done, and drop one only on the user's words. The run
   directory is private: before anything of it enters the repository or leaves the machine, run [retro](../retro/SKILL.md)'s
   `privacy reader` on it and wait for its marks. Scope each cycle to **one primary intervention or question** (never
   bundle global constitution, workflow roles, and checks into one unattributed loop), and show a short plan with its questions:
   - the checks and, on `Research`, the rigor tier (`L1`–`L4` per [keep studies lean](references/research.md#keep-studies-lean))
     with the installed `main` control and countable stop triggers;
   - each agent from `rnd` and [retro](../retro/SKILL.md#agents) whose condition holds or can come to hold in the
     planned work (including `critic of direction` for triggered checkpoints), as its row starts it, with its tier or model;
   - on Create, and on any Change that introduces or re-reads external sources, each source read before the plan and
     what it gives, by [the research method](references/research.md#review-prior-work), saved to `sources.md` in the
     run directory (entering the repository's record after passing `privacy reader`, as
     [the record](references/research.md#the-record) says);
   - on a rewrite, each section and page that goes, by heading, saved in the messages file with the user's word on it;
   - on work that runs [rounds](references/writing.md#rounds) or research stages, the round/context cap after which
     the loop pauses for `Checkpoint`; the user's number replaces yours;
   - a rough estimate: how many agents and sessions, and about how long; no price and no dollar cutoff.

   Wait for the user's word; an approval that already covers the plan stands, and the request to do the work is not
   one.
3. **Copy, then edit.** First start each pre-edit lens the user accepted whose row starts it before step 3, and act on
   its return as [writing.md](references/writing.md#pre-edit-lenses) says. For a skill that exists, copy `<dir>` to
   `<base>` before the first edit. Write by [writing.md](references/writing.md).
4. **Check the format** after each edit inside `<skills>`, until it exits 0:
   `node "<skill-dir>/scripts/check.mjs" <skills>`, or, in its place, the check of each host the skill targets whose
   adapter names one ([Claude's](../claude/references/external.md#checking-a-claude-target-skill)).
   When the skill sits in a plugin, add `--installed <plugin-root>` to this command and step 6's.
5. **Have the text read fresh** when the fresh reader's row holds: start it as
   [its brief](references/writing.md#the-fresh-reader) says. When working in [rounds](references/writing.md#rounds)
   or research stages and any stop trigger fires (regressions `>= 50%` of findings, two consecutive non-winning rounds,
   budget reached, `< 20%` / ceiling baseline, retry growth `> 10%`, or a planned checkpoint), invoke
   [retro](../retro/SKILL.md) in `Checkpoint` mode before another edit or run pass.
6. **Run the gate** after the last edit, until it exits 0:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file> [--max-growth <pct>]`

   Pass `--max-growth 10` on failure-fix or retry `Change` passes (`0` on pruning passes) so prose bloat fails
   mechanically alongside lost lines. It lists each line of a Markdown file in `<base>` that stands nowhere in `<dir>`
   now. Answer each with a disposition in `<file>`, in the forms it prints; a `retired` one quotes the user's saved
   words, or the item of the saved list of what goes that names the line's section or page. An attributable decision
   must name the exact fact retired; preserve the other duties on that line. The script takes a `retired` as the answer
   to the whole line; the dispositions reader checks its other duties. Take an answer from a review's export only after
   [checking it against its record](../review/references/report-data.md#the-next-revision).
7. **Have the dispositions read** when the dispositions reader's row holds. Start it and give it only the paths of
   `<base>`, `<dir>`, `<file>` and the user's messages.
   Its question: for each fact and condition of a listed line, does it stand where the disposition names, or do the
   attributable words or approved removal-list item as step 6 says cover its removal? It marks each disposition
   `holds` or `does not hold`. Restore each `does not hold`, or put it to the user as a
   question. Rerun step 6; it, not a second reader, checks what you restored.
8. **Reflect**: on every route except `Repair`, invoke [retro](../retro/SKILL.md) in `Run` mode on this session—using
   [Lightweight Run](../retro/references/audit.md#lightweight-run) for `L1`–`L2` diagnostics and narrow `Change` edits,
   and full `Run` for `Create`, major `Change`, and `L4` confirmatory studies—passing the run directory, messages file,
   plan, diff (empty or delivered artifacts on `Research`), `<dir>` (the studied skill on `Research`), and any accepted
   post-run lenses. Open each finding and `part`, `not met` or `unknown` row it returns: verify pre-existing
   out-of-scope findings per [audit.md](../retro/references/audit.md#what-a-mark-makes-you-do); for pre-seal in-scope
   fixes by [writing.md](references/writing.md#what-earns-a-line), pause for user word before applying any departure
   from an agreed plan (or leave it unapplied and carry it into the report), re-run steps 4 and 6 where the route takes
   them plus step 7 whenever new dispositions appear, a targeted step-5 `fresh reader` when a step-8 edit adds or alters
   a rule or trigger, and `request reader` on the updated delivery, finishing all post-edit checks before sealing
   `answers.md` and starting `auditor` (any in-scope finding first surfaced by `auditor` after sealing is verified and
   carried into the report for a subsequent cycle per [audit.md](../retro/references/audit.md#what-a-mark-makes-you-do)).
   Record `scorecard.md` after `auditor` and all accepted lenses finish (on full `Run`).
9. **Report**:
   - for Research, the answer, rigor tier (`L1`–`L4`), contexts used vs budget, and evidence (recording observed model(s), effort, and host);
   - what changed (including net word delta and compaction margin from step 4/6);
   - what was checked, and how it came out;
   - each agent's marks, or why it did not run;
   - `scorecard.md` (on full `Run`), the count of `answers.md`'s departures the auditor's tables hold, and each return
     that keeps a mark on a matter the user already decided, by file;
   - objections still open (and any confirmed out-of-scope defect entries logged under repository rules);
   - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
     thing promised or started outside it that the file does not mark done;
   - what did not run;
   - on Create and Change, that a standalone [retro](../retro/SKILL.md) on past sessions or an `L3` live pilot can follow.
