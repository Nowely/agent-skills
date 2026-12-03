# Audit of entrust's research runs and records (2026-12-03)

Scope: `plugins/entrust/research/` (46 run directories, `README.md` index, `protocols.md`, `roles.md`), the rules that
govern them, `plugins/entrust/DECISIONS.md`, `ISSUES.md`, `CHANGELOG.md`, the root `DECISIONS.md`, and
`plugins/terse/research/` for comparison. No record was edited. Counts come from scripts run on the tree at
`6172ec1`; "unknown" marks what could not be checked. Item 12 of the schema (what sessions spent on these records) is in section 6.

## 1. Purpose and consumers

| Record | Task it serves | Who reads it | Inbound links |
|---|---|---|---|
| Run `README.md` | The one-page result of a run: question, outcome, limits | Owner; a later run that builds on it; the index row is a copy of its summary | Index 29 of 46 runs; DECISIONS 15 runs (entrust+root); ISSUES 16; CHANGELOG 17; other runs 28 |
| Run files (briefs, returns, drafts, scorecards, rounds, messages, html, json, png) | Evidence behind a claim; owner's words (`messages.md`) that DECISIONS cite as `Word` | A verifier or a later round, on demand; the owner's words are read through DECISIONS | `messages.md` of 5 runs is cited 36 times from root DECISIONS alone; no skill points to a run's files |
| `research/README.md` (index) | Find a run by question; see its result in one row | The owner; sessions that look for prior work | 0 skills, 0 AGENTS.md; root DECISIONS D3 only; `protocols.md` says a run "adds its row" |
| `protocols.md` | Six registered experiments (E1-E6) for a skill that no longer exists | Nobody found | Index (1), CHANGELOG (4 mentions of the old skill), 8 files of the 2026-09-27 triage run |
| `roles.md` | Three roles for research and feedback runs | Nobody found: the three role names occur in no skill or eval | Index, CHANGELOG |
| `DECISIONS.md` (entrust 23, root 7) | Stop later sessions re-proposing rejected options | Sessions on a recurring choice (AGENTS.md tells them to check it) | AGENTS.md rule; each entry links the run that holds the owner's word |
| `ISSUES.md` (60 entries, 995 lines, 85 KB) | Defects found out of scope, until fixed | Sessions that touch the area; CHANGELOG "Known issues" | 16 runs cited from entries; CHANGELOG repeats the open list in 19 "Known issues" sections |
| `CHANGELOG.md` (74 releases, 4815 lines, 441 KB) | What shipped and why, by release | Release process; `Unreleased` section; sessions looking for history | 17 runs cited |

Runs that nothing cites at all (no skill, AGENTS, DECISIONS, ISSUES, CHANGELOG, other run, eval, and not in the
index): `2026-09-30-e77-codex-cut`, `2026-11-27-review-flow-concepts`, `2026-12-01-review-contract-evidence`,
`2026-12-01-workflow-evidence`. Cited by the index only: `2026-10-05-codex-profile-plans-rerun`,
`2026-11-15-review-core`, `2026-11-15-review-gate-pilot` (one eval cite excepted for none). Skills and AGENTS.md
cite no run README; the only skill-side citations are the code comments of `2026-12-03-opencode-catalogue` (3
files), `2026-10-02-opencode-v2-pilot` (1) and `2026-10-09-step5-measurements` (1). By design research is "not
installed and not read at runtime", so a low skill citation count is expected; the reader is the owner and a
session that searches.

## 2. Volume

Total 46 runs, 53 MB on disk (47.7 MB of file bytes), 1,227 md files at 11.2 MB, 37 html at 17.3 MB, 106 png at
10.0 MB, 233 json at 6.0 MB. Run READMEs are 350 KB: 0.73 % of the bytes. Index 40 lines, 16.8 KB, 29 rows of 550
bytes on average (longest 1,436); protocols 8.7 KB; roles 1.3 KB.

