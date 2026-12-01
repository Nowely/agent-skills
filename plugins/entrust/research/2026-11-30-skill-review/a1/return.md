# A1, architecture critic: return

Read at `08ee1d4`. Paths without a prefix are under `plugins/entrust/plugin/skills/`. Evidence levels as AGENTS.md.

## Strongest alternative, stated first

Not a "second object" with its own contract at all: a skill is reviewed by the review that exists, as a change in
which everything is added (diff of the skill folder against the empty tree), and the six concepts of plan-v3 land in
fields the record already has. The reference page then says only what differs for a skill; the record gets no
object field, no new block kind, no `basis` field. The other alternatives lose: rnd as owner (its description gives
away "reviewing ... a change to a skill's text, explaining how a skill works", `rnd/SKILL.md:6-7`); a new skill (a
second page and export beside review's); not doing it (the owner's item 1 asks for it by name).

## Verdict: keep

The owning unit is right (review), and the approach "review gets the skill" is right. What must change is how much
is new. Probe (level 3, `a1/probe/`): `git diff <empty tree> 08ee1d4 -- .../skills/rnd` → `report.mjs scaffold`
exit 0, 58 blocks over 5 files (34 Markdown, 24 in `check.mjs`); `check` runs and names only the unfilled fields;
`ground` writes `ground.json` with the script's exports as candidates. So the existing chain takes a whole skill
today, scripts included.

Mapping that makes most of K2.2's "contract" already present:

| plan-v3 concept | existing field | place |
|---|---|---|
| unit | block, divided by line ranges | `review/references/report-data.md:22-24`, `:46-47` |
| "every line in exactly one unit" (K1.1) | `check`'s coverage rule | `report-data.md:46-47`; `review/scripts/report.mjs:14-16` |
| explanation | `does` | `report-data.md:212-215` |
| basis | `serves` → requirement with quoted `sources`; kept block serving none is warned | `report-data.md:163-174`, `:48` |
| flow | route, links, states, `confirmedBy` | `report-data.md:220-237` |
| script | unit (`jobs`, `uses`) + its commands as mechanisms (`purpose`, `basis`, `instead`, `benefit`, `cost`, `blocks`) | `report-data.md:199-209` |
| script not read line by line by the owner | one block with `whole`, as a generated file | `report-data.md:24-25`, `:424-435` |
| what a script finds, labelled as such | `ground.json`, "found by script" | `report-data.md:30-43`; `review/scripts/ground.mjs:1-5` |
| untouched unit in the next record | `carry` | `report-data.md:376-378` |
| "no basis" filter | filter by requirement | `review/scripts/page/README.md:36` |

Genuinely new: a finer Markdown divider; a lane (who acts) on a route step; facts of a unit; links (Markdown links,
"Stands at") as script-found places; the page views.

## Objections, ranked

