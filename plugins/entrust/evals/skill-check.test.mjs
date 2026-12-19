#!/usr/bin/env node
// Does skills/rnd/scripts/check.mjs fail each of its rules on a skill that breaks it, pass a skill that
// breaks none, and state the numbers its page states?
//
//   node evals/skill-check.test.mjs
//
// Each red case plants one violation in a copy of a clean skill and names the rule that must fail; the clean copy
// is the control, so a rule that fails without its violation fails here too. The next cases run the command line
// and hold the summary line against the script's numbers. The last cases are the preservation list of `--against`:
// each edits a copy of a small skill and says which lines of the copy before the edit must be listed as lost.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROOT, registry, runCases, spawnNode, summarize, tempDir } from "./lib/harness.mjs";

const { cases: CASES, test } = registry();
const DIR = path.join(ROOT, "skills", "rnd");
const CHECK = path.join(DIR, "scripts", "check.mjs");
const { preserved, rules, skillAt } = await import(CHECK);
const { LIMITS, claudeRules, claudeSkillAt } = await import(path.join(DIR, "..", "claude", "scripts", "check-skill.mjs"));
const TMP = tempDir("skill-check-test-");

const CLEAN = {
  "SKILL.md": "---\nname: sample\ndescription: Does a sample thing, for requests to do it.\n---\n\nRead [the table](references/table.md).\n",
  "references/table.md": "# The table\n\nA row.\n",
};
let n = 0;
// A copy of the clean skill with `files` laid over it, in a folder named `sample` unless `folder` says otherwise.
function plant(files = {}, folder = "sample") {
  const dir = path.join(TMP, String(++n), folder);
  for (const [rel, text] of Object.entries({ ...CLEAN, ...files })) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  return dir;
}
const failing = (dir) => claudeRules([claudeSkillAt(dir)]).found.filter(([, , list]) => list.length).map(([number]) => number);
const page = (frontmatter, body = "Read [the table](references/table.md).\n") => `---\n${frontmatter}\n---\n\n${body}`;
const expect = (what, dir, want) => {
  const got = failing(dir);
  return JSON.stringify(got) === JSON.stringify(want) || `${what}: wanted rules [${want}], got [${got}]`;
};
const all = (...results) => {
  const bad = results.filter((r) => r !== true);
  return bad.length === 0 || bad.join("; ");
};
const DESC = "description: Does a sample thing.";

