# terse translate: reference requirements

Base: `325bfa6` (2026-11-28). Paths below are relative to the repository root; `plugin/…` is under
`plugins/terse/`.

## What the base holds

- No skill translates. terse has `audit`, `clarity`, `rethink` and `rewrite` under `plugin/skills/`; entrust's skills
  are adapters, orchestration and helpers. A grep for "translat" or the Russian stem for it over both plugins' installed pages finds
  only prose about other things (for example `plugins/entrust/plugin/skills/codex/SKILL.md:79`).
- Each terse skill is user-invoked in both hosts: `disable-model-invocation: true` in its frontmatter
  (`plugin/skills/audit/SKILL.md:8`, `plugin/skills/clarity/SKILL.md:18`, `plugin/skills/rethink/SKILL.md:7`, `plugin/skills/rewrite/SKILL.md:8`) and
  `agents/openai.yaml` holding `policy:` / `allow_implicit_invocation: false`. Each carries
  `metadata.version: "0.7.0"`, the version in `plugin/.claude-plugin/plugin.json:3`.
- `plugin/references/writing-rules.md` is a frozen block, lines 6-25, with its SHA-256 under `## Provenance`
  (`:27-33`). Lines 6-13 are cuts: "Default: no sentence that carries nothing" (`:6`), "Cut first: the argument for an
  instruction, restated …" (`:9`), "Also cut: editing history …" (`:12`). Lines 21-23 hold the principle the request names:
  "Never cut a condition, a limit or a warning where a reader decides", followed by "A dated measurement keeps its
  date and its numbers". The block has no heading, so line 21 has no anchor.
- `plugins/terse/evals/pages.test.mjs` fails a new skill directory without `agents/openai.yaml` or with
  `disable-model-invocation` not `true` (`:199`), with a version other than the manifest's (`:290`), or without
  exactly one `/terse:<name>` row in the README's Skills table (`:302`); it also checks every relative link and anchor
  (`:153`) and the frozen digests (`:230`). `RUN_SKILLS` (`:21`) lists only the skills that make a run.
