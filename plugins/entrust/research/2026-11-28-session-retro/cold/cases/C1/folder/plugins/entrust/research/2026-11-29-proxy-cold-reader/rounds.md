# Rounds

The run revises the proxy page, `plugins/entrust/plugin/skills/proxy/SKILL.md`, against fresh readers. Each round,
one new Codex Luna thread through `entrust:codex`, read-only at effort low, reads one iteration on the frozen
[reader brief](reader-brief.md); the session then writes the next iteration against that return. `NN-skill.md` is
an iteration, never overwritten, and `NN-reader.md` is the return on it. `00-skill.md` is the page as found; the
page in the tree is still that one.

A regression is a finding on a line the previous pass wrote, added or changed, counted by the line numbers of the
iteration the reader read. The lines each pass wrote are listed below the table.

| Round | Page read | Its lines | Return | Findings | stop | guess | unclear | Regressions | Answered by |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [00-skill.md](00-skill.md) | 38 | [00-reader.md](00-reader.md) | 11 | 3 | 6 | 2 | — (no pass before it) | pass 1, [01-skill.md](01-skill.md) |
| 2 | [01-skill.md](01-skill.md) | 53 | [01-reader.md](01-reader.md) | 12 | 2 | 7 | 3 | 4 of 12 | pass 2, [02-skill.md](02-skill.md) |
| 3 | [02-skill.md](02-skill.md) | 65 | [02-reader.md](02-reader.md) | 13 | 3 | 6 | 4 | 5 of 13 | pass 3, [03-skill.md](03-skill.md) |
| 4 | [03-skill.md](03-skill.md) | 77 | [03-reader.md](03-reader.md) | 14 | 2 | 7 | 5 | 8 of 14 | pass 4, [04-skill.md](04-skill.md) |
| 5 | [04-skill.md](04-skill.md) | 85 | [04-reader.md](04-reader.md) | 15 | 2 | 7 | 6 | 10 of 15 | — |

Each reader's command count and time are in its return's header.

## The lines each pass wrote

By the line numbers of the iteration the pass wrote. Each finding of the round before it is answered on the lines
named beside its number.

- **Pass 1**, `01-skill.md`: 14, 22–27, 32–36, 41–42, 49 — 15 lines, all added; no line of `00-skill.md` changed.
  Round 1's findings: 1 → 22–23, 2 → 14, 3 → 24, 4 → 25, 5 → 26–27, 6 → 32–33, 7 → 34, 8 → 35–36, 9 → 41,
  10 → 42, 11 → 49.
- **Pass 2**, `02-skill.md`: 13, 23–25, 27–30, 35, 37–38, 42, 49–50, 58–59, 64–65 — 18 lines, of which 23, 24,
  27–30 and 37 rewrite lines pass 1 wrote. Round 2's findings: 1 → 24–25, 2 → 27–28, 3 → 29–30, 4 → 37–38,
  5 → 13, 6 → 23, 7 → 35, 8 → 42, 9 → 49–50, 10 → 58, 11 → 59, 12 → 64–65.
- **Pass 3**, `03-skill.md`: 12, 14–15, 17–18, 29–32, 36–37, 43–44, 51–53, 58, 60–61, 71 — 20 lines, of which
  14–15, 36, 51–52 and 60–61 rewrite lines pass 2 wrote and 17–18, 31–32 and 58 lines pass 1 wrote. Round 3's
  findings: 1 → 29–30, 2 → 14–15, 3 → 36–37, 4 → 51–52, 5 → 60–61, 6 → 31–32, 7 → 44, 8 → 43, 9 → 12, 10 → 71,
  11 → 53, 12 → 58, 13 → 17–18.
- **Pass 4**, `04-skill.md`: 17–19, 27–28, 31–35, 37–38, 43–47, 56–57, 64–65, 74–77, 83–85 — 28 lines, of which
  17–19, 31–34, 37–38, 44–47, 56–57 and 64–65 rewrite lines pass 3 wrote, 27–28, 35, 43, 76–77 and 83–85 rewrite
  lines pass 2 wrote, and 74–75 are added. Round 4's findings: 1 → 17–19, 2 → 31–32, 3 → 33–34, 4 → 37–38, 5 → 44–45,
  6 → 46–47, 7 → 56–57, 8 → 64–65, 9 → 27–28, 10 → 35, 11 → 43, 12 → 76–77, 13 → 83–85, 14 → 74–75.

No pass has been written against round 5's return.

## The regressions, by round

- **Round 2**, 4 of 12: findings 1–4, on lines 23, 25, 26 and 32 of `01-skill.md` (the state directory under
  `$TMPDIR`, the language rule, `--replaces` for "this session", the answer file "exactly as typed"). The other
  eight fall on lines of the page as found.
- **Round 3**, 5 of 13: findings 1–5, on lines 25, 13, 29–30, 42 and 49–50 of `02-skill.md` (`mktemp` in a
  sandbox, the four model names, a mode from another conversation, a quoted reply as consent, the confirm ending a
  mode whose round runs). Of the other eight, three fall on lines pass 1 wrote (findings 6, 12, 13) and five on
  the original's.
- **Round 4**, 8 of 14: findings 1–8, on lines 18, 29, 31, 36–37, 43, 44, 53 and 60 of `03-skill.md` (the `ls`
  for the plugin cache, the approval to ask for, the effort list without `xhigh`, telling the user of a mode it
  cannot see, `user-choice` against a text chat, who answers a reply about something else, two first messages,
  waiting for a round it cannot see). Of the other six, five fall on lines pass 2 wrote (findings 9–13) and one
  on the original's (finding 14).
- **Round 5**, 10 of 15: findings 1–10, on lines 18–19, 27–28, 31–32, 33–34, 35, 37–38, 44–45, 46–47, 56–57 and
  64–65 of `04-skill.md` (a listing that names no file, the working directory against the root, the escalation
  prompt before the confirmation, the effort's spelling, a Ukrainian writer, two modes on one checkout, buttons on
  this host, the host answering a task question, a joined message against the verbatim file, the field of
  `status`). Of the other five, four fall on lines pass 3 wrote (findings 11–14) and one on a line pass 2 wrote
  (finding 15).