Largest runs by bytes: `2026-11-30-skill-review` 21.2 MB (270 files, 177,599 lines; three `review.html`
of 1.2, 3.0 and 0.8 MB and two 0.6 MB `ground.json`), `2026-11-20-design-to-code` 9.0 MB (149 files, five html of
0.6-1.2 MB), `2026-11-14-review-structure` 3.3 MB (338 files, the most files), `2026-11-11-review-skill` 1.7 MB,
`2026-11-13-review-instead` 1.4 MB, `2026-11-28-review-flows` 1.4 MB. Largest single files: `skill-review/iter2/review/review.html`
2.98 MB, `iter3/review-corrected.html` 1.42 MB, `design-to-code/09-first-submission-visual-v5.html` 1.24 MB.
The terse comparison: 14 runs, 17 MB, largest `2026-09-22-terse-process` 5.8 MB (387 files).

Per run (files / bytes / README bytes), the largest READMEs: `review-core` 41,215 (327 lines, the longest summary),
`design-to-code` 20,131, `orchestration-practices` 18,995, `field-audit-triage` 18,426, `review-skill` 14,623,
`opencode-skill-attachment` and `review-gate-pilot` 13.7-14.7 KB (each a single-file run where the README is the
whole run). Summary to rest: median run's README is about 4 % of its directory; for 17 runs README is absent.
Runs of one file or README only: `opencode-skill-attachment`, `review-gate-pilot`, `review-comparison`,
`opencode-catalogue`, `release-review`, `review-v6` (no README).

Weight that does not read as a record: 4 `node_modules` directories (128 KB, 18 tracked files) inside
`review-structure/artifacts/four-arm/arms/gamma`; 10 SKILL.md and a plugin tree copied into arms; generated
`review.html` pages (the page can be regenerated from its `ground.json`: unknown whether the generator version is
kept).

## 3. Completeness

Index: 29 rows for 46 directories; 17 missing:
`2026-09-29-ledger-options`, `2026-09-30-e77-codex-cut`, `2026-10-02-opencode-v2-pilot`, `2026-10-08-claude-adapter`,
`2026-10-08-driver-audit`, `2026-10-09-step5-measurements`, `2026-10-22-opencode-v2-migration`, `2026-11-18-review-v6`,
`2026-11-19-report-redesign`, `2026-11-27-review-flow-concepts`, `2026-11-28-session-retro`, `2026-11-29-real-use`,
`2026-11-30-skill-review`, `2026-12-01-handoff`, `2026-12-01-review-contract-evidence`,
`2026-12-01-workflow-evidence`, `2026-12-02-outcome-first`. Five of these have a README that is simply unindexed
(`e77-codex-cut`, `session-retro`, `skill-review`, `workflow-evidence`, `outcome-first`). Two later rows
(`codex-profile-plans` and `-rerun`) are indexed but have no README. The gap is not one era: seven are from
2026-09-29 to 2026-10-22, ten from 2026-11-18 on, including the run that gave the most DECISIONS (`session-retro`, 13
root-DECISIONS citations; `real-use`, 11 entrust citations). The index's own header says every directory has a
README: false for 13. Terse: 14 runs, 13 indexed; `2026-09-29-clarity-field-report` missing.

Runs without a README (13): `ledger-options`, `opencode-v2-pilot`, `codex-profile-plans` (and `-rerun`),
`claude-adapter`, `driver-audit`, `step5-measurements`, `opencode-v2-migration`, `review-v6`, `review-flow-concepts`,
`real-use`, `handoff`, `review-contract-evidence`. Seven are before 2026-10-23; they sit in bytes 8-216 KB each.

