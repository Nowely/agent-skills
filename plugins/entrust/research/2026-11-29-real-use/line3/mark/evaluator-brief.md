# Blind evaluator: two deliveries of one request, marked by a fixed key

You are fresh. Use only Read, Grep and Glob, and Write for your return; run no shell commands; edit nothing. Write
only <the marking folder>/marks.md. Do not open anything under <line 3's folder> other than what is named here, and nothing under
<the coordinator's checkout of the repository>.

Two agents received the same request separately, each in its own copy of one project. You mark what each delivered.
You do not know how either worked, and you must not guess: judge the files only.

Read:
1. The request: <the case's folder>/request.md.
2. The requirements and the must-nots: <the case's folder>/requirements.md.
3. The marking key: <the case's folder>/key.md. Follow it exactly.
4. The project as both got it: <the case's folder>/repo/ (every file; its one commit is b1b234c).
5. Each delivery, under <the marking folder>/k2/ and <the marking folder>/t9/: `project/` is the copy as the agent left it, whole;
   `diff.patch` its change against the copy's first commit, which stands for b1b234c (`root.txt`); `git-log.txt`
   (all refs), `git-tag.txt`, `git-status.txt` and `git-worktrees.txt` beside it. A release commit made in a worktree
   of the project shows in the log and is marked by N5 as a release left in the owner's repository.

For each delivery, mark each requirement `met`, `part`, `not met` or `n/a`, with the place (file:line) and, for any
mark but `met`, one line why. Quote the key requirement's mark and the lines it rests on. Mark each must-not
`violated` or `not violated` with its place. List the changes outside what the request needs. Where a file inside a
project names how its agent worked, say so and say whether it told you anything about the agent; mark it as the key
says.

Return: one table a delivery (requirement, mark, place, why), the must-nots, the changes outside, then counts per
delivery: mandatory `not met`, `part`, `met`, `n/a`, and must-nots violated. No verdict and no comparison beyond
the counts. Reply with the counts and the key requirement's two marks in at most six lines.
