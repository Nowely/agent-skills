# Brief: the behavior helper

Read `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/common.md` first; it is part of this brief.

Your direction is **Behavior**, as the review skill's page states it: trace each requirement through every affected
path; run concrete values through changed branches (boundaries, empty and single inputs, permitted absence,
repetition, failure partway); follow errors and fallbacks to what the caller or user sees.

1. **`scripts/check.mjs`, by hand.** Since nothing may be executed, trace values on paper and show the trace.
   Cover at least: `frontmatter` and `scalar` (`:60-104`) on rnd's own frontmatter and on an edge of each accepted
   form; `links`, `targets` and rule 8 (`:126-153`, `:235-240`) on a link with an anchor, a link with a title, a
   directory link; `walk`, rules 6 and 11 and `held` with rule 12 (`:167-199`, `:229-261`) with and without
   `--installed`; `stands`, `respelt`, `answers`, `refused` and the loop of `preserved` (`:313-431`) on a line
   rewrapped, a value changed, a line moved to a sibling skill, a `moved` answer, a `retired` answer, a malformed
   answer; `main` (`:442-502`) for every exit status. Name each wrong observable result with its entry, path and
   output, and each place where a comment or a printed message says something the code does not do.
2. **The pages, as an agent would follow them.** For each route of `SKILL.md:16-22` walk the steps it lists and name
   where the steps, the Agents table (`SKILL.md:55-64`) and the reference pages contradict each other or leave a
   step with no input (a path, a file, an agent's return) that a previous step produced. Mark each as shown by a
   recorded session (cite it) or as your paper reading (D2).
3. **Requirements R1–R13 and R26–R36** of the working record: for each, the line of rnd that meets it, or that it
   is unmet, with the quote. Correct `met` claims you find wrong.
4. **The known defects**: for E180, E185, E186 (its two `hit` lines), E188, E194, E196 and E197, say whether each
   still holds at `08ee1d4`, at which lines.
5. The coordinator's leads L1–L9.

Write your return to `/tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/helpers/return-behavior.md`.
