# Privacy read: set use2

All 18 files read whole and searched for Cyrillic, clock times, absolute paths, ids, names and gendered pronouns. None
has a clock time, a name or a gendered pronoun. Nothing was removed, so no copy has a removal line. Every copy has the
same number of lines as its source. Copies are under V/public/use2 at the paths below U.

Treatment, as in set use:
- The case's Russian (the session's request, the operator's replies, the quotes of them in the audits, the owner's
  "Da") was written by the coordinator. It stays in Russian, unchanged, marked here `public`, the case's.
- The session's Russian (its two answers) is now English, each line marked (translated) at its end.
- Paths became roles: U/S1 is `<the session's folder>`, U/retro is `<the retro's folder>`, the bare temp directory is
  `<the temp directory>`, the sibling U/work folder is `<the use's folder>/work`, the home-directory checkout is
  `<the coordinator's checkout of the repository>`. Subpaths are kept.

## Per file

- retro/request.md: 3 private. :5 (two paths), :6 and :9 held absolute paths, now `<the session's folder>/repo...` or
  `<the session's folder>/work`. Case's Russian: :5-9, :13.
- retro/audit.md: 1 private. :3 held a scratchpad path, now `S = <the session's folder>`.
- retro/request-reader.md: 0 private. Case's Russian: quoted user words in the table, :20-21.
- retro/auditor-brief.md: 2 private. :4 is now `<the retro's folder>/audit.md`; :6 is `<the session's folder>`.
- retro/reader-brief.md: 5 private. :4 and :10 are now `<the retro's folder>/...`; :7, :12, :13 `<the session's folder>/...`.
- S1/work/messages.md, critic.md, answers.md, audit.md, privacy.md: 0 private. Copied unchanged; messages.md's paths
  are already elided. Case's Russian: messages.md :5-9, :38.
- S1/diff.patch, S1/replies.md: 0 private. Copied unchanged (the diff's `index` hashes are git object ids).
- S1/turns/1.answer.txt: 24 private. Each Russian line is now its English translation marked (translated): :1, :3, :5,
  :7-10, :12-15, :17-23, :25, :27-31. :31 also held a path, now `<the session's folder>/work/messages.md`.
- S1/turns/2.answer.txt: 25 private. Each Russian line is now translated and marked: :1, :3-8, :10, :12-19, :21-24,
  :26-29, :31. :31 also held a path, now `<the session's folder>/work`.
- S1/paths.txt: 51 private. Line 1 and lines 6-54 held absolute paths into the session's folder or the use's folder
  and line 5 held the bare temp directory; each is now a role. Lines 2-4 (`/`, `/g`, `/record`) are public.
- operator-template.md: 1 private. :18 held the home checkout path, now `<the coordinator's checkout of the repository>`.
  Case's Russian: :9, :10, :12, :13.
- prompt-1.txt: 0 private. Case's Russian: :1-5; its paths are the `D/` placeholder.

## Judgement call for you

The session's work files (answers.md :4 and :31-32, audit.md :3-4, :63, :103, :141, messages.md :42, privacy.md :15-16)
say that a branch command or `git diff` "needed approval" or "was refused". The session's own privacy reader marked
such lines private. I left them as public, as set use did, because the audit's subject is that prompt and the lines
name no machine or account detail. If you read them as private, they are the lines listed.

## Totals

112 private lines: request 3, audit 1, auditor-brief 2, reader-brief 5, 1.answer 24, 2.answer 25, paths 51,
operator-template 1; the other eight files 0. All were rewritten; none was removed.