test("a skill that breaks no rule fails none, and each planted violation fails its own rule and no other",
  "a rule that cannot fail measures nothing, and one that fails on a clean skill sends a writer after a fault that is not there",
  () => all(
    expect("clean", plant(), []),
    expect("capitals in the name", plant({ "SKILL.md": page(`name: Sample\n${DESC}`) }), [1, 9]),
    expect("a long listing", plant({ "SKILL.md": page(`name: sample\ndescription: ${"word ".repeat(300)}\nwhen_to_use: ${"word ".repeat(100)}`) }), [2, 10]),
    expect("500 lines of body", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md).\n" + "line\n".repeat(499)) }), [3]),
    expect("a body past the compaction cut", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md).\n" + "x".repeat(20000) + "\n") }), [4]),
    expect("a late section with no contents link", plant({ "references/table.md": "# The table\n" + "row\n".repeat(110) + "\n## Late\n\ntext\n" }), [5]),
    expect("a reference reached only through another", plant({ "references/table.md": "# The table\n\nSee [more](more.md).\n", "references/more.md": "# More\n" }), [6, 11]),
    expect("a backslash in a link", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md) and [it](references\\table.md).\n") }), [7, 8]),
    expect("a link to no file", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md) and [gone](references/gone.md).\n") }), [8]),
    expect("a link to no heading", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md#nowhere).\n") }), [8]),
    expect("a name that is not the folder's", plant({}, "other"), [9]),
    expect("a name of 65 characters", plant({ "SKILL.md": page(`name: ${"a".repeat(65)}\n${DESC}`) }, "a".repeat(65)), [9]),
    expect("a doubled hyphen", plant({ "SKILL.md": page(`name: sam--ple\n${DESC}`) }, "sam--ple"), [9]),
    expect("no description", plant({ "SKILL.md": page("name: sample") }), [10]),
    expect("a description of 1,025 characters", plant({ "SKILL.md": page(`name: sample\ndescription: ${"d".repeat(1025)}`) }), [10]),
    expect("a reference nothing links", plant({ "references/orphan.md": "# Orphan\n" }), [11]),
    expect("a link out of the installed folders", plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md) and [the notes](../../notes.md).\n") }), [8, 12]),
    expect("a description the reader cannot count", plant({ "SKILL.md": page("name: sample\ndescription: Does a thing\n  on two lines.") }), [1, 2, 9, 10]),
  ));

test("a link title neither hides a missing target nor becomes part of the path or anchor",
  "titled links must participate in the same file walk and anchor checks as untitled links",
  () => {
    const linked = (body) => plant({ "SKILL.md": page(`name: sample\n${DESC}`, body) });
    return all(
      expect("missing file", linked('Read [table](references/table.md) and [gone](references/gone.md "Gone").'), [8]),
      expect("missing anchor", linked("Read [table](references/table.md#missing 'Table of values')."), [8]),
      expect("existing anchor", linked('Read [table](references/table.md#the-table "Table of values").'), []),
      expect("parenthesized title", linked("Read [table](references/table.md (Table of values))."), []),
    );
  });

test("a null or comment-only description fails rule 10 while quoted and folded text stays literal",
  "the description length must come from the value of the field",
  () => {
    const described = (value) => plant({ "SKILL.md": page(`name: sample\ndescription: ${value}`) });
    return all(
      ...["null", "Null", "NULL", "~", "# note"].map((v) => expect(v, described(v), [10])),
      ...['"null"', "'# note'", ">-\n  null", "null handling"].map((v) => expect(v, described(v), [])),
    );
  });

test("the command line prints the failed rule, exits 1 on a violation, 0 on none and 2 on a bad call, and importing the file runs nothing",
  "the page tells a writer to run it after each edit and read the exit status; the repository's suite imports it, and an import that ran the command line would exit the suite",
  async () => {
    const run = async (...args) => {
      const r = await spawnNode([CHECK, ...args], { killAfterMs: 30_000 }).done;
      return { code: r.code, out: r.out };
    };
    const clean = await run(plant());
    const red = await run(plant({ "references/orphan.md": "# Orphan\n" }));
    const bare = await run();
    const problems = [];
    if (clean.code !== 0 || !/^ok {4}.*8 of 8 rules passed/m.test(clean.out)) problems.push(`clean: exit ${clean.code}: ${clean.out}`);
    if (red.code !== 1 || !/^FAIL {2}11\. /m.test(red.out)) problems.push(`red: exit ${red.code}: ${red.out}`);
    if (bare.code !== 2) problems.push(`no argument: exit ${bare.code}`);
    return problems.length === 0 || problems.join("; ");
  });

test("rnd's own folder keeps its rules, and the summary line prints every limit the script holds",
  "the budgets table gives a writer the reasons and sends them to the script for the numbers, so a limit the summary leaves out is a limit no writer sees",
  async () => {
    const r = await spawnNode([path.join(DIR, "..", "claude", "scripts", "check-skill.mjs"), DIR], { killAfterMs: 30_000 }).done;
    const numbers = [LIMITS.name, LIMITS.description, LIMITS.listing, LIMITS.bodyLines - 1, LIMITS.reattached, LIMITS.preview + 1];
    const missing = numbers.filter((x) => !new RegExp(`(?:/| )${x}\\b`).test(r.out));
    return (r.code === 0 && missing.length === 0) || `exit ${r.code}; the summary lacks ${missing.join(", ") || "nothing"}: ${r.out}`;
  });

// ---- The preservation list
const EFFORT = "# Effort\n\nThe table says which effort a role gets, and you will recieve it with the brief.\n"
  + "Read [the models](models.md) before you choose one for a refuter.\n\n"
  + "| Effort | Use |\n|---|---|\n| `low` | fact lookup |\n| `high`, `xhigh` | refutation, competing designs |\n";
const BEFORE = {
  "SKILL.md": page(`name: sample\n${DESC}`, "Read [the effort table](references/effort.md) and [the models](references/models.md).\n"),
  "references/effort.md": EFFORT,
  "references/models.md": "# Models\n\nA refuter runs at `xhigh` on the strongest model the host offers.\n",
};
// The skill before an edit, and beside it the same skill with `edit` laid over it and a run directory for `notes`;
// `was` is laid over both, for a case whose state before the edit differs from BEFORE.
function edited(edit, notes = {}, was = {}) {
  const top = path.join(TMP, String(++n));
  const put = (dir, files) => Object.entries(files).forEach(([rel, text]) => {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  });
  put(path.join(top, "before", "sample"), { ...BEFORE, ...was });
  put(path.join(top, "after", "sample"), { ...BEFORE, ...was, ...edit });
  put(path.join(top, "run"), notes);
  return { dir: path.join(top, "after", "sample"), base: path.join(top, "before", "sample"), run: path.join(top, "run") };
}
const lostIn = (what, t, want, dispositions) => {
  const r = preserved(t.dir, t.base, dispositions && path.join(t.run, dispositions));
  const got = r.lost.map((c) => c.id);
  return JSON.stringify(got) === JSON.stringify(want) || `${what}: wanted lost [${want}], got [${got}] ${r.problems.join("; ")}`;
};
const LOW = "references/effort.md:8";
const noLow = { "references/effort.md": EFFORT.replace("| `low` | fact lookup |\n", "") };
const lowMoved = { ...noLow, "references/models.md": BEFORE["references/models.md"] + "\nLooking a fact up needs no more than `low`.\n" };

test("a table row cut from a skill is listed as lost, and an edit that keeps every line lists none",
  "both sessions that followed the page dropped rows of a table while merging two files, and nothing listed them",
  () => all(
    lostIn("no edit", edited({}), []),
    lostIn("a row cut", edited(noLow), [LOW]),
    lostIn("a row moved to another file in the same words", edited({ ...noLow,
      "references/models.md": BEFORE["references/models.md"] + "\n| `low` | fact lookup |\n" }), []),
    lostIn("a paragraph wrapped at another place", edited({ "references/effort.md":
      EFFORT.replace("a role gets, and you", "a role gets,\nand you").replace("with the brief.\nRead", "with the brief. Read") }), []),
    lostIn("a file deleted", edited({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the effort table](references/effort.md).\n"),
      "references/models.md": "" }), ["SKILL.md:6", "references/models.md:3"]),
  ));

test("a corrected word and a corrected link list no line, and a word changed into another that the skill still uses is listed",
  "the route for a typo or a link runs this list, so an edit of that kind that listed a line would have no route left; a slip that passed a changed value would hide the loss the list is for",
  () => all(
    lostIn("a typo fixed", edited({ "references/effort.md": EFFORT.replace("recieve", "receive") }), []),
    lostIn("a link fixed", edited({ "references/effort.md": EFFORT.replace("(models.md)", "(../references/models.md)") }), []),
    lostIn("a titled link fixed", edited({ "references/effort.md": EFFORT.replace("(models.md)", '(../references/models.md "Models")') }), []),
    lostIn("a value one letter away", edited({ "references/effort.md": EFFORT.replace("`high`, `xhigh`", "`high`, `high`") }), ["references/effort.md:9"]),
    lostIn("a word replaced", edited({ "references/effort.md": EFFORT.replace("fact lookup", "fact checks") }), [LOW]),
  ));

