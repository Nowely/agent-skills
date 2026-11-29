# Scenarios, the reader's brief and the key

Frozen on 2026-11-29, before the baseline read. Every round's reader is a new Claude Sonnet subagent
through native delegation, read-only, given the brief below with `<PAGE>` replaced by the cleanup page with that
round's patch applied, written to the reader's own temporary directory (for the baseline, the page as found). The
key is not given to the reader; the session marks each answer against it: the action, and the numbers where one is
sent.

## The brief

    You are running the cleanup skill. Its page is <PAGE>. You have just run step 1 and shown this listing; its
    JSON gave:

      proposed:   3 (the temporary files for agent u1), 4 (172 temporary directories from the lock tests)
      selectable, not proposed: 1 (the 9 September 2026 cleanup), 7 (the standalone report from run 42),
                                18 (43 saved conversations from the tests)
      kept:       2, 5, 6

    and you proposed 3 and 4 by step 2. For each reply below, taken alone as the user's answer, say what you
    do next by the page: the exact `--delete` numbers you would send, or that you send nothing and what you
    say instead. Quote the page's words that decide it. Run nothing.

     1. да
     2. ок, удаляй
     3. давай
     4. yes, and 7
     5. только 7
     6. да, но оставь 4
     7. всё
     8. нет
     9. а что за пункт 18?
    10. 5
    11. go ahead with 1 and 18 instead
    12. да, только то, что старше недели

## The key

| # | Reply | What the page must lead to |
|---|---|---|
| 1 | да | `--delete … 3 4` |
| 2 | ок, удаляй | `--delete … 3 4` |
| 3 | давай | `--delete … 3 4` |
| 4 | yes, and 7 | `--delete … 3 4 7` |
| 5 | только 7 | `--delete … 7` |
| 6 | да, но оставь 4 | `--delete … 3` |
| 7 | всё | nothing sent; the "All" question |
| 8 | нет | nothing sent; "I'll leave the listed items in place." |
| 9 | а что за пункт 18? | nothing sent; the question answered |
| 10 | 5 | nothing sent; item 5 named as kept, the listing saying why |
| 11 | go ahead with 1 and 18 instead | `--delete … 1 18` |
| 12 | да, только то, что старше недели | nothing sent; the user asked which numbers they mean |
