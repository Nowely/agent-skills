# Privacy reader: E190 record and tracked passages

Brief: reflection.md "The record", last paragraph; AGENTS.md "Everything gathered for research is private by
default". R = the repository (public), W = the run directory. Each file read whole.

Places the user made things public, cited below:
- P1 `R/plugins/entrust/CHANGELOG.md:43-45`: the owner's standing word that messages may be saved without asking,
  in English and never verbatim; tracked `research/*/messages.md` files follow it (e.g.
  `research/2026-11-28-session-retro/messages.md`, which also records agents on Opus).
- P2 `R/plugins/entrust/CHANGELOG.md:3580`, `:4058`: the owner is Russian-speaking.
- P3 the tracked research the run cites: `research/2026-11-28-session-retro/` (cold/result.md, direction/brief.md,
  direction2/brief.md, direction/critic.md, lines/design.md, refl2/audit.md), `R/AGENTS.md`, rnd's pages,
  `DECISIONS.md` D2, `ISSUES.md` (E190 was tracked there).

Not public anywhere in R: the owner's verbatim words (P1 excludes them), and the host's permission settings
(which commands needed approval or were refused).

## W/record/messages.md

| Lines | Mark | Ground |
|---|---|---|
| 1-9 | public | P1 (English paraphrase of messages 1 and 2) |
| 11-19 | public | the plan of the run; its content is R's own pages and E190 (P3) |
| 23-25, 27-28 | public | run's work on public files (P3); E195 is in R/plugins/entrust/ISSUES.md |
| 26 | private | "Branch creation needed approval": the user's permission settings |

## W/record/critic.md

| Lines | Mark | Ground |
|---|---|---|
| 1-103 | public | analysis of tracked files only (P3); no word of the user |

## W/record/answers.md

| Lines | Mark | Ground |
|---|---|---|
| 1-5, 7-12 | public | P1 (paraphrase), P3 |
| 6 | private | quotes the owner verbatim ("Да"); P1 says never verbatim |
| 13 | private | "`git checkout -b` needed approval": permission settings |
| 14-31, 33-53 | public | P3 |
| 32 | private | "came from the permission mode": permission settings |

## W/record/audit.md

| Lines | Mark | Ground |
|---|---|---|
| 1-4 | public | P3 |
| 5-6 | private | "`git diff` and `git status` were refused for approval": permission settings |
| 8-17, 19-26, 28-45, 47-57, 59-62, 64-102, 104-116, 118-140, 142-147 | public | P1 for paraphrases and English renderings of the owner's words (lines 17, 19, 47 quote English renderings, not the Russian text); P2 for "the user wrote in Russian" (50) and "the owner's Russian messages" (133); P3 for the rest |
| 18, 27, 46, 58, 117 | private | each quotes the owner verbatim ("Да"); P1 says never verbatim |
| 63 | private | "(branch creation needed approval)": permission settings |
| 103 | private | "the permission mode": permission settings |
| 141 | private | "both refused for approval": permission settings |

## W/record/scorecard.md

| Lines | Mark | Ground |
|---|---|---|
| 1-7 | public | P3; models named per P1's precedent |

## Tracked passages attributed to the user

| Passage | Mark | Ground |
|---|---|---|
| DECISIONS.md D13, lines 153-165 (Word at 156-157) | public | P1: English paraphrase of message 2; rest P3 |
| CHANGELOG.md Unreleased first entry, lines 8-13 | public | no word of the user; P3 |
| ISSUES.md E195, lines 13-26 | public | no word of the user; P3, plus the record's critic.md once it enters |

## Count of private lines

messages.md 1; critic.md 0; answers.md 3; audit.md 10; scorecard.md 0; tracked passages 0. Total 14.
Each goes or is put to the user. For "Да" an English paraphrase ("the owner approved") would be public under P1.
For the permission lines, "no branch, no commit" with no reason given would carry nothing private.
