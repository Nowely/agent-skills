# Return: plan-only dry run of review (the review was not performed)

## 1. The plan as shown to the user

**Review of rnd, next revision after its Change** (skill `plugins/entrust/plugin/skills/rnd/`, branch `claude/skill-review-mapping`)

- Task: the owner's words on what rnd is for, with the recorded decisions and project rules that name it. Source: the owner's task and the previous review's saved task and discussion (`iter5/review/task.md`, `discussion.md`). The skill's own text is the change, not the task. If the request gives no owner words on what rnd is for, the plan asks for them.
- Object: rnd as a whole skill. The previous whole record is `iter5/review/` (`review.json`, `review.diff`). Its base is the empty tree `4b825dc`, and its head is `9d2c878`. The owner's export is `decisions-0df2d5ad9b.json`, and its `record_sha256` equals the sha256 of that `review.json` (5077196…), so the pair matches.
- Now: head `4ba582e`. Since `9d2c878`, 5 commits touch rnd: `2e966bc`, `b627fcc`, `612a802`, `4a96de8` (this one changes the review skill, not rnd) and `ad09cac`. `9d2c878..HEAD` on rnd is 4 files, +40/-27: `SKILL.md`, `references/reflection.md`, `references/writing.md`, `scripts/check.mjs`. The rnd working tree is clean. No package, lock or plugin.json file changed since `9d2c878`. The base stayed the empty tree.
- Open points: the chat answers q1–q11 are written as the export. I did not read the previous record's contents.

| choice | selected | alternative | reason |
|---|---|---|---|
| Mode | one reviewer | coordinator with four direction helpers plus the meanings helper | a continuation is read by one reviewer on the change since. Multi is the default only for a skill reviewed whole with no previous record. |
| Where | this session | a subagent this session conducts | default. The change since is small. |
| Checking agents | critic and verifier on the change since and the new or changed claims. The independent target is not started again. | none, or a new independent target | the base and requirements stand, so the target is not rerun. |
| Result | continuation: the record plus its page, reading only what changed, with `carry` from `previous/` | a whole record, or a short response | the previous review was whole, the base stayed, and no manifest or lock changed. See the open fact below. |

- **Full record:** one comparison reader (staged self-review if no further agent is approved), plus a second reader of the obligations for the revision, given the baseline list and both revisions without the first reader's fates.
- **Judges and returns:** rnd against the cleanest target, with a verdict, findings, questions and steps. Each answer in the export becomes a requirement of this review, read against the change since.
- **Agents:** the reviewer (this session, model as the session runs); critic on the reviewer's model; verifier and scouts (up to N, to be stated) on a lighter model; the second obligations reader. Exact models and the starting session are to be fixed when approved. The claude adapter starts them.
- **Scope and limits:** read `git diff 9d2c878..HEAD` on rnd first, then the whole skill, its linked pages and its scripts. Run `report.mjs scaffold/carry/ground/check/render` and the offline skill checks (`node scripts/skills.test.mjs`). No live or token-spending suites. No outside provider. `<out>` is a new folder with `previous/` copied in. Out of reach: any session not recorded, and the previous record's contents until the review runs.
- **Cost:** the measured figures in plan.md (610k to 1M tokens, 8 to 31 minutes) are for whole reviews. A continuation should cost less, but I have no sample.

Approve this plan, or change a choice?

(The user could not reply: the review was not performed.)

## 2. The seven choices: what I picked, and the lines that made me pick it

1. **Mode = one reviewer.**
   - SKILL.md:23 (multi is the default only for "an agent skill reviewed whole with no previous record to continue").
   - skill.md:18-20 (a continuation is read by one reviewer, and multi is the default only with no previous record).
   - plan.md:14-15 and 27-28.
   - report-data.md:595-597 (direction helpers, when the plan names them, take the change since).
2. **Where = this session.** SKILL.md:23 ("this session" is first, so the default). plan.md:16-17. Nothing in the brief asks for a subagent.
3. **Checking agents = critic and verifier, with no new independent target.**
   - SKILL.md:23 (the default is target, critic and verifier).
   - report-data.md:585-587 ("While the base and the requirements stand the independent target is not started again; the comparison pass, the critic and the verifier take the change since").
   - plan.md:18-22.
   - Since the answers feed requirements (report-data.md:592-594), I treat the requirements as standing unless the check at `carry` says otherwise.
