# Decisions: the repository

What the owner decided among options for the repository as a whole, with each option refused and why, kept by the
Decisions rule of [AGENTS.md](AGENTS.md). D-numbers are this file's.

## D1. A plan the owner approved that names its agents with their models is the owner's word for them, as is a reply to that plan that leaves the decision to the session, and a plan is approved only as the owner last saw it.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 8 and 14; [session-retro/messages.md](plugins/entrust/research/2026-11-28-session-retro/messages.md) item 7 for the delegating reply
- Stands at: [AGENTS.md](AGENTS.md), "Fan-outs"
- Rejected: a word asked for each launch, because under it, by one session reader's count (not recounted), whether an
  approved plan counts was asked four times before an answer, and 13 of 25 launches were named only after they started; a general go-ahead, or a plan changed
  after the owner saw it, taken as the word for agents it does not name, because launches went beyond the owner's word
- Evidence: [rnd-dense/rounds.md][dr], "Audit at delivery"; [session-retro/reader-a.md][ra], section 2 row 51 and
  section 4, "Worked"; [entrust's ISSUES.md][issues], E183; the [ADR critic][adr]'s root D1

## D2. An item for the owner's decision reaches them as a recommendation that rests on an analysis of it and an outside critic.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 16 to 18
- Stands at: [AGENTS.md](AGENTS.md), "Design principles", its last sentence
- Rejected: a bare question where no analysis exists, because that path only let the analysis arrive after the
  question; the coordinator's own leaning without a critic, because in round 11 the critic differed from it and the
  owner took the critic's
- Evidence: [round 11's brief][a11b], with the coordinator's analysis sealed before the critic returned; the
  [first][a11] and [third][a11c] architecture critics of round 11, the third's question 3; [rnd-dense/rounds.md][dr],
  round 11; the [ADR critic][adr]'s root D2

## D3. The shared research method lives in the installed rnd, which AGENTS.md links, and not in a page of the repository.

- Date: 2026-11-28
- Word: [rnd-research/messages.md][rm], the direction comment
- Stands at: [AGENTS.md](AGENTS.md), the link to rnd above its rules; rnd's [research.md][research]
- Rejected: a root `RESEARCH.md`, where the method stood before PR 120, because rnd may link nothing outside its
  installed files
- Evidence: [rnd-research/README.md][rr], "What PR 120 changes" and its Decisions, (d); [rnd-dense/requirements.md][dq],
  row 4; [skill-creator/README.md][sr], its editorial note; the [ADR critic][adr]'s root D3 and the
  [critic of direction][cod]'s D8

[issues]: plugins/entrust/ISSUES.md
[research]: plugins/entrust/plugin/skills/rnd/references/research.md
[dm]: plugins/entrust/research/2026-11-28-rnd-dense/messages.md
[dr]: plugins/entrust/research/2026-11-28-rnd-dense/rounds.md
[dq]: plugins/entrust/research/2026-11-28-rnd-dense/requirements.md
[a11b]: plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-round11-brief.md
[a11]: plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-round11.md
[a11c]: plugins/entrust/research/2026-11-28-rnd-dense/returns/architecture-critic-round11c.md
[rm]: plugins/entrust/research/2026-11-28-rnd-research/messages.md
[rr]: plugins/entrust/research/2026-11-28-rnd-research/README.md
[sr]: plugins/entrust/research/2026-11-26-skill-creator/README.md
[ra]: plugins/entrust/research/2026-11-28-session-retro/reader-a.md
[adr]: plugins/entrust/research/2026-11-28-session-retro/adr-critic.md
[cod]: plugins/entrust/research/2026-11-28-session-retro/critic-of-direction.md