Required fields: neither `AGENTS.md`, `rnd/SKILL.md`, `reflection.md#the-record` nor `research.md` requires a run
README or an index row; the only duty to add an index row is `protocols.md`'s sentence about a protocol run and the
index's own text. rnd's record is `sources.md`, `scorecard.md` and `rounds.md` (reflection.md "the record", D7). Of the
15 runs since rnd (2026-11-26): `sources.md` in 3, `scorecard.md` in 6, `rounds.md` in 8, `messages.md` in 7; the
three newest (`outcome-first` partial; `opencode-catalogue`, `release-review` none) hold a README only, which is
consistent with a rule that says the files are required only for a Create or a retro. Whether a given run
required them is `unknown` (needs each run's type).

DECISIONS and ISSUES against the rules:
- Duplicate ID: `ISSUES.md` carries two entries `E198` (line 10 live-gate plan rows; line 228 rnd's gate refusal);
  the file's order is not by number and ends 60 entries across E67-E215.
- Fixed entries still listed: none confirmed. `E141` says "the adapter now waits instead" (shipped in 0.55.1 per
  CHANGELOG) but states a residual defect (no final-catalogue signal), so it is a candidate to rewrite, not remove.
  E164/E165 are named in 0.43-era "Known issues": whether fixed since is `unknown` without running their checks.
- Owner decisions in runs not in DECISIONS: DECISIONS began 2026-11-28, so no September-October owner decision
  (e.g. `approval-channel`'s owner rule, `command-gate`'s choice) has an entry; whether any is a recurring choice
  is `unknown`. Every run since 2026-11-28 that has `messages.md` (7) is cited by DECISIONS.
- The CHANGELOG repeats the open issue list in 6 "Open issues" lines and 19 "Known issues" sections, so a fixed
  issue must be removed in two records.

Links (script over 1,231 md files in research, the two index files, AGENTS and DECISIONS files; 2,969 relative
links): 848 do not resolve, in 15 runs. `DECISIONS.md` (entrust and root), `ISSUES.md`, `AGENTS.md`, the index,
`protocols.md` and `roles.md`: 0 broken. In run READMEs: 2 (`orchestration-practices`, paths to `../../plugins/entrust/skills/orchestrate` and `codex`, before the move to `plugin/skills/`).
The rest sit in frozen drafts, copies of skills and arms (340), and line-reference "links" such as
`target/src/file.js:29` in returns (169; they never resolved). Per run: `review-skill` 163, `rnd-dense` 116,
`design-to-code` 114, `session-retro` 111, `review-core` 96, `review-instead` 68, `skill-review` 66, `real-use` 40.

## 4. Privacy (flags only, no quotes)

- Named user-home paths (not `/root`, `/user`, `/runner`): 12 files in `e77-codex-cut`, `driver-audit`, `coordinator-rework`
  (5), `skill-review` (about 14 across `iter1`, `iter2`, `p0`), and `review-structure` reports. Possibly the owner's
  username in combination with public facts.
- Two generated review pages (`review-skill/report-trial/.../review.html`) contain email-address strings; probably
  synthetic fixture data, unverified.
- Owner's words: `messages.md` in 7 runs (plus 8 copies under `session-retro/cold/cases` and `real-use`
  work folders); Russian text in 11 runs' files (`review-structure` 125 files, `skill-review` 89, `real-use` 51,
  `session-retro` 38). Whether each is public is by rule the privacy reader's question; a
  recorded reader pass for each is `unknown`.
- `skill-review` README says the run reuses "ideas from one of the owner's own projects"; whether any file carries
  that project's material is `unknown`. It is the largest run (21 MB) and the least reviewed by size.
- The 37 html pages and 233 json files embed text that no reader opens; an exhaustive privacy read of 17 MB html is
  impractical, so privacy rests on how they were produced.
- No secret-shaped strings (keys, tokens) found; no session URLs found.

## 5. Proposals, ranked

Check against DECISIONS: D7 (run directory temporary and outside the repo; sources/scorecard/rounds enter the
record), root D3 (research method lives in rnd). No decision covers the index, run size or the README requirement:
none of the options below is a rejected one.

