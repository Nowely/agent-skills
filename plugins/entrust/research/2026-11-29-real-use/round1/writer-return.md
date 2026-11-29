# Writer's return

The edit is in `K/SKILL.md`, step 2. The sentence went in as `design.md` section 1 wrote it, rewrapped the same way.
I tightened nothing: none of writing.md's rules asks for a cut in it, and the three phrases the design gives reasons for
are unchanged. Base lines 87 to 89 became lines 87 to 90, so every line after them is one lower. No other line
changed. I ran no command.

## Changed lines, as they now stand

```
87	   it comes. Add to it each thing you promise or start that the plan does not name, one line when you say it; mark
88	   the line when it is done, and drop one only on the user's words. The run directory is private: before anything
89	   of it enters the repository or leaves the machine, start the privacy reader on it and wait for its marks. Say
90	   what you will do and why, and show a short plan with its questions:
```

Line 86, "2. **Plan, then wait.** Save the user's messages, ... each as", is unchanged.

## Dispositions (`X/dispositions.md`)

```
moved | SKILL.md:87 | SKILL.md:87 | it comes. Add to it each thing you promise or start
moved | SKILL.md:87 | SKILL.md:88 | The run directory is private: before anything of it enters the repository or leaves the machine, start
moved | SKILL.md:88 | SKILL.md:89 | the privacy reader on it and wait for its marks. Say what you will do and why, and show a short plan with its
moved | SKILL.md:89 | SKILL.md:90 | what you will do and why, and show a short plan with its questions:
```

Base line 87 has two lines, one for each of its parts ("it comes" | "The run directory ... start"). The first quote is
longer than "it comes" alone because the gate refuses a quote of 12 characters or fewer. Traced through `check.mjs`
without running it (level 2): the gate should list only base `SKILL.md:87`. Base 88 still stands once the newlines
are folded into spaces, and base 89, "questions:", is too short to be checked. Their lines are there because the brief
asks for one for every rewrapped line, and the gate ignores a disposition for a line it does not list.