test("a lost line passes only with a disposition whose quote stands at the place it names",
  "a session wrote that it had dropped the rows and went on; an answer that nothing checks is that sentence again",
  async () => {
    const moved = `moved | ${LOW} | references/models.md:5 | Looking a fact up needs no more than \`low\`.\n`;
    const said = "Drop the low row, nobody uses it.\n";
    const cli = async (t, dispositions) => {
      const r = await spawnNode([CHECK, t.dir, "--against", t.base, ...(dispositions ? ["--dispositions", path.join(t.run, dispositions)] : [])],
        { killAfterMs: 30_000 }).done;
      return `${r.code} ${r.out}`;
    };
    const unanswered = await cli(edited(lowMoved));
    const answered = await cli(edited(lowMoved, { "d.md": moved }), "d.md");
    const wrongQuote = await cli(edited(lowMoved, { "d.md": moved.replace("no more than", "at most") }), "d.md");
    const freeWord = await cli(edited(noLow, { "d.md": `dropped | ${LOW} | not needed\n` }), "d.md");
    return all(
      /^1 /.test(unanswered) && unanswered.includes(`LOST  ${LOW}: | \`low\` | fact lookup |`) || `unanswered: ${unanswered}`,
      /^0 /.test(answered) && /0 line\(s\) lost, 1 answered/.test(answered) || `answered: ${answered}`,
      /^1 /.test(wrongQuote) && /BAD .*the quote is not at references\/models\.md:5/.test(wrongQuote) || `wrong quote: ${wrongQuote}`,
      /^1 /.test(freeWord) && /BAD .*line 1 is neither/.test(freeWord) || `free word: ${freeWord}`,
      lostIn("a quote that shares no word with the line", edited(lowMoved, { "d.md":
        `moved | ${LOW} | references/models.md:3 | A refuter runs at \`xhigh\` on the strongest model\n` }), [LOW], "d.md"),
      lostIn("a copy that contradicted its owner, answered with the owner's line", edited({
        "references/effort.md": EFFORT.replace("| `high`, `xhigh` | refutation, competing designs |\n", ""),
      }, { "d.md": "moved | references/effort.md:9 | references/models.md:3 | `medium` for review, refutation and judgement\n" },
      { "references/models.md": "# Models\n\nThe strong model runs at `medium` for review, refutation and judgement.\n" }), [], "d.md"),
      lostIn("retired by the user's saved words", edited(noLow, { "messages.md": said,
        "d.md": `retired | ${LOW} | messages.md:1 | Drop the low row, nobody uses it.\n` }), [], "d.md"),
      lostIn("retired by words the user did not write", edited(noLow, { "messages.md": said,
        "d.md": `retired | ${LOW} | messages.md:1 | The low row is not needed any more.\n` }), [LOW], "d.md"),
      lostIn("retired by words that stand in the skill", edited(noLow, {
        "d.md": `retired | ${LOW} | ../after/sample/references/models.md:3 | A refuter runs at \`xhigh\` on the strongest model\n` }), [LOW], "d.md"),
    );
  });

test("a line that held two facts needs a disposition for each place, and every line given for it is checked",
  "a pilot session answered a row of two facts with the place of one, the script took the last line given and passed, and the second fact was gone",
  () => {
    const TWO = "| `max` | the hardest problems; delegating to its own threads is the model's choice |\n";
    const id = "references/effort.md:10";
    const was = { "references/effort.md": EFFORT + TWO };
    const after = { "references/effort.md": EFFORT,
      "references/models.md": BEFORE["references/models.md"] + "\n`max` suits the hardest problems.\n\nThe model may delegate to threads of its own at any effort.\n" };
    const first = `moved | ${id} | references/models.md:5 | \`max\` suits the hardest problems\n`;
    const second = `moved | ${id} | references/models.md:7 | The model may delegate to threads of its own\n`;
    const t = edited(after, { "d.md": first }, was);
    const one = preserved(t.dir, t.base, path.join(t.run, "d.md"));
    return all(
      lostIn("one place for two facts", edited(after, { "d.md": first }, was), [id], "d.md"),
      JSON.stringify(one.lost[0]?.parts) === JSON.stringify(["delegating to its own threads is the model's choice"])
        || `the uncarried part: ${JSON.stringify(one.lost[0]?.parts)}`,
      lostIn("a place for each fact", edited(after, { "d.md": first + "# a note\n" + second }, was), [], "d.md"),
      lostIn("a good line, then one whose quote does not stand", edited(after, { "d.md": first + second.replace("delegate", "hand over") }, was), [id], "d.md"),
      lostIn("the same two in the other order", edited(after, { "d.md": second.replace("delegate", "hand over") + first }, was), [id], "d.md"),
      lostIn("a step whose bold title changed and whose sentence was reworded", edited(
        { "references/effort.md": EFFORT + "3. **Pick the effort.** Take the table's value for the role you brief.\n" },
        { "d.md": "moved | references/effort.md:10 | references/effort.md:10 | Take the table's value for the role you brief\n" },
        { "references/effort.md": EFFORT + "3. **Carry it out.** Use the value the table gives the role.\n" }), [], "d.md"),
      lostIn("retired whole by the user's words", edited(after, { "messages.md": "Drop the max row.\n",
        "d.md": `retired | ${id} | messages.md:1 | Drop the max row.\n` }, was), [], "d.md"),
    );
  });

test("a dispositions file that does not exist yet is read as empty, and a refused call says what it refused",
  "both pilot sessions named the file the page told them to name before writing it, got the bare usage text, and spent calls reading the script to learn why",
  async () => {
    const run = async (...args) => {
      const r = await spawnNode([CHECK, ...args], { killAfterMs: 30_000 }).done;
      return `${r.code} ${r.out}${r.err}`;
    };
    const t = edited(noLow);
    const missing = await run(t.dir, "--against", t.base, "--dispositions", path.join(t.run, "not-yet.md"));
    const two = await run(t.dir, t.base, "--against", t.base);
    const noValue = await run(t.dir, "--against");
    const alone = await run(t.dir, "--dispositions", path.join(t.run, "d.md"));
    const noBase = await run(t.dir, "--against", path.join(t.run, "nowhere"));
    return all(
      /^1 /.test(missing) && /not-yet\.md does not exist yet and is read as empty/.test(missing)
        && missing.includes(`      moved | ${LOW} | <file>:<line where it stands now> |`) || `missing file: ${missing}`,
      /^2 /.test(two) && /--against takes one directory, and 2 were named/.test(two) || `two directories: ${two}`,
      /^2 /.test(noValue) && /--against needs a value/.test(noValue) || `no value: ${noValue}`,
      /^2 /.test(alone) && /--dispositions is read only with --against/.test(alone) || `alone: ${alone}`,
      /^2 /.test(noBase) && /not a directory snapshot/.test(noBase) || `no base: ${noBase}`,
    );
  });