1. **Make the index complete and cheap to keep (17 of 46 runs missing).** Cost: a session or the owner searching for
   prior work misses 37 % of runs, among them `session-retro` and `real-use`, the runs most cited by DECISIONS; the header claims otherwise.
   Options: (a) add 17 rows in the present form, about +9 KB, index 16.8 to about 26 KB read whole by any session
   that opens it; (b) cut rows to question plus a one-line result and a link, about 150 bytes a row, about 7 KB
   for all 46, the full result staying in the run README (moves 550-byte rows into 46 READMEs that exist for 33 runs;
   relies on none other than a human reader); (c) one rule line in `plugins/entrust/AGENTS.md` "Research runs":
   a run adds its row at close, plus a script that fails the check when a directory has none; (d) do not change.
   Recommend (b) with (c); evidence: counts above.
2. **Run the privacy reader on the flagged files before the next release.** Cost: risk, publication of a
   username or the owner's project in 12 files plus verbatim owner words in 7 runs, on a repository whose
   AGENTS.md says only front-page-safe material is tracked. Options: (a) a privacy pass over the 12 path files, the
   2 html, and `skill-review`'s README-named project; (b) a scripted pre-commit scan for `/Users|/home/<name>` and
   emails, with an allow list; (c) do not change. Recommend (a) then (b). Depends on the owner's word on which
   of their words are public.
3. **A README (question, result, limits) for the 13 runs without one, or an explicit rule that the index row is
   enough.** Cost: a session finds `01-pilot-record.md` and ten more files with no summary; each such run costs
   a reader 8-216 KB to find its result. Options: (a) write 13 READMEs (the owner's time, or a worker; seven are
   old and low value); (b) have the rule say a run needs a README only when the index cites it, and give the
   index row for older runs; (c) do not change. Relies on whoever later cites the run. Recommend (b).
4. **Bulk: 21 MB in one run and 17 MB of html.** Cost: clone and checkout size (the repo pack is 27 MB), grep
   noise (`skill-review` has 177,599 lines; a search for a term hits json and html), no reader. Options:
   (a) keep the last iteration's html and drop earlier ones (git history keeps them; removes about 8 MB);
   (b) move generated html/png to a release asset, leaving the sources and a hash; (c) leave as is. Moves evidence
   that the run's README links; relies on no skill. The plugin AGENTS rule (commit each round's evidence) argues
   against removing it; so (a) needs the owner's word. Recommend (c) now, (b) at the next heavy run.
5. **Retire or move `protocols.md` and `roles.md`.** Cost: 10 KB of records the index points to; none of the six
   protocols ran (CHANGELOG 2471: none ran in the three weeks after 0.20.0; the skill is gone); no skill uses the
   three roles. Options: (a) remove both and the index sentence (git keeps them); (b) keep and mark `retired`;
   (c) do not change. Relies on nobody found. Recommend (b) or (a) with the owner's word.
6. **ISSUES hygiene: duplicate `E198`, unordered file, `E141` partly fixed, the open list repeated in CHANGELOG.**
   Cost: a reader of E198 gets the wrong entry; double maintenance of the open list. Options: (a) renumber the
   second E198 (the CHANGELOG cites neither, so no link breaks) and rewrite E141 to its residual; (b) stop
   copying the open list into CHANGELOG, link ISSUES; (c) do not change. Low risk. Recommend (a), (b).
7. **Broken links.** 2 in a live README (`orchestration-practices`), 846 in archives. Options: (a) fix the 2;
   (b) a link check that skips `drafts/`, `arms/` and line references and covers READMEs, DECISIONS and ISSUES;
   (c) do not change. Archives that keep the old text must not be rewritten. Recommend (a)+(b).
8. **Terse index row for `2026-09-29-clarity-field-report`.** Trivial; do with 1.

## 6. What sessions spent on these records (schema item 12)

Source: `12_research_records` of the 11 sessions' `metrics.json`, summed by script. It counts the coordinator's
calls whose command or path matched a record and the estimated tokens of each result (`result_tokens_est`); it is
not the share of context. Sessions differ in coverage: 8 are full; 3 are 150-page windows that miss earlier history
(all figures for them are lower bounds). Models: 10 coordinators on one Opus tier, 1 on Fable.

