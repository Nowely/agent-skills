### M1. Fields of a mock-up frame, by where their value comes from

For each field listed: **record** when the page of that version draws it from `review.json` and `ground.json` with
nobody reading the skill at that moment; **reading** when someone had to read the skill's text, its code or the
repository's records to fill it; **empty** when nothing shows it. For v0 the page is `iter1/g1/mockups.html`, whose
badges say which. For v1 the page is the rendered `review.html`: a field the page does not draw is empty.

Frame (a), the matrix, 16 fields:

| # | Field | v0 |
|---|---|---|
| a1 | the rows: one per route of the skill | reading |
| a2 | the columns: the steps the routes share | reading |
| a3 | a cell: the route takes the step or not | reading |
| a4 | a cell: the step runs on a condition | reading |
| a5 | a cell: the session waits for the user | reading |
| a6 | a cell: the agents started | reading |
| a7 | a cell: a script runs | reading |
| a8 | a return or a loop into a step | reading |
| a9 | the review's items on a step | record |
| a10 | sessions, by route | empty |
| a11 | sessions, by step | empty |
| a12 | the place of each cell's step | reading |
| a13 | panel: the step's text | record |
| a14 | panel: who waits, who starts, what runs at the step | reading |
| a15 | panel: who outside cites the step's lines | reading |
| a16 | panel: the review's items | record |

Frame (b), the lanes, 17 fields:

| # | Field | v0 |
|---|---|---|
| b1 | the route's steps in order, each with its role | record |
| b2 | a node's block, verdict and lines | record |
| b3 | the lane of each node | reading |
| b4 | the user's nodes: request, word, question, report | reading |
| b5 | an agent's node: when it starts and what it returns | reading |
| b6 | a script's node: the command | reading |
| b7 | where each result of a script leads | reading |
| b8 | what the session does on a bad call | empty |
| b9 | the pages a step opens | reading |
| b10 | the run's files a step writes or reads | reading |
| b11 | the review's items on a node | record |
| b12 | returns and loops | reading |
| b13 | sessions, by step | empty |
| b14 | panel: how the text calls the script | reading |
| b15 | panel: what the command does | record |
| b16 | panel: what the command reads and writes | reading |
| b17 | panel: the review's items on the command | record |

Frame (d), the part C3 touches, 4 fields:

| # | Field | v0 |
|---|---|---|
| d1 | the outside entries that cite a unit's lines | reading |
| d2 | whether a cited line still exists | reading |
| d3 | the decisions that stand at a section | reading |
| d4 | the link graph of the pages | reading |

**v0:** (a) record 3, reading 11, empty 2. (b) record 5, reading 10, empty 2. (d) record 0, reading 4, empty 0.
Together, of 37: record 8, reading 25, empty 4.

Frames (c), (e) and (f) are not v1's. Their badges in `mockups.html`, counted by badge and not by field, are
recorded for iteration 3: (c) record 5, reading 18, empty 2; (e) record 4, reading 4, empty 2; (f) record 1,
empty 2.

What v1 is built to move, as a prediction and not a result: a1 to a3, a5 to a8, a10 to a14, b3 to b7, b12 to b14,
d1 and d2 to record, and a15 to record for citations by `path:line`. It is not built to move a4, b8 to b10, b16, d3
or d4; a field v1 does not draw counts as empty, so those may go from reading to empty. If the v1 run leaves a1 to
a8 at reading, C1 failed: the reviewer did not write the routes the reference page asks for, or the page could not
draw them.

### M2. Route steps and their confirmations

