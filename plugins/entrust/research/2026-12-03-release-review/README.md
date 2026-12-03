# Review of entrust 0.54.0 and 0.55.0

The owner asked for a review of the two latest releases, then for its meaning and quality rather than its process.
The review read both release diffs (0.53.2..0.54.0 and 0.54.0..0.55.0), their changelog sections, the research each
change cites, and ran the offline suites at the 0.55.0 tag. An independent checker re-read the review's claims
against the repository (it sampled the page's escaping and could not finish the suites behind the container
failures); a plan critic read each plan before work started. After the fixes, rnd's fresh reader, dispositions
reader and auditor read the change; their points were fixed in the texts or recorded here and in ISSUES.md.

## What the review found

- **OpenCode catalogue (0.55.0).** The five-second wait also bounded the first catalogue read and reported a deadline
  inside a read as a transport failure. The default `status` still read one snapshot and filtered Desktop's list by
  it; on OpenCode 2.4.x the first read is usually empty, so that list could show no model at all (E141's symptom).
  Measurements: [opencode-catalogue](../2026-12-03-opencode-catalogue/README.md).
- **OpenCode Desktop (0.55.0).** Desktop's bundled CLI and Desktop's model store were found only on macOS, although
  Desktop ships for Windows and Linux too. On Windows the version file would have been looked up under a wrong name.
- **Skill text (0.55.0).** `opencode/SKILL.md` step 2 told the agent to use the first listed model of a named family
  and, two sentences later, that a single visible route proves nothing and calls for a question. The orchestrate
  metadata route did not say what a metadata edit is. Rules from #134 (final wording), #135 and #138 shipped without
  a comparative advantage in their own research ([E210](../../ISSUES.md)).
- **review tools (0.54.0).** The documented-option check recognises one script's option loop and one sentence of
  rnd's; its documentation spoke of parsers in general. A coverage statement naming any folder counted every citation
  under it as followed.
- **Release notes.** The 0.55.0 section lists two changes that shipped in 0.54.0 (the handoff rules of #135 and the
  keyboard focus in phases), omits #134's metadata route and lists research exercises as a plugin change.

## Owner decisions

Answers given in the session to the coordinator's questions, with the option chosen:

1. Family rule in `opencode/SKILL.md`: «Брать единственную» — when exactly one model of the family is listed, use it
   and report its ID; ask only when several routes match or the requested version is not offered.
2. A single model of the family in Desktop's list: «Запускать сразу» — launch it without first running `--catalogue`;
   `--catalogue` is for a family absent from that list.
3. Two models of one family from one provider: «Первая в списке» — the first in list order, without a question.
4. Catalogue waiting: «Менять по данным W1» — the mechanism and its numbers follow the measurements.
5. Folder statements in review's coverage: «Папка только для research/» — a statement naming a folder follows only
   citing files under `research/`; elsewhere the file must be named.
6. The flow label: «Оставить «run»» — «Confirmed by a run» / «Подтверждено запуском» stays for every review.
7. rnd's agents on these Changes: «Добавить 3 агента» — a fresh reader, a dispositions reader and the auditor.
8. Evidence: «Да, оба» — a research record of the OpenCode measurements and decision entries.
9. After the owner's review of the pull request found that Desktop's picker shows more models than its stored list
   and sorts them differently: «Должно быть предсказуемое поведение без костылей», then «По каталогу OpenCode» — a
   named family is resolved on the catalogue (in the order item 10 sets); Desktop's list, and the variant it keeps,
   are for display only. This replaces the Desktop part of items 1 to 3.
10. Which model of a family on the catalogue: «Новейшую» — the newest by release date, ties broken by provider ID,
    then model ID.
11. A catalogue that does not settle twice in a row during selection: «Выбрать по тому, что есть» — apply the family
    rule to the last list and say that the catalogue may have been incomplete.
12. The single-worker route in orchestrate: «…речь про например, механические действия. Привязываться к конкретному
    перечню странно. Обдумай логически» — the route is defined by what makes an edit mechanical, not by a list of
    fields.
13. rnd's readers on the review fixes: «Запустить обоих, D12 оставить» — the fresh reader and the auditor run again.
14. Which lines a family request covers, after the owner's second review showed that matching on route text picked
    a model of another family: «Основная, если есть» — a family line named exactly like the request (`glm`) is used
    alone, its sub-lines (`glm-flash`, `glm-flash-free`) only when named; without such a line (DeepSeek), the lines
    that start with the request's name. Matching uses the model's identity (`family`, else `name`, else the upstream
    model ID), never the provider or route ID.
15. How a release runs, after the owner was asked to approve the package and CI on `main` was awaited for 0.55.1:
    «Не нужно доп подтверждения», «Не жди сиай», then «Если я прошу оформить релиз, это значит что нужно делать это
    немедленно, а не ждать причины не делать этого. Если валилось в main, значит main уже не важно что там будет.
    Пусть даже трижды красный сиай» — and on macOS: «Если машина под мак не выделилась за минуту, будто и ждать нечего
    его - не критично» — a release request is the approval; no CI, Ubuntu or macOS, is waited for. Recorded as the
    repository's D7.

## Not changed, left as questions

- A phased route has no limit on its total steps; 0.54.0's notes promised compact routes ([E214](../../ISSUES.md)).
- review's `references/skill.md` and `references/report-data.md` carry list items with drifting indentation.
- The two releases added about 20 MiB of research, rendered pages and logs among it, some byte-identical.
- The tag `entrust@0.53.2` points at a commit that is not on `main`.
- The review printout escapes Markdown characters in route and phase titles as HTML entities ([E213](../../ISSUES.md)).
- macOS left pull-request CI in 0.54.0's last pull request; the 0.54.0 merge and its tag had no CI run of their own.
- The GitHub release texts of 0.54.0 and 0.55.0 carry the same misattributions as the changelog.
