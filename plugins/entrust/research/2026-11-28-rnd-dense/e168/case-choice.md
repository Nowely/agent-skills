# How the case was chosen

A case writer who had not opened `rnd` or any record about it chose the case. The criteria were fixed before it
looked, and it took the first open entry of `plugins/entrust/ISSUES.md` on `origin/main`, read from the top, that met
all four:

1. Not E117 or E104.
2. Its fix edits instruction text (a skill page or reference), not code or tests only.
3. Its fix moves, merges or reconciles text between two or more places, at least one holding a value, a case or a
   condition the other lacks or states differently.
4. A careful agent could fix it in one session, in a few files.

The writer chose E168 and wrote the request and the 32-fact list ([request.md](request.md),
[fact-list.md](fact-list.md)) before any run. The writer was asked to name each entry it passed over with the
criterion it failed; that reply is not kept, so the passed-over entries are not recorded here.

## Entries passed over (from the case writer's reply, reading ISSUES.md from the top)

- E183: fails criterion 3 (the fix is a design decision between options, not text moved or reconciled) and 4.
- E182: fails criterion 3 (drops one name from a list; reconciles nothing).
- E181: fails criterion 3 (derives two numbers from a rule on one page).
- E180: fails criterion 2 (the fix is code, `check.mjs`).
- E178: fails criterion 2 (the fix is code, the diff parser).
- E177: fails criteria 2 and 4 (mostly code, a driver plus a portability change across several pages).
- E170: meets criteria 1 to 4; passed over because a fact list for it must read rnd's own pages, which the writer was
  barred from opening. A case where rnd edits its own pages would also confound the test.
- E168: the first entry meeting all four criteria; chosen.