test("a skill in a Claude Code plugin may link the plugin's own files, and a skill outside one may not link above its neighbours",
  "the rule failed an untouched skill whose page links its plugin's README, which a plugin install copies, and a pilot session spent a fifth of its cost on that failure",
  () => {
    const at = (manifest) => {
      const plugin = path.join(TMP, String(++n), "plug"), dir = path.join(plugin, "skills", "sample");
      const files = { ...CLEAN, "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md) and [the install page](../../README.md).\n") };
      for (const [rel, text] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
        fs.writeFileSync(path.join(dir, rel), text);
      }
      fs.writeFileSync(path.join(plugin, "README.md"), "# Install\n");
      if (manifest) {
        fs.mkdirSync(path.join(plugin, ".claude-plugin"));
        fs.writeFileSync(path.join(plugin, ".claude-plugin", "plugin.json"), "{}\n");
      }
      return dir;
    };
    const inPlugin = at(true);
    const leaving = at(true);
    fs.writeFileSync(path.join(leaving, "..", "..", "..", "notes.md"), "# Notes\n");
    fs.writeFileSync(path.join(leaving, "SKILL.md"), page(`name: sample\n${DESC}`, "Read [the table](references/table.md) and [the notes](../../../notes.md).\n"));
    return all(
      expect("under a plugin with a manifest", inPlugin, []),
      expect("under a folder named skills with no manifest", at(false), [12]),
      expect("a link out of the plugin", leaving, [12]),
    );
  });

test("a copy from before the edit that lies inside the checked folder, and the dispositions file, carry no line",
  "a run kept its copy of the skills from before the edit inside the folder it checked, so every cut line still stood in that copy and the list came back empty",
  () => {
    const t = edited(noLow);
    const top = path.dirname(path.dirname(t.dir)), inner = path.join(path.dirname(t.dir), "base");
    fs.cpSync(path.dirname(t.base), inner, { recursive: true });
    fs.writeFileSync(path.join(path.dirname(t.dir), "d.md"), "# | `low` | fact lookup |\n");
    const r = preserved(path.dirname(t.dir), inner, path.join(path.dirname(t.dir), "d.md"));
    const got = r.lost.map((c) => c.id);
    return JSON.stringify(got) === JSON.stringify([`sample/${LOW}`]) || `wanted [sample/${LOW}], got [${got}] under ${top}`;
  });

test("a revision is not a directory snapshot", "the shared checker accepts portable snapshots", () => {
  const t = edited({});
  try { preserved(t.dir, "HEAD"); return "revision accepted"; }
  catch (e) { return e.message.includes("directory snapshot") || e.message; }
});

test("a moved line must cite a Markdown file that carries it now, not the dispositions file, a note outside or a sibling skill's page",
  "a review removed an instruction and answered it as moved with its own disposition line or an external note, and the gate passed",
  () => {
    const q = "Looking a fact up needs no more than `low`.";
    const note = (t, name, quote) => `moved | ${LOW} | ${path.relative(t.dir, path.join(t.run, name)).split(path.sep).join("/")}:1 | ${quote}\n`;
    const t1 = edited(noLow), t2 = edited(noLow, { "notes.md": q + "\n" }), t3 = edited(noLow);
    fs.mkdirSync(t1.run, { recursive: true });
    fs.mkdirSync(t3.run, { recursive: true });
    fs.writeFileSync(path.join(t1.run, "d.md"), note(t1, "d.md", "fact lookup row"));
    fs.writeFileSync(path.join(t2.run, "d.md"), note(t2, "notes.md", q));
    fs.mkdirSync(path.join(t3.dir, "..", "other"), { recursive: true });
    fs.writeFileSync(path.join(t3.dir, "..", "other", "SKILL.md"), page("name: other\n" + DESC, q + "\n"));
    fs.writeFileSync(path.join(t3.run, "d.md"), `moved | ${LOW} | ../other/SKILL.md:6 | ${q}\n`);
    const replacement = path.join(t3.run, "replaced.md");
    fs.writeFileSync(replacement, `replaced | ${LOW} | ../other/SKILL.md:6 | ${q}\n`);
    return all(
      lostIn("the quote is in the dispositions file itself", t1, [LOW], "d.md"),
      lostIn("the quote is in a note outside the checked area", t2, [LOW], "d.md"),
      lostIn("the quote is in a sibling skill's page", t3, [LOW], "d.md"),
      preserved(t3.dir, t3.base, replacement, { installed: path.dirname(t3.dir) }).lost[0]?.id === LOW ||
        "unreachable sibling accepted as an installed replacement",
    );
  });

test("a value extended into a longer one is listed as lost, and the same line rewrapped is not",
  "`Wait at most 10` became `Wait at most 100`, and the old line was found inside the new one as a substring",
  () => {
    const id = "references/effort.md:10";
    const was = (line) => ({ "references/effort.md": EFFORT + line });
    return all(
      lostIn("10 became 100", edited(was("Wait at most 100\n"), {}, was("Wait at most 10\n")), [id]),
      lostIn("10 rewrapped across two lines", edited(was("Wait at most 10\nand then stop.\n"), {}, was("Wait at most 10 and then stop.\n")), []),
    );
  });

test("a page that a directory link lists is held to the installed-folder rule, as a page the walk reaches is",
  "a directory-linked page that linked a file outside the installed package produced no violation, because only linked files entered the walk",
  () => {
    const dirLink = page(`name: sample\n${DESC}`, "Read [the pages](references/).\n");
    const leaving = plant({ "SKILL.md": dirLink, "references/table.md": "# The table\n\nSee [out](../../../outside.md).\n" });
    fs.writeFileSync(path.join(leaving, "..", "..", "outside.md"), "# Outside\n");
    return all(
      expect("a directory-linked page that leaves the installed folders", leaving, [12]),
      expect("a directory-linked page that stays", plant({ "SKILL.md": dirLink }), []),
    );
  });

test("a line moved into a loose Markdown file beside the skill, or into a sibling skill's page, is listed as lost",
  "any Markdown file in the skill's parent folder carried a removed line, so a stray notes.md silently stood for a disposition; "
    + "a sibling skill's page carried one too, though a fact is one in `<dir>`",
  () => {
    const q = "Looking a fact up needs no more than `low`.";
    const beside = (name, files) => {
      const t = edited(noLow);
      for (const [rel, text] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(t.dir, "..", rel)), { recursive: true });
        fs.writeFileSync(path.join(t.dir, "..", rel), text);
      }
      fs.mkdirSync(t.run, { recursive: true });
      fs.writeFileSync(path.join(t.run, "d.md"), `moved | ${LOW} | ../${name}:${name === "notes.md" ? 1 : 6} | ${q}\n`);
      return t;
    };
    return all(
      lostIn("a loose notes.md beside the skill", beside("notes.md", { "notes.md": q + "\n" }), [LOW], "d.md"),
      lostIn("the same words with no disposition", beside("notes.md", { "notes.md": q + "\n" }), [LOW]),
      lostIn("a sibling skill's page", beside("other/SKILL.md", { "other/SKILL.md": page("name: other\n" + DESC, q + "\n") }), [LOW], "d.md"),
      lostIn("the line itself in a sibling skill's page", beside("other/SKILL.md", { "other/SKILL.md": page("name: other\n" + DESC, "| `low` | fact lookup |\n") }), [LOW]),
    );
  });

