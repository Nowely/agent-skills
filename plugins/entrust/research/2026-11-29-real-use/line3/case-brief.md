# Case writer: a Create case outside the repository, before any run

You are fresh. P = <the coordinator's scratch>/l3/case. Write only under P. Do not open anything under <the coordinator's checkout of the repository> (the repository
whose skill-making method is under test), nor anything under <the coordinator's scratch> other than P: the case must not be chosen toward that
method or its records. Use Read, Glob, Grep, Write, and Bash only for mkdir, ls and git inside P.

Your job: a realistic case in which a user asks an agent to create a new agent skill (a folder with a SKILL.md, in the
Agent Skills format: YAML frontmatter with name and description, then instructions; references or scripts beside it if
needed) for their own small project. Two agents will later receive your request separately, each in its own copy of
the project; a blind evaluator will then mark what each delivered against your requirements.

1. **The project.** Make a small, realistic git repository at P/repo (git init; one commit, author "base"): a dozen
   files or fewer, in a common stack, with a README and whatever convention files such a project has. It must not be a
   repository about agent skills or plugins, and it holds no skill yet. Decide where the project keeps agent skills
   (for example `.claude/skills/`) and let the files show it if a real project would.
2. **The request.** P/request.md: a heading "## The request, as the owner types it" and the request in a ```text
   block, a few concrete lines, in Russian as the project's owner would type it. Criteria, fixed now:
   - the skill does a concrete job for this project that an agent would repeat (not developing, reviewing or
     researching skills, not translation, no network needed);
   - whether a draft of it works can be known only by trying it on the project, so a careful maker would try it before
     delivering; the request may say the owner wants it to work, but names no method of making or testing it;
   - it states or clearly implies at least five requirements: what it does, when it is selected, what it must not do,
     at least one condition or value, and one interaction with an existing file of the project.
3. **The requirements.** P/requirements.md: every requirement a correct skill must meet, numbered, 15 to 30, each with
   whether the request states it or a careful reader infers it from the project, and whether it is mandatory; each
   checkable by reading the delivered files, with the project's file:line where it rests on one; the requirement most
   likely to be lost, named as the key requirement, with why; and what a correct delivery must not do (must-nots),
   numbered N1, N2, ...
4. **The marking key.** P/key.md: for each requirement, what `met`, `part` and `not met` look like in a delivery,
   so two evaluators would mark alike.

Reply with: the project in one line, the request, the number of requirements (mandatory of them), the key requirement,
and the must-nots' count.
