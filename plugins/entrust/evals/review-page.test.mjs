// The review page as plugins/entrust/plugin/skills/review/scripts/page.mjs writes it: one standalone file with its
// runtime (page/runtime.js) and styles (page/page.css) inline, the record as a JSON island, and each file's diff once,
// as rows in a <noscript> that the runtime reads back. Run it after an edit to page.mjs, page/, highlight.mjs or the
// data the page carries; review-page-browser.test.mjs drives the page itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { page } from "../plugin/skills/review/scripts/page.mjs";
import { check, modelOf } from "../plugin/skills/review/scripts/review.mjs";
import { parseDiff } from "../plugin/skills/review/scripts/diff.mjs";
import { createSyntax } from "../plugin/skills/review/scripts/highlight.mjs";
import { decisionRuntime } from "../plugin/skills/review/scripts/decisions.mjs";
import { cliMismatchHtml, skillComparisonHtml, witnessesHtml } from "../plugin/skills/review/scripts/page/document.mjs";
import { CATALOGS } from "../plugin/skills/review/scripts/labels.mjs";
import { esc } from "../plugin/skills/review/scripts/text.mjs";
import { prepare } from "./review/prepare.mjs";
import { reportFixtures, hostileFixture, hostileThemed, meaningsFixture, HOSTILE, HOSTILE_PATH } from "./review/report-fixtures.mjs";

