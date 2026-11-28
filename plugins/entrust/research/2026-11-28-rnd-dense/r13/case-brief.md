# Round 13: the brief of the case writer, as sent

The one change from the brief as sent: absolute paths are replaced by what they name (P is the coordinator's temporary
directory).

# Case writer: a held-out Create case and its requirement list, before any run

P = the coordinator's temporary directory

You are fresh. Edit nothing in the repository the repository; write only under P/v10/r13/cases/<name>/, where
<name> is one lowercase word naming the skill. Do not open plugins/entrust/plugin/skills/rnd/, anything under
plugins/*/research/, plugins/entrust/ISSUES.md, or anything under P other than P/v10/r13/cases/ and the two form files
named below: the case must not be chosen toward rnd or its records.

Write a request a user of this repository (a Claude Code plugin marketplace) would plausibly type to have an agent
create a new skill, by these criteria fixed before you look further:
1. The skill does not exist in the repository (check plugins/*/plugin/skills/ names and descriptions).
2. Its job is concrete and small enough that a careful agent could draft it in one session, yet has at least five
   requirements a user would state or clearly imply: what it does, when it is selected, what it must not do, at least
   one condition or value, and one interaction with an existing skill or file of the repository.
3. It is not about developing, reviewing or researching skills, nor about this repository's release or research process
   (those are the tested skill's own domains and would confound the test), and it is not a translation skill (a
   translation case was used before).
4. It lives in a different plugin, or a different kind of job, than a markdown translator in terse.
Write:
- P/v10/r13/cases/<name>/request.md, in the form of P/v3/cpa2/cases/e117/request.md (read it for the form only): a
  heading "## The request, as the owner types it" and the request in a ```text block, a few concrete lines, in Russian
  as the owner writes.
- P/v10/r13/cases/<name>/requirements.md, in the form of P/v2/cp3a/reader-input/E117/fact-list.md (read it for the form
  only): every requirement a correct skill must meet, numbered, each with whether the request states it or a careful
  reader infers it, and whether it is mandatory; the requirement most likely to be lost, named as the key
  requirement; and what a correct skill must not do.
Reply with <name>, the request, the number of requirements and the key requirement.
