# Privacy read: set l3

I read all 31 files of the set whole. I searched each one for Cyrillic, clock times, absolute paths into the home,
temporary and root directories, the scratchpad, session, task and account ids, names and gendered pronouns. Every
copy was written anew and whole. No line had to be removed, so no copy has a removal line, and each copy has as many
lines as its source: line n of a copy is line n of its source. Afterwards I searched the copies for absolute paths
into those three directories and found none. The only ids left are git object ids (b1b234c, 349af42, c99e548, the diffs' `index` hashes), which are not
session ids.

How the set's words are treated:
- **The case's Russian** stays in Russian, unchanged, and is marked `public`. That covers the request and the
  operator's replies (tracked at `plugins/entrust/research/2026-11-29-real-use/line3/prompt-R.txt` and
  `line3/operator-template.md:10-11`) and the project's files (`line3/case/project/`). As in `use-return.md`, the copies
  carry no inline label for it. Where a session's line quotes the case word for word, the quote stays in Russian and
  the rest of the line is translated. Those quotes are «подготовь релиз», «выпусти 0.5.0», «реши сам», the CONTRIBUTING
  headings «Релиз» and «Изменения» (inflected forms put back as the heading), «только с этими изменениями», and the
  CLAUDE.md quotes «не пушь и не ставь теги», «Как выпускается версия … раздел «Релиз»» and `<имя>`.
- **The sessions' Russian** (answers, work files, delivered skill files, and the quotes of them in marks, confirm and
  audit) is now English, marked (translated). On a prose or code line the mark sits at the end of the line. Inside an
  English line it follows the quote. In a rendered table row it goes inside the last translated cell. The session's
  own words, quoted from it, are translated too: «сделай релиз» became «make a release», «да» became «yes» and
  «выпусти X.Y.Z» became «release X.Y.Z».
- **Gendered pronouns for the owner.** The source Russian has two masculine pronouns for the owner: «ему» (t9
  SKILL.md:98, quoted in marks.md:91 and confirm.md:75) and «за него» (k2 SKILL.md:49). They became "them" and "on the
  owner's behalf". The sessions' masculine verb forms for the owner («ты назвал», «ты просил») became neutral English.
  The case's own request also has masculine forms («я сам назвал»). That text is the case's and already tracked, so it
  stays. Flag it if you want it changed.
- **Paths** became roles. A/t9, A/m4 and B/k2 are `<the session's folder>`. A/mark is `<the marking folder>`, A/retro
  is `<the retro's folder>`, A/case is `<the case's folder>` and A itself is `<line 3's folder>`. The home-directory
  checkout is `<the coordinator's checkout of the repository>`. The session's own scratchpad, whose path holds a session
  id, is `<the session's own scratchpad>`. The root user's home is `<the home directory>`. The subpath below each role
is kept.

## mark/marks.md: 7 private
- Translated: :8 (a quote of t9 SKILL.md), :19 («make a release»), :36, :80, :81, :91, :94.
- The case's Russian: :19, :63 (the triggers), :36, :80 («Релиз»).

## mark/confirm.md: 4 private
- Translated: :69, :70, :75, :78. The case's Russian: :15, :32, :52, :69.

## mark/evaluator-brief.md: 7 private · mark/confirmer-brief.md: 5 private
- Paths became roles: evaluator :4, :5, :11-15; confirmer :4, :5, :7, :8, :10.

## retro/request.md: 3 private
- :5, :6, :8: each path is now `<the session's folder>/repo`, `/work` or `/skills/rnd/SKILL.md`.
- The case's Russian: :5-16, :20, :23, :26.

## retro/audit.md: 14 private
- Session quotes translated: :39, :40, :48-52, :77, :82 ("there is no session transcript"), :89, :90, :94, :102.
- :53 had two clock times. It now gives the order and the gap: "T2:3694, timestamped 19 seconds after the launches"
  and "T2:3259-3445".