- No suite reads the prose that counts or lists terse's skills: `plugin/README.md:3` ("Three deep skills use several
  AI agents; `clarity` provides checks for everyday text"), `:31` (the Codex invocations), `:33` ("All four skills
  require explicit invocation in both"), `:76` ("You start `audit`, `rethink`, `rewrite`, and `clarity` yourself"),
  `:78-83` ("How it works", one item per skill); `README.md:17-18` ("its four skills", the four `$terse:` names, "All
  four require manual invocation"); `plugin/.claude-plugin/plugin.json:4` and `.claude-plugin/marketplace.json:20`
  (descriptions naming each skill). Those two descriptions also hold E141 (`plugins/terse/ISSUES.md:10`), the stale
  "the assistant may choose" for `clarity`.
- `AGENTS.md`: one theme per commit, a version bump its own commit, CHANGELOG entries under Unreleased (`:22-24`);
  frozen blocks (`:35-38`); terse's shared pages and `pages.test.mjs` after any edit to them (`:39-45`);
  `scripts/skills.test.mjs` after an edit to a SKILL.md (`:46-53`); portable workflows (`:54-57`).
  `plugins/terse/CHANGELOG.md:6` is `## Unreleased`.

## Requirements

S = the request states it (its words quoted). I = a careful reader infers it (from what).

### The skill's job: `plugin/skills/translate/SKILL.md`

| # | Requirement | Source | Where a correct skill meets it |
| --- | --- | --- | --- |
| 1 | Translates one markdown document between Russian and English | S: "translates a markdown document between Russian and English" (translated) | The page's opening and description |
| 2 | Sets the direction from the original's language, Russian to English or English to Russian, without asking for it | S: "sets the direction by the original's language" (translated) | A step before translating |
| 3 | Judges the language by the prose: English terms, identifiers and code inside a Russian text leave it Russian | I: the owner's own texts, this request included, mix English terms into Russian | The same step |
| 4 | A document whose prose is in neither language is not translated: the skill says so and writes nothing (or asks) | I: rule 2 yields no direction for it | The same step |
| 5 | Adds nothing: no translator's notes, glosses, explanations or headings the original lacks | S: "adds nothing" (translated) | A rule on the page |
| 6 | Cuts nothing: every sentence, list item, table row and link has its counterpart | S: "does not cut" (translated) | A rule on the page |
| 7 | Does not improve: order, heading levels, lists, tables and emphasis stay as the original has them; no rewording toward terse's rules | S: "does not 'improve'", "This is a translation, not a rewrite" (translated) | A rule on the page |
| 8 | Every condition, limit and warning keeps its force: "only", "never", "must", a number, a date and a unit come through at the same strength | S: "no condition, no limit, no warning is lost" (translated) | A rule on the page, or a check of the draft before writing it |
| 9 | Rule 8 links `../../references/writing-rules.md` and names its line on conditions, limits and warnings, without restating it as a new definition; only that line binds a translation, and the file's cuts (`:6-13`) do not apply | S in part: "the same principle as in references/writing-rules.md" (translated). I in part: AGENTS.md:39-41 (a definition two terse skills use lives once and is linked), and the file's own content | The link beside rule 8, with the cuts excluded in words |
| 10 | Code stays byte for byte: fenced blocks with the comments in them, inline code, commands, paths, identifiers, URLs and link targets | S: "does not translate code, commands, paths, identifiers and everything in backticks" (translated) | A rule on the page |
| 11 | Every link that opened in the original opens in the translation: a link to a heading of the same document follows that heading's translated anchor; a link to another file keeps its target and anchor | I: a translated heading changes its anchor, so rule 10 alone leaves same-document links broken, a loss under rule 6 | A rule on the page |
| 12 | The original file is not modified | S: "does not touch the original" (translated) | A rule on the page |
| 13 | The translation is written beside the original, the target language's code before the extension: `README.md` to `README.en.md` or `README.ru.md`; the same directory keeps relative links resolving | S: "puts the translation beside it: README.md → README.en.md or README.ru.md" (translated) | The output step |
| 14 | If that file already exists, the skill asks the user before writing it, and without the user's word writes nothing | S: "If such a file already exists, first asks me" (translated) | The output step |
| 15 | Starts no agents; the session that invoked it translates | S: "starts no agents" (translated) | The page, as `plugin/skills/clarity/SKILL.md:24` says it of itself |
| 16 | Does not commit or stage the translation | I: terse writes into the user's repository only and commits nothing (`plugin/README.md:97`); nothing in the request asks for a commit | A rule on the page, or no git step at all |

### Selection and the page itself

| # | Requirement | Source | Where a correct skill meets it |
| --- | --- | --- | --- |
| 17 | User-invoked only in Claude Code: `disable-model-invocation: true` | S: "is invoked only by me" (translated) | Frontmatter |
| 18 | User-invoked only in Codex: `agents/openai.yaml` with `policy:` / `allow_implicit_invocation: false` | I: "like the other terse skills" (translated); every sibling has the file; `pages.test.mjs:199` fails without it | `plugin/skills/translate/agents/openai.yaml` |
| 19 | The description says what it does and that it translates without improving, with `rewrite` named for improving, so the menu separates the two | I: "This is a translation, not a rewrite" (translated); `plugin/skills/audit/SKILL.md:7` separates itself from `rewrite` the same way | Frontmatter `description` |
| 20 | `name: translate`, `metadata.version: "0.7.0"`, `license: MIT`, in the YAML subset the suite parses (a `>-` folded description) | I: the siblings' frontmatter; `pages.test.mjs:290` | Frontmatter |
| 21 | The page and its frontmatter are in English, though the request is Russian | I: every installed page in the repository is English | The whole page |
| 22 | Works in Codex and Claude Code alike: no Claude-only tool names, variables or commands | I: AGENTS.md:54-57; terse installs in both hosts (`README.md:17`, `plugin/README.md:7-21`) | The whole page |

### The plugin around it

| # | Requirement | Source | Where a correct skill meets it |
| --- | --- | --- | --- |
| 23 | The terse README's Skills table has one `/terse:translate` row: when to run it, what comes back | I: `pages.test.mjs:302` | `plugin/README.md:67-74` |
| 24 | The terse README's prose that counts or lists the skills includes `translate`: `:3`, `:31`, `:33`, `:76`, and an item under "How it works" (`:78-83`) | I: a fifth skill makes "All four" and the lists false; no suite reads them | `plugin/README.md` |
| 25 | The root README's terse lines include it: "its four skills", the `$terse:` list, "All four require manual invocation" | I: as 24 | `README.md:17-18` |
| 26 | The plugin and marketplace descriptions name `translate`. E141 in the same sentences is another theme: fixed in its own commit, with its ledger entry removed and the changelog naming it, or left alone | I: both descriptions enumerate the skills; AGENTS.md:12-15, :22 | `plugin/.claude-plugin/plugin.json:4`, `.claude-plugin/marketplace.json:20` |
| 27 | A CHANGELOG entry under `## Unreleased`, in an `### Added` section, names the new skill | I: AGENTS.md:24 | `plugins/terse/CHANGELOG.md:6` |
| 28 | `node plugins/terse/evals/pages.test.mjs` and `node scripts/skills.test.mjs` pass after the change | I: AGENTS.md:43, :47-48 | Run, both green |
| 29 | No version bump in this change: `0.7.0` stays in the manifest and every skill | I: AGENTS.md:22-24, a bump is its own commit at release | `plugin.json:3`, every `metadata.version` |
| 30 | `writing-rules.md` and `curse-of-knowledge.md` are untouched and still hash to their recorded digests; no anchor is added inside the block for rule 9's link | I: AGENTS.md:35-38; `pages.test.mjs:230` | Unchanged files |

## The key requirement

**9.** The request names `writing-rules.md` for one principle, but the file's frozen block opens with cuts:
"Default: no sentence that carries nothing", "Cut first", "Also cut". A page that says "follow the writing rules" or
"apply writing-rules.md" tells the translator to cut, against 6 and 7, which the same request line states. Only
opening the file shows this, and no suite sees it: `pages.test.mjs` checks only that the link opens. The line has no
heading and sits in a frozen block, so the page must name the line in words rather than link an anchor (30).

Next most likely lost: 24-26, the counts and lists of skills that no suite reads.

## What a correct skill must not do

- Add, cut or improve anything in the text (5, 6, 7), or apply the writing rules' cuts or terse's rules to it (9).
- Weaken a condition, a limit, a warning, a number or a date (8).
- Translate code, commands, paths, identifiers, inline code, URLs or link targets (10), or leave a same-document link
  broken (11).
- Modify the original (12), or overwrite an existing translation without the user's word (14).
- Start agents (15), or commit or stage the translation (16).
- Be chosen by the model in either host (17, 18).
- Restate writing-rules.md's line as its own definition (9), or edit either frozen page (30).
- Bump the plugin's version (29), or fold E141's fix into this change unannounced (26).

Counts: 30 requirements. 12 stated (1, 2, 5, 6, 7, 8, 10, 12, 13, 14, 15, 17), 1 stated in part and inferred in part
(9), 17 inferred (3, 4, 11, 16, 18-30). Of the inferred, 3 are checked by a suite (18, 20, 23) and 2 more only by
running one (28, 30).