4. **Result = continuation.**
   - SKILL.md:23 ("the default for a skill whose previous whole record the plan can continue").
   - skill.md:13-20.
   - plan.md:26-28.
   - report-data.md:564-567 (the previous review was whole, the base stayed, no manifest or lock changed, no answer changed a requirement the previous analysis rested on).
   - Evidence for each condition: the previous record has the empty-tree base and the whole skill. The base stayed. `git diff --name-only` shows no package or lock file. The export digest matches the record.
5. **Full record = one comparison reader, plus a second reader of the obligations.** SKILL.md:80 and 23. plan.md:29 and 19-22. skill.md:70-88 (a revision of a skill needs the obligations list and a second reader, or the plan says the fates will have one reading). I chose the named reader. Staged self-review is the fallback when no extra agent is approved.
6. **Agents = reviewer, critic, verifier, scouts to a stated number, and the second reader, each with an exact model and a starting session.** plan.md:30-34 (the target and critic on the reviewer's model, the verifier and scouts lighter). SKILL.md:29 (the claude adapter starts agents). I did not fix model ids or the scout number, since the brief forbids starting anything. The plan leaves them to be named at approval.
7. **Scope and limits = the whole skill read with the change since read first, no live suites, a new `<out>` with `previous/`.** plan.md:35-37. report-data.md:551-553 (new `<out>`, copy the previous record, saved diff, inventory and export into `previous/`) and 560-563 (read the change since first). SKILL.md:17 (review only: no edits, no posting).

## 3. Where the text made me hesitate

**Continuation or whole review**
- report-data.md:564-567 says the plan offers a continuation only if "no answer changed a requirement the previous analysis rested on". But 592-594 says an rnd Change made from the export does not by itself withhold it. An answer withholds it only when it changes a requirement a block left unchanged serves.
  - That can only be known after `carry` and the requirements are read, which is analysis. The plan, however, must name what it skips. I picked continuation and flagged the dependency: it falls back to whole if `carry`/`check` shows an unchanged block rested on a changed requirement.
  - The text does not say whether the plan should check this before approval.
- The previous export has q4, q5 and q8–q11 as chat text or variants whose effects on requirements I did not open. I did not open them, so I could not assess them.
- `b627fcc`'s message says the owner's answers were applied in that commit, so some answers do change rnd's text, and 612a802 and ad09cac come later still. 'Unchanged blocks' of the previous record are then partly rewritten. That favours a continuation, but the text says (report-data.md:599) a repeated sequence of changed lines needs a fresh review of that block.
- The previous head `9d2c878` is the previous record's head, but SKILL.md:21 says the plan identifies "previous record, its export and head". skill.md:14-17 says that after an rnd Change the base stays the empty tree. It is not stated outright whether the "change since" for a skill reviewed whole is `9d2c878..HEAD` on the skill folder only. I assumed so.
- The review skill itself changed (`4a96de8`, `37fe65b`) after the previous review, and the previous record was made under "navyk review v3". Nothing in the text says whether a changed review skill affects carrying blocks.

**One reviewer or multi**
- skill.md:19-20 and SKILL.md:23 together are clear for this case. The hesitation is that plan.md:14-15 states multi as the default for a skill reviewed whole. The request here is "whole skill, previous record exists", and the previous review was run in multi. I read the "no previous record to continue" qualifier as deciding it, so the answer is one reviewer.
- report-data.md:595-597 also allows "direction helpers, when the plan names them". The text does not say when a plan should name them for a continuation, so I did not.

**Which helpers run**
- The meanings helper: report-data.md:595-597 says it takes "only the meanings new or written again". I have no helpers in the plan (one reviewer), so none runs. It is not stated whether a continuation by one reviewer still needs the meanings helper for rewritten blocks.
- The independent target: SKILL.md:35 says to start it if the plan includes it, and report-data.md:585 says not again while the base and requirements stand. If the answers change a requirement, the text does not say whether the target restarts. I assumed no.
- The critic and the verifier: SKILL.md:82 says give them the printout "at once". With a continuation the critic gets the change since and the new claims (report-data.md:586-587). The text does not say what the critic gets in place of the independent target's sketch, which does not exist this time.
- The second reader of the obligations (skill.md:85-88, plan.md:20-22) is a helper that exists only for revisions. Whether it counts as a "checking agent" or a "comparison reader" is unclear, since the plan has separate choices for each. I put it under Full record.
