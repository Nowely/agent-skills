# Round 1 reader: Codex Luna R1 on 00-skill.md

Launched 2026-11-29 through `entrust:codex`, read-only, effort low, on [the reader brief](reader-brief.md).
2 commands (`sed -n` on the page and on `main-proxy.md`), 44 s. Copied from its report unchanged below the line.

---

## Plan

1. `STATE=$TMPDIR/entrust-proxy-a` (no rule for the name; see 1).
2. `node ../orchestrate/scripts/main-proxy.mjs propose --state "$STATE" --adapter claude --model opus --cwd "$PWD" --language ru`
3. Show the printed `confirmation`, then the `choices`. Wait.
4. On «да»: `printf 'да' > "$STATE/answer.txt"`, then
   `node ../orchestrate/scripts/main-proxy.mjs confirm --state "$STATE" --pending <id> --source user-message --answer-file "$STATE/answer.txt"`.
5. `printf 'почини падающий тест в packages/api' > "$STATE/m1.txt"`; `prepare --state "$STATE" --message-file "$STATE/m1.txt"`;
   run the printed `--run --watch` command; `finish --state "$STATE"`; deliver `final_answer`.
6. «давай лучше sonnet, xhigh»: a new state `$TMPDIR/entrust-proxy-b`; `propose --state "$TMPDIR/entrust-proxy-b" --adapter claude --model sonnet --cwd "$PWD" --language ru --replaces "$STATE"`
   (effort left out; see 3); show the confirmation; wait.

## Findings

1. `stop` — line 17, «a new state directory outside the checkout». No parent and no name: I made up
   `$TMPDIR/entrust-proxy-a` and could not tell whether a directory I pick is one the helper accepts.
2. `guess` — line 13, «`<orchestrate-dir>` is the orchestrate skill's installed directory beside this one». I took
   `../orchestrate` from wherever the page is; the page never says where "this one" is.
3. `guess` — line 19, «[--effort <effort>]». No values and no rule for when; I left it out on both proposals, though
   the second message names `xhigh`.
4. `guess` — line 19, «--language ru|en». I chose `ru` because the message is Russian; the page does not say whose
   language it is.
5. `stop` — line 19, «[--replaces <running mode's state>]». I could not tell from the page how to know a mode is
   running, or where its state is if I did not make it.
6. `stop` — lines 22–23, «--answer-file <file>` using their verbatim reply». Who writes the file and where: I wrote it
   myself, and lines 36–37 say the helper cannot see who did.
7. `guess` — line 23, «with the selected first choice». "First choice" is not defined; I took the first of
   `choices`.
8. `unclear` — line 23, «Cancel a refusal». A question about the confirmation ("а что это значит?") could be a
   refusal or not.
9. `guess` — line 25, «the message that accompanied the command (or an empty message)». I forwarded the second line
   alone, without `$entrust:proxy opus`.
10. `unclear` — line 27, «The first verified reply makes the mode active.» Verified by whom, and what the user is
    told before it.
11. `guess` — line 30, «requesting bypassPermissions». Whether to tell the user this before they confirm; I added a
    sentence to the confirmation.