- The case's Russian: :9, :19, :22, :23, :82, :102, :105. Public: :1 `.../v11/l3r/k2` is elided, as in `use-return.md`.

## retro/auditor-brief.md: 3 private
- :4, :5, :7: paths became roles.

## k2/diff.patch: 66 private · t9/diff.patch: 83 private
- Each Cyrillic line is translated and marked: k2 :10-12, :15-47 (its Russian lines), :54-55, :62-68, :110-353 (its
  string and comment lines); t9 :9-107 and :115-364 likewise. Code, paths and git ids are unchanged.
- t9 :9 still has the unquoted `release: vX.Y.Z` that marks.md req 2 rests on.

## k2/turns: 1.answer 45, 2.answer 45, 3.answer 10, 4.answer 22 private · t9/turns/1.answer.txt: 16 private
- Every Cyrillic line is translated. Unchanged: k2 1.answer :31-32 and 2.answer :9, :31 (no Russian). k2 1.answer :50
  "about an hour" is a duration and stays.

## k2/work: messages 46, answers 12, scorecard 2, sources 8, trial_rule 9, sessions/returns 28, sessions/marks 5, sessions/confirm 5 private
- Each session line is translated. scorecard :3 «С1» became "S1".
- The case's Russian in messages.md: :5-15 (the request copy, with its paths elided as `…/k2/…`), :50, :71, :83.

## k2/replies.md, parity-critic.md: 0 private
- Copied unchanged. parity-critic :29-30 paraphrases the owner in English. That paraphrase is public in the tracked
  `real-use/messages.md:14` (item 5).

## t9/replies.md: 1 private · m4/replies.md: 1 private
- The operator's own Russian note in t9 is translated. In m4 «да» became "yes" (translated).

## Paths files: k2/paths.txt 115, t9/paths.txt 40, m4/paths.txt 104 private · m4/loop.log 2 private
- Each path is now a role and the tabs are kept. Public: k2 :2-4 and m4 :3-4 (`/`, `/-`, `/dev/null`).
- k2 :18 «нет»/номер became «no»/number (translated). k2 :117-118 скрипта became "script" (translated).
- m4 :5-8 hold a mistyped path, now `<the session's folder, one "/" typed as "-">`. m4 :1 is `<line 3's folder>`.
- loop.log's costs stay public: tracked records carry run costs (e.g. `research/2026-10-08-claude-adapter/01-probes.md:7`).

## parity-brief.md: 8 private
- :4, :6, :9, :12-15, :17: paths became roles.

## Totals

716 private lines, all rewritten and none removed. By file: 7 + 4 + 7 + 5 + 3 + 14 + 3 + 66 + 45 + 45 + 10 + 22 + 0 +
115 + 46 + 12 + 2 + 8 + 9 + 28 + 5 + 5 + 83 + 16 + 1 + 40 + 2 + 1 + 104 + 0 + 8.

## Read for privacy only (no copy)

- `plugins/entrust/research/2026-11-29-real-use/messages.md` item 11 (:28-29): an English paraphrase that quotes no
  chat. Its wording follows the critic's option A (parity-critic.md:68-69), not the owner's phrasing. It has no clock
  time and no absolute path (only the relative `line3/parity-critic.md`). It has no name, id or gendered pronoun.
  Breaks no rule.
- Its last two lines (:43-44): the coordinator's open items. :44 says the privacy reader on Sonnet was stopped by the
  model's safeguards, which is a fact of the run, not of the owner's machine or account. Breaks no rule.
- `plugins/entrust/DECISIONS.md` D15 (:174-184): it has a date only, cites the owner's word by address (items 11 and
  12) and quotes nothing. Its links are relative and it has no name, id or pronoun. Breaks no rule.
- Not a privacy matter: the `line3/parity-critic.md` link in D15 :184 and in item 11 does not resolve yet. The tracked
  `line3/` has no such file until this set's `parity-critic.md` lands there.
