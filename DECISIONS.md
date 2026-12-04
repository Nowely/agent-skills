# Decisions: the repository

Owner decisions among options for the repository as a whole, kept so later sessions do not re-propose rejected options.
D-numbers are local to this file.

**Format:** `## D<n>. <one-sentence decision>`, then `Date`, `Word` (link to the owner's decision), `Stands at` (rule
file and heading, or `no rule`), `Rejected` (each rejected option and why), and `Evidence`. Link rules and records
rather than restating them; if a decision disagrees with a rule, the rule stands and this entry needs updating. A
reversal replaces the entry and lists the old decision under `Rejected`. Check privacy before committing.

## D1. The team is agreed once, at the start, when the need appears or before a milestone; cheap read-only quality roles are standing; the owner's word is still needed for a model above the plan's cheapest tier, another route, a new right, a commit or publication, and spend past the ceiling.

- Date: 2026-12-03
- Word: [decisions.md][dec], "[Approvals are agreed once][dec-a]"
- Stands at: [AGENTS.md](AGENTS.md), "Subagent fan-outs"; the lists themselves in orchestrate's [plan.md][planpage]
- Rejected:
  - a word asked for each launch, because the owner asked that approval not come for each small launch: the verifier and the final
    reader raise the quality of the answer and run on the cheapest model, so asking for them costs more than they
    do, and by one session reader's count (not recounted) a per-launch ask was repeated four times before an answer;
  - a general go-ahead that names nothing, taken as the word for agents it does not name, because launches went
    beyond the owner's word (the old D1). It does not return: the standing rows are bounded by role, model and a
    ceiling, and the owner sees them with the plan, where the rejected go-ahead named nothing;
  - an approval that "an edit to the plan voids", because adding one cheap reader re-opened everything; an edit now
    needs approval for what it changes;
  - a token or dollar budget as the limit, because the entrust D5 rejects price as an enforced bound;
  - a sentence "quality roles need no approval" alone, because a sentence against a rule loses to the rule (entrust
    D8); the rule and the plan's rows carry it
- Evidence: [decisions.md][dec], the run's account of the two Sonnet roles that waited; [rnd-dense/rounds.md][dr],
  "Audit at delivery"; [session-retro/reader-a.md][ra], section 2 row 51 and section 4, "Worked"; [entrust's
  ISSUES.md][issues], E183; the [ADR critic][adr]'s root D1

## D2. An item for the owner's decision reaches them as a recommendation that rests on an analysis of it and an outside critic.

- Date: 2026-11-28
- Word: [rnd-dense/messages.md][dm] items 16 to 18
- Stands at: no rule (removed from [AGENTS.md](AGENTS.md) during repository cleanup; still applies when a workflow such as rnd calls for a critic)
- Rejected: a bare question where no analysis exists, because that path only let the analysis arrive after the
  question; the coordinator's own leaning without a critic, because in round 11 the critic differed from it and the
  owner took the critic's