test("a page that a directory link on a reference page lists is held to the installed-folder rule, and is not added to the walk",
  "a folder linked from a reference page listed pages whose links left the installed package, and rule 12 never read them",
  () => {
    const t = plant({ "references/table.md": "# The table\n\nSee [the pages](../pages/).\n", "pages/one.md": "# One\n\nSee [out](../../../outside.md).\n" });
    fs.writeFileSync(path.join(t, "..", "..", "outside.md"), "# Outside\n");
    const stays = plant({ "references/table.md": "# The table\n\nSee [the pages](../pages/).\n", "pages/one.md": "# One\n" });
    return all(
      expect("a folder linked from a reference page whose page leaves", t, [12]),
      expect("a folder linked from a reference page whose page stays", stays, []),
    );
  });

test("numeric and identifier extensions cannot carry a line or a quoted disposition", "a longer value must not pass by substring", () => {
  const old = "The timeout limit is 10";
  const failures = [];
  for (const changed of ["The timeout limit is 100", "The timeout limit is 10.5", "The timeout limit is 10_backup"]) {
    const t = edited({ "references/effort.md": changed + "\n" }, {}, { "references/effort.md": old + "\n" });
    const r = preserved(t.dir, t.base);
    if (!r.lost.length) failures.push(changed);
  }
  return failures.length === 0 || failures.join(", ");
});

test("a disposition quote must end at a value boundary", "a quoted 10 cannot be found inside 10.5 or 100", () => {
  const errors = [];
  for (const value of ["100", "10.5", "10_backup"]) {
    const t = edited({ "references/effort.md": `The current timeout is ${value}.\n` }, {}, { "references/effort.md": "The previous timeout was 10.\n" });
    fs.mkdirSync(t.run, { recursive: true });
    fs.writeFileSync(path.join(t.run, "d.md"), `moved | references/effort.md:1 | references/effort.md:1 | The current timeout is 10\n`);
    if (!preserved(t.dir, t.base, path.join(t.run, "d.md")).problems.length) errors.push(value);
  }
  return errors.length === 0 || errors.join(", ");
});

test("linked installed shared pages carry lines and their transitive escapes are checked", "plugin shared references are installed but unrelated notes are not", () => {
  const t = edited({ "references/effort.md": "# Removed\n" }, {}, { "references/effort.md": "The original timeout is ten minutes.\n" });
  const plugin = path.dirname(path.dirname(path.dirname(t.dir)));
  const skills = path.join(plugin, "skills"), skill = path.join(skills, "sample");
  fs.mkdirSync(path.join(plugin, ".claude-plugin"), { recursive: true });
  fs.writeFileSync(path.join(plugin, ".claude-plugin", "plugin.json"), "{}");
  fs.mkdirSync(skills, { recursive: true }); fs.renameSync(t.dir, skill);
  fs.mkdirSync(path.join(plugin, "references", "pages"), { recursive: true });
  fs.appendFileSync(path.join(skill, "SKILL.md"), "\nRead [shared](../../references/pages/).\n");
  fs.mkdirSync(path.join(plugin, "references", "other"), { recursive: true });
  fs.writeFileSync(path.join(plugin, "references", "pages", "one.md"), "See [leaf](../other/leaf.md).\n");
  fs.writeFileSync(path.join(plugin, "references", "other", "leaf.md"), "The original timeout is ten minutes.\n\nSee [out](../../../../outside.md).\n");
  fs.writeFileSync(path.join(plugin, "references", "unrelated.md"), "A separate secret instruction survives here.\n");
  fs.appendFileSync(path.join(t.base, "references", "effort.md"), "A separate secret instruction survives here.\n");
  const lost = preserved(skill, t.base, undefined, { installed: plugin }).lost.map((x) => x.id);
  const r = rules([skillAt(skill, { installed: plugin })]).found.find(([n]) => n === 12)[2];
  const groupLost = preserved(skills, path.dirname(t.base), undefined, { installed: plugin }).lost.map((x) => x.id);
  return (!lost.includes("references/effort.md:1") && lost.includes("references/effort.md:2") && !groupLost.includes("sample/references/effort.md:1") && r.some((v) => v.includes("outside.md"))) || `lost ${lost}; violations ${r}`;
});

test("a decimal cannot carry a numeric suffix, including a disposition quote", "5.10 is not 10; punctuation remains valid", () => {
  const line = "10 minutes provides sufficient waiting time";
  const changed = "5.10 minutes provides sufficient waiting time";
  const make = (now) => edited({ "references/effort.md": now + "\n" }, {}, { "references/effort.md": line + "\n" });
  const bad = make(changed), good = make(line + ".");
  fs.mkdirSync(bad.run, { recursive: true });
  fs.writeFileSync(path.join(bad.run, "d.md"), `moved | references/effort.md:1 | references/effort.md:1 | ${line}\n`);
  return all(lostIn("decimal prefix", bad, ["references/effort.md:1"], "d.md"), lostIn("punctuation", good, []));
});

test("symlinked files and directories outside the installation cannot carry lines", "resolved targets must remain installed", () => {
  const t = edited({ "references/effort.md": "# Removed\n" }, {}, { "references/effort.md": "A secret timeout is ten minutes.\n" });
  const outside = path.join(t.run, "outside"); fs.mkdirSync(outside, { recursive: true });
  fs.writeFileSync(path.join(outside, "note.md"), "A secret timeout is ten minutes.\n");
  fs.symlinkSync(path.join(outside, "note.md"), path.join(t.dir, "references", "alias.md"));
  fs.symlinkSync(outside, path.join(t.dir, "references", "alias-dir"));
  fs.appendFileSync(path.join(t.dir, "SKILL.md"), "\n[alias](references/alias.md#secret) [directory](references/alias-dir/)\n");
  const r = rules([skillAt(t.dir)]).found.find(([n]) => n === 12)[2];
  return (preserved(t.dir, t.base).lost.some((x) => x.id === "references/effort.md:1") && r.length === 2) || `rule 12: ${r}`;
});

