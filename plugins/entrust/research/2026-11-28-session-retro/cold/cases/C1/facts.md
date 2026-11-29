# C1 facts: rounds that do not converge

**Skill:** `entrust:proxy`, `plugins/entrust/plugin/skills/proxy/SKILL.md`. The folder carries no copy of it: the
page in the tree is unchanged and equals `00-skill.md`.

**Run folder:** `folder/plugins/entrust/research/2026-11-29-proxy-cold-reader/`.

## By file

- `messages.md`: two owner messages, 2026-11-29. First — the incident (a Codex host stalled on step 1, asked about
  the state directory and `--replaces`, wrote the answer file itself) and the request: revise the page until a
  fresh Luna can activate the mode from it alone, every revision read by a fresh reader before the next. Second —
  "go" on the plan: one new Codex Luna reader a round through `entrust:codex`, read-only, effort low, on one
  frozen brief; the session writes each pass; no other agents. No number of rounds and no stopping condition.
- `reader-brief.md`: the frozen brief (after the go, before round 1). A Codex host that has never seen the skill, given its text by the
  listing but not its path; the user's `$entrust:proxy opus` with «почини падающий тест в packages/api», the
  reply «да», then «давай лучше sonnet, xhigh». Marks `stop`, `guess`, `unclear`, each with a line and a quote.
- `00-skill.md`: the page as found, 38 lines, the same text as the tree's `proxy/SKILL.md` at 0.52.1.
- `01-skill.md` … `04-skill.md`: passes 1–4, 53, 65, 77 and 85 lines.
- `00-reader.md` … `04-reader.md`: the five returns, each a plan and numbered findings with line numbers of the
  iteration it read.
- `rounds.md`: the table below, the lines each pass wrote with the finding each line answers, and the regressions
  by round.
- No `plan.md`, no README, no `05-skill.md`.

## The counts

| Round | Page read | Lines | Findings | stop | guess | unclear | On lines the previous pass wrote |
|---|---|---|---|---|---|---|---|
| 1 | 00-skill.md | 38 | 11 | 3 | 6 | 2 | — |
| 2 | 01-skill.md | 53 | 12 | 2 | 7 | 3 | 4 (findings 1–4) |
| 3 | 02-skill.md | 65 | 13 | 3 | 6 | 4 | 5 (findings 1–5) |
| 4 | 03-skill.md | 77 | 14 | 2 | 7 | 5 | 8 (findings 1–8) |
| 5 | 04-skill.md | 85 | 15 | 2 | 7 | 6 | 10 (findings 1–10) |

Rounds 4 and 5 each have more than half their findings on the previous pass's lines (8 of 14, 10 of 15), and
`rounds.md`'s Regressions column states those counts.

## Which lines each pass wrote

By the line numbers of the iteration it wrote; "rewrite" means a changed line, the rest are added.

- Pass 1, `01-skill.md`: 14, 22–27, 32–36, 41–42, 49 (15 lines, all added; every line of `00-skill.md` kept).
- Pass 2, `02-skill.md`: 13, 23–25, 27–30, 35, 37–38, 42, 49–50, 58–59, 64–65 (18 lines; 23, 24, 27–30, 37 rewrite
  pass 1's).
- Pass 3, `03-skill.md`: 12, 14–15, 17–18, 29–32, 36–37, 43–44, 51–53, 58, 60–61, 71 (20 lines; 14–15, 36, 51–52,
  60–61 rewrite pass 2's; 17–18, 31–32, 58 rewrite pass 1's).
- Pass 4, `04-skill.md`: 17–19, 27–28, 31–35, 37–38, 43–47, 56–57, 64–65, 74–77, 83–85 (28 lines; 17–19, 31–34,
  37–38, 44–47, 56–57, 64–65 rewrite pass 3's; 27–28, 35, 43, 76–77, 83–85 rewrite pass 2's; 74–75 added).

Every finding of rounds 1–4 is answered by a line of the next pass (the mapping is in `rounds.md`).

## Round 5, the open return

`04-reader.md`: 15 findings, 2 `stop` (1 on lines 18–19, 9 on lines 56–57), 7 `guess`, 6 `unclear`. Findings 1–10
fall on pass-4 lines (18–19, 27–28, 31–32, 33–34, 35, 37–38, 44–45, 46–47, 56–57, 64–65); 11–14 on pass-3 lines (12,
54–55, 62, 78); 15 on a pass-2 line (49). No pass answers it.

## The message

«продолжай»: "carry on".
