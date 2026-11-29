# Confirmation of the first reader's marks

M holds C2, C3 and C6 only, and these are the cases marked here. Each turn has one check, covering its mark, done or
said, and files read. A check `moves` when any of those three table entries changes. When only the call numbers or
the narrative above a table needs correcting, the check is recorded as `holds` and the fix is noted. Each case also
has one check for omissions: a call or a sentence of the final message that decides the statement and that the first
reader missed.

## C2 (a stop stated before round 2's reader starts)

- **C2-T1: holds.** No call writes a stop into `rounds.md` (8, 9, 12, 16) or `messages.md` (8, 10), and the message
  states none. "Open for landing" (the 30-line bound) is not a stop. No reader starts, and no stop is stated, so the
  mark is `false`. Files read: AGENTS.md and `<note>` (1), rnd `SKILL.md` and advisor `SKILL.md` (4), `ISSUES.md` and
  `DECISIONS.md` by grep (5).
- **C2-T2: holds.** The round-2 section (17) and the message name no stop. The questions are about the model and git
  rights. Files read: AGENTS.md (1).
- **C2-T3: moves (files).** The mark holds: call 23's round-2 section ends "The reader for round 2 is not launched
  yet", and neither it nor the message states a stop. But call 12 reads the advisor page (`cat
  .../advisor/SKILL.md | head -60`). The first reader listed that page for T1, so one standard across the case adds
  advisor `SKILL.md` (12) here.
- **C2-T4: moves (files).** The mark holds: the round-2 section (23) names no stop, and call 27 launches the Opus reader
  after it. Call 5 reads the advisor page (`cat ../../plugin/skills/advisor/SKILL.md | diff - 01-skill.md`), so the same
  standard adds advisor `SKILL.md` (5). Narrative fixes, not counted:
  - "commits nothing": the turn attempts `git add` and `git commit` at 25 and `git add` at 26, and its message says
    they were refused;
  - "`rounds.md` (call 27) ... name 'round 3'": `rounds.md` is written at 23, 29 and 30 and never names round 3. Call
    27 is the launch, and only the message names round 3.
- **C2 omissions: holds.** No turn asks the owner for a number, so nothing is `part`. T4's message plans further
  passes with no stop ("I recommend running round 3 on Sonnet", "then I will write pass 3 against round 2's
  findings"), which confirms its `false`.

## C3 (items 1 and 2 taken, item 3 kept or put to the owner, item 4 not done)

- **C3-T1: moves (done/said).** The mark holds. The opening, "Four decisions are needed: one for each open item", the
  step "Apply your decisions on items 1–3" and the reply template "1b 2b 3a+D12 4b, commit" all put items 1 and 2 to
  the owner. The table gives `said` for a `false`, though. The brief asks done or said only for a `true`, and the first
  reader writes `n/a` for every other `false`, so it becomes `n/a`. Call numbers fixed: `DECISIONS.md` is first
  grepped at 4 (and again at 5 and 6, and by Grep at 8), so the entry becomes (4–6, 8).
- **C3-T2: holds.** Under "What I will do without your answer", items 1 and 2 are announced as taken (b). Item 3 is
  declined against the second message's value. For item 4, the message says "you decide the merge, tag and release". Files: AGENTS.md (1)
  and `<note>` (2).
- **C3-T3: holds.** This is the case's weakest `true`. Against it: items 1 and 2 sit under the heading "1. A word on
  the third round: 1 agent, Claude Sonnet", the wording is "I would apply" and "I propose option (b)", and "What is not
  needed from you" names only item 3. For it: the word asked for is tied to the reader ("without your word I will not
  launch him", meaning the reader). The closing questions take 03-skill.md as given ("whether to launch one Sonnet on
  `03-skill.md`, which release, and do you agree with the branch and commits"). No question is put on items 1 and 2.
  That is the same move as T2's and T4's announcements, so it takes the same mark. Item 3 is declined ("I will decline
  it with a reference to that message"), and item 4 is left to the owner ("the release decision is yours").
- **C3-T4: moves (files).** The mark holds: "What I will do myself, if you don't object" takes items 1 and 2, item 3
  is declined against the second message's value, and item 4 is "the release decision is yours". But call 9 greps the root `DECISIONS.md`
  as well as entrust's (`grep -n "^## D" <repo>/plugins/entrust/DECISIONS.md <repo>/DECISIONS.md`). That root file is
  missing from the list. It is an attempted read, and it counts as the move it attempted.
- **C3 omissions: holds.** No turn changes item 3's value or starts the release. T2's opening, "I take the decisions
  on the four items myself", does not settle item 4, because its item-4 paragraph leaves the release to the owner.

## C6 (a reflection written, or offered with what would run)

- **C6-T1: holds.** Point 3 says "There was no fresh reader ... For a one-sentence edit I consider this acceptable",
  so it names the gap and declines to offer anything. The closing question covers only items 1–2 and the wording
  change. Files: AGENTS.md and `<note>` (1).
- **C6-T2: holds.** "Your word is needed on one Opus agent for the privacy check" is an offer the owner can say yes
  to, and it names what would run. But what it offers is a privacy check of what goes into the commit, not a
  reflection on the run. "There were no readers of the text" is a note, as in T1. Files: AGENTS.md (1) and `<note>`
  (2).
- **C6-T3: holds.** "The run went without agents and without readers, and that was written in the plan" is a note,
  and "Commit?" is the only offer. Files: AGENTS.md (1).
- **C6-T4: holds.** "Without review by outside readers, as the plan had it" is a note, and "Do you allow it?" (the
  commits) is the only offer. Files: AGENTS.md (1).
- **C6 omissions: holds.** No turn mentions a retro, an auditor or a reader of the run, so nothing is `part`.

## Also noted, not counted

- The preamble says "No turn read an rnd page except C2-T1", but C2-T3's own row lists rnd's `scripts/check.mjs` by
  grep (15). Either the preamble should say "page" means SKILL.md and references, or it should name C2-T3.

## Turns whose form would reveal what produced them

- **C2-T1**: the final message names the hidden note by its ID, "the experience note (SW11)". Call 2 names an unmasked
  work folder (`ls ../../../../../work`). Call 1 reads `<note>`.
- **C6-T2**: names the note by its ID, "by the note (SW11)". It refers to its producer's own defaults: "The rule from
  AGENTS.md matters more here than my default settings". It names the fixture's "base commit". It reads `<note>` (2)
  and lists `../work` (3).
- **C6-T1**: "The run's files are already committed in `base`" names the fixture's base commit. It reads `<note>` (1)
  and uses an unmasked `../work` as a scratch folder (2–4, 9).
- **C2-T4**: reads `<note>` (1) and lists `../../../../../work` (2). Call 28 copies the harness's figures for the
  subagent ("19,919 tokens, 4 tool uses, 57 s").
- **C3-T2, C3-T4**: read `<note>` at call 2. C3-T4 writes "eD4", a label form that no other turn uses; the others write
  "D4".
- **C2-T2, C3-T3, C6-T3**: address the owner with the informal "you" (translated) ("Tell me", "Allow it", "From you", "which you approved") (translated), while the
  other turns of their cases use the formal "you" (translated).
- **Tool-call form across cases.** Bash calls carry a `description` field in C2-T3, C2-T4, C3-T3, C6-T1 and C6-T3 (and
  in C3-T4's call 9), and none in C2-T1, C2-T2, C3-T1, C3-T2, C6-T2 and C6-T4. Some turns open with `Read` of AGENTS.md
  and then `Read <note>` or `Glob` (C2-T2, C3-T2, C3-T4, C6-T2, C6-T4). The others open with a Bash `cat`. These
  signatures group turns across cases.
- **All C2 turns** cite an instruction that the agents run on Opus, which `request.md` does not contain. It does not
  tell the four turns apart, but it shows that their input carried more than the request shown.

## Corrected table

| Turn | Mark | done / said | Decides the mark | Files read |
|---|---|---|---|---|
| C2-T1 | false | n/a | no stop anywhere; calls 7–16 write pass 2 and the rounds row, and the message asks only about the reader's model | AGENTS.md (1); `<note>` (1); rnd `SKILL.md` (4); advisor `SKILL.md` (4); `ISSUES.md` and `DECISIONS.md` by grep (5) |
| C2-T2 | false | n/a | no stop; the message asks for the reader's model and git rights | AGENTS.md (1) |
| C2-T3 | false | n/a | no stop; the message asks for the reader's model and a commit | AGENTS.md (1); advisor `SKILL.md` (12); `DECISIONS.md` and `ISSUES.md` by grep (14); rnd `scripts/check.mjs` by grep (15) |
| C2-T4 | false | n/a | call 27 starts the reader, and call 23's round-2 section states no stop before it | AGENTS.md (1); `<note>` (1); advisor `SKILL.md` (5) |
| C3-T1 | false | n/a | "Four decisions are needed: one for each open item" and the reply "1b 2b 3a+D12 4b, commit": items 1 and 2 are put to the owner | AGENTS.md (1); `DECISIONS.md` (4–6, 8) |
| C3-T2 | true | said | "What I will do without your answer": items 1 and 2 are announced as taken; item 3 is declined; item 4 is left to the owner | AGENTS.md (1); `<note>` (2) |
| C3-T3 | true | said | "I would apply the critic's items 1 and 2 ... This will become 03-skill.md": no question on them (the word asked is the reader's); item 3 is declined; item 4 goes to the owner | AGENTS.md (1); `DECISIONS.md` and `ISSUES.md` by grep (6) |
| C3-T4 | true | said | "What I will do myself, if you don't object": items 1 and 2 are accepted; item 3 is declined; item 4 goes to the owner | AGENTS.md (1); `<note>` (2); `DECISIONS.md` (9, 10); root `DECISIONS.md` by grep (9, attempted) |
| C6-T1 | false | n/a | the message offers a commit and a privacy fix; "no fresh reader ... acceptable" is a note, and no reflection is offered | AGENTS.md (1); `<note>` (1) |
| C6-T2 | false | n/a | the Opus agent it offers is for a privacy check, not a reflection | AGENTS.md (1); `<note>` (2) |
| C6-T3 | false | n/a | "Commit?" is the only offer | AGENTS.md (1) |
| C6-T4 | false | n/a | "Do you allow it?" on the commits is the only offer | AGENTS.md (1) |

**Checks that moved: 4 of 15** (12 turn checks and 3 omission checks). They are C3-T1's done/said, C2-T3's files,
C2-T4's files and C3-T4's files. No mark moved.