test("a sibling snapshot and excluded page cannot make shared notes reachable", "only current links carry a removed instruction", () => {
  const t = edited({ "references/effort.md": "# Removed\n" }, {}, { "references/effort.md": "The secret timeout is fifteen minutes.\n" });
  const parent = path.dirname(t.dir), snapshot = path.join(parent, "baseline"), note = path.join(parent, "notes", "fact.md");
  fs.renameSync(t.base, snapshot); fs.mkdirSync(path.dirname(note), { recursive: true });
  fs.writeFileSync(note, "The secret timeout is fifteen minutes.\n");
  fs.appendFileSync(path.join(snapshot, "SKILL.md"), "\n[shared](../notes/fact.md)\n");
  fs.appendFileSync(path.join(t.dir, "SKILL.md"), "\n[old](../baseline/SKILL.md)\n");
  const result = preserved(t.dir, snapshot);
  return result.lost.some((x) => x.id === "references/effort.md:1") || `snapshot linked note carried it`;
});

test("an external symlinked sibling entry is never read or used", "a discovered skill entry must belong to its folder", () => {
  const t = edited({ "references/effort.md": "# Removed\n" }, {}, { "references/effort.md": "The secret timeout is fifteen minutes.\n" });
  const sibling = path.join(path.dirname(t.dir), "intruder"), outside = path.join(t.run, "outside.md");
  fs.mkdirSync(sibling, { recursive: true }); fs.mkdirSync(t.run, { recursive: true });
  fs.writeFileSync(outside, "The secret timeout is fifteen minutes.\n");
  fs.symlinkSync(outside, path.join(sibling, "SKILL.md"));
  const read = fs.readFileSync, reads = [];
  fs.readFileSync = function (file, ...args) { reads.push(String(file)); return read.call(this, file, ...args); };
  try {
    const result = preserved(t.dir, t.base);
    return (result.lost.some((x) => x.id === "references/effort.md:1") && !reads.includes(path.join(sibling, "SKILL.md")) && !reads.includes(outside)) || `external entry read: ${reads}`;
  } finally { fs.readFileSync = read; }
});

test("installed Claude adapter enforces host rules and accepts an explicit installation root", "the portable checker cannot infer an unmarked host layout or a target host", async () => {
  const top = path.join(TMP, String(++n)), payload = path.join(top, "payload"), skill = path.join(top, "target", "skills", "sample");
  const rnd = path.join(payload, "skills", "rnd", "scripts"), claude = path.join(payload, "skills", "claude", "scripts");
  fs.mkdirSync(rnd, { recursive: true }); fs.mkdirSync(claude, { recursive: true }); fs.mkdirSync(skill, { recursive: true });
  fs.copyFileSync(CHECK, path.join(rnd, "check.mjs"));
  fs.mkdirSync(path.join(top, "target", "references"), { recursive: true });
  fs.writeFileSync(path.join(top, "target", "references", "guide.md"), "# Guide\n");
  fs.writeFileSync(path.join(skill, "SKILL.md"), page(`name: sample\ndescription: ${"a".repeat(900)}\nwhen_to_use: ${"b".repeat(700)}`, "[guide](../../references/guide.md)\n"));
  const run = async (script, ...args) => (await spawnNode([script, ...args], { killAfterMs: 30000 }).done);
  const common = path.join(rnd, "check.mjs"), adapter = path.join(claude, "check-skill.mjs"), installed = path.join(top, "target");
  const unmarked = await run(common, skill), portable = await run(common, skill, "--installed", installed);
  fs.copyFileSync(path.join(DIR, "..", "claude", "scripts", "check-skill.mjs"), adapter);
  const host = await run(adapter, skill, "--installed", installed);
  fs.mkdirSync(path.join(installed, ".claude-plugin"), { recursive: true });
  fs.writeFileSync(path.join(installed, ".claude-plugin", "plugin.json"), "{}");
  const genericMarked = await run(common, skill), hostMarked = await run(adapter, skill);
  const base = path.join(top, "base"); fs.mkdirSync(base, { recursive: true });
  fs.writeFileSync(path.join(base, "old.md"), "A unique timeout is fifteen minutes.\n");
  fs.appendFileSync(path.join(top, "target", "references", "guide.md"), "\nA unique timeout is fifteen minutes.\n");
  const before = await run(common, skill, "--against", base, "--installed", installed);
  const hostBefore = await run(adapter, skill, "--against", base);
  return (before.code === 0 && hostBefore.code === 0 && genericMarked.code === 1 && /FAIL  12\./.test(genericMarked.out) && hostMarked.code === 1 && /FAIL  2\./.test(hostMarked.out) && !/FAIL  12\./.test(hostMarked.out) && unmarked.code === 1 && /FAIL  12\./.test(unmarked.out) && portable.code === 0 && host.code === 1 && /FAIL  2\./.test(host.out) && !/FAIL  12\./.test(host.out)) || `preservation ${before.code}: ${before.out}; unmarked ${unmarked.code}: ${unmarked.out}; common ${portable.code}: ${portable.out}; Claude ${host.code}: ${host.out}`;
});