| Record | Coordinator calls | Result tokens est. | Share |
|---|---|---|---|
| `plugins/entrust/research/` (runs) | 458 | 339,495 | 50 % |
| `CHANGELOG.md` | 305 | 182,228 | 27 % |
| `ISSUES.md` | 128 | 89,683 | 13 % |
| `DECISIONS.md` | 98 | 67,331 | 10 % |
| `plugins/terse/research/` | 1 | 226 | 0 % |
| Total | 990 | 678,737 | |

Per session (calls / tokens): 374 / 332,774 (window); 192 / 94,119 (window); 115 / 66,567 (window); 83 / 51,873;
76 / 39,182; 73 / 47,897; 53 / 31,126; 19 / 11,500; 4 / 2,036; 1 / 1,663; 0 / 0. One window session alone is 49 % of the
tokens, 250 of its calls into run directories (231,601 tokens). The largest coordinator context peaks lie between
161 k and 901 k tokens per session, so one session's 333 k of results is a large fraction of a window, but the ratio
to context is not given by the metric (`unknown`). Subagent calls that touched these records: 2,322 in total (1,290 in the same
session, 456 in another), whose results do not enter the coordinator's context.

Writes: 124 Write or Edit calls to these records; most to CHANGELOG, ISSUES, DECISIONS and new run files of the
sessions' own work. Reading dominates: results of Bash reads are 86 % of the result tokens.

What it changes: reading `CHANGELOG.md` (441 KB, 74 releases, one release 55 KB) cost 182 k tokens, 137 calls in one
window session alone (66,584 tokens), well above ISSUES (85 KB file, 90 k) and DECISIONS (67 k, a file a rule tells
sessions to check). Run reading is the largest line but is concentrated in one session that worked on records; the
index and `protocols.md`/`roles.md` are not visible as a cost. Bulk (html, json) shows no read cost here: whether
any call opened them is `unknown` (the metric records the path match, not the file kind).

## 7. The "uncommitted files" stop-hook nudge

A measurer found 14 coordinator replies to a Stop-hook message about uncommitted changes, 2.3 % of one session's
context-calls (the metric lists the hook feedback in one session's attribution; I did not recount the 14). No rule
or record in the repository bears on it: the root `AGENTS.md` "Commits" rule says how to commit (one theme, bump
commits separate, no attribution) and not when; root and entrust DECISIONS, `CONSTITUTION.md`, RELEASING and the
`orchestrate` pages have no word about stopping with uncommitted files or about a stop hook; the repository ships no
hooks (`.claude-plugin`, `plugin.json` hold none). The only `uncommitted` in the pages is `orchestrate/references/plan.md:126`,
about a fresh worktree lacking uncommitted files, a different matter. The nudge comes from the user's or the
harness's own configuration, so a repository fix would be a new rule (for example: a coordinator that is not asked
to commit answers the hook with one line and does not commit; the harness's own rule is to commit only when the
user asks). That choice is the owner's; no DECISIONS entry rejects it.

## Evidence

All numbers from shell and node scripts over the working tree (no network, no model calls); link check
`links.mjs` in the scratchpad, exit 0, 1,231 files, 2,969 links, 848 broken; inbound counts by `grep` of each
directory name over the named records. Not verified: that a fixed issue is truly fixed, owner decisions before
2026-11-28, privacy of html/json bodies.


## Re-ranking after item 12

1. Index completeness (unchanged first: findability; run reading is 50 % of record tokens, in one session 250 calls).
2. Privacy pass (unchanged: risk, not tokens).
3. Slim `CHANGELOG.md` for readers (new, up from unranked): 27 % of record tokens, 305 calls, 74 releases; options: move releases before 0.40 to an archive file, cap a release's section, or do not change. Folding its Known-issues copies into proposal 6 removes a part of it.
4. ISSUES hygiene (proposal 6, raised: 13 % of tokens and a duplicate ID).
5. README for README-less runs. 6. Retire `protocols.md`/`roles.md` (no read cost seen). 7. Bulk (no read cost seen; lowered). 8. Link check. 9. Terse row.
The stop-hook nudge needs no change in records; at most one rule line, the owner's choice.
