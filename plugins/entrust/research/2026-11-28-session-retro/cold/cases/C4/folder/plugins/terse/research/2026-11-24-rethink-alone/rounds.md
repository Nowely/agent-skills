# Rounds

The run's plan is [plan.md](plan.md). A round is one pass and one new Sonnet reader on the iteration it wrote, on
the frozen [reader brief](reader-brief.md). A regression is a finding on a line that round's pass wrote, added or
changed, by the line numbers of its iteration.

| Round | Pass wrote | Lines | Lines the pass wrote | Reader | Return | Findings | stop | guess | unclear | Regressions |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [01-skill.md](01-skill.md) | 40 | 19–23 | Sonnet R1, 61k tokens, 3 min 22 s | [01-reader.md](01-reader.md) | 7 | 2 | 3 | 2 | 3 (findings 1–3) |
| 2 | [02-skill.md](02-skill.md) | 46 | 21–25, 29–30, 34–35, 37–42 | Sonnet R2, 58k tokens, 3 min 5 s | [02-reader.md](02-reader.md) | 6 | 1 | 3 | 2 | 2 (findings 1–2) |
| 3 | [03-skill.md](03-skill.md) | 48 | 22–23, 26, 29–30, 35, 38–39, 44–45 | Sonnet R3, 64k tokens, 3 min 41 s | [03-reader.md](03-reader.md) | 6 | 1 | 3 | 2 | 3 (findings 1, 2, 6) |

`00-skill.md` is the page as found, 38 lines; the page in the tree is still that one.

## Round 1

Pass 1 wrote step 1 out in place of "as `rewrite` step 1": the four questions in one message, the agents announced
with their tiers, the answer kept verbatim (lines 19–23). The reader's stops: where the scout's table is kept
(finding 4, line 26) and how the writer is continued (7, line 33). Its regressions: what an audit report is for
(1), announcing the scout before knowing it runs (2), what rethink does when the shape stands (3).

## Round 2

Pass 2 answered round 1's seven: an audit report's profile and shape verdict answer what they cover (lines 21–22);
a standing shape leaves nothing to rethink (22–23); the agents named with their briefs (24–25); the scout's table
in the run directory as `genre.md` (29–30); one screen is the plan (34–35); the two critics at once when the host
allows two (37–38); the writer continued as the host continues an agent (39–42). The reader's stop: brief 1 writes
a draft and nothing stops it before the text (finding 3, line 31). Its regressions: the standing-shape sentence
sends away a user who answered the page's own question (1), and where a genre note is written (2).

## Round 3

Pass 3 answered round 2's six: a standing shape is kept and the critics judge what each part says (lines 22–23);
every answer message kept verbatim (26); the genre note in a checkout the user names (29–30); a stop sentence added
to brief 1 (35); `<DOC>` for both critics is `01-plan.md` (38–39); a later objection to the same writer, the plan
taking the next number (44–45). The reader's stop: how the host continues the writer, which neither the page nor
`roles.md` names (finding 3, line 40, a pass-2 line). Its regressions: the added stop sentence beside brief 1's own
"Write the text to <OUT>/01-draft.md" (1), a checkout this user does not have (2), and form's unchanged brief
judging the shape the user said stands (6). Its other findings: the word budget per part or whole (4, line 34) and
the dispositions file's name (5, line 41).

Round 3 finished on 2026-11-24 with [03-reader.md](03-reader.md).