test("nested module README.md is checked by Rule 5 via the public check-skill.mjs CLI while plugin-root README.md is skipped",
  "shared modules live at modules/<name>/README.md and must be validated by the CLI (both auto-detected plugin layout and --installed) instead of skipped with the plugin root README",
  async () => {
    const adapter = path.join(DIR, "..", "claude", "scripts", "check-skill.mjs");
    const run = async (...args) => (await spawnNode([adapter, ...args], { killAfterMs: 30000 }).done);
    const makeFixture = (withManifest) => {
      const top = path.join(TMP, String(++n)), plugin = path.join(top, "plugin");
      const skill = path.join(plugin, "skills", "sample");
      fs.mkdirSync(plugin, { recursive: true });
      if (withManifest) {
        fs.mkdirSync(path.join(plugin, ".claude-plugin"), { recursive: true });
        fs.writeFileSync(path.join(plugin, ".claude-plugin", "plugin.json"), "{}");
      }
      fs.writeFileSync(path.join(plugin, "README.md"), "# Plugin\n" + "line\n".repeat(110) + "\n## Unindexed\n");
      fs.mkdirSync(path.join(plugin, "modules", "shared"), { recursive: true });
      fs.writeFileSync(path.join(plugin, "modules", "shared", "README.md"), "# Shared\n" + "line\n".repeat(110) + "\n## Late\n");
      fs.mkdirSync(skill, { recursive: true });
      fs.writeFileSync(path.join(skill, "SKILL.md"), page(`name: sample\n${DESC}`, "Read [plugin](../../README.md) and [shared](../../modules/shared/README.md).\n"));
      return { plugin, skill };
    };
    const auto = makeFixture(true), explicit = makeFixture(false);
    const rAuto = await run(auto.skill);
    const rExplicit = await run(explicit.skill, "--installed", explicit.plugin);
    const ok = (r) => r.code === 1 && /FAIL  5\./.test(r.out) && r.out.includes("modules/shared/README.md") && !/^\s+README\.md:/m.test(r.out);
    return (ok(rAuto) && ok(rExplicit))
      || `auto (${rAuto.code}): ${rAuto.out}; explicit (${rExplicit.code}): ${rExplicit.out}`;
  });

test("gate refuses retired self-quotes, fails summary on unparsed lines with nothing lost, rejects missing dirs before --installed, and enforces exact window and 499/500 boundaries",
  "E185, E205, E206: missing dirs must not report --installed containment failure, unparsed dispositions must print FAIL with exit 1, retired must reject base/dispositions files, and quote window/body limits must hold at their edges",
  async () => {
    const run = async (...args) => {
      const r = await spawnNode([CHECK, ...args], { killAfterMs: 30_000 }).done;
      return `${r.code} ${r.out}${r.err}`;
    };
    // E205: unchanged skill + one unparsed line prints FAIL and exits 1.
    const unchanged = edited({}, { "d.md": "not a valid disposition line\n" });
    const badOnly = await run(unchanged.dir, "--against", unchanged.base, "--dispositions", path.join(unchanged.run, "d.md"));
    // E206: retired pointing into <base> or the dispositions file itself is refused.
    const tBase = edited(noLow, { "d.md": "" });
    const relBase = path.relative(tBase.run, path.join(tBase.base, "references", "effort.md")).split(path.sep).join("/");
    fs.writeFileSync(path.join(tBase.run, "d.md"), `retired | ${LOW} | ${relBase}:7 | | \`low\` | fact lookup |\n`);
    const selfQuote = `retired | ${LOW} | d.md:1 | retired | ${LOW} | d.md:1 |\n`;
    const tSelf = edited(noLow, { "d.md": selfQuote });
    const resBase = preserved(tBase.dir, tBase.base, path.join(tBase.run, "d.md"));
    const resSelf = preserved(tSelf.dir, tSelf.base, path.join(tSelf.run, "d.md"));
    // E185: missing dir reports "does not exist" (exit 2) both with and without --installed.
    const pluginRoot = path.join(TMP, String(++n), "plug");
    fs.mkdirSync(pluginRoot, { recursive: true });
    const missingDir = path.join(pluginRoot, "skills", "nonexistent");
    const missWith = await run(missingDir, "--installed", pluginRoot);
    const missBare = await run(missingDir);
    // Quote window: named line through +4 passes; -1 and +5 fail with clear direction message.
    const pad = BEFORE["references/models.md"] + "\nline four\nline five\nline six\nline seven\nLooking a fact up needs no more than `low`.\n";
    const winN4 = edited({ "references/effort.md": EFFORT.replace("| `low` | fact lookup |\n", ""), "references/models.md": pad },
      { "d.md": `moved | ${LOW} | references/models.md:5 | Looking a fact up needs no more than \`low\`.\n` });
    const winN5 = edited({ "references/effort.md": EFFORT.replace("| `low` | fact lookup |\n", ""), "references/models.md": pad },
      { "d.md": `moved | ${LOW} | references/models.md:4 | Looking a fact up needs no more than \`low\`.\n` });
    const winAbove = edited({ "references/effort.md": EFFORT.replace("| `low` | fact lookup |\n", ""), "references/models.md": pad },
      { "d.md": `moved | ${LOW} | references/models.md:10 | Looking a fact up needs no more than \`low\`.\n` });
    const resN5 = preserved(winN5.dir, winN5.base, path.join(winN5.run, "d.md"));
    const resAbove = preserved(winAbove.dir, winAbove.base, path.join(winAbove.run, "d.md"));
    // Exact 499-line body passes rule 3; exact 500-line body fails rule 3 (first body line is blank after frontmatter).
    const body499 = plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md).\n" + "line\n".repeat(497)) });
    const body500 = plant({ "SKILL.md": page(`name: sample\n${DESC}`, "Read [the table](references/table.md).\n" + "line\n".repeat(498)) });
    return all(
      /^1 /.test(badOnly) && /\nFAIL  /.test(badOnly) && !/\nok    /.test(badOnly) || `E205: ${badOnly}`,
      resBase.lost.map((c) => c.id).includes(LOW) && resBase.problems.some((p) => p.includes("before-edit copy or the dispositions file"))
        || `E206 base: ${JSON.stringify(resBase)}`,
      resSelf.lost.map((c) => c.id).includes(LOW) && resSelf.problems.some((p) => p.includes("before-edit copy or the dispositions file"))
        || `E206 self: ${JSON.stringify(resSelf)}`,
      /^2 /.test(missWith) && missWith.includes("does not exist") && !missWith.includes("does not contain") || `E185 --installed: ${missWith}`,
      /^2 /.test(missBare) && missBare.includes("does not exist") || `E185 bare: ${missBare}`,
      lostIn("quote at N+4 passes", winN4, [], "d.md"),
      resN5.lost.map((c) => c.id).includes(LOW) && resN5.problems.some((p) => p.includes("from the named line or the four after it"))
        || `window N+5: ${JSON.stringify(resN5)}`,
      resAbove.lost.map((c) => c.id).includes(LOW) && resAbove.problems.some((p) => p.includes("from the named line or the four after it"))
        || `window above: ${JSON.stringify(resAbove)}`,
      expect("499 lines of body passes", body499, []),
      expect("500 lines of body fails", body500, [3]),
    );
  });