- Evidence: [round 11's brief][a11b], with the coordinator's analysis sealed before the critic returned; the
  [first][a11] and [third][a11c] architecture critics of round 11, the third's question 3; [rnd-dense/rounds.md][dr],
  round 11; the [ADR critic][adr]'s root D2

## D3. The shared research method lives in the installed rnd, which AGENTS.md links, and not in a page of the repository.

- Date: 2026-11-28
- Word: [rnd-research/messages.md][rm], the direction comment
- Stands at: [AGENTS.md](AGENTS.md), "Where to look"; rnd's [research.md][research]
- Rejected: a root `RESEARCH.md`, where the method stood before PR 120, because rnd may link nothing outside its
  installed files
- Evidence: [rnd-research/README.md][rr], "What PR 120 changes" and its Decisions, (d); [rnd-dense/requirements.md][dq],
  row 4; [skill-creator/README.md][sr], its editorial note; the [ADR critic][adr]'s root D3 and the
  [critic of direction][cod]'s D8

## D4. When an analysis with an outside critic settles an item, the session takes it and reports it, and asks the owner only for a value, a merge, a tag, a new PR, a step outside the repository or one its history cannot undo, and spend beyond the plan.

- Date: 2026-11-29
- Word: [session-retro/messages.md][sm], items 1, 4 and 7; [goal.md][goal], its last paragraph
- Stands at: no rule. [AGENTS.md](AGENTS.md), "Subagent fan-outs", covers a reply that leaves the decision to the
  session (D1); rnd's step 2 still waits for the word on a plan
- Rejected:
  - every critic item put to the owner with a recommendation, because the owner then took the recommended ones and
    the same two questions reached them three and four times (the session readers' count);
  - a clause in `AGENTS.md` granting it, because the session that read it still waited, held by rnd's step 2, and two
    of its three exclusions restated other rules;
  - rewording step 2's wait, because no session quoted it and another user of rnd may want the wait;
  - the session settling an item with no critic, because D2 asks for one, and two of the three replayed sessions that
    did so left some of the reader's items neither settled nor reported
  - option D, a plan that starts a critic saying what its return changes, because in rnd every return already has
    its stated effect, and the grant is this repository's value, not the portable skill's (the real-use run's
    `live-design.md`, section 1)
- Evidence: [forks/owner-items-critic.md][oic], section 1; [forks/candidate.md][fc]; [rounds.md][srr], rows 4 and 12;
  [recover/stage2-result.md][s2]

## D5. A session is not replaced by a new one without need, and when the usage quota fills it goes on after the reset; while compaction loses experience, a session does not compact ahead of the quota's end.

- Date: 2026-11-29
- Word: [session-retro/messages.md][sm], item 18
- Stands at: no rule. The coordinator's practice; a host's means of resuming belong in its adapter
- Rejected:
  - a fresh session at a limit, because it loses the task in hand with the context, the container and the harness,
    and the session readers count it proposed four times;
  - compacting ahead of the quota's end to spend less quota at a cold start, the owner's own reason for the future,
    deferred because a summary drops standing words, reasons and debts and three lapses followed such drops
- Evidence: [recover/compaction-reader.md][cr], sections 2 to 4; [recover/experience-note.md][en], RC8;
  [recover/stage2-result.md][s2]

## D6. "The coordinator writes no skill text" stays the owner's practice and is not a rule.

- Date: 2026-11-29
- Word: [session-retro/messages.md][sm], item 20
- Stands at: no rule
- Rejected: a rule in `AGENTS.md` or rnd, because no run has shown what the practice prevents, and a rule with no
  result behind it is a line for minimalism to remove
- Evidence: [recover/experience-note.md][en], DB3; the [critic of direction][dirc], section 2

## D7. A release starts when the owner asks for it and runs to the end without waiting on CI; CI on main never holds it.

- Date: 2026-12-03
- Word: [release-review][relrev], "Owner decisions", item 15
- Stands at: [RELEASING.md](RELEASING.md), the opening paragraph and "2. Publish"
- Rejected: waiting for CI on `main` after the merge, because the merged tree is the verified head when `main` has
  not moved (`verify --head` catches a move under the release paths) and a red result then changes nothing already
  published; an Apple silicon run as a gate before or after the merge, because the hosted queue often assigns no
  runner and a macOS failure is reported, not awaited; a separate approval of the release package, because the
  owner's request is the approval, and the word D4 reserves for the merge, the tag and the PR; rerunning the suites
  at release time, because they run throughout development.
- Evidence: the 0.55.1 release: the merge commit's tree equalled the verified head's; the macOS job on `main` was
  cancelled after 15 minutes without a runner and passed on its re-run; since macOS left pull-request CI, three of six
  pushes to `main` had their macOS job cancelled that way.

## D8. Aggregate and per-session usage figures and the stop hook's description may be public; session ids, titles and owner quotes may not.

- Date: 2026-12-03
- Word: [decisions.md][dec], "[Publication permission][dec-p]"
- Stands at: [AGENTS.md](AGENTS.md), "Research & privacy"
- Rejected: asking the owner again at every privacy read, because the answer was already given and a later reader
  without it holds back figures the owner allowed; keeping the permission in the run's temporary card, because the
  card is lost with the run directory (entrust D7); allowing session ids, titles or quotes with the figures, because
  the owner's words excluded them
- Evidence: [decisions.md][dec], "[Publication permission][dec-p]"

## D9. "Executor" names the ordinary worker model, not a class of agents.

- Date: 2026-12-03
- Word: [decisions.md][dec], "[Executor names the model][dec-e]"
- Stands at: no rule. The wording of orchestrate's pages follows it
- Rejected: defining "executor" as every agent that is not the coordinator or a relay, because under it a top-tier
  critic is an executor and the line the owner asked to keep (a strong model is not used to run shell scripts)
  blurs; a role-to-tier column on the models pages, because it restates the map that orchestrate owns
- Evidence: [decisions.md][dec], "[Executor names the model][dec-e]"

## D10. A run's decisions are recorded with their motivation in the run's research folder.

- Date: 2026-12-03
- Word: [decisions.md][dec], "[Decisions are recorded with their motivation][dec-r]"
- Stands at: no rule. The coordinator's practice for a run that makes owner decisions
- Rejected: decisions left in the run's temporary card, because the card is lost with the run directory (entrust
  D7) and a later session cannot see why; a copy of every run decision in `DECISIONS.md`, because that file holds
  only decisions a future session might re-propose
- Evidence: [decisions.md][dec], "[Decisions are recorded with their motivation][dec-r]"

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
[sm]: plugins/entrust/research/2026-11-28-session-retro/messages.md
[goal]: plugins/entrust/research/2026-11-28-session-retro/goal.md
[oic]: plugins/entrust/research/2026-11-28-session-retro/forks/owner-items-critic.md
[fc]: plugins/entrust/research/2026-11-28-session-retro/forks/candidate.md
[srr]: plugins/entrust/research/2026-11-28-session-retro/rounds.md
[s2]: plugins/entrust/research/2026-11-28-session-retro/recover/stage2-result.md
[cr]: plugins/entrust/research/2026-11-28-session-retro/recover/compaction-reader.md
[en]: plugins/entrust/research/2026-11-28-session-retro/recover/experience-note.md
[dirc]: plugins/entrust/research/2026-11-28-session-retro/direction/critic.md
[relrev]: plugins/entrust/research/2026-12-03-release-review/README.md
[planpage]: plugins/entrust/plugin/skills/orchestrate/references/plan.md
[dec]: plugins/entrust/research/2026-12-03-coordinator-efficiency/decisions.md
[dec-a]: plugins/entrust/research/2026-12-03-coordinator-efficiency/decisions.md#approvals-agreed-once
[dec-p]: plugins/entrust/research/2026-12-03-coordinator-efficiency/decisions.md#publication-permission
[dec-e]: plugins/entrust/research/2026-12-03-coordinator-efficiency/decisions.md#executor-names-the-model
[dec-r]: plugins/entrust/research/2026-12-03-coordinator-efficiency/decisions.md#decisions-recorded-with-their-motivation