1. **Iteration 1 does not say the record is a `review.json` made by the existing commands, so it can pass while
   testing nothing iterations 2–3 depend on.** Place: `card.md` row work ("U1 пишет запись о rnd", "G1 собирает
   прототип"); `goal-2.md` K1.1 ("скрипт-черновик сверки покрытия"). A free-form record plus a hand-built page proves
   the views look good, which the owner cannot mark before morning, and leaves "does the contract hold a skill"
   untested. Fails if ignored: K2.2 (contract written blind), K3. Smallest fix: U1's record is `review.json` from
   `scaffold` on the all-added diff, held to `report.mjs check` and `ground`, rendered by `render`; K1's draft divider
   is a transform of scaffold's blocks; the trial's first product is a gap list: each thing the record or page
   refused or could not hold, with the command and output. K1.1's check becomes `report.mjs check` exit 0.
2. **K2.3 puts a defect of the reviewed skill into the validity of the record.** Place: `goal-2.md` K2.3;
   `review/scripts/review.mjs:2` ("what holds a review to" its contract); `AGENTS.md:62-64` (mechanical rules of a
   skill are owned by rnd's `check.mjs`). A parameter the text names and the script does not take is a finding about
   the skill; a record that reports it is valid. Fails if ignored: K2.3 passes on a `check` that refuses correct
   records, and review becomes a second owner of skill rules. Smallest fix: `ground` lists the disagreement as a
   script-found place (as it lists entry points no route follows, `report-data.md:38-39`), and `check` warns until a
   finding or question cites that place. K2.3 reworded: seeded mismatch → listed by `ground` → warning stands until
   answered; the test asserts both states.
3. **`basis` and "script card as a kind" are new concepts for what exists.** Place: `goal-2.md` K2.2 ("основание,
   карточка скрипта"); plan-v3 "Модель: шесть понятий". Fails if ignored: Flags rule (`AGENTS.md`, "Flags") and design
   standard 8 (`review/references/design-standard.md:39-40`): no sentence can say what breaks without a `basis` field
   while `serves` exists. Smallest fix: K2.2's contract adds only the divider, the step's lane if the trial needs it,
   and facts under objection 4; the card is a page view assembled from unit + mechanisms + `ground.json`.
4. **Facts and their fate get a second owner beside rnd's gate.** Place: `rnd/SKILL.md:38` (the fact), `:112-125` (gate,
   dispositions reader: "does every fact and condition of each listed line stand at the place"); plan-v3 "Изменение
   между ревизиями", K4. A blind marker and confirmer in review ask the dispositions reader's question again. Fails if
   ignored: K4 and K5 (two answers to "was a fact lost" on one change). Smallest fix: iteration 2 adds `facts` only as
   quotes in the existing sources format (`at`, `quote`), so `ground` reads them and nothing new is checked; K4 is not
   designed until the trial shows what the gate on 0.52.1→0.52.2 misses that a fact list catches. The comparison view
   leaves iteration 1 (see item 3 below).
5. **rnd must not learn review.** Place: plan-v3 stage 4 ("`rnd` на Change читает его"); `report-data.md:353-355`
   (the export goes to whoever makes the change); `rnd/SKILL.md:86` (step 2 saves the user's messages); design
   standard 11. Fails if ignored: K5 creates a cycle review → rnd (`writing.md`) → review (export format). Smallest
   fix: the owner hands the export as a message; rnd saves it as any message; no line of rnd names the export.

## Item 1: the architect's four questions

- **All-added diff or addressing without a diff: all-added diff.** Rests on `review/scripts/diff.mjs:38-41` (a
  `/dev/null` side is read, status A), `report-data.md:46-47` (coverage), `:36-38` (quotes at `path:line`), `:376-378`
  (`carry`), `page/README.md:3-4` (the page is drawn from the record and the saved diff alone), and the probe.
  Addressing without a diff would give scaffold, lines, check, carry and the page a second input each (design
  standard 2, a mode switching a unit between contracts). No `object` field in the record: nothing read needs one.
- **Script card: entries in existing `units` and `mechanisms`, plus `ground.json`; not a block kind.** Rests on
  `report-data.md:199-209`, `:424-435`, `:30-43`; plan-v3:133 itself ("поле со словом «скрипт» ... рукой не пишется"),
  so a script-derived field is not a record field at all.
- **"As text" as a browser view choice: holds.** Rests on `page/README.md:3-4` ("never a new record field") and
  `:57` (view choices kept in the browser). The default needs no field either: a Markdown file (purpose `docs`
  from the path, `page/README.md:40-43`) whose lines are all added is drawn as text.
- **Extraction for languages other than JavaScript: none.** Every script under a skill in this repository is
  `.mjs`/`.js` (`find plugins -path '*/plugin/*' -path '*scripts*'` less vendor: 92 mjs, 1 js; level 1). No language
  registry (design standard 9). The text-to-script check that matters is language-neutral: the flag the text names is
  a literal in the script (`rnd/scripts/check.mjs:445`), the file exists. Imports reuse `ground.mjs:207-210`. Where a
  script finds nothing, the reviewer gives the field with a quote, as plan-v3:134-136 already says.

## Item 2: recommendations to the owner and items the session takes

| # | Item | Mark | Place |
|---|---|---|---|
| 1 | lives in review as a reference page, SKILL.md gets a link | holds | `rnd/SKILL.md:6-7`; `claude/scripts/check-skill.mjs:53` (20,001 characters; body is 18,061). Condition: the page states only what differs; the four directions stay owned by `review/SKILL.md`, the text standard by `rnd/references/writing.md` |
| 2 | "break" = restructure with meaning kept now, ablation later | holds, as a reading to report | `request.md` item 1: "without changing meaning" (in English); removing a unit changes meaning |
| 3 | «Взять» on an idea and a comment count as the word for `retired` | does not hold as something to act on | it changes what rnd takes for the user's word (`rnd/SKILL.md:40`, `:116-118`), a value under root D4; `report-data.md:336` calls the export "proposals". Nothing in iterations 1–2 needs it; in K5 only the owner's typed words count until they answer |
| 4 | no new buttons on units | holds | `page/README.md:50-51, 63-64`; `report-data.md:343-347` |
| 5 | spend of stage 0 | holds, superseded | `card.md`, "Approved", owner's item 14 |
| 6 | privacy reader on Opus | holds | `research/2026-11-29-real-use/messages.md:48` (Sonnet stopped by safeguards, rerun on Opus) |
| s1 | first skill rnd, then review | holds | the owner's item 1 names rnd |
| s2 | explanations in Russian, text and code verbatim | holds; not a decision | `report-data.md:267-268` already decides it |
| s3 | card per command; "код открывает только верификатор" | first half holds (owner's item 7); second does not | `review/SKILL.md:102` "Unread code is never `keep`": the reviewer reads the script, the owner does not have to |
| s4 | default composition full for a first record, narrow after | does not hold as a default of the skill; holds for this run | `review/SKILL.md:23`: the plan fixes Mode per run, default first; a second default table by object is a new concept. This run's composition is the card's |
| s5 | two blind passes at stage 0 | holds for the run; one may go | see item 3 |

## Item 3: iteration 1

It tests what iterations 2–3 depend on only with objection 1's fix. With it, the trial answers, at level 3: whether
the record holds a skill (K2.2); what the divider must cut that scaffold does not (K2.2); whether routes need a lane
(K3); what `ground` must find in a script (K2.3); whether the comparison pass has anything to compare on an all-added
diff (`report-data.md:143-157`; expected nothing, to be seen).

Keep: K1 (as a transform over scaffold's blocks), U1, H1–H4 (T8, and K2.1's page rests on what the directions
return), C1, V1, Pr1, RR1, Au1, CD1 (owner's item 11), one blind pass.

Can drop:
- the comparison 0.52.1 → 0.52.2 by fate of facts in K1.4. The card's team has no marker or confirmer, so the view
  would be drawn from sketch data, which K1.4 would then count as shown. It is K4's, and objection 4 is open on it.
- the second blind pass (Create). No criterion of iterations 2–3 reads it; one (Change) shows whether a blind pass
  finds what map readers miss.
- units below the heading for the three reference pages: cut `SKILL.md` to units (about 63) and leave the references
  at scaffold's blocks; the divider is tested on one file, the record stays checkable, U1's read is a third.
- G1 as a builder of a whole page: `render` gives the real page; G1 draws, on the same record, only the views the
  real page lacks (route matrix, lanes, as-text, script card), marked as mock-ups.

The stop "the owner marks the views" cannot be taken by the session for the views themselves (a value); the session
can take the architecture outcome (the gap list) and go on to iteration 2 on it.

## What evidence would change the verdict

- The trial's `check` or `render` refusing the record of rnd for a reason no small change removes (not unfilled
  fields): then addressing without a diff, or a separate record, is back on the table.
- The real page unreadable for 100+ prose blocks in a way a view choice does not fix: then the page, not the record,
  needs its own unit, and "second skill reusing review's scripts" gains.
- A skill in scope with scripts in another language: then the fourth question reopens.
- The gate on a real pair missing lost facts that a fact list catches: then `facts` earns its field in iteration 2.

## Evidence: what I read and ran

Read: `request.md`, `card.md`, `goal-1.md`, `goal-2.md`, `decisions.md`, `fable-plan/plan-v3.md` (whole);
`orchestrate/references/roles.md:22, 61-70`; `review/SKILL.md`, `review/references/report-data.md` and
`design-standard.md` (whole), `agents.md:1-30`, `scripts/page/README.md` (whole), `scripts/diff.mjs:1-63`,
`scripts/report.mjs:1-32, 140-175`, `scripts/ground.mjs:1-40` and its import readers; `rnd/SKILL.md` (whole),
`rnd/references/writing.md:1-20, 44-54`, `rnd/scripts/check.mjs:1-32` and its exits; `AGENTS.md`, `CONSTITUTION.md`,
root `DECISIONS.md` (whole), entrust `DECISIONS.md` headings and D18.

Ran (repository untouched, `git status --short` empty): all-added `git diff` of rnd, exit 0; `report.mjs scaffold`,
exit 0, 58 blocks; `report.mjs check`, lists 9 unfilled fields; `report.mjs ground`, exit 1 on the same unfilled
fields, `ground.json` written with candidates; `find` of script extensions, exit 0.

Not read: the sketches' PNGs and HTML, `runtime.js`, `review.mjs` beyond greps, `plan.md` and `plan-v2.md`, the
research records plan-v3 cites.

## Open

- Whether the finer divider is scaffold's behaviour for Markdown under a folder whose `SKILL.md` is in the diff
  (derived from the input, no flag) or a reviewer's step; the first changes block counts of ordinary reviews of a
  skill's text. For iteration 2's plan critic.
- Whether `check` tolerates a trial-only field such as `facts` (only `labels` was seen refused, `review.mjs:222`);
  K1 finds out on first run.
- Whether `runtime.js` can draw added Markdown as prose without touching the diff rows' owner (`page.mjs`); not read.
- The lane of a route step: derivable for scripts from the step's path, not for user and agents; whether it is a
  field waits for the trial.