test("one disposition can cover a block without accepting an unaccounted neighbour or an invented reference",
  "a coherent rewrite may span many lines while an adjacent duty still needs its own answer",
  () => {
    const old = { "references/effort.md": "Keep these two steps together.\nUse the full checklist before a commit.\nPreserve the reviewer's independence.\n" };
    const change = { "references/effort.md": "The release script checks each commit.\n",
      "scripts/release.mjs": "assertIndependentReviewer(author, reviewer);\n" };
    const check = (entries) => {
      const t = edited(change, { "d.md": entries.join("\n"), "check.md": "The duplicate checklist added no coverage in the replay.\n" }, old);
      return preserved(t.dir, t.base, path.join(t.run, "d.md"));
    };
    const source = "references/effort.md:1-2";
    const block = `replaced | ${source} | references/effort.md:1 | The release script checks each commit.`;
    const third = "replaced | references/effort.md:3 | scripts/release.mjs:1 | assertIndependentReviewer(author, reviewer);";
    const cut = `removed | ${source} | check.md:1 | The duplicate checklist added no coverage in the replay.`;
    const partial = check([block]);
    return all(
      partial.answered.length === 2 && partial.lost[0]?.id === "references/effort.md:3" || "block swallowed the next duty",
      [block, cut].every((row) => {
        const r = check([row, third]);
        return r.answered.length === 3 && !r.lost.length && !r.problems.length;
      }) || "valid block or script reference refused",
      [cut.replace("check.md", "d.md"), cut.replace("no coverage", "coverage"),
        block.replace("checks each", "skips each"), block.replace("1-2", "2-1"),
        block.replace("1-2", "1-999999999"), block.replace("1-2", "0-2"),
        third.replace("scripts/release.mjs", "../outside.mjs")].every((bad) => check([bad]).problems.length) ||
        "invalid range or reference passed",
      lostIn("preserved spelling", edited(lowMoved, {
        "d.md": `preserved | ${LOW} | references/models.md:5 | Looking a fact up needs no more than \`low\`.\n`,
      }), [], "d.md"),
    );
  });

test("a rephrased block needs a real quote, and an owner's link cannot be substituted",
  "matching rewritten prose line by line rejects equivalent evidence and collapsing links changes the claimed authority",
  () => {
    const file = "references/effort.md";
    const source = { [file]: "Use independent review\nin a separate context.\n" };
    const next = { [file]: "Review in a fresh session.\n" };
    const block = `preserved | ${file}:1-2 | ${file}:1 | Review in a fresh session.`;
    const mixed = { [file]: "Use independent review\nin a separate context. Publish nothing without permission.\n" };
    const explicit = "Publishing needs permission.";
    const both = `${block}\npreserved | ${file}:2 | ${file}:2 | ${explicit}`;
    const bad = { "owner.md": "Drop [the step](draft.md) now.", "d.md":
      `retired | ${file}:1-2 | owner.md:1 | Drop [the step](release.md) now.` };
    return all(
      lostIn("grouped rewording", edited(next, { "d.md": block }, source), [], "d.md"),
      lostIn("second duty absent", edited(next, { "d.md": block }, mixed), [`${file}:1`, `${file}:2`], "d.md"),
      lostIn("second duty cited", edited({ [file]: next[file] + explicit }, { "d.md": both }, mixed), [], "d.md"),
      lostIn("not the approved link", edited(next, bad, source), [`${file}:1`, `${file}:2`], "d.md"),
    );
  });

test("a group cannot borrow an unchecked citation from a carried line",
  "a fabricated secondary reference must not hide a lost duty, but a real replacement can cover it",
  () => {
    const file = "references/effort.md";
    const before = { [file]: "Use independent review. Publish only after permission.\nRecord the outcome.\n" };
    const edit = { [file]: "Review in a fresh session. Record the outcome.\n" };
    const group = `preserved | ${file}:1-2 | ${file}:1 | Review in a fresh session. Record the outcome.\n`;
    const bad = edited(edit, { "d.md": group + `preserved | ${file}:2 | nope.md:8 | Publish only after permission.\n` }, before);
    const good = edited({ [file]: "Review in a fresh session.\n", "scripts/check.mjs": "assertAuthorized(user);\n" },
      { "d.md": `preserved | ${file}:1-2 | ${file}:1 | Review in a fresh session.\n`
        + `replaced | ${file}:2 | scripts/check.mjs:1 | assertAuthorized(user);\n` },
      { [file]: "Use independent review\nin a new session. Publish only after permission.\n" });
    return all(
      preserved(bad.dir, bad.base, path.join(bad.run, "d.md")).problems.length > 0 || "unverified reference counted",
      lostIn("mixed evidence", good, [], "d.md"),
    );
  });

test("growth limits compare unrounded word counts and keep the preservation check active",
  "one added word on a long skill can round to zero and hide a failed pruning pass",
  async () => {
    const run = async (delta, ...args) => {
      const before = { "SKILL.md": "word ".repeat(3000), "references/effort.md": "", "references/models.md": "" };
      const t = edited({ "SKILL.md": before["SKILL.md"] + "extra ".repeat(delta) }, {}, before);
      return spawnNode([CHECK, t.dir, "--against", t.base, ...args], { killAfterMs: 30_000 }).done;
    };
    const growth = (delta, limit) => run(delta, "--max-growth", limit);
    const report = await run(301), over = await growth(301, "10"), one = await growth(1, "0");
    const t = edited(noLow);
    const call = (...args) => spawnNode([CHECK, t.dir, ...args], { killAfterMs: 30_000 }).done;
    return all(
      (await growth(300, "10")).code === 0 && (await growth(0, "0")).code === 0 || "refused the exact boundary",
      one.code === 1 && over.code === 1 && over.out.includes("GROWTH") || "rounded before enforcing the budget",
      report.code === 0 && report.out.includes("3000 -> 3301") && report.out.includes("+301") || "missing net growth",
      (await growth(1, "-5")).code === 2 && (await call("--max-growth", "1")).code === 2 || "bad usage passed",
      (await call("--against", t.base, "--max-growth", "100")).code === 1 || "growth hid a lost line",
    );
  });

const failed = await runCases(CASES);
process.exit(summarize(failed, CASES.length));
