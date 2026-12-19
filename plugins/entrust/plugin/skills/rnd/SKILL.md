---
name: rnd
description: >-
  Creates a skill for an agent or changes one: its SKILL.md, description, references and scripts, including
  making one from a workflow or a session and fixing one after feedback or a failed run. Also researches skills:
  whether one works, meets its requirements or beats another, and why it failed. Not for reviewing code, a pull request or a
  change to a skill's text, explaining how a skill works, running existing evals with no question to decide,
  collecting multi-session feedback corpora, or improving a text written for people.
metadata:
  version: "0.62.0"
license: MIT
---

## Choose the route

| Route | When | Steps |
|---|---|---|
| Create | a new skill, or a rewrite of a whole one | a rewrite: all; a new skill: all but 6 and 7 |
| Change | an instruction added, removed, moved or reworded; a script's behaviour changed; an edit the request does not name | all |
| Repair | an edit the request names that alters no instruction and no script's behaviour: a typo, a link | 1, 3, 4, 6, 9; a line the gate lists makes it a Change: return to step 2 |
| Research | a question about a skill: whether it works, meets its requirements or beats another, or why it failed; changes no file of the skill | 1, 2, the work by [the research method](references/research.md) including [rounds](references/writing.md#rounds), 8, 9 |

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

A fact can be a value, case, condition or row. Preserve each **obligation** it carries, including
triggers, exceptions, permissions and rare routes. Check the user’s decisions, contracts, callers
and tests. A method is binding when explicitly chosen or depended on. Ask before changing a
guarantee or resolving conflicting requirements. Keep both readings until the owner decides.

Within an approved edit you may replace a mechanism or drop redundant guidance. Show what still
protects the result. A missing source or a line unused in one example does not prove redundancy.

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
| critic of the rule | the work runs a confirmatory comparison | default | top | [research.md](references/research.md#record-before-the-measured-runs) |
| evaluator, then confirmer | the work runs sessions whose outcomes are marked | default | top | [research.md](references/research.md#assess) |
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
   `privacy reader` on it and wait for its marks. Say what you will do and why, and show a short plan with its questions:
   - the checks;
   - each agent from `rnd` and [retro](../retro/SKILL.md#agents) whose condition holds or can come to hold in the
     planned work, as its row starts it, with its tier or model;
   - on Create, and on any Change that introduces or re-reads external sources, each source read before the plan and
     what it gives, by [the research method](references/research.md#review-prior-work), saved to `sources.md` in the
     run directory (entering the repository's record after passing `privacy reader`, as
     [the record](references/research.md#the-record) says);
   - on a rewrite, the scope and any obligations to retire, with the owner's explicit decision on each;
   - on work that runs [rounds](references/writing.md#rounds), the round after which the run stops; the user's
     number replaces yours;
   - a rough estimate: how many agents and sessions, and about how long; no price and no token limit.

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
   [its brief](references/writing.md#the-fresh-reader) says. For repeated work follow
   [rounds](references/writing.md#rounds).
6. **Account for the change.** Run after the last edit and resolve failures before delivery:

   `node "<skill-dir>/scripts/check.mjs" <dir> --against <base> --dispositions <file> [--max-growth <pct>]`

   Use a cap only for an agreed budget. On excess reconsider additions before editing again.
   For each flagged passage group related lines: `kind | old.md:line[-end] | evidence:line | exact quote`.
   Repeat for separate duties, even on one line. The script checks locations, not permission or meaning.

   | Kind | Evidence |
   |---|---|
   | preserved (also moved) | Current wording. Link across pages. |
   | replaced | New enforcement point and a check that distinguishes a loss. |
   | removed | Evidence the old mechanism is redundant on affected routes. |
   | retired | Owner decision naming the obligation changed. An author's index cannot authorize it. |

   Cite current files relative to `<dir>`, external evidence for the last two relative to `<file>`.
   Record supporting checks beside the rows as `#` notes. [Verify review exports](../review/references/report-data.md#the-next-revision).
7. **Verify independently.** Give the dispositions reader the original, user messages and relevant contracts
   first. Have it identify the duties before opening the result, dispositions and evidence. For each,
   does the outcome still hold or did the owner authorize its loss? Mark `holds` or `does not hold`.
   Unverified cuts block delivery. Restore failures or ask the owner. Rerun step 6 after restoration;
   send new dispositions back for review.
8. **Reflect**: on every route except `Repair` (`Create`, `Change`, and `Research`), invoke [retro](../retro/SKILL.md)
   in `Run` mode on this session, passing the run directory, messages file, plan, diff (empty or delivered artifacts on
   `Research`), `<dir>` (the studied skill on `Research`), and any accepted post-run lenses. Open each finding and
   `part`, `not met` or `unknown` row it returns: verify pre-existing out-of-scope findings per
   [audit.md](../retro/references/audit.md#what-a-mark-makes-you-do); for pre-seal in-scope fixes by
   [writing.md](references/writing.md#what-earns-a-line), pause for user word before applying any departure from an
   agreed plan (or leave it unapplied and carry it into the report), re-run steps 4 and 6 where the route takes them
   plus step 7 whenever new dispositions appear, a targeted step-5 `fresh reader` when a step-8 edit adds or alters a
   rule or trigger, and `request reader` on the updated delivery, finishing all post-edit checks before sealing
   `answers.md` and starting `auditor` (any in-scope finding first surfaced by `auditor` after sealing is verified and
   carried into the report for a subsequent cycle per [audit.md](../retro/references/audit.md#what-a-mark-makes-you-do)).
   Record `scorecard.md` after `auditor` and all accepted lenses finish.
9. **Report**:
   - for Research, the answer and the evidence it rests on (recording observed model(s), effort, and host);
   - what changed, word delta from the start and selected base where measured, which revision to keep and why;
   - what was checked, and how it came out;
   - each agent's marks, or why it did not run;
   - `scorecard.md`, the count of `answers.md`'s departures the auditor's tables hold, and each return that keeps a
     mark on a matter the user already decided, by file;
   - objections still open (and any confirmed out-of-scope defect entries logged under repository rules);
   - what was promised or started and is left open, and, where step 2's file exists, each part of the plan and each
     thing promised or started outside it that the file does not mark done;
   - what did not run;
   - on Create and Change, that a standalone [retro](../retro/SKILL.md) on past sessions can follow.
