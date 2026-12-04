# Writer P's ledger: each new browser case, red on the page as at 9d2c878 and green after

The page files (page.mjs, page/) at 1e5d550 equal 9d2c878's (`git diff 9d2c878 1e5d550 -- …page.mjs …page/` is empty), so the red runs ran on the branch with the new cases and the page unchanged.
Red: `checks/check-La4ir3/check-red-the-ten-new-cases-as-corrected-selec.d00ed898.log` (VQ 7: `checks/check-rRwAVb/check-red-VQ-7-with-All-pressed-first-page-as-.58f36a5e.log`, rerun with «All» pressed first so the card is drawn). Green: `checks/check-fvCdMc/check-green-final-review-page-browser-whole-on.ffb5aa72.log` (the whole suite, 158 of 158).
Both are in ledger.jsonl beside this file. The first red run of the whole suite (check-7YlrKh) had VQ 2 fail on a selector of the test itself; it was corrected and rerun red above.

## P1 Diff by meaning

- before: `FAIL  a skill's Markdown page opens in Diff by meaning: each block's meanings listed with their addresses, no source words on screen until a meaning's lines are asked for, and «Text» the prose: {"toolbar":["As prose","Diff"],"listed":0,"limits":0,"pressed":[],"closedWords":false,"opened":"","expanded":null,"prose":""}`
- after: `ok    a skill's Markdown page opens in Diff by meaning: each block's meanings listed with their addresses, no source words on screen until a meaning's lines are asked for, and «Text» the prose`

## P1 step panel

- before: `FAIL  a session's step whose block has meanings lists them in its panel, each opening its lines, with the block's excerpt folded: {"head":["Leads on by","Evidence","Diff"],"listed":0,"folded":[],"words":"Route · step 1 of 5\nAsks the user before uploading.\n\nUpload a file\n\nPlace\nB2 skills/demo/SKILL.md +7-10\nWho acts\nSession\nLeads on by\nthe question of step 1 to step 2\nEvidence\n\nRead The reviewer read this code; no run named in the record confirms it.\n\nDiff\nB2\nskills/demo/SKILL.md +7-10\nReviewer:\nkeep","lines":""}`
- after: `ok    a session's step whose block has meanings lists them in its panel, each opening its lines, with the block's excerpt folded`

## VQ 1

- before: `FAIL  VQ 1: a comparison counts its obligations by fate above the cards, a loss first and in a style of its own, and a fate pressed leaves only its cards; the folded comparison of a phase graph says the same counts: {"counts":[],"first":"Preserved","indices":"0,1,2,3,4","lost":null,"changed":null,"visible":5,"errors":[],"summary":"Compare revisions"}`
- after: `ok    VQ 1: a comparison counts its obligations by fate above the cards, a loss first and in a style of its own, and a fate pressed leaves only its cards; the folded comparison of a phase graph says the same counts`

## VQ 2

- before: `FAIL  VQ 2: «Show in Diff» from a script's step opens the script's code at the block, the «Code» view pressed, the block's rows in view: {"hash":"#diff/b5","row":null,"code":"false"}`
- after: `ok    VQ 2: «Show in Diff» from a script's step opens the script's code at the block, the «Code» view pressed, the block's rows in view`

## VQ 3

- before: `FAIL  VQ 3: a Markdown excerpt in a step's panel wraps, its last word inside the panel, and an unchanged Markdown line quoted at a step wraps too; a script's excerpt keeps whole lines: {"md":{"fits":false,"word":true,"inside":false},"quote":false,"script":"pre","errors":[]}`
- after: `ok    VQ 3: a Markdown excerpt in a step's panel wraps, its last word inside the panel, and an unchanged Markdown line quoted at a step wraps too; a script's excerpt keeps whole lines`

## VQ 4

- before: `FAIL  VQ 4: a Markdown file is drawn in the order of its lines, a block that resumes after another drawn again where it resumes, in «Text» and by meaning: {"text":[],"byMeaning":[],"resumed":""}`
- after: `ok    VQ 4: a Markdown file is drawn in the order of its lines, a block that resumes after another drawn again where it resumes, in «Text» and by meaning`

## VQ 6

- before: `FAIL  VQ 6: a step has one number everywhere, its number in the route: the rows of an open phase, its panel and the edges that name it: {"rows":["1. 3 Checks the file against the size limit. Script","2. 4 Uploads the file. Session","3. 5 Tells the user which limit the file breaks. Session"],"twice":["1. 3 Checks the file against the size limit. Script","2. 4 Uploads the file. Session","3. 5 Tells the user which limit the file breaks. Session"],"shown":"3","kicker":"Route · step 3 of 5","edge":"3 → 4: the check passes the file"}`
- after: `ok    VQ 6: a step has one number everywhere, its number in the route: the rows of an open phase, its panel and the edges that name it`

## VQ 7

- before: `FAIL  VQ 7: a script's card says what it does by its unit's jobs, and each exit by the link that leaves its step with that code; with no unit, the script's header comment, never a count of lines: {"withUnit":{"purpose":"","exits":[],"details":[],"errors":[]},"noUnit":{"purpose":"","exits":[],"details":[],"all":"skills/demo/scripts/\ncheck.mjs\nnew file\n+11\n−0\nProduction code\nBy meaning\nCode\nShow whole file\nViewed\n\nPartial view: no checked command contract. Source details come from diff hunks.\n\nPURPOSE\np.script.lines\nROUTE STEPS\nUpload a file · #3 Checks the file against the size  …`
- after: `ok    VQ 7: a script's card says what it does by its unit's jobs, and each exit by the link that leaves its step with that code; with no unit, the script's header comment, never a count of lines`

## VQ 8

- before: `FAIL  VQ 8: a Markdown link to a file of the diff opens that file at the heading it names, a link to the web leaves the page, anything else stays text marked as outside; a source beside the record is a link to it: {"href":null,"spans":0,"landed":null,"task":0,"outward":0,"web":null,"hostile":0,"words":"docs/\nlinks.md\nnew file\n+4\n−0\nDocs\nShow whole file\nViewed\nB1\n+1-4\nReviewer:\nkeep\nR1\nCopy path:line\nLinks out.\nLinks\n\nRead the guide\nhttps://example.com/guide\n first. Never follow this\njavascript:alert(1\n). See the notes\n../notes/missing.md#top\n."}`
- after: `ok    VQ 8: a Markdown link to a file of the diff opens that file at the heading it names, a link to the web leaves the page, anything else stays text marked as outside; a source beside the record is a link to it`

## VQ 9

- before: `FAIL  VQ 9: a skill's review speaks of text where a code review speaks of code, on every tab and without JavaScript; the code review keeps its words: #summary/r1: Вне единиц кода | #summary: шаг за шагом по коду | #summary/route1: шаг за шагом по коду | #summary/route1: Неизменённый код | #summary/r1: шаг за шагом по коду | #summary/r1: Вне единиц кода`
- after: `ok    VQ 9: a skill's review speaks of text where a code review speaks of code, on every tab and without JavaScript; the code review keeps its words`