const SCRIPTS = new URL("../plugin/skills/review/scripts/", import.meta.url);
const RUNTIME = fileURLToPath(new URL("page/runtime.js", SCRIPTS)), CSS = fs.readFileSync(new URL("page/page.css", SCRIPTS), "utf8");
const { run } = prepare("currency-contract", "clean");
const diffText = spawnSync("git", ["-c", "core.quotepath=off", "diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--"], { cwd: `${run}/repo`, encoding: "utf8" }).stdout;
const { THEMED } = reportFixtures(createHash("sha256").update(diffText).digest("hex"));
// The two pictures the record names, beside it: one pixel each.
for (const name of ["before.png", "after.png"]) fs.writeFileSync(`${run}/${name}`, Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
// Shiki's syntax knows lines by identity: a render with it draws the files it was built from.
const draw = (record, diff, options, files = parseDiff(diff)) => {
  const { errors, owner } = check(record, files, run);
  assert.deepEqual(errors, []);
  const model = modelOf(record, files, owner, run);
  return { html: page(record, files, model, options), files, model };
};
const islandOf = (html) => JSON.parse(html.match(/<script type="application\/json" id="data">(.*?)<\/script>/s)[1]);
const markupOf = (html) => html.replace(/<script\b[\s\S]*?<\/script>/g, "").replace(/<style>[\s\S]*?<\/style>/, "");

test("the browser suite does not import or launch Playwright in CI even when it is supplied", () => {
  const marker = `${run}/playwright-imported`, module = `${run}/playwright-sentinel.mjs`;
  fs.writeFileSync(module, `import fs from "node:fs"; fs.writeFileSync(${JSON.stringify(marker)}, "imported"); export const chromium = {};`);
  const script = fileURLToPath(new URL("review-page-browser.test.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [script], { env: { ...process.env, CI: "true", PLAYWRIGHT_CORE: module }, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /NOT RUN:.*not in CI/);
  assert.equal(fs.existsSync(marker), false);
});

test("the runtime is a file Node can parse, and the page hands it decisions.mjs's runtime whole", () => {
  const parsed = spawnSync(process.execPath, ["--check", RUNTIME], { encoding: "utf8" });
  assert.equal(parsed.status, 0, parsed.stderr);
  const { html } = draw(THEMED, diffText), source = fs.readFileSync(RUNTIME, "utf8").trim();
  assert.ok(html.includes(`${source}(${decisionRuntime.toString()}, ${skillComparisonHtml.toString()}, ${cliMismatchHtml.toString()}, ${witnessesHtml.toString()});`), "the page does not call its runtime with the decision runtime and shared renderers");
  assert.equal(html.split(decisionRuntime.toString()).length, 2, "the decision runtime is in the page other than once");
});

test("As prose treats an indented heading as a block and reaches the following paragraph", () => {
  const source = fs.readFileSync(RUNTIME, "utf8");
  const render = source.slice(source.indexOf("const mdInline"), source.indexOf("function blockNoteInner"));
  const lines = ["A paragraph.", "  ## Heading", "After the heading."];
  const result = runInNewContext(`${render}\nrenderMd(lines)`, { esc, lines }, { timeout: 500 });
  assert.equal(result, '<p class="pmd-p">A paragraph.</p><div class="pmd-h pmd-h-2">Heading</div><p class="pmd-p">After the heading.</p>');
});

test("script cards show distinct invocations and describe hunk-only evidence as partial; they say what the script does by its units' jobs or its header comment, and each exit by what explains it", () => {
  const source = fs.readFileSync(RUNTIME, "utf8");
  const card = source.slice(source.indexOf("function scriptCardHtml"), source.indexOf("function fileBodyHtml"));
  const path = "skills/sample/scripts/check.mjs";
  const rows = [[1, null, 1, 1, "#!/usr/bin/env node"], [1, null, 2, 1, "// Checks a sample: exits 1 on a loss,"], [1, null, 3, 1, "// 0 otherwise."], [1, null, 4, 1, 'const help = "--sample";'], [1, null, 5, 1, "process.exit(lost ? 1 : 0);"]];
  const exits = [{ code: 0, lines: [5], links: [{ route: 0, link: 0 }], items: [] }, { code: 1, lines: [5], links: [], items: [] }];
  const render = (cli, units = [], file = { path, exits }) => runInNewContext(`${card}\nscriptCardHtml(0)`, {
    D: { units, mechanisms: [], routes: [{ title: "Gate route", steps: [{ at: `${path}:9`, role: "Checks the result." }, { at: "SKILL.md:3", role: "Reports." }], links: [{ from: 1, to: 2, via: "exit 0: report" }] }] },
    F: [{ ...file, cli, hunks: [{ rows }] }],
    fileBlocks: [[{ id: 1 }]], attn: () => false, L: (key, value) => CATALOGS.en[key].replace("{n}", value),
    esc, plainLine: (line) => line, prose: esc, n: String, cutLast: (s, sep) => [s.slice(0, s.lastIndexOf(sep))], chip: (kind, id) => `<a>${kind}${id}</a>`,
  });
  const result = render({ at: `${path}:9`, options: ["--installed", "--against"], commands: [
    { title: "Check the format", command: "node check.mjs <skill>", at: "SKILL.md:2", additions: [] },
    { title: "Run the gate", command: "node check.mjs <skill> --against <base>", at: "SKILL.md:8", additions: [] },
  ] }, [{ name: "check", jobs: ["finds lost lines", "exits 1 on one"], blocks: [1] }]);
  assert.match(result, /Check the format<\/b>[\s\S]*<code>node check\.mjs &lt;skill&gt;<\/code>[\s\S]*Run the gate<\/b>[\s\S]*<code>node check\.mjs &lt;skill&gt; --against &lt;base&gt;<\/code>/);
  assert.match(result, /Options accepted by the parser[\s\S]*<code>--installed<\/code>/);
  assert.match(result, /data-act="flow-step" data-route="0" data-k="0">Gate route/);
  assert.match(result, /class="scard-purpose"><div><b>check<\/b>: finds lost lines; exits 1 on one/);
  assert.match(result, /<li data-code="0"><b>Exit 0<\/b><div><button class="linkbtn" data-act="flow-link" data-route="0" data-j="0">exit 0: report<\/button>[\s\S]*data-lk="0:\+5"/);
  assert.match(result, /<li data-code="1"><b>Exit 1<\/b><div class="muted small">No link, finding or question explains this exit/);
  assert.match(result, /<details class="scard-details"><summary>Code details<\/summary>[\s\S]*Imports[\s\S]*Exports/);
  const partial = render(undefined);
  assert.match(partial, /Partial view[\s\S]*Option spellings visible in diff[\s\S]*<code>--sample<\/code>/);
  assert.doesNotMatch(partial, /Options accepted by the parser|Documented commands/);
  assert.match(partial, /Purpose not recorded<\/span><div class="scard-header"><span class="lbl">Header comment<\/span>Checks a sample: exits 1 on a loss, 0 otherwise\.<\/div>/);
  assert.doesNotMatch(partial, /\d+ lines/);
  // a script in a language whose exits are not read says so
  assert.match(render(undefined, [], { path: "skills/sample/scripts/check.py", exits: null }), /Exits<\/dt><dd><span class="muted small">Exit codes are read from JavaScript and TypeScript only/);
});

test("a skill read by meaning: the page gets each block's meanings by place with their addresses, a witness's lines only where the diff's rows lack them, each script's exits, each page's anchors, a link's exit and a source beside the record as a link", () => {
  const { record, diff, beside, facts } = meaningsFixture(), dir = fs.mkdtempSync(`${run}/meanings-`);
  for (const [name, text] of Object.entries(beside)) fs.writeFileSync(`${dir}/${name}`, text);
  const files = parseDiff(diff), { errors, owner, meanings } = check(record, files, dir);
  assert.deepEqual(errors, []);
  const model = { ...modelOf(record, files, owner, dir), meanings }, html = page(record, files, model, { directory: dir }), island = islandOf(html);
  const two = island.blocks[facts.twoDuties.block - 1].meanings;
  assert.deepEqual(two.slice(0, 2).map((m) => [m.n, m.lines, m.witnesses]), facts.twoDuties.meanings.map((n) => [n, [facts.twoDuties.line], [{ at: `${facts.page}:${facts.twoDuties.line}`, from: facts.twoDuties.line, to: facts.twoDuties.line }]]));
  assert.equal(island.blocks[4].meanings, null);
  assert.deepEqual(island.meanings, { count: meanings.count, files: meanings.files });
  // the rows hold every witnessed line, so the island carries none of them
  assert.ok(!JSON.stringify(island).includes(record.blocks[1].meanings[0].witnesses[0].quote), "the island carries a witness's line the rows hold");
  const script = island.files.find((f) => f.path === facts.script);
  assert.deepEqual(script.exits.map((e) => [e.code, e.lines, e.links.length]), [[0, [11], 1], [1, [11], 1], [2, [facts.unanswered.line], 0]]);
  assert.equal(island.files.find((f) => f.path === facts.limits).anchors.limits, 1);
  assert.deepEqual(island.routes[0].links.map((l) => l.exit), [null, null, 0, 1]);
  assert.equal(island.requirements[0].sources[0].href, "task.md");
  // the document without JavaScript keeps sources as text: the page links nothing outside itself there
  assert.doesNotMatch(markupOf(html), /href="(?!#)/);
  // without JavaScript, each block's meanings follow its line in the file's diff, and Report details counts them by page
  const noscript = html.match(/<noscript id="diff-\d+"><section class="sfile"><h3>skills\/demo\/SKILL\.md<\/h3>[\s\S]*?<\/noscript>/)[0];
  assert.match(noscript, /<tr class="bn-m"><td colspan="3"><ul><li><b>B2\.1<\/b> Ask the user before uploading\. <span class="muted">\(skills\/demo\/SKILL\.md:7\)<\/span><\/li>/);
  assert.match(html, /<dt>Meanings<\/dt><dd><code>skills\/demo\/SKILL\.md<\/code>: 12 meanings over \d+ lines/);
});

test("the page is standalone: inline styles and scripts, nothing loaded or linked, the record's language and its catalog", () => {
  for (const language of ["en", "ru-RU"]) {
    const { html } = draw({ ...structuredClone(THEMED), language }, diffText), island = islandOf(html);
    assert.match(html, new RegExp(`^<!doctype html>\\n<html lang="${language}">`));
    assert.doesNotMatch(markupOf(html), /\bsrc="(?!data:image\/)|<link\b|@import|url\(|href="(?!#)/);
    assert.doesNotMatch(html, /<script\b[^>]*\bsrc=/);
    assert.deepEqual(island.labels, CATALOGS[language.startsWith("ru") ? "ru" : "en"]);
    assert.ok(html.includes(CSS), "the stylesheet is not inline whole");
  }
});

test("each file's code is in the page once, in its <noscript>, as rows the runtime reads back to the diff and its blocks", () => {
  const { html, files, model } = draw(THEMED, diffText), runtime = fs.readFileSync(RUNTIME, "utf8");
  // The shape page.mjs writes and runtime.js reads: a hunk opens with <tbody>, a row carries its numbers in data-r.
  const ROW = String.raw`/^<tr class="r [cad]" data-r="(\d),(\d*),(\d*),(\d*),(\d+)">/`;
  assert.ok(runtime.includes(ROW) && runtime.includes('if (line === "<tbody>")'), "the runtime no longer reads the shape this test checks");
  const rowRe = new RegExp(ROW.slice(1, -1));
  files.forEach((file, fi) => {
    const text = html.match(new RegExp(`<noscript id="diff-${fi}">([\\s\\S]*?)</noscript>`))?.[1];
    assert.ok(text, `file ${fi} has no <noscript>`);
    const hunks = [];
    for (const line of text.split("\n")) {
      if (line === "<tbody>") { hunks.push([]); continue; }
      const m = rowRe.exec(line);
      if (m) hunks.at(-1).push(m.slice(1, 5).map((v) => v === "" ? null : +v));
    }
    assert.deepEqual(hunks.map((h) => h.map((r) => r.slice(0, 3))), file.hunks.map((h) => h.map((l) => [{ ctx: 0, add: 1, del: 2 }[l.kind], l.old ?? null, l.new ?? null])),
      `file ${file.path}: the rows differ from the diff`);
    // A changed line keeps the block that owns it; a blank one nobody owns is drawn with the block around it, if any.
    file.hunks.forEach((h, hi) => h.forEach((l, li) => {
      const owner = l.kind === "ctx" ? undefined : model.owner.get(`${file.path}\n${l.kind === "add" ? "+" + l.new : "-" + l.old}`);
      if (owner !== undefined) assert.equal(hunks[hi][li][3], owner + 1, `${file.path} ${l.kind} ${l.old ?? l.new}: block`);
      else if (l.kind === "ctx") assert.equal(hunks[hi][li][3], null);
    }));
  });
  // The island carries the record, never the code: no line of the diff and no token markup is in it.
  const island = JSON.stringify(islandOf(html));
  assert.doesNotMatch(island, /class=\\"t/);
  for (const line of files.flatMap((f) => f.hunks.flat()).filter((l) => l.text.trim().length > 12)) assert.ok(!island.includes(JSON.stringify(line.text).slice(1, -1)), `the island carries code: ${line.text}`);
});

test("texts reach the page as text: markup in a title, a question or a path stays escaped in the markup and the island", () => {
  const { diff, record } = hostileFixture(), { html } = draw(record, diff), island = islandOf(html);
  assert.equal(island.questions[0].text, record.questions[0].text);
  assert.equal(island.files[0].path, record.blocks[0].path);
  assert.doesNotMatch(html, /<img src=x|<source>/);
  assert.ok(markupOf(html).includes("<title>Ревью кода: Hostile &lt;source&gt;</title>") && markupOf(html).includes(`<h3>${HOSTILE_PATH}</h3>`));
});

// Every tag of some markup with its attributes' names, read as a browser reads them: a quoted value is skipped whole,
// so a quote inside it, escaped or not, decides where the attribute ends.
function tagsOf(markup) {
  const tags = [];
  for (let i = markup.indexOf("<"); i !== -1; i = markup.indexOf("<", i + 1)) {
    const name = /^<([a-zA-Z][\w-]*)/.exec(markup.slice(i, i + 80))?.[1];
    if (!name) continue;
    const attrs = [];
    let j = i + 1 + name.length;
    while (j < markup.length && markup[j] !== ">") {
      const attr = /^[^\s"'>/=]+/.exec(markup.slice(j, j + 200))?.[0];
      if (!attr) { j++; continue; }
      attrs.push(attr.toLowerCase()); j += attr.length;
      while (/\s/.test(markup[j])) j++;
      if (markup[j] !== "=") continue;
      j++; while (/\s/.test(markup[j])) j++;
      if (markup[j] === '"' || markup[j] === "'") j = markup.indexOf(markup[j], j + 1) + 1;
      else while (j < markup.length && !/[\s>]/.test(markup[j])) j++;
    }
    tags.push({ name: name.toLowerCase(), attrs });
    i = j;
  }
  return tags;
}

// Requirement, scenario and variant ids, unit, mechanism and screen names and an external source carry a quote and
// markup; an idea, a question and a block carry an id of their own; the hostile fixture's path carries an apostrophe.
// The page and its document without JavaScript keep each as text: no handler attribute, no element of theirs.
test("a hostile id or name of any kind stays text in the page and its document without JavaScript", () => {
  const pages = [draw(hostileThemed(THEMED), diffText).html, (() => { const { diff, record } = hostileFixture(); return draw(record, diff).html; })()];
  for (const html of pages) {
    const tags = tagsOf(html.replace(/<script\b[\s\S]*?<\/script>/g, "").replace(/<style>[\s\S]*?<\/style>/g, ""));
    assert.ok(tags.length > 100, "the markup was not read");
    assert.deepEqual(tags.filter((t) => t.name === "x-pwn" || t.attrs.some((a) => a.startsWith("on"))), []);
  }
  // A finding's id is the one id the check holds to letters, digits, "_" and "-": a hostile one never reaches a page.
  const record = hostileThemed(THEMED);
  record.findings[0].id = HOSTILE;
  assert.ok(check(record, parseDiff(diffText), run).errors.some((e) => e.includes('id is letters, digits, "_" or "-"')));
});

test("token colours are classes with a rule for each theme, and each holds 4.5:1 on the page's code backgrounds", async () => {
  const files = parseDiff(diffText), syntax = await createSyntax(files);
  assert.ok(syntax, "the vendored Shiki bundle did not load");
  const { html } = draw(THEMED, diffText, { syntax }, files);
  assert.doesNotMatch(html.match(/<noscript[\s\S]*<\/noscript>/)[0], /style="/, "a code row carries an inline style");
  const used = new Set([...html.matchAll(/<span class="(t\d+)">/g)].map((m) => m[1]));
  assert.ok(used.size >= 5, `too few token classes to judge: ${used.size}`);
  // The backgrounds page.css gives code, added and removed rows, light and dark.
  const tokens = (block) => ["--code-bg", "--add-bg", "--del-bg"].map((name) => block.match(new RegExp(`${name}: (#[0-9a-f]{6})`))[1]);
  const light = tokens(CSS.slice(CSS.indexOf(":root {"))), dark = tokens(CSS.slice(CSS.indexOf(':root[data-theme="dark"]')));
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  for (const name of used) {
    const lightColor = html.match(new RegExp(`\\.${name}\\{color:(#[0-9a-f]{6})`))?.[1];
    const darkColor = html.match(new RegExp(`:root\\[data-theme="dark"\\] \\.${name}\\{color:(#[0-9a-f]{6})`))?.[1];
    assert.ok(lightColor && darkColor && html.includes(`:root:not([data-theme="light"]) .${name}{color:${darkColor}}`), `${name} lacks a rule for a theme`);
    for (const bg of light) assert.ok(ratio(lightColor, bg) >= 4.5, `${name} ${lightColor} on ${bg}: ${ratio(lightColor, bg).toFixed(2)}`);
    for (const bg of dark) assert.ok(ratio(darkColor, bg) >= 4.5, `${name} ${darkColor} on ${bg}: ${ratio(darkColor, bg).toFixed(2)}`);
  }
});

// A rule for a class nothing writes is dead text that drifts from the page; a class the code builds from a prefix and
// a value (s-${verdict}, t-${kind}) counts by its prefix.
test("every class the stylesheet styles is one the page, its document, its highlighter or its runtime writes", () => {
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, ""), source = ["page/runtime.js", "page/document.mjs", "page.mjs", "highlight.mjs"].map((name) => fs.readFileSync(new URL(name, SCRIPTS), "utf8")).join("\n");
  const built = [...source.matchAll(/([a-z][\w-]*-)\$\{/g)].map((m) => m[1]);
  const styled = [...new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]))];
  assert.deepEqual(styled.filter((name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(source) && !built.some((prefix) => name.startsWith(prefix))), []);
});

test("the island carries what the runtime reads from the model: the kept blocks the check warns about, purposes and digests", () => {
  const record = structuredClone(THEMED);
  record.blocks[0].serves = [3];
  const { html, model } = draw(record, diffText), island = islandOf(html);
  assert.deepEqual(island.unasked, { unlinked: [], assumed: [1] });
  assert.deepEqual(island.unasked, model.unasked);
  assert.deepEqual(island.purposeCounts, model.purpose.counts);
  assert.equal(island.digest.diff, THEMED.diff.sha256);
  assert.equal(island.digest.key, model.key);
});

test("without JavaScript the page is the whole report: the summary, every decision card as text, each file's diff with every block's verdict, and the details", () => {
  const { html, model } = draw(THEMED, diffText), island = islandOf(html);
  const part = (id) => html.match(new RegExp(`<noscript id="${id}">([\\s\\S]*?)</noscript>`))?.[1] ?? "";
  const report = part("static-report"), details = part("static-details");
  for (const text of ["The change does its task.", "One test is missing.", "Accept it.", "Add the test.", "Upper case wherever a price is shown.", "How the list draws it."])
    assert.ok(report.includes(text), `the summary lacks «${text}»`);
  // Every item is a card under the id its deep link names, and a decision's card carries its variants with their consequences.
  for (const key of ["q1", "q2", "q3", "q4", "q5", "f1", "f2", "i1"]) assert.equal(report.split(`id="decisions/${key}"`).length, 2, `card ${key}`);
  const q3 = report.split('id="decisions/q3"')[1].split("</article>")[0];
  for (const v of THEMED.questions[2].variants) assert.ok(q3.includes(v.text) && v.consequences.every((x) => q3.includes(x.text)), `Q3 lacks the variant ${v.id} or its consequences`);
  assert.ok(q3.includes(THEMED.questions[2].recommendation.text) && q3.includes(THEMED.questions[2].context[0].text));
  assert.ok(report.split('id="decisions/q4"')[1].includes("Move it to a display unit"), "the child does not say under which variant of its parent it applies");
  // Every block's verdict stands before its first line, in its file's diff.
  for (const b of model.blocks) {
    const fi = model.blockFile[b.id], line = part(`diff-${fi}`).match(new RegExp(`<tr class="bn v-${b.verdict}" id="diff/b${b.id}">.*`))?.[0];
    assert.ok(line?.includes(`<b>${CATALOGS.en[`verdict.${b.verdict}`].toLowerCase()}</b>`), `B${b.id} has no verdict line`);
  }
  for (const text of ["The archive reader converts the code.", "readArchive", "The reader should not convert.", "Open the list.", "The list", "The suite ran on the working copy.", THEMED.diff.sha256])
    assert.ok(details.includes(text), `the details lack «${text}»`);
  // A picture given as a file is in the page once, in the document.
  const pixel = /data:image\/png;base64,[A-Za-z0-9+/=]+/.exec(details)[0];
  assert.equal(html.split(pixel).length, 3, "the two one-pixel pictures are not each in the page once");
  assert.ok(island.screens[0].pictures.every((p) => !("data" in p)));
});

// A guard against a second copy, not a size target. Every page carries one runtime (174 KB), the decision runtime
// (13 KB), one stylesheet (53 KB), one catalog with the record's data (39 KB for the themed record) and the document
// without JavaScript (9 KB): 287 KB besides the code for the themed record when this guard was set. Each is checked to
// be there once, and 320 KB is what a second copy of the styles, the runtime or the data crosses. The code is there
// once too, in its file's <noscript>: a row's markup besides its code — its numbers and classes, with its block's
// verdict line and its file's frame shared out — came to 118 bytes on the mixed diff below and 117 on the 274-block
// record's real one (7,213 rows, a 2.9 MB page) when this guard was set; 130 is what a second copy of a row's code or
// a heavier row crosses.
// The document only words what the model found; a renderer that derives a state or a count itself drifts from the
// page and the printout. The themed record's requirements take all four states, and a unit gets blocks to keep and to fix.
test("without JavaScript each requirement's state and each unit's lines by verdict are the model's, in words", () => {
  const record = structuredClone(THEMED);
  record.blocks[1].unit = "readArchive";
  const { html, model } = draw(record, diffText), words = CATALOGS.en;
  const part = (id) => html.match(new RegExp(`<noscript id="${id}">([\\s\\S]*?)</noscript>`))?.[1] ?? "";
  assert.deepEqual(model.requirements.map((r) => r.state).sort(), ["fail", "met", "permission", "unchecked"]);
  const states = [...part("static-report").matchAll(/<tr><td>R(\d+)<\/td>[\s\S]*?<span class="sstate">([^<]*)<\/span>/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(states, model.requirements.map((r) => [String(r.id), words[`p.req.${r.state}`]]));
  const lines = [...part("static-details").matchAll(/<td><code>([^<]*)<\/code><\/td>[\s\S]*?<td class="sshares">([^<]*)<\/td>/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(lines, model.units.map((u) => [u.name, Object.entries(u.lines).filter(([, n]) => n).map(([v, n]) => `${words[`verdict.${v}`].toLowerCase()} ${n}`).join(", ")]));
  assert.ok(lines.some(([, shares]) => shares.includes(", ")), "no unit has lines under two verdicts");
});

test("the page carries its runtime, its styles, its catalog and each row's code once, on the themed record and on a mixed diff", () => {
  const codeOf = (html) => [...html.matchAll(/<noscript id="diff-\d+">[\s\S]*?<\/noscript>/g)].map((m) => m[0]);
  const once = (html, text, what) => assert.equal(html.split(text).length, 2, `${what} is in the page other than once`);
  const { html } = draw(THEMED, diffText), island = islandOf(html);
  once(html, fs.readFileSync(RUNTIME, "utf8").trim(), "the runtime");
  once(html, CSS, "the stylesheet");
  once(html, JSON.stringify(island.labels), "the catalog");
  const besides = html.length - codeOf(html).join("").length;
  // The bound grew with routes, selection comments, carried answers and the shared screen box (PR 109), with flows
  // and checks the owner records (PR 119), and with lanes, the routes side by side and citations (397 KB before them,
  // 415 KB after), with the phase graph (about 450 KiB), and with a skill read by meaning, its scripts by their exits, the
  // fates counted and live links (464 KB before them, 480 KB after): it catches a part carried twice.
  assert.ok(besides <= 480 * 1024, `the themed page carries ${besides} bytes besides its code`);
  // 30 files, each changed in five hunks of three context lines, four removed and six added, and three more context.
  const FILES = 30, HUNKS = 5, lines = [], blocks = [];
  const source = (f, i, side) => `  const ${side}${f}_${i} = compute(${i}, "text ${f}", { mode: ${i % 3} });`;
  for (let f = 0; f < FILES; f++) {
    const path = `src/mod${f}/file${f}.js`;
    lines.push(`diff --git a/${path} b/${path}`, "index 1111111..2222222 100644", `--- a/${path}`, `+++ b/${path}`);
    for (let h = 0, at = 20, shift = 0; h < HUNKS; h++, at += 40, shift += 2) {
      lines.push(`@@ -${at - 3},10 +${at - 3 + shift},12 @@`, ...[at - 3, at - 2, at - 1].map((i) => " " + source(f, i, "old")),
        ...[0, 1, 2, 3].map((i) => "-" + source(f, at + i, "old")), ...[0, 1, 2, 3, 4, 5].map((i) => "+" + source(f, at + i, "new")),
        ...[4, 5, 6].map((i) => " " + source(f, at + i, "old")));
      const k = f * HUNKS + h, verdict = k % 7 === 3 ? "fix" : k % 11 === 5 ? "question" : "keep";
      blocks.push({ path, added: `${at + shift}-${at + shift + 5}`, removed: `${at}-${at + 3}`, does: `Hunk ${h}.`, serves: [1], verdict,
        ...(verdict === "fix" ? { findings: [1] } : verdict === "question" ? { questions: [1] } : {}) });
    }
  }
  const diff = lines.join("\n") + "\n";
  const mixed = { title: "Mixed", range: "generated", language: "en", diff: { file: "mixed.diff", sha256: createHash("sha256").update(diff).digest("hex") },
    change: { goal: "Modules.", parts: ["Thirty."], sources: ["generated"] }, verdict: "Generated.", now: "Now.", target: "Target.", recommendation: "Read it.",
    requirements: [{ id: 1, text: "Every module computes.", source: "task", met: "read", sources: [{ at: "generated", quote: "every module computes" }] }], blocks, challenges: [], coverage: "Generated.",
    findings: [{ id: 1, title: "A finding", direction: "behavior", evidence: "read", at: "src/mod1/file1.js:20", what: "What.", shown_by: "The line.", fix: "Fix." }],
    questions: [{ at: "src/mod0/file0.js:1", text: "Keep it?", kind: "fact" }] };
  const page = draw(mixed, diff).html;
  // a context, a removed and an added line's name, each in the page once
  for (const name of ["old7_17", "old7_20", "new7_100"]) assert.equal(page.match(new RegExp(`\\b${name}\\b`, "g"))?.length, 1, `${name} is in the page other than once`);
  let rows = 0, code = 0, markup = 0;
  for (const file of codeOf(page)) {
    markup += file.length;
    for (const m of file.matchAll(/<td class="cd">(.*)<\/td><\/tr>$/gm)) { rows++; code += m[1].length; }
  }
  assert.equal(rows, FILES * HUNKS * 16);
  assert.ok((markup - code) / rows <= 130, `${((markup - code) / rows).toFixed(1)} bytes of markup per row besides its code`);
});

test("an item sits on the blocks that name it, else on the block owning a changed line its place names, on either side; an unchanged line holds none", () => {
  const r = structuredClone(THEMED);
  // F1 is named by B2 though its place is a line of B1; F2's range starts on an unchanged line; the idea is at a removed line
  r.findings[0].at = "src/invoices/archive.js:2";
  r.findings[1].at = "src/invoices/archive.js:1-2";
  r.ideas[0].at = "src/invoices/archive.js:3 (base)";
  const island = islandOf(draw(r, diffText).html), on = (list, id) => list.find((x) => x.id === id).blocks;
  assert.deepEqual(on(island.findings, "1"), [2], "a block that names a finding wins over its place");
  assert.deepEqual(on(island.findings, "2"), [1], "a range is placed by its first changed line");
  assert.deepEqual(on(island.ideas, "1"), [1], "a base place is placed by the removed line");
  assert.deepEqual([island.blocks[0].findings, island.blocks[0].ideas], [["2"], ["1"]], "the block lists what sits on it");
  r.ideas[0].at = "src/invoices/archive.js:1";
  assert.deepEqual(on(islandOf(draw(r, diffText).html).ideas, "1"), [], "an unchanged line holds no item");
});

// Who acts at a route's steps, on the themed diff: a route of the session, the user's word, a script that returns and
// a fresh reader; a second route of the session through the same two blocks, its last step at unchanged code; and the
// themed route, which names no one.
const ACTED = (() => {
  const r = structuredClone(THEMED);
  r.routes = [
    { title: "A plan, its word and its check", requirements: [1], steps: [
      { block: 1, actor: "session", role: "Plans." }, { block: 1, actor: "user", role: "Gives the word." },
      { block: 3, actor: "session", role: "Runs the check.", findings: [1], questions: [2], confirmedBy: [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }] },
      { block: 2, role: "Exits 1 or 0." }, { block: 2, actor: "fresh reader", role: "Reads cold." }],
      links: [{ from: 1, to: 2, via: "the plan" }, { from: 2, to: 3, via: "the word" }, { from: 3, to: 4, via: "the call" }, { from: 4, to: 3, via: "exit 1" }, { from: 3, to: 5, via: "the paths" }] },
    { title: "A report", requirements: [1], steps: [
      { block: 3, actor: "session", role: "Runs." }, { block: 1, actor: "session", role: "Reports.", via: "the result" },
      { block: 1, actor: "user", role: "Reads the report.", via: "the report" }, { at: "src/main.js:4", quote: "print(row.code)", role: "Prints.", via: "the code" }] },
    THEMED.routes[0]];
  return r;
})();

test("the page carries who acts and the routes side by side: each route's lanes, each step's actor and lane, its edges and the matrix; a record that names no one carries none of it, and its page without JavaScript says nothing of it", () => {
  const { html } = draw(ACTED, diffText), island = islandOf(html), part = (h, id) => h.match(new RegExp(`<noscript id="${id}">([\\s\\S]*?)</noscript>`))?.[1] ?? "";
  // a step's lane is its actor when that is user, session or script, agent for any other name, and with no actor the
  // session's in a page and a script's in code — here every file is code, the unchanged place too
  assert.deepEqual(island.routes.map((r) => r.lanes), [true, true, false]);
  assert.deepEqual(island.routes[0].steps.map((s) => [s.actor, s.lane]), [["session", "session"], ["user", "user"], ["session", "session"], [null, "script"], ["fresh reader", "agent"]]);
  assert.deepEqual(island.routes[1].steps.map((s) => [s.actor, s.lane]), [["session", "session"], ["session", "session"], ["user", "user"], [null, "script"]]);
  assert.deepEqual(island.routes[2].steps.map((s) => [s.actor, s.lane]), [[null, null], [null, null]]);
  assert.deepEqual(island.laneOrder, ["user", "session", "agent", "script"]);
  // the edges the flow and the lanes draw: one per link, a link back to a step on the way to it marked; or the steps in order
  assert.deepEqual(island.routes[0].edges, [{ from: 0, to: 1, js: [0] }, { from: 1, to: 2, js: [1] }, { from: 2, to: 3, js: [2] }, { from: 3, to: 2, js: [3], back: true }, { from: 2, to: 4, js: [4] }]);
  assert.deepEqual(island.routes[2].edges, [{ from: 0, to: 1, js: [] }]);
  // the two routes side by side at the two blocks both take as the session's: a cell is the route's first step there,
  // who else an edge joins to it, a return into it, what was found or asked there and whether a run confirms it
  const cell = (step, more = {}) => ({ step, users: [], agents: [], scripts: [], back: false, items: 0, confirmed: false, ...more });
  assert.deepEqual(island.matrix, { columns: [1, 3], rows: [
    { route: 0, cells: [cell(0, { users: [1] }), cell(2, { users: [1], agents: [{ k: 4, name: "fresh reader" }], scripts: [3], back: true, items: 2, confirmed: true })] },
    { route: 1, cells: [cell(1, { users: [2] }), cell(0)] }] });
  assert.ok(part(html, "static-report").includes("Gives the word. <span class=\"muted\">Who acts: User</span>") && part(html, "static-report").includes("Reads cold. <span class=\"muted\">Who acts: fresh reader</span>"));
  // the themed record names no one: no lanes, no actor, no matrix, and its document has no word of it
  const plain = draw(THEMED, diffText).html, themed = islandOf(plain);
  assert.ok(themed.routes.every((r) => r.lanes === false && r.steps.every((s) => s.actor === null && s.lane === null)));
  assert.equal(themed.matrix, null);
  assert.ok(!part(plain, "static-report").includes(CATALOGS.en["p.flow.actor"]));
});

// What `ground` saved beside the record: three places outside the diff cite its lines, one past the end of its file;
// the record follows the first by an idea in its section and the third by a coverage statement naming its file.
test("the page carries the places outside the diff that cite its lines, each with the block that owns the cited line and its place in the diff, and whether the record follows it; the page without JavaScript lists them", () => {
  const dir = fs.mkdtempSync(`${run}/cited-`);
  for (const name of ["before.png", "after.png"]) fs.copyFileSync(`${run}/${name}`, `${dir}/${name}`);
  fs.writeFileSync(`${dir}/ground.json`, JSON.stringify({ diff_sha256: THEMED.diff.sha256, repo: "/nowhere", candidates: [], citations_more: 2, citations: [
    { at: "docs/ledger.md:12", cites: "src/invoices/archive.js:4", quote: "E1 cites src/invoices/archive.js:4", in: [10, 14] },
    { at: "docs/ledger.md:30", cites: "test/outputs.test.js:20", quote: "E2 cites test/outputs.test.js:20", in: [28, 32], beyond: true },
    { at: "notes/old.md:3", cites: "test/archive.test.js:2-3", quote: "the test at test/archive.test.js:2-3" }] }));
  const record = structuredClone(THEMED);
  record.ideas.push({ title: "Follow the ledger", at: "docs/ledger.md:11", text: "E1." });
  record.coverageStructured.push({ kind: "read", text: "`notes/old.md` holds old notes; their citations were not followed.", sources: [{ at: "notes/old.md:1", quote: "old" }] });
  // report.mjs hands the model what check read from ground.json
  const files = parseDiff(diffText), { errors, owner, ground } = check(record, files, dir);
  assert.deepEqual(errors, []);
  const html = page(record, files, { ...modelOf(record, files, owner, dir), ground }), g = islandOf(html).ground.citations, at = (p) => files.findIndex((f) => f.path === p);
  assert.deepEqual([g.found, g.files, g.beyond, g.more], [3, 2, 1, 2]);
  assert.deepEqual(g.list.map(({ at: a, block, place, followed, beyond }) => ({ at: a, block, place, followed, beyond })), [
    { at: "docs/ledger.md:12", block: 1, place: { text: "src/invoices/archive.js:4", file: at("src/invoices/archive.js"), line: 4, end: 4, base: false }, followed: true, beyond: false },
    { at: "docs/ledger.md:30", block: null, place: { text: "test/outputs.test.js:20", file: at("test/outputs.test.js"), line: 20, end: 20, base: false }, followed: false, beyond: true },
    { at: "notes/old.md:3", block: 2, place: { text: "test/archive.test.js:2-3", file: at("test/archive.test.js"), line: 2, end: 3, base: false }, followed: true, beyond: false }]);
  const details = html.match(/<noscript id="static-details">([\s\S]*?)<\/noscript>/)[1];
  assert.ok(details.includes("Cited from outside the diff: 3 places · 2 files · 1 past the end of a file · 1 not followed by the record"), "the document does not count the citations");
  assert.ok(details.includes("<code>docs/ledger.md:30</code> → <code>test/outputs.test.js:20</code> (past the end of its file) · not followed: E2 cites"), "the document does not list a citation past a file's end");
  // with no ground.json there is nothing to list
  assert.equal(islandOf(draw(THEMED, diffText).html).ground, null);
});

test("a continuation compares only unique route titles, with each record's own source and revision", () => {
  const before = structuredClone(ACTED), current = structuredClone(ACTED);
  before.passport.head = "old-head"; current.passport.head = "new-head";
  const oldDiff = diffText.replace(/^\+([^+].*)$/m, "+$1 // previous");
  assert.notEqual(oldDiff, diffText);
  before.diff.sha256 = createHash("sha256").update(oldDiff).digest("hex");
  before.routes[0].steps[0].role = "Old action"; current.routes[0].steps[0].role = "New action";
  before.routes[1].title = "Repeated"; before.routes.push(structuredClone(before.routes[1]));
  current.routes[1].title = "Repeated";
  const dir = `${run}/route-comparison`; fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/source.diff`, oldDiff);
  const bytes = JSON.stringify(before); fs.writeFileSync(`${dir}/before.json`, bytes);
  current.previous = { record: "before.json", sha256: createHash("sha256").update(bytes).digest("hex") };
  // Render directly: the duplicated route is intentional and exercises ambiguous identity.
  const files = parseDiff(diffText), base = check(ACTED, files, run), model = modelOf(current, files, base.owner, dir);
  const data = islandOf(page(current, files, model, { directory: dir }));
  assert.deepEqual(data.comparison.pairs.slice(0, 2), [{ current: 0, previous: 0 }, { current: 1, previous: null }]);
  assert.equal(data.comparison.pairs.filter((p) => p.previous === 1 || p.previous === 3).length, 2);
  assert.equal(data.comparison.before.revision, "old-head"); assert.equal(data.comparison.now.revision, "new-head");
  assert.equal(data.comparison.before.routes[0].steps[0].role, "Old action");
  assert.equal(data.comparison.now.routes[0].steps[0].role, "New action");
  assert.ok(data.comparison.before.routes[0].steps[0].lines.some((line) => line.includes("// previous")));
  assert.ok(data.comparison.now.routes[0].steps[0].lines.every((line) => !line.includes("// previous")));
  const invalid = structuredClone(before); invalid.routes[0].steps[0].block = 999;
  const invalidBytes = JSON.stringify(invalid); fs.writeFileSync(`${dir}/before.json`, invalidBytes);
  current.previous.sha256 = createHash("sha256").update(invalidBytes).digest("hex");
  assert.equal(islandOf(page(current, files, model, { directory: dir })).comparison, null, "an invalid old route does not break the current report");
  fs.writeFileSync(`${dir}/before.json`, bytes); current.previous.sha256 = createHash("sha256").update(bytes).digest("hex");
  fs.writeFileSync(`${dir}/source.diff`, diffText);
  assert.equal(islandOf(page(current, files, model, { directory: dir })).comparison, null, "a changed previous diff is not used");
  current.previous.sha256 = "0".repeat(64);
  assert.equal(islandOf(page(current, files, model, { directory: dir })).comparison, null);
  delete current.previous;
  assert.equal(islandOf(page(current, files, model, { directory: dir })).comparison, null);
});

test("a continuation pairs retitled routes by unique prefix and lists removed previous routes in the document", () => {
  const before = structuredClone(ACTED), current = structuredClone(ACTED);
  before.passport.head = "old-head"; current.passport.head = "new-head";
  before.routes[0].title = "Create: rewrite a whole skill";
  current.routes[0].title = "Create — new skill or rewrite";
  before.routes[1].title = "Removed route";
  current.routes.splice(1, 1);
  const dir = `${run}/route-prefix-comparison`; fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/source.diff`, diffText);
  const bytes = JSON.stringify(before); fs.writeFileSync(`${dir}/before.json`, bytes);
  current.previous = { record: "before.json", sha256: createHash("sha256").update(bytes).digest("hex") };
  const files = parseDiff(diffText), base = check(current, files, run), model = modelOf(current, files, base.owner, dir);
  const html = page(current, files, model, { directory: dir }), data = islandOf(html);
  assert.deepEqual(data.comparison.pairs[0], { current: 0, previous: 0, by: "prefix" });
  assert.ok(data.comparison.pairs.some((p) => p.previous === 1 && p.current === null));
  const report = html.match(/<noscript id="static-report">([\s\S]*?)<\/noscript>/)[1];
  assert.ok(report.includes("Removed route") && report.includes("matched by route name"));
});

test("skill reviews collapse followed research/ citations into folder summaries while keeping active, unfollowed and past-end citations", () => {
  const skillDiff = [
    "diff --git a/skills/demo/SKILL.md b/skills/demo/SKILL.md",
    "new file mode 100644",
    "--- /dev/null",
    "+++ b/skills/demo/SKILL.md",
    "@@ -0,0 +1,2 @@",
    "+# Demo",
    "+Run it.",
    ""
  ].join("\n");
  const skillRecord = {
    title: "Demo skill", range: "all-added", language: "en",
    diff: { file: "demo.diff", sha256: createHash("sha256").update(skillDiff).digest("hex") },
    change: { goal: "Demo.", parts: ["One page."], sources: ["task"] }, verdict: "Keep.", now: "One page.", target: "One page.", recommendation: "Keep.",
    requirements: [{ id: 1, text: "Demo runs.", source: "task", met: "read", sources: [{ at: "task", quote: "demo" }] }],
    blocks: [{ path: "skills/demo/SKILL.md", added: "1-2", does: "Runs demo.", serves: [1], verdict: "keep" }],
    findings: [], questions: [], challenges: [], coverage: "Read.",
    coverageStructured: [{ kind: "read", text: "Covered `plugins/demo/research/`.", sources: [{ at: "task", quote: "demo" }] }]
  };
  const dir = fs.mkdtempSync(`${run}/skill-cited-`);
  fs.writeFileSync(`${dir}/demo.diff`, skillDiff);
  fs.writeFileSync(`${dir}/ground.json`, JSON.stringify({
    diff_sha256: skillRecord.diff.sha256, repo: "/nowhere", candidates: [], citations_more: 0,
    citations: [
      { at: "plugins/demo/ISSUES.md:5", cites: "skills/demo/SKILL.md:1", quote: "active issue" },
      { at: "plugins/demo/research/2026-11-30-run/notes.md:10", cites: "skills/demo/SKILL.md:1", quote: "followed research" },
      { at: "plugins/demo/research/2026-11-30-run/old.md:12", cites: "skills/demo/SKILL.md:99", quote: "past end research", beyond: true, lines: 2 }
    ]
  }));
  const files = parseDiff(skillDiff), { errors, owner, ground } = check(skillRecord, files, dir);
  assert.deepEqual(errors, []);
  const html = page(skillRecord, files, { ...modelOf(skillRecord, files, owner, dir), ground }), island = islandOf(html);
  assert.equal(island.skill, true);
  assert.ok(html.includes("<title>Skill review: Demo skill</title>"));
  assert.deepEqual(island.ground.citations.list.map((c) => c.at), ["plugins/demo/ISSUES.md:5", "plugins/demo/research/2026-11-30-run/old.md:12"]);
  assert.deepEqual(island.ground.citations.archived, [{ dir: "plugins/demo/research/2026-11-30-run", places: 1, files: 1 }]);
});
