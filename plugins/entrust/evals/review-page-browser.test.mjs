#!/usr/bin/env node
// The review page in a browser: the page report.mjs renders, driven in Chromium through Playwright. It renders public
// records only — the report suite's themed record, in English and in Russian, and a large record it generates — and
// reads no file outside the repository and the temp directory. It covers the four tabs and deep links, answering in
// Decisions and in the code's margin, the keys and what they must never do, persistence across a reload, the
// export, reading without JavaScript, both print profiles, the Russian page and the large record's speed and bounded
// DOM. Run it after an edit to page.mjs, page/ or decisions.mjs.
//
// It runs locally only, never in CI. It needs Playwright and its Chromium: PLAYWRIGHT_CORE names Playwright's
// index.mjs, else playwright-core or playwright is imported, from here or the global npm root. Without them it
// says NOT RUN and exits 0.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, registry, runCases, summarize } from "./lib/harness.mjs";
import { prepare } from "./review/prepare.mjs";
import { reportFixtures, hostileFixture, hostileThemed, meaningsFixture, skillComparisonFixture } from "./review/report-fixtures.mjs";

const { cases: TESTS, test } = registry();
const SCRIPT = path.join(ROOT, "skills", "review", "scripts", "report.mjs");

async function playwright() {
  const global = spawnSync("npm", ["root", "-g"], { encoding: "utf8" }).stdout?.trim();
  const candidates = [process.env.PLAYWRIGHT_CORE, "playwright-core", "playwright",
    ...(global ? ["playwright-core", "playwright"].map((name) => pathToFileURL(path.join(global, name, "index.mjs")).href) : [])].filter(Boolean);
  for (const name of candidates) {
    try { const { chromium } = await import(name.startsWith("/") ? pathToFileURL(name).href : name); const browser = await chromium.launch(); return browser; } catch { /* the next */ }
  }
  return null;
}
if (process.env.CI && process.env.CI !== "false") {
  console.log("NOT RUN: the page's browser suite runs locally only, not in CI");
  process.exit(0);
}
const browser = await playwright();
if (!browser) {
  console.log("NOT RUN: the page's browser suite runs locally only and needs Playwright with Chromium. Install Playwright, or set PLAYWRIGHT_CORE to its index.mjs, and run it after a change to the page");
  process.exit(0);
}

// ---- the records: the themed one in two languages, and a large one generated here
const { run } = prepare("currency-contract", "clean"), repo = path.join(run, "repo");
const diff = spawnSync("git", ["-c", "core.quotepath=off", "diff", "--no-color", "--no-ext-diff", "--no-renames", "-U3", "HEAD~1..HEAD", "--"], { cwd: repo }).stdout;
const { THEMED } = reportFixtures(createHash("sha256").update(diff).digest("hex"));
const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");
// A flat grey picture of a given size, to measure how the viewer sizes it.
function png(w, h) {
  const chunk = (type, data) => { const td = Buffer.concat([Buffer.from(type), data]), len = Buffer.alloc(4), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(zlib.crc32(td)); return Buffer.concat([len, td, crc]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 2;
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, 200)]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(Buffer.concat(Array.from({ length: h }, () => row)))), chunk("IEND", Buffer.alloc(0))]);
}
function render(name, record, diffBytes = diff, pictures = true, beside = {}) {
  const dir = path.join(run, name);
  fs.mkdirSync(dir, { recursive: true });
  for (const [file, text] of Object.entries(beside)) fs.writeFileSync(path.join(dir, file), text);
  fs.writeFileSync(path.join(dir, "source.diff"), diffBytes);
  if (pictures) for (const p of ["before.png", "after.png"]) fs.writeFileSync(path.join(dir, p), pictures === true ? PIXEL : pictures[p] ?? PIXEL);
  fs.writeFileSync(path.join(dir, "review.json"), JSON.stringify(record));
  const r = spawnSync(process.execPath, [SCRIPT, "render", path.join(dir, "review.json")], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`render ${name}: ${r.stderr}`);
  return pathToFileURL(path.join(dir, "review.html")).href;
}
// The themed record, with a kept block that serves only an assumed requirement, a screen with its revision and a unit
// with blocks to keep and to fix.
const record = structuredClone(THEMED);
record.blocks[0].serves = [3];
// The first requirement also comes from the mockup the task names.
record.requirements[0].sources = [...record.requirements[0].sources, { ref: "/screens/0" }];
record.blocks[1].unit = "readArchive";
record.screens[0] = { ...record.screens[0], revision: "head", sources: [{ ref: "/requirements/0" }] };
// A finding text long enough that a clamped card would cut it.
const LONG = "The archive reader converts the currency code while it reads each row, so the display sees only what the reader chose to keep. ".repeat(4).trim();
record.findings[1].what = LONG;
const LONG_END = LONG.slice(-40);
const THEMED_URL = render("themed", record);
const RU = { ...structuredClone(record), language: "ru" }, RU_URL = render("ru", RU);
const MANY_IDEAS = (() => {
  const r = structuredClone(record);
  r.ideas = Array.from({ length: 10 }, (_, i) => ({
    title: `Idea ${i + 1}`, at: "src/invoices/archive.js:2", text: `Proposal ${i + 1}.`,
    sources: [{ ref: "/requirements/0" }],
  }));
  return r;
})();
const MANY_IDEAS_URL = render("many-ideas", MANY_IDEAS);
const TALL_IDEA = (() => {
  const r = structuredClone(MANY_IDEAS);
  r.ideas[9].text = "A long proposal with evidence. ".repeat(240);
  return r;
})();
const TALL_IDEA_URL = render("tall-idea", TALL_IDEA);
const CONDITIONAL_PLACE = (() => {
  const r = structuredClone(record);
  r.questions[3].at = "test/archive.test.js:4";
  return r;
})();
const CONDITIONAL_PLACE_URL = render("conditional-place", CONDITIONAL_PLACE);
const LONG_QUOTE = (() => {
  const r = structuredClone(record);
  r.routes = [{ title: "A long unchanged line", steps: [{ block: 1, role: "Starts." },
    { at: "src/main.js:4", quote: "aVeryLongIdentifier".repeat(35), role: "Continues.", via: "the call" }] }];
  return r;
})();
const LONG_QUOTE_URL = render("long-quote", LONG_QUOTE);
// A continuation of the themed review: the same diff, its first block carried, two replies to earlier comments.
const PREV_KEY = createHash("sha256").update(JSON.stringify(record)).digest("hex").slice(0, 10);
const NEXT = { ...structuredClone(record), title: "Where the conversion lives, again",
  previous: { record: "../themed/review.json", sha256: createHash("sha256").update(JSON.stringify(record)).digest("hex") },
  // the first block carried: its unit has blocks not kept, so it is carried without one, by its file, which nothing else in changes
  blocks: record.blocks.map((b, i) => i === 0 ? (({ unit, ...rest }) => ({ ...rest, carried: true }))(b) : b),
  replies: [{ comment: "Why convert here?", place: "src/invoices/archive.js:4", text: "The archive keeps lower case.", sources: [{ at: "TASK-9", quote: "upper case" }] },
    { comment: "And the old reader?", place: "src/old.js:9", text: "It is gone.", sources: [{ at: "TASK-9", quote: "upper case" }] }] };
const NEXT_URL = render("next", NEXT), NEXT_KEY = createHash("sha256").update(JSON.stringify(NEXT)).digest("hex").slice(0, 10);
// Every value the record names things by made hostile, and a hostile file path on a diff of its own.
const HOSTILE_URL = render("hostile", hostileThemed(record));
// The themed record with its idea at a line of the base side, which the head numbers otherwise.
const BASE_URL = render("base-place", { ...structuredClone(record), ideas: [{ ...record.ideas[0], at: "src/invoices/archive.js:2 (base)" }] });
// The themed record whose kept block says why its lines are one decision.
const WHOLE = "one conversion, written once for every row";
const WHOLE_URL = render("whole", { ...structuredClone(record), blocks: record.blocks.map((b, i) => i === 0 ? { ...b, whole: WHOLE } : i === 1 ? { ...b, whole: "one test" } : b) });
const HOSTILE_PATH_URL = (() => { const { diff: bytes, record: r } = hostileFixture(); return render("hostile-path", r, bytes, false); })();
// A large record: 40 files of 180 added lines, seven blocks each, a few of them to fix or to ask about.
const FILES = 40, LINES = 180, UNIT = "theGeneratedModulesThatExportTheirValuesOneByOne";
const bigDiff = Array.from({ length: FILES }, (_, f) => [`diff --git a/src/m${f}/part${f}.js b/src/m${f}/part${f}.js`, "new file mode 100644", "--- /dev/null",
  `+++ b/src/m${f}/part${f}.js`, `@@ -0,0 +1,${LINES} @@`,
  ...Array.from({ length: LINES }, (_, i) => `+export const value${f}_${i} = ${f * 1000 + i};${(f % 8 === 0 && i % 60 === 7) ? " // needleToken" : ""}`)].join("\n")).join("\n") + "\n";
const bigBlocks = Array.from({ length: FILES * 6 }, (_, k) => {
  const f = Math.floor(k / 6), part = k % 6, from = part * 30 + 1;
  const verdict = k % 23 === 5 ? "fix" : k % 37 === 9 ? "question" : "keep";
  return { path: `src/m${f}/part${f}.js`, added: `${from}-${from + 29}`, does: `Part ${part} of module ${f}.`, serves: [1], verdict, ...(f < 10 ? { unit: UNIT } : {}),
    ...(verdict === "fix" ? { findings: [1 + (k % 2)] } : verdict === "question" ? { questions: [1] } : {}) };
});
const big = { title: "A large generated change", range: "generated", language: "en",
  diff: { file: "source.diff", sha256: createHash("sha256").update(bigDiff).digest("hex") },
  change: { goal: "Many modules.", parts: ["Forty modules."], sources: ["generated"] },
  verdict: "Generated.", now: "Generated.", target: "Generated.", recommendation: "Read it.",
  requirements: [{ id: 1, text: "Every module exports its values.", source: "task", met: "read", sources: [{ at: "generated", quote: "every module exports its values" }] }],
  findings: [1, 2].map((id) => ({ id, title: `Finding ${id}`, direction: "behavior", evidence: "read", at: `src/m${id}/part${id}.js:10`, what: "What.", shown_by: "The line.", fix: "Fix." })),
  questions: [{ at: "src/m0/part0.js:1", text: "Keep the generated modules?", kind: "decision",
    variants: [{ id: "keep", text: "Keep them", consequences: [{ text: "They stay.", sources: [{ ref: "/requirements/0" }] }] },
      { id: "drop", text: "Drop them", consequences: [{ text: "They go.", sources: [{ ref: "/requirements/0" }] }] }],
    recommendation: { text: "Keep them.", variant: "keep", sources: [{ ref: "/requirements/0" }] } }],
  units: [{ name: UNIT, jobs: ["exports the values of the first ten modules"], uses: [], verdict: "keep", reason: "Generated." }],
  blocks: bigBlocks, challenges: [], coverage: "Generated." };
const BIG_URL = render("big", big, bigDiff, false);
// Four files whose diff order is not the tree's: a top file before a directory's, m10 before m2.
const ORDER_PATHS = ["a.js", "b/c/x.js", "b/m10.js", "b/m2.js"];
const ORDER_URL = (() => {
  const bytes = ORDER_PATHS.map((p) => `diff --git a/${p} b/${p}\nnew file mode 100644\n--- /dev/null\n+++ b/${p}\n@@ -0,0 +1 @@\n+export const x = 1;\n`).join("");
  const r = { ...structuredClone(big), title: "Four files", diff: { file: "source.diff", sha256: createHash("sha256").update(bytes).digest("hex") }, units: [],
    findings: ORDER_PATHS.map((p, i) => ({ ...big.findings[0], id: i + 1, title: `Finding in ${p}`, at: `${p}:1` })), questions: [{ ...big.questions[0], at: "a.js:1" }],
    blocks: ORDER_PATHS.map((p, i) => ({ path: p, added: "1", does: "Exports x.", serves: [1], verdict: "fix", findings: [i + 1] })) };
  return render("order", r, bytes, false);
})();
const WALK_ORDER_URL = (() => {
  const bytes = ORDER_PATHS.map((p) => `diff --git a/${p} b/${p}\nnew file mode 100644\n--- /dev/null\n+++ b/${p}\n@@ -0,0 +1 @@\n+export const x = 1;\n`).join("");
  const r = { ...structuredClone(big), title: "Shared finding", diff: { file: "source.diff", sha256: createHash("sha256").update(bytes).digest("hex") }, units: [], questions: [],
    findings: [{ ...big.findings[0], id: 1, at: "b/c/x.js:1" }, { ...big.findings[1], id: 2, at: "b/m2.js:1" }],
    blocks: ORDER_PATHS.map((p, i) => ({ path: p, added: "1", does: "Exports x.", serves: [1],
      ...(i === 0 ? { verdict: "keep" } : { verdict: "fix", findings: [i === 3 ? 2 : 1] }) })) };
  return render("walk-order", r, bytes, false);
})();
const WALK_TIE_URL = (() => {
  const bytes = ORDER_PATHS.map((p) => `diff --git a/${p} b/${p}\nnew file mode 100644\n--- /dev/null\n+++ b/${p}\n@@ -0,0 +1 @@\n+export const x = 1;\n`).join("");
  const r = { ...structuredClone(big), title: "Two findings on a block", diff: { file: "source.diff", sha256: createHash("sha256").update(bytes).digest("hex") }, units: [], questions: [],
    findings: [{ ...big.findings[0], id: 1, at: "b/m2.js:1" }, { ...big.findings[1], id: 2, at: "b/c/x.js:1" }],
    blocks: ORDER_PATHS.map((p, i) => ({ path: p, added: "1", does: "Exports x.", serves: [1],
      ...(i === 0 ? { verdict: "keep" } : { verdict: "fix", findings: i === 1 ? [2] : i === 3 ? [1, 2] : [1] }) })) };
  return render("walk-tie", r, bytes, false);
})();
// A file whose path runs far past the width of a desktop window, with no space or hyphen to break at, named as the
// file, as a place and as code in a finding's title, text and fix.
const LONG_PATH = `src/${"aDirectoryWhoseNameRunsOnAndOn/".repeat(6)}AndAFileWhoseNameIsLongAsWell.js`;
const LONG_URL = (() => {
  const bytes = `diff --git a/${LONG_PATH} b/${LONG_PATH}\nnew file mode 100644\n--- /dev/null\n+++ b/${LONG_PATH}\n@@ -0,0 +1 @@\n+export const x = 1;\n`;
  const r = { ...structuredClone(big), title: "A long path", diff: { file: "source.diff", sha256: createHash("sha256").update(bytes).digest("hex") }, units: [],
    findings: [{ ...big.findings[0], at: `${LONG_PATH}:1`, title: `Reads \`${LONG_PATH}\``, what: `Reads \`${LONG_PATH}\` whole.`, fix: `Read \`${LONG_PATH}\` once.` }], questions: [{ ...big.questions[0], at: `${LONG_PATH}:1` }],
    blocks: [{ path: LONG_PATH, added: "1", does: "Exports x.", serves: [1], verdict: "fix", findings: [1] }] };
  return render("long-path", r, bytes, false);
})();

// ---- helpers
const VIEW = { width: 1440, height: 900 };
async function open(url, { viewport = VIEW, js = true, init } = {}) {
  const context = await browser.newContext({ viewport, javaScriptEnabled: js, acceptDownloads: true });
  const page = await context.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (init) await page.addInitScript(init);
  await page.goto(url);
  if (js) await page.waitForSelector(".tabbar");
  return { page, errors, close: () => context.close() };
}
const settle = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const text = async (page, selector) => (await page.locator(selector).first().innerText()).replace(/\s+/g, " ").trim();
const statusOf = (page, key) => text(page, `#card-${key} [data-status="${key}"]`);
const exported = async (page) => { await page.click('[data-act="export"]'); const t = await page.locator("#export-text").inputValue(); await page.keyboard.press("Escape"); return t; };
async function payload(page) {
  await page.click('[data-act="export"]');
  const download = page.waitForEvent("download");
  await page.click('[data-act="export-json"]');
  const data = JSON.parse(fs.readFileSync(await (await download).path(), "utf8"));
  await page.keyboard.press("Escape");
  return data;
}
// A case: open, act, check; the page must raise no error, and its context is closed whatever happens.
const cased = (url, options, fn) => async () => {
  const o = await open(url, options);
  try { const verdict = await fn(o.page); return o.errors.length ? `page errors: ${o.errors.join("; ")}` : verdict; }
  finally { await o.close(); }
};

// ---- the tabs, deep links and the panels
test("a key never answers an off-screen item within a visible block",
  "Show in Diff landed on the block instead of the chosen idea, and f answered the hidden idea",
  cased(MANY_IDEAS_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(400);
    const item = page.locator('#note-1 [data-item="i10"]');
    const shown = () => item.evaluate((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
    if (!await shown()) return "Show in Diff left the selected idea outside the viewport";
    await page.evaluate(() => window.scrollTo(0, 0)); await settle(page);
    if (await shown()) return "test did not move the idea out of view";
    await page.keyboard.press("f"); await settle(page);
    await page.waitForFunction(() => { const r = document.querySelector('#note-1 [data-item="i10"]')?.getBoundingClientRect(); return r && r.top >= 0 && r.bottom <= innerHeight; });
    const before = await text(page, '#note-1 [data-item="i10"] [data-status="i10"]');
    if (before !== "Open" || !await shown()) return `first key did not reveal the unanswered idea: ${before}`;
    await page.keyboard.press("f"); await settle(page);
    const after = (await payload(page)).items.find((x) => x.item === "i10");
    return after?.status === "decided" && after.option === "take" || JSON.stringify(after);
  }));

test("x clears an answer shown in the selected block's collapsed summary",
  "the visible completed summary has no individual item node, so the visibility guard stopped x",
  cased(WALK_ORDER_URL + "#decisions/f1", {}, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    await page.keyboard.press("f"); await settle(page);
    if (!(await page.locator("#note-2.done-line").isVisible())) return "the answered block did not collapse";
    await page.keyboard.press("x"); await settle(page);
    const item = (await payload(page)).items.find((x) => x.item === "f1");
    return item?.status === "open" || JSON.stringify(item);
  }));

test("x first opens a collapsed block with several answers, then clears only the selected one",
  "a collapsed summary can hide which of several answers the key would clear",
  cased(WALK_TIE_URL + "#diff", {}, async (page) => {
    await page.keyboard.press("j"); await page.waitForTimeout(200);
    await page.keyboard.press("j"); await page.waitForTimeout(200);
    await page.keyboard.press("f"); await settle(page);
    await page.keyboard.press("j"); await page.waitForTimeout(200);
    await page.keyboard.press("f"); await settle(page);
    if (!(await page.locator("#note-4.done-line").isVisible())) return "both findings did not collapse";
    await page.keyboard.press("x"); await page.waitForTimeout(300);
    const afterFirst = await text(page, '#note-4 [data-item="f2"] [data-status="f2"]');
    if (afterFirst !== "Decided") return `first x changed the answer: ${afterFirst}`;
    await page.keyboard.press("x"); await settle(page);
    const items = (await payload(page)).items, f1 = items.find((x) => x.item === "f1"), f2 = items.find((x) => x.item === "f2");
    return f1?.status === "decided" && f2?.status === "open" || JSON.stringify({ f1, f2 });
  }));

test("x does not clear a completed answer hidden behind the sticky file header",
  "the visibility guard counted the file header's area as visible",
  cased(BIG_URL + "#decisions/f2", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    const bid = new URL(page.url()).hash.match(/\/b(\d+)$/)?.[1], note = page.locator(`#note-${bid}`);
    await page.keyboard.press("f"); await page.waitForTimeout(250);
    await note.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - document.querySelector(".toolbar").getBoundingClientRect().bottom));
    await settle(page);
    const hidden = await note.evaluate((el) => { const r = el.getBoundingClientRect(); return [1, r.height / 2, r.height - 1]
      .every((y) => document.elementFromPoint(r.x + 10, r.y + y)?.closest(".fh")); });
    if (!hidden) return "test did not cover the completed summary";
    await page.keyboard.press("x"); await page.waitForTimeout(300);
    const first = (await payload(page)).items.find((x) => x.item === "f2");
    return first?.status === "decided" && first.option === "fix" || JSON.stringify(first);
  }));

test("a click on an idea's own text selects that idea for the keyboard",
  "clicking an idea's text selected the first open item of the block instead",
  cased(MANY_IDEAS_URL + "#diff/b1", { viewport: { width: 1440, height: 1000 } }, async (page) => {
    await page.locator('#note-1 [data-item="i2"] .ni-fix').click(); await page.keyboard.press("f"); await settle(page);
    const items = (await payload(page)).items, idea = items.find((x) => x.item === "i2");
    return idea?.status === "decided" && idea.option === "take" || JSON.stringify(idea);
  }));

test("a visible middle of a long idea cannot authorize a key while its title is off-screen",
  "the item container intersected the viewport even when both its title and answer buttons were out of view",
  cased(TALL_IDEA_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollBy(0, 650)); await settle(page);
    const bounds = await page.locator('#note-1 [data-item="i10"]').evaluate((el) => ({
      title: el.querySelector(".ni-title").getBoundingClientRect().bottom,
      answer: el.querySelector('[data-act="pick"]').getBoundingClientRect().top, viewport: innerHeight,
    }));
    if (!(bounds.title < 0 && bounds.answer > bounds.viewport)) return `test did not hide both ends: ${JSON.stringify(bounds)}`;
    await page.keyboard.press("f"); await page.waitForTimeout(300);
    const item = (await payload(page)).items.find((x) => x.item === "i10");
    return item?.status === "open" || JSON.stringify(item);
  }));

test("a sticky file header does not make a covered idea heading visible to a key",
  "the heading was below the toolbar but entirely behind the sticky file header",
  cased(TALL_IDEA_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    const heading = page.locator('#note-1 [data-item="i10"] .ni-head');
    await heading.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - document.querySelector(".toolbar").getBoundingClientRect().bottom));
    await settle(page);
    const hidden = await heading.evaluate((el) => { const r = el.getBoundingClientRect(); return [1, r.height / 2, r.height - 1]
      .every((y) => document.elementFromPoint(r.x + 2, r.y + y)?.closest(".fh")); });
    if (!hidden) return "test did not cover the idea heading";
    await page.keyboard.press("f"); await page.waitForTimeout(300);
    const item = (await payload(page)).items.find((x) => x.item === "i10");
    return item?.status === "open" || JSON.stringify(item);
  }));

test("a visible focused answer button can use its shortcut even when a long idea's heading is off-screen",
  "the keyboard guard looked only at the heading, even when the owner focused the answer itself",
  cased(TALL_IDEA_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    const button = page.locator('#note-1 [data-item="i10"] [data-act="pick"][data-opt="take"]');
    await button.scrollIntoViewIfNeeded(); await button.focus(); await settle(page);
    const visible = await button.evaluate((el) => { const r = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); });
    if (!visible) return "test did not expose the answer button";
    await page.keyboard.press("f"); await settle(page);
    const item = (await payload(page)).items.find((x) => x.item === "i10");
    return item?.status === "decided" && item.option === "take" || JSON.stringify(item);
  }));

test("Show in Diff places keyboard focus within the selected item",
  "the next Tab returned to a control in the block header instead of the chosen idea",
  cased(MANY_IDEAS_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]'); await page.waitForTimeout(300);
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement.closest("[data-item]")?.dataset.item ?? null);
    return focused === "i10" || `Tab reached ${focused ?? "outside an item"}`;
  }));

test("Tab immediately after Show in Diff enters the selected item",
  "asynchronous scrolling set focus only after Tab had already left the item",
  cased(MANY_IDEAS_URL + "#decisions/i10", { init: () => {
    const frame = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => frame((time) => setTimeout(() => cb(time), 100));
  } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]');
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement.closest("[data-item]")?.dataset.item ?? null);
    return focused === "i10" || `immediate Tab reached ${focused ?? "outside an item"}`;
  }));

test("tabbing in the narrow context panel cannot answer the decision behind it",
  "Tab focused hidden buttons and Enter recorded an answer on a covered item",
  cased(THEMED_URL + "#diff", { viewport: { width: 390, height: 830 } }, async (page) => {
    await page.keyboard.press("j"); await settle(page);
    const activeItem = () => page.evaluate(() => document.activeElement?.closest("[data-item]")?.dataset.item);
    const original = await activeItem();
    await page.keyboard.press("i"); await page.keyboard.press("Tab"); await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => document.querySelector("#ctx-diff").contains(document.activeElement));
    await page.keyboard.press("f"); await page.keyboard.press("Escape");
    const back = await activeItem(), entry = (await payload(page)).items.find((x) => x.item === original);
    return inside && back === original && entry?.status === "open" || JSON.stringify({ inside, original, back, entry });
  }));

test("editing a decision in a shared block leaves keyboard focus on the same item",
  "after choosing an option, Tab reached a different finding behind the sticky headers",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.keyboard.press("j"); await page.keyboard.press("j"); await settle(page);
    await page.keyboard.press("Tab"); await page.keyboard.press("Tab"); await page.keyboard.press("Space"); await settle(page);
    await page.keyboard.press("Tab");
    return page.evaluate(() => {
      const el = document.activeElement, r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return el.closest("[data-item]")?.dataset.item === "q3" && el.contains(hit) || el.outerHTML.slice(0, 180);
    });
  }));

test("a pending search does not take focus back after j selects a decision",
  "the search restored its input focus even when another navigation had cancelled its landing",
  cased(WALK_TIE_URL + "#diff", { init: () => {
    const frame = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => frame((time) => setTimeout(() => cb(time), 80));
  } }, async (page) => {
    await page.click('[data-act="find-open"]'); await page.fill("#find-q", "export"); await page.waitForTimeout(300);
    await page.click('[data-act="find-next"]'); await page.keyboard.press("j"); await page.waitForTimeout(700);
    const focused = await page.evaluate(() => document.activeElement.closest("[data-item]")?.dataset.item ?? null);
    await page.keyboard.press("f"); await settle(page);
    const query = await page.locator("#find-q").inputValue(), item = (await payload(page)).items.find((x) => x.item === "f1");
    return focused === "f1" && query === "export" && item?.status === "decided" || JSON.stringify({ focused, query, item });
  }));

test("a pending landing does not scroll a focused answer button away after Tab",
  "the scroll continued toward the heading after the owner had tabbed to a visible control",
  cased(TALL_IDEA_URL + "#decisions/i10", { viewport: { width: 1024, height: 640 }, init: () => {
    const frame = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => frame((time) => setTimeout(() => cb(time), 120));
  } }, async (page) => {
    await page.click('#ctx-decisions [data-act="item-diff"]');
    for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
    await page.waitForTimeout(800);
    const focus = await page.evaluate(() => { const el = document.activeElement, r = el.getBoundingClientRect(); return {
      item: el.closest("[data-item]")?.dataset.item, act: el.dataset.act,
      visible: Boolean(el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))),
    }; });
    return focus.item === "i10" && focus.act === "pick" && focus.visible || JSON.stringify(focus);
  }));

test("a pending file landing does not steal focus after Tab moves on",
  "the file header was focused asynchronously after the owner had already tabbed to another tree entry",
  cased(WALK_TIE_URL + "#diff", { init: () => {
    const frame = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => frame((time) => setTimeout(() => cb(time), 120));
  } }, async (page) => {
    await page.locator('#tree [data-act="gofile"]').first().click(); await page.keyboard.press("Tab");
    const before = await page.evaluate(() => ({ act: document.activeElement.dataset.act, file: document.activeElement.dataset.f }));
    await page.waitForTimeout(800);
    const after = await page.evaluate(() => ({ act: document.activeElement.dataset.act, file: document.activeElement.dataset.f }));
    return before.act === "gofile" && JSON.stringify(before) === JSON.stringify(after) || JSON.stringify({ before, after });
  }));

test("an idea's proposal and its recorded source are available beside its Diff answer",
  "the margin and its context showed only the title while letting the owner accept the idea",
  cased(MANY_IDEAS_URL + "#diff/b1", {}, async (page) => {
    const item = page.locator('#note-1 [data-item="i10"]');
    const words = await item.innerText(), source = await item.locator('[data-go="r:1"]').count();
    if (!(await page.locator("#ctx-diff").isVisible())) await page.click('.toolbar [data-act="ctx"]');
    const panel = await text(page, "#ctx-diff");
    return words.includes("Proposal 10.") && source === 1 && panel.includes("Proposal 10.") || JSON.stringify({ words, source, panel: panel.slice(-700) });
  }));

test("a long unchanged-code quote in a flow stays on one line and scrolls horizontally",
  "the flow's quoted unchanged code wrapped even though the changed-code excerpts did not",
  cased(LONG_QUOTE_URL + "#summary/route1/step2", { viewport: { width: 1024, height: 800 } }, async (page) => {
    const r = await page.locator("#ctx-summary .quote-line").evaluate((el) => ({
      whiteSpace: getComputedStyle(el).whiteSpace, client: el.clientWidth, scroll: el.scrollWidth,
    }));
    return r.whiteSpace === "pre" && r.scroll > r.client || JSON.stringify(r);
  }));

test("a Decisions sub-tab's accessible name says what its count represents in both languages",
  "the count's title was not part of the tab's accessible name",
  async () => {
    const en = await open(THEMED_URL + "#decisions"), ru = await open(RU_URL + "#decisions");
    try {
      const english = await en.page.getByRole("tab", { name: /All.*8 items/ }).count();
      const russian = await ru.page.getByRole("tab", { name: /Все.*8 пунктов/ }).count();
      const comments = await en.page.getByRole("tab", { name: /Comments.*0 comments/ }).count();
      return english === 1 && russian === 1 && comments === 1 || JSON.stringify({ english, russian, comments });
    } finally { await en.close(); await ru.close(); }
  });

test("Show all files clears a requirement filter that was hiding files",
  "the button selected All without clearing the requirement filter, so it left the same files hidden",
  cased(THEMED_URL + "#summary/r3", {}, async (page) => {
    await page.click('#ctx-summary [data-act="req-diff"]'); await settle(page);
    const before = await page.locator("#files .file").count();
    await page.click("#files .hidden-note button"); await settle(page);
    const after = await page.locator("#files .file").count(), requirement = await text(page, "#req-btn");
    return before === 1 && after === 3 && /any/i.test(requirement) && !(await page.locator("#files .hidden-note").count())
      || JSON.stringify({ before, after, requirement });
  }));

test("Show in Diff opens a not-applicable question's known block without answering it",
  "the jump searched only applicable decisions, so an available link did nothing",
  cased(CONDITIONAL_PLACE_URL + "#decisions/q3", {}, async (page) => {
    await page.locator('#card-q3 [data-opt="status-quo"]').check(); await settle(page);
    await page.goto(CONDITIONAL_PLACE_URL + "#decisions/q4"); await page.waitForSelector(".tabbar"); await settle(page);
    if (!/Not applicable/.test(await text(page, "#card-q4 .status"))) return "the child is not in the not-applicable state";
    await page.click('#ctx-decisions [data-act="item-diff"]'); await settle(page);
    const url = new URL(page.url()).hash, item = (await payload(page)).items.find((x) => x.item === "q4");
    return url === "#diff/b2" && item?.status === "not-applicable" || JSON.stringify({ url, item });
  }));

test("the page opens on Summary with Start review, and every deep link lands on its tab and item",
  "a link to an item, a line or a sub-tab is how the owner, the export and a colleague point at one place",
  cased(THEMED_URL, {}, async (page) => {
    if (await page.getAttribute("#tab-summary", "aria-selected") !== "true" || (await page.locator(".btn.primary:visible").count()) !== 1) return "not on Summary with one primary button";
    for (const [hash, tab, check] of [["#decisions/f1", "decisions", "#card-f1.sel"], ["#diff/b2", "diff", "#note-2.sel"], ["#decisions/comments", "decisions", '[data-sub="comments"][aria-selected="true"]'],
      ["#summary/r1", "summary", '[data-sel="req:1"].sel'], ["#details/challenges/chal:0", "details", '[data-sel="chal:0"].sel'], ["#diff/line/1:+3", "diff", 'tr.r[data-lk="1:+3"]']]) {
      await page.goto(THEMED_URL + hash); await page.waitForSelector(".tabbar"); await settle(page); await page.waitForTimeout(150);
      if (await page.getAttribute(`#tab-${tab}`, "aria-selected") !== "true") return `${hash} did not open ${tab}`;
      if (!(await page.locator(check).count())) return `${hash} did not reach ${check}`;
    }
    return true;
  }));

test("Decisions shows each card once with a side panel of its context, not a copy of the card",
  "the panel adds the place, sources and related items; a second answer control there would be a second state",
  cased(THEMED_URL + "#decisions/f2", {}, async (page) => {
    if ((await page.locator("#dec-list .card").count()) !== 8) return "the eight items are not each a card";
    const panel = await text(page, "#ctx-decisions");
    if (!/Context for F2/.test(panel) || (await page.locator("#ctx-decisions .choice").count())) return `the panel is not the context: ${panel.slice(0, 120)}`;
    return (await page.locator("#ctx-decisions .excerpt").count()) > 0 || "the panel shows no code for F2";
  }));

test("a finding's and an idea's text show whole on their card, where the owner answers them",
  "a finding's text was cut at three lines with no way to open it, so the owner answered without its last sentences (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const cards = await page.evaluate(() => ["f2", "i1"].map((k) => { const p = document.querySelector(`#card-${k} .card-text`); return { k, cut: p.scrollHeight > p.clientHeight + 1, text: p.innerText }; }));
    return cards.every((c) => !c.cut) && cards[0].text.endsWith(LONG_END) || JSON.stringify(cards.map(({ k, cut, text }) => ({ k, cut, end: text.slice(-60) })));
  }));

test("a finding's fix has one name on its card and in the code's margin, in English and in Russian",
  "the margin called it «Fix» and the card «Proposed fix», and the Russian margin «Рекомендация», the word of the reviewer's recommendation on a choice (the page's audit, 2026-11-29)",
  async () => {
    const out = [];
    for (const [url, word] of [[THEMED_URL, "Proposed fix"], [RU_URL, "Предлагаемое исправление"]]) {
      const o = await open(url + "#diff/b2");
      try {
        await o.page.waitForTimeout(300);
        const margin = await text(o.page, "#note-2 .ni-fix");
        await o.page.goto(url + "#decisions/f1"); await o.page.waitForSelector(".tabbar"); await settle(o.page);
        const card = await text(o.page, "#card-f1 .card-fix");
        if (!margin.startsWith(word + ":") || !card.startsWith(word)) out.push(`${word}: margin «${margin.slice(0, 40)}», card «${card.slice(0, 40)}»`);
      } finally { await o.close(); }
    }
    return !out.length || out.join("; ");
  });

test("Decisions says where the owner is and what is left: each sub-tab counts the cards it lists, the selected card its place among them, each tab's name its number, and with nothing open the next step is the export",
  "«All 0» stood over three cards, a long list gave no place, a screen reader heard «Decisions 8» with no word for it, and the last answer left «Continue review» with nothing to continue (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#decisions/f2", {}, async (page) => {
    await settle(page);
    const all = await text(page, '[data-subcount="all"]'), cards = await page.locator("#dec-list .card").count();
    const pos = await text(page, "#dec-pos"), tab = await page.getAttribute("#tab-decisions", "aria-label");
    // the themed record's requests Q1, Q2 and Q5 take an answer; its choices Q3, F1, F2 and I1 a key (Q4 retires with Q3's first variant)
    for (const key of ["q1", "q2", "q5"]) {
      await page.goto(THEMED_URL + "#decisions/" + key); await page.waitForSelector(".tabbar"); await settle(page);
      await page.keyboard.press("o"); await page.keyboard.type("seen"); await page.keyboard.press("Control+Enter"); await settle(page);
    }
    for (const [key, press] of [["q3", "1"], ["f1", "f"], ["f2", "f"], ["i1", "f"]]) {
      await page.goto(THEMED_URL + "#decisions/" + key); await page.waitForSelector(".tabbar"); await settle(page);
      await page.keyboard.press(press); await settle(page);
    }
    const toast = await text(page, "#toast"), allAfter = await text(page, '[data-subcount="all"]');
    await page.goto(THEMED_URL + "#summary"); await page.waitForSelector(".tabbar"); await settle(page);
    const button = await text(page, "#start-btn");
    await page.click("#start-btn"); await settle(page);
    const exporting = await page.locator("dialog[open]").count();
    return all === String(cards) && cards === 8 && allAfter === "8" && /^Decision 4 of 8$/.test(pos) && tab === "Decisions, 8 open" && /Nothing is left open/.test(toast)
      && button === "Export answers" && exporting === 1 || JSON.stringify({ all, allAfter, cards, pos, tab, toast, button, exporting });
  }));

test("«Viewed» never hides an open decision: a file that holds one stays open, after a reload and after an answer is taken back, and one with none folds away",
  "«v» on a file folded it with its open decision inside, while its header still said one was open (the page's audit, 2026-11-29), and an answer taken back left it folded (its critic)",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.waitForTimeout(300);
    // test/archive.test.js (file 1) holds the open F1; marking it viewed keeps F1's note in view
    await page.click('#file-1 [data-act="viewed"]'); await settle(page);
    const open = { collapsed: await page.locator("#file-1.collapsed").count(), note: await page.locator("#note-2").isVisible() };
    await page.reload(); await page.waitForSelector(".tabbar"); await settle(page); await page.waitForTimeout(300);
    const reloaded = { viewed: await page.locator("#file-1.viewed").count(), collapsed: await page.locator("#file-1.collapsed").count() };
    // with F1 decided, the same mark folds the file
    await page.click('#file-1 [data-act="viewed"]'); await settle(page);
    await page.goto(THEMED_URL + "#diff/b2"); await page.waitForSelector(".tabbar"); await page.waitForTimeout(300); await page.keyboard.press("f"); await settle(page);
    await page.click('#file-1 [data-act="viewed"]'); await settle(page);
    const done = await page.locator("#file-1.collapsed").count();
    // F1's answer taken back in Decisions on a fresh load, before Diff is drawn: the viewed file opens again in Diff
    await page.goto(THEMED_URL + "#decisions/f1"); await page.reload(); await page.waitForSelector(".tabbar"); await settle(page);
    await page.click('#card-f1 [data-act="clear"]'); await settle(page);
    await page.goto(THEMED_URL + "#diff"); await page.waitForSelector(".tabbar"); await page.waitForTimeout(300);
    const reopened = await page.locator("#file-1.collapsed").count();
    return !open.collapsed && open.note && reloaded.viewed === 1 && !reloaded.collapsed && done === 1 && reopened === 0 || JSON.stringify({ open, reloaded, done, reopened });
  }));

test("rapid j presses keep the last selected item and answer only that item",
  "an earlier asynchronous scroll returned focus to a different item after the last key",
  async () => {
    for (const delay of [0, 10]) {
      const o = await open(WALK_TIE_URL + "#diff");
      try {
        for (let i = 0; i < 3; i++) { await o.page.keyboard.press("j"); if (delay) await o.page.waitForTimeout(delay); }
        await o.page.waitForTimeout(400);
        const focused = await o.page.evaluate(() => document.activeElement.closest("[data-item]")?.dataset.item ?? null);
        if (focused !== "f2" || new URL(o.page.url()).hash !== "#diff/b4") return `delay ${delay}: ${focused} ${o.page.url()}`;
        await o.page.keyboard.press("f"); await settle(o.page);
        const items = (await payload(o.page)).items, f1 = items.find((x) => x.item === "f1"), f2 = items.find((x) => x.item === "f2");
        if (f1?.status !== "open" || f2?.status !== "decided") return JSON.stringify({ delay, f1, f2 });
        if (o.errors.length) return o.errors.join("; ");
      } finally { await o.close(); }
    }
    return true;
  });

test("j follows the visible order of findings within each shared block",
  "equal block positions inherited the order of each finding's first block instead of the order drawn in this block",
  cased(WALK_TIE_URL + "#diff", {}, async (page) => {
    const positions = [];
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press("j"); await page.waitForTimeout(250);
      positions.push({ hash: new URL(page.url()).hash, pos: await text(page, "#pos") });
    }
    return positions[0].hash === "#diff/b2" && positions[1].hash === "#diff/b4" && /Decision 2 of 2/.test(positions[1].pos)
      && positions[2].hash === "#diff/b4" && /Decision 1 of 2/.test(positions[2].pos) || JSON.stringify(positions);
  }));

test("j follows file order even when one finding belongs to non-adjacent blocks",
  "the walk exhausted one finding's blocks before reaching an earlier block of another finding",
  cased(WALK_ORDER_URL + "#diff", {}, async (page) => {
    const got = [];
    for (let i = 0; i < 3; i++) { await page.keyboard.press("j"); await page.waitForTimeout(250); got.push(new URL(page.url()).hash); }
    return got.join(",") === "#diff/b2,#diff/b4,#diff/b3" || got.join(",");
  }));

test("the next decision uses the new path even in the same input turn",
  "navigation used the old list, cleared the new filter and answered a different finding",
  cased(BIG_URL + "#diff", {}, async (page) => {
    await page.fill("#file-q", "part8.");
    await page.waitForFunction(() => document.querySelectorAll("#files .file").length === 1);
    await page.locator("#file-q").evaluate((field) => {
      field.value = "part4.";
      field.dispatchEvent(new Event("input", { bubbles: true }));
      document.querySelector('#pos [data-act="next"]').click();
    });
    await settle(page); await page.keyboard.press("f");
    const items = (await payload(page)).items;
    return await page.inputValue("#file-q") === "part4." && items.find((x) => x.item === "f1")?.option === "fix"
      && items.find((x) => x.item === "f2")?.status === "open" || JSON.stringify(items);
  }));

test("evidence marks agree in Decisions, Diff and the exported response",
  "a zone marked on one tab stayed unchecked on another until the report was redrawn",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    const zone = '[data-act="zone"][data-key="q1"]';
    const marked = async () => (await payload(page)).items.find((x) => x.item === "q1").zones;
    await page.click("#tab-decisions"); await page.check(`#card-q1 ${zone}`);
    await page.click("#tab-diff");
    if (!await page.isChecked(`#files ${zone}`) || (await marked())?.[0] !== 0) return "the mark did not reach Diff or the export";
    await page.uncheck(`#files ${zone}`); await page.click("#tab-decisions");
    return !await page.isChecked(`#card-q1 ${zone}`) && !await marked() || "the cleared mark survived";
  }));

test("viewed follows the visible file and a replacement search lands on its own result",
  "stale selections and matches sent shortcuts to a file outside the viewport",
  cased(BIG_URL + "#diff", {}, async (page) => {
    await page.keyboard.press("j"); await settle(page);
    await page.locator("#file-1").evaluate((file) => file.scrollIntoView());
    await page.waitForSelector('#tree .cur[data-f="1"]');
    await page.keyboard.press("v");
    const marked = await page.locator("#tree .viewed").getAttribute("data-f");
    await page.click('[data-act="find-open"]'); await page.fill("#find-q", "value37_102");
    await page.waitForFunction(() => document.querySelector("#find-count").textContent.includes("1"));
    await page.fill("#find-q", "value10_145"); await page.press("#find-q", "Enter");
    const match = await page.locator("#files tr.findhit").getAttribute("data-lk");
    await page.fill("#find-q", "no-result-here");
    return marked === "1" && match === "10:+146" && !await page.locator("#files tr.findhit").count()
      || JSON.stringify({ marked, match });
  }));

test("the filtered walk starts at the first visible file even when a finding has a hidden earlier block",
  "filtering left the finding ordered by a block outside the filter",
  cased(WALK_ORDER_URL + "#diff", {}, async (page) => {
    await page.fill("#file-q", "b/m"); await page.waitForTimeout(250); await page.keyboard.press("Escape");
    await page.keyboard.press("j"); await page.waitForTimeout(250);
    return new URL(page.url()).hash === "#diff/b4" || page.url();
  }));

test("the files have one order, the tree's — directories first, m2 before m10 — in the tree, the code, the walk, Shift+J and the page without JavaScript",
  "the tree was sorted by name and the code ran in the diff's order, so j and Shift+J jumped about the tree (the page's audit, 2026-11-29)",
  cased(ORDER_URL + "#diff", {}, async (page) => {
    await page.waitForTimeout(300);
    const want = "b/c/x.js,b/m2.js,b/m10.js,a.js";
    const path = (fi) => ["a.js", "b/c/x.js", "b/m10.js", "b/m2.js"][+fi];
    const tree = (await page.locator(".tnode.t-file").evaluateAll((els) => els.map((e) => e.dataset.f))).map(path).join(",");
    const feed = (await page.locator("#files .file").evaluateAll((els) => els.map((e) => e.dataset.f))).map(path).join(",");
    const walked = [];
    for (let i = 0; i < 4; i++) { await page.keyboard.press("j"); await page.waitForTimeout(250); walked.push(await page.evaluate(() => document.activeElement.closest(".file")?.dataset.f)); }
    const o = await open(ORDER_URL, { js: false });
    let plain; try { plain = (await o.page.locator(".sfile h3").allInnerTexts()).join(","); } finally { await o.close(); }
    return tree === want && feed === want && walked.map(path).join(",") === want && plain === want || JSON.stringify({ tree, feed, walked: walked.map(path), plain });
  }));

test("a line comment's place is written as the record writes places, in the export and in the list of comments",
  "the export wrote a removed line as «path:−3» with a minus sign and a range with an en dash, a place no reader of the record parses (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.waitForTimeout(300);
    await page.click('#files .lnb[data-lk="0:-3"]'); await settle(page);
    await page.keyboard.type("Why removed?"); await page.keyboard.press("Control+Enter"); await settle(page);
    const out = await exported(page);
    await page.goto(THEMED_URL + "#decisions/comments"); await page.waitForSelector(".tabbar"); await settle(page);
    const listed = await text(page, "#dec-list .cmt .where");
    return out.includes("src/invoices/archive.js:3 (base): Why removed?") && listed.startsWith("src/invoices/archive.js:3 (base)") || JSON.stringify({ out: out.slice(-200), listed });
  }));

test("a finding and an idea are answered on the card with the row of buttons the margin has; a decision's described variants stay rows; an empty sub-tab reads as empty",
  "a finding's card spent three full-width rows on «Fix it», «Leave it» and «Other» where the margin had one row of buttons, and five sub-tabs at 0 looked like the rest (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const pills = await page.locator("#card-f1 .choice .pills .pill").count(), rows = await page.locator("#card-f1 .choice .opt").count();
    const variants = await page.locator("#card-q3 .choice .opt").count();
    const height = await page.evaluate(() => document.querySelector("#card-f1 .choice .pills").getBoundingClientRect().height);
    await page.click('#card-f1 [data-act="pick"][data-opt="fix"]'); await settle(page);
    const answered = await text(page, '#card-f1 [data-answer="f1"]');
    const empty = await page.locator('#dec-seg [data-sub="comments"].empty').count(), full = await page.locator('#dec-seg [data-sub="all"].empty').count();
    return pills === 3 && rows === 0 && variants === 3 && height < 40 && /Fix it/.test(answered) && empty === 1 && full === 0
      || JSON.stringify({ pills, rows, variants, height, answered, empty, full });
  }));

test("a card reached by a link or by j shows its head below the sub-tabs that stay in view",
  "with the sub-tabs kept in view, a card scrolled to its top put its id, kind and state under them, and at 1024 px the sub-tabs wrap to two rows",
  async () => {
    const out = [];
    for (const [url, viewport] of [[THEMED_URL, VIEW], [RU_URL, { width: 1024, height: 768 }]]) {
      const o = await open(url + "#decisions/f2", { viewport }), page = o.page;
      try {
        await settle(page); await page.waitForTimeout(200);
        const gap = () => page.evaluate(() => document.querySelector("#dec-list .card.sel .card-head").getBoundingClientRect().top - document.querySelector(".dec-bar").getBoundingClientRect().bottom);
        const linked = await gap();
        await page.keyboard.press("j"); await page.waitForTimeout(300);
        const walked = await gap();
        if (linked < 0 || walked < 0 || o.errors.length) out.push(JSON.stringify({ width: viewport.width, linked, walked, errors: o.errors }));
      } finally { await o.close(); }
    }
    return !out.length || out.join("; ");
  });

test("an excerpt beside a card keeps each line of code whole and scrolls sideways at 1024 px, and a dialog's title takes focus without a ring",
  "at 1024 px the context panel wrapped every line of code into two to four rows, and the keys dialog drew a focus ring round its title as round a field (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#decisions/q3", { viewport: { width: 1024, height: 768 } }, async (page) => {
    await settle(page);
    const code = await page.evaluate(() => { const box = document.querySelector("#ctx-decisions .ex-code"), td = box?.querySelector("td.cd"); return box && { pre: getComputedStyle(td).whiteSpace, row: Math.max(...[...box.querySelectorAll("tr.r")].map((r) => r.getBoundingClientRect().height)), scrolls: box.scrollWidth > box.clientWidth }; });
    await page.keyboard.press("?"); await settle(page);
    const title = await page.evaluate(() => ({ focused: document.activeElement.id, ring: getComputedStyle(document.activeElement).outlineStyle }));
    return code?.pre === "pre" && code.row <= 20 && code.scrolls && title.focused === "keys-h" && title.ring === "none" || JSON.stringify({ code, title });
  }));

test("a requirement and a route's flow count a kept block an item sits on as needing attention, as Diff draws it",
  "Diff drew a kept block with a finding on it as needing the owner while the requirement's panel and the flow's step judged by the verdict alone (the critics and the verifier of the page's change, 2026-11-29)",
  cased(THEMED_URL + "#summary/r3", {}, async (page) => {
    await settle(page);
    const panel = await text(page, "#ctx-summary");
    await page.goto(THEMED_URL + "#summary/route1"); await page.waitForSelector(".tabbar"); await settle(page);
    const step = await page.evaluate(() => { const n = [...document.querySelectorAll("#flow-0 .flow-n")].find((x) => /B1\b/.test(x.querySelector(".fn-id")?.textContent ?? "")); return n && { open: n.classList.contains("open-v"), tag: n.querySelector(".tag.verdict")?.textContent ?? "" }; });
    return /1 needs attention/.test(panel) && step?.open && /keep/.test(step.tag) || JSON.stringify({ panel: panel.slice(0, 200), step });
  }));

test("a key answers only a card in view: one under the sticky sub-tabs is brought into view first",
  "the sticky sub-tabs covered a card whose answer a key then wrote unseen (the critic of the page's change, 2026-11-29)",
  cased(THEMED_URL + "#decisions/f2", {}, async (page) => {
    await settle(page);
    // the card's foot just under the bar, the rest of it above the window
    await page.evaluate(() => { const bar = document.querySelector(".dec-bar").getBoundingClientRect(), c = document.querySelector("#card-f2").getBoundingClientRect(); window.scrollBy(0, c.bottom - (bar.top + bar.height / 2)); });
    await settle(page);
    await page.keyboard.press("f"); await settle(page);
    const toast = await text(page, "#toast"), answer = await page.evaluate(() => document.querySelector('#card-f2 [data-answer="f2"]').innerText.trim());
    return /out of view/.test(toast) && answer === "" || JSON.stringify({ toast, answer });
  }));

test("Decisions says the selected card's place as soon as it opens, and the last answer and the next step read as two sentences",
  "the place was blank until the first step, and an answer ending in a full stop gave «..» before «Nothing is left open», one ending in «?» gave «?.» (the verifiers and critics of the page's change, 2026-11-29)",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    await settle(page);
    const pos = await text(page, "#dec-pos");
    for (const [key, press] of [["f1", "f"], ["f2", "f"], ["i1", "f"], ["q3", "1"]]) {
      await page.goto(THEMED_URL + "#decisions/" + key); await page.waitForSelector(".tabbar"); await settle(page);
      await page.keyboard.press(press); await settle(page);
    }
    // the last answer typed, ending in a full stop
    for (const key of ["q1", "q2", "q5"]) {
      await page.goto(THEMED_URL + "#decisions/" + key); await page.waitForSelector(".tabbar"); await settle(page);
      await page.keyboard.press("o"); await page.keyboard.type(key === "q5" ? "Why?" : "seen."); await page.keyboard.press("Control+Enter"); await settle(page);
    }
    const toast = await page.evaluate(() => [document.querySelector("#toast > span").firstChild.textContent, document.querySelector("#toast .toast-next")?.textContent ?? ""]);
    return /^Decision 1 of 8$/.test(pos) && toast[0] === "Q5: Why?" && /^Nothing is left open/.test(toast[1]) || JSON.stringify({ pos, toast });
  }));

test("Enter on a card whose answer is a row of buttons opens it, and the arrow keys move between its buttons without answering",
  "with findings and ideas answered by buttons, Enter on their card did nothing and the arrows no longer moved between the answers (the second critic of the page's change, 2026-11-29)",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await settle(page);
    await page.focus("#card-f1"); await page.keyboard.press("Enter"); await settle(page);
    const first = await page.evaluate(() => document.activeElement.dataset.opt ?? document.activeElement.tagName);
    await page.keyboard.press("ArrowRight"); await settle(page);
    const second = await page.evaluate(() => document.activeElement.dataset.opt ?? document.activeElement.tagName);
    const answer = await page.evaluate(() => document.querySelector('#card-f1 [data-answer="f1"]').innerText.trim());
    return first === "fix" && second === "leave" && answer === "" || JSON.stringify({ first, second, answer });
  }));

test("«v» on a file with an open decision keeps the view where it was, since the file stays open",
  "the mark kept the file open but still moved the view to its head, so the owner lost their place (the second critic of the page's change, 2026-11-29)",
  cased(THEMED_URL + "#diff/b2", {}, async (page) => {
    await page.waitForTimeout(300);
    // the file's head scrolled above the toolbar, its note still in view
    await page.evaluate(() => { const fh = document.querySelector("#file-1 .fh"), bar = document.querySelector(".toolbar").getBoundingClientRect().bottom; window.scrollBy(0, fh.getBoundingClientRect().top - bar + 30); });
    await settle(page);
    const before = await page.evaluate(() => scrollY);
    await page.keyboard.press("v"); await settle(page); await page.waitForTimeout(200);
    const after = await page.evaluate(() => scrollY), viewed = await page.locator("#file-1.viewed").count(), collapsed = await page.locator("#file-1.collapsed").count();
    return viewed === 1 && !collapsed && Math.abs(after - before) < 2 || JSON.stringify({ before, after, viewed, collapsed });
  }));

test("a decision made in the code's margin shows in Decisions, and j walks the decisions with code",
  "the margin note is where the owner answers in Diff; both views read one state",
  cased(THEMED_URL, {}, async (page) => {
    await page.keyboard.press("g"); await page.keyboard.press("f"); await page.waitForTimeout(200);
    await page.keyboard.press("j"); await page.waitForTimeout(400);
    const pos = await text(page, "#pos");
    if (!/Decision 1 of/.test(pos)) return `j did not reach the first decision: ${pos}`;
    const focused = await page.evaluate(() => ({ note: document.activeElement.closest(".note")?.id, item: document.activeElement.closest("[data-item]")?.dataset.item }));
    if (!focused.note || !focused.item) return `j did not focus the selected item: ${JSON.stringify(focused)}`;
    await page.locator(`#${focused.note} [data-item="${focused.item}"] [data-act="pick"]`).first().click(); await settle(page);
    await page.keyboard.press("g"); await page.keyboard.press("d"); await settle(page);
    const tags = await page.locator("#dec-list .card .full .card-head [data-status]").allInnerTexts();
    return tags.filter((t) => t === "Decided").length === 1 || `Decisions does not show the margin decision: ${tags.join(", ")}`;
  }));

test("an item whose place is a changed line no block names sits on the block that owns that line: its note in Diff, the walk, the counts and the page without JavaScript",
  "a finding at a kept block was missing from the diff tab, whose walk then said every decision with code was decided while it stayed open (the page's audit, 2026-11-29)",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.waitForTimeout(300);
    // F2, Q3 and I1 are placed on src/invoices/archive.js, lines the kept B1 owns; F1 and Q1, Q5 are named by B2 and B3
    const onKept = await page.locator('#note-1 [data-item]').evaluateAll((els) => els.map((e) => e.dataset.item).join(","));
    const badge = await text(page, "#badge-diff"), steps = [];
    for (let i = 0; i < 6; i++) { await page.keyboard.press("j"); await page.waitForTimeout(250); steps.push(await text(page, "#pos")); }
    const o = await open(THEMED_URL, { js: false });
    let plain; try { plain = (await o.page.evaluate(() => document.querySelector('.sfile tr.bn[id="diff/b1"]')?.textContent ?? "")).replace(/\s+/g, " "); } finally { await o.close(); }
    return onKept === "f2,q3,i1" && badge === "6" && /Decision 6 of 6/.test(steps[5]) && /F2, Q3, I1/.test(plain) || JSON.stringify({ onKept, badge, steps, plain });
  }));

// ---- keys that never answer for the owner
test("a key answers only the item in view, with a toast and Undo; out of view it only brings the item into view",
  "a key once decided an item 60,000 px away with no feedback",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await settle(page);
    await page.keyboard.press("f"); await settle(page);
    if (await statusOf(page, "f1") !== "Open") return "a key answered an item out of view";
    await page.keyboard.press("f"); await settle(page);
    if (await statusOf(page, "f1") !== "Decided" || !/F1: Fix it/.test(await text(page, "#toast"))) return "the key in view did not answer with a toast";
    await page.keyboard.press("u"); await settle(page);
    return await statusOf(page, "f1") === "Open" || "Undo did not restore F1";
  }));

test("Start review, then j, moves to the next card and types nothing",
  "arriving on a card focused its answer field, and the next j became the answer",
  cased(THEMED_URL, {}, async (page) => {
    await page.click("#start-btn"); await settle(page);
    const first = await page.evaluate(() => document.activeElement.id);
    await page.keyboard.press("j"); await settle(page);
    const after = await page.evaluate(() => ({ id: document.activeElement.id, tag: document.activeElement.tagName, texts: [...document.querySelectorAll("textarea")].map((t) => t.value).join("") }));
    return /^card-/.test(first) && after.id !== first && after.tag !== "TEXTAREA" && !after.texts.includes("j") || `Start review then j: ${first} → ${JSON.stringify(after)}`;
  }));

test("c on a line number opens an empty comment field, and the comment is listed under Decisions › Comments",
  "the key that opened the field was typed into it",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.waitForTimeout(300);
    await page.locator("#files .lnb").first().focus(); await page.keyboard.press("c"); await settle(page);
    if (await page.locator("#lc-input").inputValue() !== "") return "the field did not open empty";
    await page.keyboard.type("Why this line?"); await page.keyboard.press("Control+Enter"); await settle(page);
    await page.goto(THEMED_URL + "#decisions/comments"); await page.waitForSelector(".tabbar"); await settle(page);
    return /Why this line\?/.test(await text(page, "#dec-list")) || "the line comment is not listed";
  }));

test("g then a letter switches tabs, and Shift+K right after Shift+J steps back a file",
  "Alt+digits switch browser tabs on Linux; Shift+K once stayed on the same file",
  cased(THEMED_URL, {}, async (page) => {
    await page.keyboard.press("g"); await page.keyboard.press("d"); await settle(page);
    if (await page.getAttribute("#tab-decisions", "aria-selected") !== "true") return "g d did not open Decisions";
    await page.keyboard.press("g"); await page.keyboard.press("f"); await page.waitForTimeout(300);
    const top = () => page.evaluate(() => { const bar = document.querySelector(".toolbar").getBoundingClientRect().bottom; return [...document.querySelectorAll("#files .file")].find((s) => s.getBoundingClientRect().bottom > bar + 10)?.dataset.f; });
    // In the attention view the three files that wait for the owner are shown: Shift+J reaches the second, Shift+K the first.
    const a = await top();
    await page.keyboard.press("Shift+J"); await page.waitForTimeout(500); const b = await top();
    await page.keyboard.press("Shift+K"); await page.waitForTimeout(500); const c = await top();
    return a === "0" && b === "1" && c === "0" || `files ${a} → ${b} → ${c}`;
  }));

test("o then Esc changes nothing: no answer is cleared, focus returns to the card or note, and the next j moves on",
  "o cleared a decided answer, and Esc left focus in the field, so «j j» became the answer",
  async () => {
    const results = [];
    for (const [url, keys, item] of [[THEMED_URL, [], "q3"], [THEMED_URL + "#decisions/q2", [], "q2"], [THEMED_URL + "#decisions/f1", ["f"], "f1"]]) {
      const o = await open(url), page = o.page;
      try {
        if (url === THEMED_URL) { await page.click("#start-btn"); await settle(page); }
        for (const k of keys) { await page.keyboard.press(k); await settle(page); }
        const before = await text(page, `#card-${item} [data-answer="${item}"]`);
        await page.keyboard.press("o"); await settle(page); await page.keyboard.press("Escape"); await settle(page);
        const focus = await page.evaluate(() => document.activeElement.id);
        await page.keyboard.press("j"); await page.keyboard.press("j"); await settle(page);
        const after = await text(page, `#card-${item} [data-answer="${item}"]`), typed = await page.evaluate(() => [...document.querySelectorAll("textarea")].some((t) => /j/.test(t.value)));
        if (focus !== `card-${item}` || after !== before || typed || o.errors.length) results.push(`${item}: focus ${focus}, «${before}» → «${after}», typed ${typed} ${o.errors.join("; ")}`);
      } finally { await o.close(); }
    }
    // In the code's margin: F1 answered by key, then o and Esc on its note.
    const o = await open(THEMED_URL + "#diff/b2"), page = o.page;
    try {
      await page.waitForTimeout(400);
      // the decided block shrinks to one line; open it, then o and Esc on its note
      await page.keyboard.press("f"); await settle(page); await page.click('#files .done-line[data-b="2"]'); await settle(page);
      await page.keyboard.press("o"); await settle(page);
      const field = await page.evaluate(() => document.activeElement.matches("#note-2 textarea"));
      await page.keyboard.press("Escape"); await settle(page);
      const answer = await page.evaluate(() => document.querySelector('#note-2 [data-answer="f1"]')?.innerText ?? ""), focus = await page.evaluate(() => document.activeElement.id);
      if (!field || !/Fix it/.test(answer) || focus !== "note-2") results.push(`margin: field ${field}, «${answer}», focus ${focus}`);
    } finally { await o.close(); }
    return !results.length || results.join("; ");
  });

test("Undo says so when the answer it would take back has changed since, and the answer of the last open card keeps its Undo",
  "Undo claimed «undone» while it restored nothing, and moving on from the last card replaced the toast that carried Undo",
  async () => {
    const o = await open(THEMED_URL + "#decisions/f1"), page = o.page;
    try {
      await page.keyboard.press("f"); await settle(page);
      await page.click('#card-f1 [data-act="pick"][data-opt="leave"]'); await settle(page);
      await page.keyboard.press("u"); await settle(page);
      const superseded = { toast: await text(page, "#toast"), f1: await text(page, '#card-f1 [data-answer="f1"]') };
      await page.click('[data-sub="fact"]'); await page.click("#card-q1"); await settle(page);
      for (let i = 0; i < 3; i++) { await page.keyboard.press("o"); await page.keyboard.type("seen"); await page.keyboard.press("Control+Enter"); await settle(page); }
      const last = { toast: await text(page, "#toast"), undo: await page.locator('#toast [data-act="undo"]').count() };
      await page.keyboard.press("u"); await settle(page);
      const q5 = await statusOf(page, "q5");
      return /changed since/.test(superseded.toast) && /Leave it/.test(superseded.f1) && /^Q5: /.test(last.toast) && last.undo === 1 && q5 === "Open"
        || JSON.stringify({ superseded, last, q5 });
    } finally { await o.close(); }
  });

test("Done lists what progress counts: the decided choices and the answered requests, an answered evidence request tagged «Answered»",
  "the Done sub-tab left out answered evidence while progress counted it, two rules for one fact",
  cased(THEMED_URL + "#decisions/q1", {}, async (page) => {
    await page.keyboard.press("o"); await page.keyboard.type("seen on a phone"); await page.keyboard.press("Control+Enter"); await settle(page);
    await page.click('[data-sub="done"]'); await settle(page);
    const cards = await page.locator("#dec-list .card").evaluateAll((els) => els.map((el) => el.dataset.card));
    const tag = await text(page, '#card-q1 .compact [data-status="q1"]'), progress = await page.getAttribute("#progress > span[title]", "title");
    const counted = /Decided (\d+) of/.exec(progress), answered = /requests answered (\d+) of/.exec(progress);
    return cards.includes("q1") && tag === "Answered" && counted && answered && cards.length === +counted[1] + +answered[1] || JSON.stringify({ cards, tag, progress });
  }));

// ---- the external review of PR #106: thirteen defects the prototype had, each a case that fails on it
test("review 1: Undo takes back the one keyed answer, and a later answer to another item stays",
  "Undo restored a snapshot of all answers, so undoing F1 also wiped the later answer to I1",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.keyboard.press("f"); await settle(page);
    await page.click('#card-i1 [data-act="pick"][data-opt="take"]'); await settle(page);
    await page.keyboard.press("u"); await settle(page);
    const f1 = await statusOf(page, "f1"), i1 = await statusOf(page, "i1"), progress = await text(page, "#progress");
    return f1 === "Open" && i1 === "Decided" && /Decided 1 of 5/.test(progress) || `after Undo: F1 ${f1}, I1 ${i1}, ${progress}`;
  }));

test("review 2: no report key acts while a dialog is open",
  "with the keys help open, «1» decided the selected item behind it",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    await page.keyboard.press("?"); await settle(page);
    await page.keyboard.press("1"); await page.keyboard.press("j"); await settle(page);
    const open = await page.evaluate(() => document.querySelector("#keys-dialog").open);
    await page.keyboard.press("Escape"); await settle(page);
    return open && await statusOf(page, "q3") === "Open" && /decisions\/q3$/.test(page.url()) || "a key acted behind the dialog";
  }));

test("review 3: «v» marks the file just chosen in the tree, not the file of an earlier selected block",
  "file actions went to the previously selected block's file",
  cased(THEMED_URL + "#diff/b2", {}, async (page) => {
    await page.waitForTimeout(400);
    await page.click('#tree [data-act="gofile"][data-f="2"]'); await page.waitForTimeout(500);
    await page.keyboard.press("v"); await settle(page);
    const viewed = await page.evaluate(() => [...document.querySelectorAll('#files [data-act="viewed"]')].filter((i) => i.checked).map((i) => i.dataset.f));
    return viewed.join() === "2" || `viewed files: ${viewed.join() || "none"}`;
  }));

test("review 4: a variant clicked right after typing an own answer wins, with its radio alone checked",
  "a fast click after typing could be lost, or leave the own answer in effect under a checked variant",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    await page.locator('#card-q3 input[data-act="pick"][data-opt=""]').click();
    await page.locator('#card-q3 textarea[data-act="text"]').pressSequentially("my own way");
    await page.locator('#card-q3 input[data-opt="status-quo"]').click(); await settle(page);
    const checked = await page.evaluate(() => [...document.querySelectorAll('#card-q3 input[data-act="pick"]')].filter((i) => i.checked).map((i) => i.dataset.opt));
    const answer = await text(page, '#card-q3 [data-answer="q3"]'), item = (await payload(page)).items.find((x) => x.item === "q3");
    return checked.join() === "status-quo" && /Keep the conversion in the reader/.test(answer) && item.variant?.id === "status-quo" && item.text === undefined && !(await page.locator('#card-q3 textarea[data-act="text"]').count())
      || `checked ${checked.join()}; «${answer}»; ${JSON.stringify(item)}`;
  }));

test("review 5: a sub-tab that hides the selected card clears the selection, its panel, its address and its keys",
  "the hidden Q3 stayed selected in the URL and the panel, and «o» toasted that it was brought into view",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    await page.click('[data-sub="finding"]'); await settle(page);
    await page.keyboard.press("o"); await settle(page);
    const toast = await page.locator("#toast").count() ? await text(page, "#toast") : "";
    const hash = new URL(page.url()).hash;
    return !/q3/.test(hash) && !/Q3/.test(await text(page, "#ctx-decisions")) && !/Q3/.test(toast) || `address ${hash}, toast «${toast}»`;
  }));

test("review 6: a filtered list drops a card once the action that took it out is done",
  "Clear in Done left an open card under «Done 0», and Undo defer one under «Deferred 0»",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.keyboard.press("f"); await settle(page);
    await page.click('[data-sub="done"]'); await settle(page);
    await page.click('#card-f1 [data-act="clear"]'); await settle(page);
    const done = { cards: await page.locator("#dec-list .card").count(), count: await text(page, '[data-subcount="done"]') };
    await page.click('[data-sub="all"]'); await page.click('#card-f2 [data-act="defer"]');
    await page.locator('#card-f2 textarea[data-act="reason"]').fill("after the release"); await page.click('#card-f2 [data-act="defer-save"]');
    await page.click('[data-sub="deferred"]'); await settle(page);
    const compact = page.locator('#card-f2 [data-act="selcard"]');
    if (await compact.isVisible()) await compact.click();
    await page.click('#card-f2 [data-act="undefer"]'); await settle(page);
    const deferred = { cards: await page.locator("#dec-list .card").count(), count: await text(page, '[data-subcount="deferred"]') };
    return done.cards === 0 && done.count === "0" && deferred.cards === 0 && deferred.count === "0" || `Done ${JSON.stringify(done)}, Deferred ${JSON.stringify(deferred)}`;
  }));

test("review 7: the newest explicit choice wins over an older filter that would hide it",
  "after the kept-blocks filter from Coverage, R1's «Show in Code» landed with «Any requirement»",
  cased(THEMED_URL + "#details/coverage", {}, async (page) => {
    await page.click('[data-act="set-diff"][data-set="assumed"]'); await page.waitForTimeout(400);
    await page.goto(THEMED_URL + "#summary/r1"); await page.waitForSelector(".tabbar"); await settle(page);
    await page.click('#ctx-summary [data-act="req-diff"]'); await page.waitForTimeout(500);
    const req = await page.getAttribute('#req-pop [aria-pressed="true"]', "data-req"), tokens = await text(page, "#unit-token").catch(() => "");
    return req === "1" && !/Kept/.test(tokens) && /diff\/b2/.test(page.url()) || `requirement «${req}», tokens «${tokens}», ${page.url()}`;
  }));

test("review 8: a file's header and tree mark count a deferred item as deferred, never as decided",
  "the header read «1 decision decided» for a deferred finding",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.click('#card-f1 [data-act="defer"]'); await page.locator('#card-f1 textarea[data-act="reason"]').fill("later");
    await page.click('#card-f1 [data-act="defer-save"]');
    await page.keyboard.press("g"); await page.keyboard.press("f"); await page.click('[data-act="mode"][data-mode="all"]'); await page.waitForTimeout(300);
    const header = await text(page, "#file-1 .meta"), mark = await page.getAttribute('#tree [data-f="1"] .mark', "title");
    return /1 deferred/.test(header) && !/decided/.test(header) && /deferred/.test(mark) && !/decided/.test(mark) || `header «${header}», mark «${mark}»`;
  }));

test("review 9: an entered answer stays «Answered», unverified, in its compact row and in progress, and a child answered under an open parent says it waits",
  "an evidence answer read «Decided», and the waiting-for-parent indication was gone",
  cased(THEMED_URL + "#decisions/q2", {}, async (page) => {
    await page.keyboard.press("o"); await page.keyboard.type("the display reads it"); await page.keyboard.press("Control+Enter"); await settle(page);
    const tag = await statusOf(page, "q2"), compact = await text(page, '#card-q2 [data-compact-answer="q2"]'), progress = await page.getAttribute("#progress > span[title]", "title");
    await page.locator('#card-q4 input[data-opt="narrow"]').check(); await settle(page);
    const waiting = await text(page, '#card-q4 [data-waiting="q4"]');
    return tag === "Answered" && /not verified/.test(compact) && /requests answered 1 of 3, not verified/.test(progress) && /Depends on Q3, still open/.test(waiting)
      || `tag ${tag}; compact «${compact}»; progress «${progress}»; waiting «${waiting}»`;
  }));

test("Summary opens with the verdict, its recommendation and the next step; the change's size is said once, in the masthead, and the requirements to confirm are counted apart",
  "a card of file, line and block counts came first and repeated the masthead, the verdict sat below it at body size, the legend listed verdicts with no lines, and «1 fails» beside «does its task» hid that an author's claim failed (the page's audit, 2026-11-29)",
  cased(THEMED_URL, {}, async (page) => {
    const order = await page.evaluate(() => [".lead", ".rec", "#start-btn", ".glance", "#summary-reqs"].map((s) => document.querySelector(`#panel-summary ${s}`)?.getBoundingClientRect().top ?? -1));
    const lead = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector("#panel-summary .lead")).fontSize));
    const legend = await page.locator(".glance .legend > span").allInnerTexts(), reqs = await text(page, ".glance .reqline"), kicker = await text(page, ".kicker");
    const counted = await page.locator("#panel-summary .stat b").allInnerTexts();
    return order.every((y, i) => y >= 0 && (i === 0 || y > order[i - 1])) && lead >= 20 && legend.length === 3 && !legend.some((t) => /remove|Reviewer/.test(t))
      && /Established/.test(reqs) && /To confirm/.test(reqs) && /3 files \(2 new\)/.test(kicker) && counted.length === 1
      || JSON.stringify({ order, lead, legend, reqs, kicker, counted });
  }));

test("Summary points to the upcoming decision, the proposed design and the changed rows for each verdict",
  "the first action had no visible destination and verdict counts did not lead to their source",
  cased(THEMED_URL + "#summary", {}, async (page) => {
    const next = await text(page, "#upcoming"), design = await text(page, "#ctx-summary .design-overview");
    await page.click("#start-btn"); await settle(page);
    if (!next.includes("Q3") || !page.url().endsWith("#decisions/q3") || !design.includes(record.target)) return JSON.stringify({ next, design, url: page.url() });
    await page.click("#tab-summary"); await page.click('.legend [data-set="fix"]'); await settle(page);
    await page.click('[data-act="show-lines"]'); await settle(page);
    const filtered = await page.locator("#files tr.r").count();
    await page.click('[data-act="set-clear"]'); await settle(page);
    const all = await page.locator("#files tr.r").count();
    return filtered === 8 && all === 24 || JSON.stringify({ filtered, all });
  }));

test("a narrow requirement row keeps the code link visible and provides a return from context",
  "the code link was outside the viewport and context opened below the entire report",
  cased(RU_URL + "#summary", { viewport: { width: 375, height: 812 } }, async (page) => {
    const row = page.locator('tr[data-sel="req:1"]'), link = await row.locator('[data-act="req-diff"]').boundingBox();
    await row.locator(".id").click();
    const inPanel = await page.evaluate(() => document.activeElement?.dataset.act === "back-req");
    await page.keyboard.press("Enter");
    const back = await row.evaluate((el) => el === document.activeElement && el.getAttribute("aria-selected") === "true");
    await row.locator('[data-act="req-diff"]').click(); await settle(page);
    const inDiff = await page.evaluate(() => document.querySelector("#files").contains(document.activeElement));
    return link.x + link.width <= 375 && inPanel && back && inDiff || JSON.stringify({ link, inPanel, back, inDiff });
  }));

test("review 10: the Summary's verdict bar and its legend are in one unit, or both are labelled",
  "the bar measured lines while the legend counted blocks",
  cased(THEMED_URL, {}, async (page) => {
    const legend = await text(page, ".glance .legend");
    return /keep 1 block, 3 lines/.test(legend) && /fix 1 block, 8 lines/.test(legend) && /question 1 block, 13 lines/.test(legend) || `legend «${legend}»`;
  }));

test("review 11: the sticky file header sits right below the toolbar as the toolbar grows with a filter token, at 1160 px, where the bar holds one row before the token in any font",
  "the toolbar's height was measured once, so a toolbar that wrapped after a filter token hid the file header; at 1024 px a wider font wrapped the bar before the token, and the units table ran under the context panel (CI's first browser run)",
  cased(BIG_URL + "#diff", { viewport: { width: 1160, height: 800 } }, async (page) => {
    await page.waitForTimeout(300);
    const before = await page.evaluate(() => document.querySelector(".toolbar").offsetHeight);
    await page.goto(BIG_URL + "#details/structure"); await page.waitForSelector(".tabbar");
    await page.click('#det-body [data-act="unit-diff"]'); await page.waitForTimeout(500);
    // a file well down the page, scrolled to 60 px above the toolbar's bottom: its header sticks right there
    const r = await page.evaluate(() => {
      const bar = document.querySelector(".toolbar"), file = document.querySelectorAll("#files .file")[3];
      window.scrollBy(0, file.getBoundingClientRect().top - bar.getBoundingClientRect().bottom + 60);
      return { grew: bar.offsetHeight, head: file.querySelector(".fh").getBoundingClientRect().top, bottom: bar.getBoundingClientRect().bottom };
    });
    return r.grew > before && Math.abs(r.head - r.bottom) <= 1 || JSON.stringify({ before, ...r });
  }));

test("review 11b: a units table wider than its column scrolls inside it, never under the context panel, whatever the font",
  "at 1024 px CI's wider font pushed the table's Show in Code under the context panel, where no click reached it (CI's first browser run)",
  cased(BIG_URL + "#details/structure", { viewport: { width: 1024, height: 800 },
    init: () => document.addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = "body { letter-spacing: .12em; }"; document.head.append(s); }) }, async (page) => {
    await settle(page);
    const r = await page.evaluate(() => { const w = document.querySelector("#det-body .tbl-scroll"), a = document.querySelector("#ctx-details").getBoundingClientRect();
      return { right: Math.round(w.getBoundingClientRect().right), panel: Math.round(a.left), scrolls: w.scrollWidth > w.clientWidth }; });
    await page.click('#det-body [data-act="unit-diff"]', { timeout: 3000 }); await settle(page);
    const tab = await page.evaluate(() => document.querySelector('.tabbar [aria-selected="true"]')?.textContent.trim());
    return r.right <= r.panel && r.scrolls && /^Diff/.test(tab ?? "") || JSON.stringify({ ...r, tab });
  }));

test("review 12: the keys help opens at its top, and the sub-tabs at 1024 px show every tab",
  "the help opened scrolled to its Close button, and clipped sub-tabs had no visible way on",
  cased(THEMED_URL + "#decisions", { viewport: { width: 1024, height: 600 } }, async (page) => {
    await page.keyboard.press("?"); await settle(page);
    const help = await page.evaluate(() => { const d = document.querySelector("#keys-dialog"); return { top: d.scrollTop, focus: document.activeElement.id }; });
    await page.keyboard.press("Escape");
    const tabs = await page.evaluate(() => { const seg = document.querySelector("#dec-seg"), box = seg.getBoundingClientRect();
      return { clipped: seg.scrollWidth > seg.clientWidth + 1, outside: [...seg.children].filter((b) => b.getBoundingClientRect().right > box.right + 1).length }; });
    return help.top === 0 && help.focus === "keys-h" && !tabs.clipped && !tabs.outside || JSON.stringify({ help, tabs });
  }));

test("review 14: one paragraph editor at a time — opening another keeps the first one's text as its draft — and Save stores the text of the editor it belongs to",
  "with two editors open, Save gave the second paragraph the first editor's text and lost the second's",
  cased(THEMED_URL + "#decisions/f2", {}, async (page) => {
    await page.locator('#card-f2 [data-anchor="f2/what"] .pc-btn').click({ force: true }); await page.locator(".pc-input").first().fill("on what");
    await page.locator('#card-f2 [data-anchor="f2/fix"] .pc-btn').click({ force: true }); await settle(page);
    const open = await page.locator(".pc-input").evaluateAll((els) => [...new Set(els.map((el) => el.dataset.anchor))]);
    await page.locator('#card-f2 [data-anchor="f2/fix"] .pc-input').fill("on the fix"); await page.locator('#card-f2 [data-anchor="f2/fix"] [data-act="pc-save"]').click(); await settle(page);
    const saved = Object.fromEntries((await payload(page)).paragraphComments.map((x) => [`${x.item}/${x.field}`, x.text]));
    await page.locator('#card-f2 [data-anchor="f2/what"] [data-act="pc-open"]').first().click({ force: true }); await settle(page);
    const draft = await page.locator('#card-f2 [data-anchor="f2/what"] .pc-input').inputValue();
    return open.join() === "f2/fix" && saved["f2/fix"] === "on the fix" && !("f2/what" in saved) && draft === "on what" || JSON.stringify({ open, saved, draft });
  }));

test("review 15: an own answer typed just before a reload is the answer after it",
  "the answer was written 120 ms after the last keystroke, so a reload at once brought back the previous one",
  cased(THEMED_URL + "#decisions/q2", {}, async (page) => {
    const field = page.locator('#card-q2 textarea[data-act="text"]');
    await field.fill("the earlier answer"); await field.blur(); await settle(page);
    await page.evaluate(() => { const t = document.querySelector('#card-q2 textarea[data-act="text"]'); t.focus(); t.value = "the latest answer"; t.dispatchEvent(new Event("input", { bubbles: true })); location.reload(); });
    await page.waitForSelector(".tabbar"); await settle(page);
    const q2 = (await payload(page)).items.find((x) => x.item === "q2");
    return q2.text === "the latest answer" || JSON.stringify(q2);
  }));

test("a deferred response survives an empty submit and dependent decisions retain their condition",
  "a blank editor erased the deferral and its draft, and a deferred parent made a conditional answer look final",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const defer = async (item) => {
      await page.click(`#card-${item} [data-act="defer"]`);
      await page.fill(`#card-${item} [data-act="reason"]`, "needs review");
      await page.click(`#card-${item} [data-act="defer-save"]`);
    };
    const field = '#card-q1 textarea[data-act="text"]';
    await page.fill(field, "my draft"); await page.locator(field).blur(); await settle(page);
    await defer("q1");
    await page.reload(); await page.waitForSelector("#card-q1");
    await page.press(field, "Control+Enter");
    await page.locator('#card-q4 [data-act="pick"][data-opt]').first().click();
    await defer("q3");
    const items = (await payload(page)).items, q1 = items.find((x) => x.item === "q1"), q4 = items.find((x) => x.item === "q4");
    return q1.status === "deferred" && q1.reason === "needs review" && q1.draft?.text === "my draft" && q4.waiting_for_parent === "q3"
      && /Q4: .*deferred decision Q3/.test(await exported(page)) || JSON.stringify({ q1, q4 });
  }));

test("review 16: a recorded place is copied as recorded — its side, its line and that side's revision",
  "«src/invoices/archive.js:2 (base)» was copied as the head's line 3",
  cased(BASE_URL + "#decisions/i1", { init: () => { Object.defineProperty(navigator, "clipboard", { value: { writeText: (t) => { window.copied = t; return Promise.resolve(); } } }); } }, async (page) => {
    await page.locator('#ctx-decisions .excerpt:not([data-ex]) .ex-more button', { hasText: "Copy" }).click(); await settle(page);
    const copied = await page.evaluate(() => window.copied);
    return copied === "src/invoices/archive.js:2 (base HEAD~1)" || `copied «${copied}»`;
  }));

test("review 17: the text export says which parent a deferred child waits for, as the JSON does",
  "a deferred child's row dropped its parent condition from the text",
  cased(THEMED_URL + "#decisions/q4", {}, async (page) => {
    await page.click('#card-q4 [data-act="defer"]'); await page.locator('#card-q4 textarea[data-act="reason"]').fill("after the release"); await page.click('#card-q4 [data-act="defer-save"]'); await settle(page);
    const q4 = (await payload(page)).items.find((x) => x.item === "q4"), t = await exported(page);
    return q4.waiting_for_parent === "q3" && /Q4: after the release · conditional on Q3, which is still open/.test(t) || JSON.stringify({ q4, line: t.split("\n").find((l) => l.includes("Q4")) });
  }));

test("review 18: an address that opens Comments clears the selected card from the panel and the keys, as the sub-tab does",
  "#decisions/f1 then #decisions/comments kept «Context for F1», and «f» answered it «in view»",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.evaluate(() => { location.hash = "#decisions/comments"; }); await page.waitForTimeout(200); await settle(page);
    const panel = await text(page, "#ctx-decisions");
    await page.keyboard.press("f"); await settle(page);
    const toast = await page.locator("#toast").isVisible() ? await text(page, "#toast") : "", f1 = (await payload(page)).items.find((x) => x.item === "f1");
    return !/F1/.test(panel) && !/F1/.test(toast) && f1.status === "open" || JSON.stringify({ panel: panel.slice(0, 80), toast, f1: f1.status });
  }));

test("review 13: Back returns from a cross-entity jump, and j steps leave no history",
  "every place replaced the address, so Back left the page",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.click('#card-f1 [data-act="item-diff"]'); await page.waitForTimeout(400);
    const there = page.url();
    await page.keyboard.press("j"); await page.waitForTimeout(300); await page.keyboard.press("k"); await page.waitForTimeout(300);
    await page.goBack(); await page.waitForTimeout(300);
    return /diff\/b2$/.test(there) && /decisions\/f1$/.test(page.url()) && await page.getAttribute("#tab-decisions", "aria-selected") === "true" || `${there} → back → ${page.url()}`;
  }));

// ---- the feedback on PR #108: each a case that fails on 0.43.0
test("feedback 3: an answer to an evidence request is not a decision: «Decided» counts the choices, and the requests are counted apart, unverified, wherever progress is said",
  "«not checked yet» typed as an evidence answer was counted in «Decided»",
  cased(THEMED_URL + "#decisions/q1", {}, async (page) => {
    await page.keyboard.press("o"); await page.keyboard.type("not checked yet"); await page.keyboard.press("Control+Enter"); await settle(page);
    // the themed record's choices: Q3, Q4 (while Q3 is open), F1, F2 and I1; its requests: Q1, Q2 and Q5
    const said = { bar: await page.getAttribute("#progress > span[title]", "title"), export: (await exported(page)).split("\n").find((l) => /Decided/.test(l)) ?? "" };
    await page.keyboard.press("g"); await page.keyboard.press("s"); await settle(page); said.summary = await text(page, "#sum-progress");
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint"))); said.print = await text(page, "#print .static header p:last-child");
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    const wrong = Object.entries(said).filter(([where, t]) => !(where === "summary" ? /^0 of 5 decided/.test(t) : /Decided 0 of 5/.test(t)) || !/requests answered 1 of 3, not verified/.test(t));
    await page.keyboard.press("g"); await page.keyboard.press("d"); await settle(page);
    const note = await text(page, "#dec-note");
    if (!/0 decided · 1 answered/.test(note)) wrong.push(["note", note]);
    // the bar itself is short: the choices decided, and the rest in its title
    const bar = await text(page, "#progress");
    return !wrong.length && /^Decided 0 of 5 · Files viewed/.test(bar) || JSON.stringify({ ...said, shown: bar });
  }));

test("feedback 3: at 1024 px the top bar fits on every tab, in English and in Russian, before and after a request is answered",
  "the requests' count made the bar's progress so long that the whole page scrolled sideways",
  async () => {
    const out = [];
    for (const url of [THEMED_URL, RU_URL]) {
      const o = await open(url + "#decisions/q1", { viewport: { width: 1024, height: 800 } });
      try {
        const wide = async (when) => { for (const tab of ["summary", "decisions", "diff", "details"]) {
          await o.page.click(`#tab-${tab}`); await settle(o.page);
          const m = await o.page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
          if (m[0] > m[1]) out.push({ url: url.slice(-20), when, tab, m });
        } };
        await wide("unanswered");
        await o.page.click("#tab-decisions"); await o.page.keyboard.press("o"); await o.page.keyboard.type("seen"); await o.page.keyboard.press("Control+Enter"); await settle(o.page);
        await wide("answered");
      } finally { await o.close(); }
    }
    return !out.length || JSON.stringify(out);
  });

// The themed record with its conditional question Q4 on a block of its own, so it counts in the Diff tab.
const CHILD_URL = render("child-block", (() => { const r = structuredClone(record); r.blocks[1] = { ...r.blocks[1], questions: [4] }; return r; })());
test("the Diff tab's open count follows a parent's answer that restores a conditional question, as a fresh load counts it",
  "the badge was counted from the walk before the walk was rebuilt, so it kept the count from before the answer",
  cased(CHILD_URL + "#decisions", {}, async (page) => {
    await page.locator('#card-q3 input[data-opt="status-quo"]').check(); await settle(page);
    await page.click("#tab-summary"); await settle(page); await page.click("#tab-decisions"); await settle(page);
    await page.locator('#card-q3 input[data-opt="extend"]').check(); await settle(page);
    const live = await text(page, "#badge-diff");
    await page.reload(); await page.waitForSelector(".tabbar"); await settle(page);
    const fresh = await text(page, "#badge-diff");
    return live === fresh || `live ${live}, after a reload ${fresh}`;
  }));

test("feedback 4: Esc closes the purpose menu and says so to assistive technology, as a click outside it does",
  "Esc hid the menu and left aria-expanded true",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.click("#purpose-btn"); const opened = await page.getAttribute("#purpose-btn", "aria-expanded");
    await page.keyboard.press("Escape");
    const hidden = await page.locator("#purpose-pop .pop-menu").isHidden(), after = await page.getAttribute("#purpose-btn", "aria-expanded");
    return opened === "true" && hidden && after === "false" || JSON.stringify({ opened, hidden, after });
  }));

test("feedback 1: every group heading counts the open cards listed under it, after a parent's answer retires its child",
  "the heading kept the open count from before the answer, while the sub-tab's count moved",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    await page.locator('#card-q3 input[data-opt="status-quo"]').check(); await settle(page);
    const groups = await page.evaluate(() => [...document.querySelectorAll("#dec-list h2.group-h")].map((h) => {
      const cards = [...h.nextElementSibling.querySelectorAll(".card")];
      return { heading: h.textContent.replace(/\s+/g, " ").trim(), open: cards.filter((c) => c.querySelector(`[data-status="${c.dataset.card}"]`)?.textContent.trim() === "Open").length };
    }));
    const wrong = groups.filter((g) => +(/(\d+) open/.exec(g.heading)?.[1] ?? NaN) !== g.open);
    return groups.length && !wrong.length || JSON.stringify(groups);
  }));

test("feedback 2: under a filter, a question's note in the code says how many blocks one answer covers in all and how many the filter shows",
  "the note counted only the blocks the filter left, so one answer seemed to cover less than it does",
  cased(BIG_URL + "#diff", {}, async (page) => {
    await page.fill("#file-q", "part7.js"); await page.waitForTimeout(400);
    const all = big.blocks.filter((b) => b.questions?.includes(1)).length, shown = big.blocks.filter((b) => b.questions?.includes(1) && b.path.endsWith("part7.js")).length;
    const note = await text(page, '.note-item[data-item="q1"] .pills');
    return shown < all && note.includes(`all ${all} blocks`) && note.includes(`${shown} shown`) || `all ${all}, shown ${shown}: «${note}»`;
  }));

test("feedback 5: saved data the page cannot read is never written over unasked: the first save shows it to copy, and only an explicit choice saves over it",
  "the next answer replaced the unreadable data and cleared the warning, with no confirmation and no copy",
  cased(THEMED_URL + "#decisions/f1", { init: () => {
    const get = Storage.prototype.getItem, set = Storage.prototype.setItem; window.__writes = [];
    Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") && !window.__writes.length ? "{broken" : get.call(this, key); };
    Storage.prototype.setItem = function (key, value) { if (key.startsWith("review-report:")) window.__writes.push(value); return set.call(this, key, value); };
  } }, async (page) => {
    const writes = () => page.evaluate(() => window.__writes.length);
    const shown = await page.locator("#storage").isVisible();
    await page.keyboard.press("f"); await settle(page);
    const dialog = await page.locator("#unreadable-dialog").evaluate((d) => d.open), raw = await page.locator("#unreadable-text").inputValue(), afterAnswer = await writes();
    await page.keyboard.press("Escape"); await settle(page);
    const status = await statusOf(page, "f1"), still = await page.locator("#storage").isVisible(), afterClose = await writes();
    await page.click('#storage [data-act="unreadable-show"]'); await page.click('[data-act="unreadable-replace"]'); await settle(page);
    const saved = await page.evaluate(() => window.__writes.at(-1)), gone = await page.locator("#storage").isHidden();
    return shown && dialog && raw === "{broken" && afterAnswer === 0 && afterClose === 0 && status === "Decided" && still && /"f1"/.test(saved ?? "") && gone
      || JSON.stringify({ shown, dialog, raw, afterAnswer, afterClose, status, still, saved, gone });
  }));

test("feedback 5: while saved data cannot be read, typing is never cut off, the page says the answers are only in its memory, the dialog comes once and leaving asks first",
  "the dialog opened after the first typed letter and swallowed the rest; the wording, the warning on leaving and the single offer were untested",
  async () => {
    const o = await open(THEMED_URL + "#decisions/q1", { init: () => {
      const get = Storage.prototype.getItem;
      Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") ? "{broken" : get.call(this, key); };
    } });
    try {
      const page = o.page, isOpen = () => page.locator("#unreadable-dialog").evaluate((d) => d.open);
      await page.keyboard.press("o");
      for (const ch of "not checked yet") { await page.keyboard.type(ch); await page.waitForTimeout(150); }
      const whileTyping = await isOpen();
      await page.keyboard.press("Control+Enter"); await page.waitForTimeout(200);
      const afterLeaving = await isOpen(), answer = await text(page, '#card-q1 [data-answer="q1"]');
      await page.keyboard.press("Escape"); await settle(page);
      const focus = await page.evaluate(() => document.activeElement?.tagName);
      await page.locator('#card-q3 input[data-opt="status-quo"]').check(); await page.waitForTimeout(200);
      const again = await isOpen(), memory = await text(page, "#dec-note");
      let asked = false;
      page.on("dialog", async (d) => { asked = d.type() === "beforeunload"; await d.dismiss(); });
      await page.close({ runBeforeUnload: true }); await new Promise((r) => setTimeout(r, 500));
      return !whileTyping && afterLeaving && /not checked yet/.test(answer) && focus !== "BODY" && !again && /only in this page's memory/.test(memory) && asked
        || JSON.stringify({ whileTyping, afterLeaving, answer, focus, again, memory, asked });
    } finally { await o.close(); }
  });

test("feedback 6: with JavaScript a long path in a card's text wraps too, and no tab scrolls sideways on a desktop viewport",
  "a long path as code in a finding widened Decisions at 1280 px",
  async () => {
    const out = [];
    for (const width of [1440, 1280, 1024]) {
      const o = await open(LONG_URL + "#decisions", { viewport: { width, height: 900 } });
      try { for (const tab of ["summary", "decisions", "diff", "details"]) {
        await o.page.click(`#tab-${tab}`); await settle(o.page);
        const m = await o.page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        if (m[0] > m[1]) out.push({ width, tab, m });
      } } finally { await o.close(); }
    }
    return !out.length || JSON.stringify(out);
  });

test("feedback 6: without JavaScript a path longer than the window wraps, and the document does not scroll sideways",
  "a long path widened the whole document on a desktop viewport",
  async () => {
    const out = {};
    for (const width of [1440, 1024]) {
      const o = await open(LONG_URL, { js: false, viewport: { width, height: 900 } });
      try { out[width] = await o.page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth })); }
      finally { await o.close(); }
    }
    return Object.values(out).every((m) => m.scroll <= m.client) || JSON.stringify(out);
  });

test("feedback 6: without JavaScript a file's long path wraps in its header, and ordinary words in tables stay whole",
  "the path was clipped in the file's header, and wrapping anywhere broke words such as «readArchive» in the units table",
  async () => {
    const out = {};
    const o = await open(LONG_URL, { js: false, viewport: { width: 1024, height: 900 } });
    try { out.header = await o.page.evaluate(() => { const h = document.querySelector(".sfile h3"); return [h.scrollWidth, h.clientWidth]; }); }
    finally { await o.close(); }
    for (const [name, url] of [["en", THEMED_URL], ["ru", RU_URL]]) {
      const p = await open(url, { js: false, viewport: { width: 1024, height: 900 } });
      try {
        // every occurrence in a table is one box on one line
        out[name] = await p.page.evaluate((words) => words.map((word) => {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), boxes = [];
          for (let t = walker.nextNode(); t; t = walker.nextNode()) {
            if (!t.parentElement.closest("table")) continue;
            for (let i = t.data.indexOf(word); i >= 0; i = t.data.indexOf(word, i + 1)) {
              const r = document.createRange(); r.setStart(t, i); r.setEnd(t, i + word.length); boxes.push(r.getClientRects().length);
            }
          }
          return [word, boxes];
        }), ["readArchive", name === "ru" ? "Обязанности" : "Jobs"]);
      } finally { await p.close(); }
    }
    return out.header[0] <= out.header[1] && [...out.en, ...out.ru].every(([, boxes]) => boxes.length && boxes.every((k) => k === 1)) || JSON.stringify(out);
  });

// ---- a decision whose variants combine
// The themed record with Q3's variants combining, recommended together, the only open item of block B3: Q4 applies
// while «extend» is among those chosen.
const MULTI = (() => {
  const r = structuredClone(record); r.questions[2].multiple = true; r.blocks[2].questions = [3];
  r.questions[2].recommendation = { ...r.questions[2].recommendation, variant: undefined, variants: ["status-quo", "extend"] };
  return r;
})();
const MULTI_URL = render("multiple", MULTI);
test("a decision whose variants combine takes several: checkboxes on the card and in the code, its child applies while a listed variant is among them, and the export names them all",
  "a decision could take one variant only, so a combination had to be written in the owner's own words",
  cased(MULTI_URL + "#diff/b3", {}, async (page) => {
    await settle(page);
    const pills = await page.locator('#panel-diff [data-choice="q3"] [data-act="pick"]:not([data-opt=""])').evaluateAll((els) => els.map((el) => el.getAttribute("role")));
    const codeHint = await text(page, '#panel-diff [data-choice="q3"]');
    // in the code's margin the note stays after the first variant, so a second can be taken there too
    await page.click('#panel-diff [data-choice="q3"] [data-opt="status-quo"]'); await settle(page);
    await page.click('#panel-diff [data-choice="q3"] [data-opt="extend"]', { timeout: 3000 }); await settle(page);
    const codeAnswer = await page.evaluate(() => [...document.querySelectorAll('[data-answer="q3"]')].map((el) => el.textContent).join("|"));
    await page.evaluate(() => localStorage.clear());
    await page.goto(MULTI_URL + "#decisions/q3"); await page.waitForSelector(".tabbar"); await settle(page);
    const boxes = await page.locator('#card-q3 input[data-act="pick"]:not([data-opt=""])').evaluateAll((els) => els.map((el) => el.type));
    const group = await page.getAttribute("#card-q3 .opts", "role"), recs = await page.locator("#card-q3 .opts .rec-mark").count();
    const hint = await text(page, "#card-q3 .choice");
    await page.locator('#card-q3 input[data-opt="status-quo"]').check(); await settle(page);
    await page.locator('#card-q3 input[data-opt="extend"]').check(); await settle(page);
    const both = { q3: await statusOf(page, "q3"), answer: await text(page, '#card-q3 [data-answer="q3"]'), q4: await statusOf(page, "q4") };
    await page.locator('#card-q3 input[data-opt="extend"]').uncheck(); await settle(page);
    const one = { q4: await statusOf(page, "q4"), answer: await text(page, '#card-q3 [data-answer="q3"]') };
    await page.locator('#card-q3 input[data-opt="extend"]').check(); await settle(page);
    const data = await payload(page), q3 = data.items.find((x) => x.item === "q3"), said = (await exported(page)).split("\n").find((l) => /^- Q3/.test(l)) ?? "";
    const ok = boxes.length === 2 && boxes.every((t) => t === "checkbox") && /One or more may be chosen/.test(hint) && group === "group" && recs === 2
      && /One or more may be chosen/.test(codeHint)
      && both.q3 === "Decided" && /Keep the conversion in the reader, Move it to a display unit/.test(both.answer) && both.q4 === "Open"
      && one.q4 === "Not applicable" && !/Move it/.test(one.answer)
      && JSON.stringify(q3.variants?.map((v) => v.id)) === '["status-quo","extend"]' && q3.variant === undefined
      && /Keep the conversion in the reader, Move it to a display unit/.test(said)
      && pills.length === 2 && pills.every((role) => role === "checkbox") && /Keep the conversion in the reader, Move it to a display unit/.test(codeAnswer);
    return ok || JSON.stringify({ said, pills, codeHint: codeHint.slice(0, 60), codeAnswer, boxes, group, recs, hint: hint.slice(0, 60), both, one, q3 });
  }));

test("Enter on a decision whose variants combine opens its answer, as on any card",
  "Enter looked for a radio only, so a card of checkboxes kept the focus",
  cased(MULTI_URL + "#decisions/q3", {}, async (page) => {
    await page.locator("#card-q3").focus(); await page.keyboard.press("Enter"); await settle(page);
    const focus = await page.evaluate(() => [document.activeElement?.tagName, document.activeElement?.type, document.activeElement?.closest("article")?.id]);
    return focus[0] === "INPUT" && focus[1] === "checkbox" && focus[2] === "card-q3" || JSON.stringify(focus);
  }));

test("an evidence request says that what is not checked yet is deferred with that reason, since an answer counts as done",
  "«not checked yet» typed as an evidence answer read as done and folded its blocks",
  cased(THEMED_URL + "#decisions/q1", {}, async (page) => {
    const evidence = await text(page, "#card-q1 .choice"), fact = await text(page, "#card-q2 .choice");
    return /not checked yet/i.test(evidence) && /defer/i.test(evidence) && !/not checked yet/i.test(fact) || JSON.stringify({ evidence: evidence.slice(0, 200), fact: fact.slice(0, 120) });
  }));

test("without JavaScript a decision whose variants combine says so, and marks each variant recommended together",
  "the document gave no sign that several variants could be taken, nor which the reviewer recommends together",
  async () => {
    const o = await open(MULTI_URL, { js: false });
    try {
      const q3 = await o.page.evaluate(() => document.querySelector('[id="decisions/q3"]').innerText);
      const marks = (q3.match(/the reviewer recommends this/g) ?? []).length;
      return /One or more may be chosen/.test(q3) && marks === 2 || JSON.stringify({ marks, q3: q3.slice(0, 300) });
    } finally { await o.close(); }
  });

// ---- record values as text
// ---- reading space and controls (PR 109: C1, C3, C4, C5)
test("the Diff toolbar's controls share one height and one type size, and none is a native select",
  "buttons, the segment, the menus and the filter differed in height and type, and the selects' menus were the system's",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    const m = await page.evaluate(() => [...document.querySelectorAll(".toolbar > *:not(.findbar)")].filter((e) => e.getClientRects().length && e.id !== "unit-token" && e.id !== "pos")
      .map((e) => { const c = e.matches("button, input") ? e : e.querySelector("button, input"); return { h: Math.round(e.getBoundingClientRect().height), fs: getComputedStyle(c).fontSize }; }));
    const selects = await page.locator("#panel-diff select").count();
    return m.length > 5 && new Set(m.map((x) => x.h)).size === 1 && new Set(m.map((x) => x.fs)).size === 1 && !selects || JSON.stringify({ m, selects });
  }));

test("the requirement filter is a menu with every requirement's whole text; picking one filters the code and says so on its button",
  "a native select cut each requirement to 48 characters",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.click("#req-btn");
    const items = await page.locator('#req-pop [data-act="req-pick"]').allInnerTexts(), whole = items.some((t) => t.includes(record.requirements[0].text));
    await page.locator('#req-pop [data-act="req-pick"][data-req="1"]').click(); await settle(page);
    const btn = await text(page, "#req-btn"), open = await page.locator("#req-pop .pop-menu").isVisible(), focused = await page.evaluate(() => document.activeElement?.id);
    await page.click("#req-btn"); await page.keyboard.press("Escape");
    const closed = !(await page.locator("#req-pop .pop-menu").isVisible()) && await page.getAttribute("#req-btn", "aria-expanded") === "false";
    await page.click("#req-btn"); await page.keyboard.press("End");
    const last = await page.evaluate(() => document.activeElement?.dataset.req);
    await page.keyboard.press("Home"); await page.keyboard.press("ArrowDown");
    const second = await page.evaluate(() => document.activeElement?.dataset.req);
    await page.locator("#file-q").focus(); await settle(page);
    const left = !(await page.locator("#req-pop .pop-menu").isVisible());
    return whole && /R1/.test(btn) && !open && focused === "req-btn" && closed && last === "3" && second === "1" && left || JSON.stringify({ items, btn, open, focused, closed, last, second, left });
  }));

test("× at the top right closes the keys, the export and the Diff panel, whether a block is selected or not",
  "a text Close sat among the export's actions, and the Code panel had none while nothing was selected",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    const r = {};
    await page.click('[data-act="keys"]'); await page.click("#keys-dialog .x"); r.keys = await page.locator("#keys-dialog").evaluate((d) => d.open);
    await page.click('.mh-right [data-act="export"]'); await page.click("#export-dialog .x"); r.export = await page.locator("#export-dialog").evaluate((d) => d.open);
    await page.click('.toolbar [data-act="ctx"]'); await page.click("#ctx-diff .x"); r.empty = await page.locator("#ctx-diff").isVisible();
    await settle(page); r.focus = await page.evaluate(() => document.activeElement?.dataset.act);
    await page.goto(THEMED_URL + "#diff/b2"); await page.waitForSelector(".tabbar"); await settle(page);
    await page.click('.toolbar [data-act="ctx"]'); await page.click("#ctx-diff .x"); r.selected = await page.locator("#ctx-diff").isVisible();
    return !r.keys && !r.export && !r.empty && !r.selected && r.focus === "ctx" || JSON.stringify(r);
  }));

test("Changes only counts and shows the filtered rows, then restores the review and the pending line comment",
  "file filters still showed the whole report's totals, and decision cards obscured which lines changed",
  cased(RU_URL + "#diff", {}, async (page) => {
    const toggle = page.locator('[data-act="show-lines"]');
    const choose = async (purpose) => {
      await page.click("#purpose-btn");
      for (const type of ["production", "tests"]) await page.locator(`[data-act="purpose"][value="${type}"]`).setChecked(purpose === type);
      await page.keyboard.press("Escape"); await settle(page);
    };
    const rows = () => page.locator("#files tr.r").evaluateAll((rs) => rs.map((r) => r.dataset.lk));
    await choose("tests");
    const totals = await toggle.textContent();
    const numbers = page.locator("#files .lnb");
    await numbers.first().click(); await page.fill("#lc-input", "unfinished");
    await numbers.nth(1).click(); await numbers.first().click();
    if ((await payload(page)).lineComments.length) return "a draft was exported before saving";
    await toggle.click(); await settle(page);
    const tests = await rows(), hidden = await page.locator("#files .note, #files .lc, #files .done-line").count();
    await choose("production");
    const production = await rows(), counts = await toggle.textContent();
    await choose(null); const empty = await page.locator("#files .empty").isVisible();
    await choose("tests"); await toggle.click(); await settle(page);
    const draft = await page.inputValue("#lc-input"), cards = await page.locator("#files .note").count();
    return /Только изменения.*\+21.*−0/.test(totals) && tests.length === 21 && tests.every((key) => /^[12]:\+/.test(key))
      && !hidden && production.join() === "0:+2,0:-3,0:+4" && /\+2.*−1/.test(counts) && empty && draft === "unfinished" && cards > 0
      || JSON.stringify({ totals, tests, hidden, production, counts, empty, draft, cards });
  }));

test("the file tree resizes with the pointer and keyboard, remembers its width and leaves narrow screens alone",
  "the file tree could only be hidden, so long names stayed clipped",
  cased(LONG_URL + "#diff", {}, async (page) => {
    const grip = page.getByRole("separator", { name: "File tree width" });
    const width = () => page.locator("#tree").evaluate((el) => el.offsetWidth);
    const before = await width(), box = await grip.boundingBox(), x = box.x + box.width / 2, y = box.y + 45;
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 120, y); await page.mouse.up();
    const dragged = await width();
    await grip.press("ArrowLeft"); const chosen = await width();
    await page.reload(); await grip.waitFor(); await settle(page);
    const restored = await width();
    await page.click('.toolbar [data-act="ctx"]'); await grip.press("End"); await settle(page);
    const end = await width(), max = Number(await grip.getAttribute("aria-valuemax"));
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector("#files").clientWidth >= document.querySelector("#tree").clientWidth);
    await page.setViewportSize({ width: 1024, height: 800 }); await settle(page);
    const overlay = await grip.isHidden();
    return dragged === before + 120 && chosen < dragged && restored === chosen && end === max && fits && overlay
      || JSON.stringify({ before, dragged, chosen, restored, end, max, fits, overlay });
  }));

test("the file tree hides from its own head and comes back from the rail beside the code, focus following",
  "the toolbar's «Files» button hid the tree, and what it did was not obvious",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.waitForSelector('#tree [data-act="tree"]', { state: "visible" }); await page.click('#tree [data-act="tree"]'); await settle(page);
    const hidden = !(await page.locator("#tree").isVisible()) && await page.locator("#tree-rail").isVisible(), f1 = await page.evaluate(() => document.activeElement?.closest("#tree-rail") !== null);
    await page.reload(); await page.waitForSelector(".tabbar"); await settle(page);
    const kept = !(await page.locator("#tree").isVisible());
    await page.waitForSelector('#tree-rail [data-act="tree"]', { state: "visible", timeout: 5000 }).catch(() => {});
    if (!(await page.locator('#tree-rail [data-act="tree"]').isVisible())) return `after a reload the rail is not shown: tree ${await page.locator("#tree").isVisible()}`;
    await page.click('#tree-rail [data-act="tree"]'); await settle(page);
    const back = await page.locator("#tree").isVisible() && !(await page.locator("#tree-rail").isVisible()), f2 = await page.evaluate(() => document.activeElement?.closest("#tree") !== null);
    return hidden && f1 && kept && back && f2 || JSON.stringify({ hidden, f1, kept, back, f2 });
  }));

test("a long path takes one line in the tree and in the file header, the file's name whole and the full path in the title",
  "a long path took seven lines in the tree and four above the diff",
  cased(LONG_URL + "#diff", {}, async (page) => {
    const m = await page.evaluate(() => {
      const row = document.querySelector('#tree [data-act="gofile"]'), path = document.querySelector(".fh .path"), name = path.querySelector("b");
      return { row: Math.round(row.getBoundingClientRect().height), path: Math.round(path.getBoundingClientRect().height), title: path.title, nameCut: name.scrollWidth > name.clientWidth,
        sideways: document.documentElement.scrollWidth > innerWidth };
    });
    return m.row < 30 && m.path < 24 && m.title === LONG_PATH && !m.nameCut && !m.sideways || JSON.stringify(m);
  }));

test("the paragraph comment control sits beside the paragraph's text, never over it",
  "the «Comment» button appeared over the end of the paragraph's first line",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const hits = await page.evaluate(() => [...document.querySelectorAll("#panel-decisions .pc")].filter((pc) => pc.getClientRects().length).map((pc) => {
      const btn = pc.querySelector(":scope > .pc-btn"), b = btn.getBoundingClientRect(), range = document.createRange(), rects = [];
      const walker = document.createTreeWalker(pc, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest(".pc-btn, .pc-x") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      for (let n = walker.nextNode(); n; n = walker.nextNode()) { range.selectNodeContents(n); rects.push(...range.getClientRects()); }
      return rects.some((r) => r.width && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top) ? pc.dataset.anchor : null;
    }).filter(Boolean));
    return !hits.length || `over the text of ${hits.join(", ")}`;
  }));

test("the export shows the preview and its two actions; the raw text opens on request, and by itself when the clipboard refuses",
  "the raw text took a third of the dialog though it is only the fallback for a refused clipboard",
  cased(THEMED_URL + "#decisions", { init: () => { Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("no")) } }); } }, async (page) => {
    await page.click('.mh-right [data-act="export"]');
    const first = await page.locator("#export-text").isVisible();
    await page.click("#export-raw summary"); const asked = await page.locator("#export-text").isVisible();
    await page.keyboard.press("Escape"); await page.click('.mh-right [data-act="export"]');
    const again = await page.locator("#export-text").isVisible();
    await page.click('[data-act="export-copy"]'); await page.waitForTimeout(150);
    const refused = await page.evaluate(() => ({ open: document.querySelector("#export-raw").open, focus: document.activeElement?.id, selected: (() => { const t = document.querySelector("#export-text"); return t.selectionEnd - t.selectionStart === t.value.length; })() }));
    const status = await text(page, "#export-status");
    return !first && asked && !again && refused.open && refused.focus === "export-text" && refused.selected && status.length > 0 || JSON.stringify({ first, asked, again, refused, status });
  }));

// ---- requirements, pictures and recommendations (PR 109: C1, C8, C9, C10)
// The themed record with a question that asks about its requirement to confirm.
const ASKED_URL = render("asked", { ...structuredClone(record), questions: record.questions.map((q, i) => i === 1 ? { ...q, context: [{ text: "The reader converts on an assumed reading of the task.", sources: [{ ref: "/requirements/2" }] }] } : q) });
test("Summary lists the established requirements apart from those to confirm, each with its origin, the words that state it and the question that asks about it",
  "a requirement only the author or the reviewer's reading supplied looked as binding as the task's",
  cased(ASKED_URL + "#summary", {}, async (page) => {
    const heads = await page.locator("#summary-reqs + table tr.grp th").allInnerTexts();
    const r3 = await text(page, '[data-sel="req:3"]'), r1 = await text(page, '[data-sel="req:1"]');
    const order = await page.locator('#summary-reqs + table tr.selectable').evaluateAll((rows) => rows.map((r) => r.dataset.sel));
    return /^Established/.test(heads[0] ?? "") && /^To confirm/.test(heads[1] ?? "") && order.at(-1) === "req:3" && /the reviewer's reading/.test(r3) && /Asked in\s*Q2/.test(r3)
      && /Show currency codes in upper case wherever a price is shown/.test(r1) || JSON.stringify({ heads, order, r1, r3 });
  }));

test("a requirement's panel says where it is stated and shows the mockup it comes from; a finding's panel shows the pictures whose differences name it",
  "pictures sat in Details › Screens, away from the requirement or the finding they support",
  cased(THEMED_URL + "#summary/r1", {}, async (page) => {
    const stated = await text(page, "#ctx-summary"), reqPics = await page.locator("#ctx-summary .screen-box img").count();
    await page.goto(THEMED_URL + "#decisions/f1"); await page.waitForSelector(".tabbar"); await settle(page);
    const findingPics = await page.locator("#ctx-decisions .screen-box img").count(), f2Pics = await (async () => { await page.goto(THEMED_URL + "#decisions/f2"); await page.waitForSelector(".tabbar"); await settle(page); return page.locator("#ctx-decisions .screen-box").count(); })();
    return /Where it is stated/.test(stated) && /TASK-9/.test(stated) && reqPics > 0 && findingPics > 0 && f2Pics === 0 || JSON.stringify({ stated: stated.slice(0, 200), reqPics, findingPics, f2Pics });
  }));

test("a decision's recommendation names the variant it recommends, and one with no clear recommendation says so in its place",
  "the recommendation's text did not show which of the choices it meant",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const q3 = await text(page, "#card-q3 .card-rec"), pick = await text(page, "#card-q3 .card-rec .rec-pick"), q4none = await page.locator("#card-q4 .card-rec.none").count();
    const mark = await page.locator("#card-q3 .opt .rec-mark").count();
    return pick === "Keep the conversion in the reader" && /Keep it in this change/.test(q3) && q4none === 1 && mark === 1 || JSON.stringify({ q3, pick, q4none, mark });
  }));

// ---- understanding the change (PR 109: C5, C6)
test("Summary says how the change works, one route per behaviour; a route opens under its row as a flow — its steps in order, each link's words on its edge — and a step opens its code and evidence beside it, the arrow keys walking the steps",
  "related blocks were a set with no order, roles or connections; then the route lived only in the side panel, away from the summary it explains (PR 119)",
  cased(THEMED_URL + "#summary", {}, async (page) => {
    const rows = await page.locator("#sum-routes .route-row").allInnerTexts();
    const route = page.locator("#sum-routes .route-row").getByRole("button");
    if (await route.count() !== 1) return "The route row has no accessible button.";
    const name = (await text(page, "#sum-routes .route-t")).trim();
    if (await page.locator("#sum-routes .route-row").getByRole("button", { name, exact: true }).count() !== 1)
      return "The route button's accessible name does not match its title.";
    const ownsFocus = () => route.evaluate((button) => button === document.activeElement);
    if (await route.getAttribute("aria-expanded") !== "false") return "The closed route is marked expanded.";
    await route.press("Enter"); await settle(page);
    if (!await ownsFocus() || await route.getAttribute("aria-expanded") !== "true" || await page.locator("#flow-0").count() !== 1)
      return "Opening with Enter loses focus or does not expand the route.";
    const requirement = page.locator("#sum-routes .route-row").getByRole("link").first();
    const href = await requirement.getAttribute("href");
    await requirement.click(); await settle(page);
    if (!page.url().endsWith(href) || await route.getAttribute("aria-expanded") !== "true" || await page.locator("#flow-0").count() !== 1)
      return "Selecting a requirement closes the route or fails to open the requirement.";
    await page.click('#flow-0 [data-act="flow-close"]'); await settle(page);
    if (!await ownsFocus() || await route.getAttribute("aria-expanded") !== "false") return "Closing does not return focus to the route.";
    await route.press("Space"); await settle(page);
    if (!await ownsFocus() || await route.getAttribute("aria-expanded") !== "true" || await page.locator("#flow-0").count() !== 1)
      return "Opening with Space loses focus or does not expand the route.";
    const nodes = await page.locator("#flow-0 .flow-n").evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " ").trim()));
    const edges = await page.locator("#flow-0 .flow-svg path.fe").count(), label = await text(page, "#flow-0 .flow-lbl");
    await page.click('#flow-0 .flow-n[data-k="1"]'); await settle(page);
    const panel = await text(page, "#ctx-summary"), code = await page.locator('#ctx-summary .excerpt[data-ex="3"]').count(), url = page.url();
    await page.keyboard.press("ArrowUp"); await settle(page);
    const up = page.url(), focused = await page.evaluate(() => document.activeElement?.dataset.k);
    await page.click('#flow-0 [data-act="flow-view"][data-view="list"]'); await settle(page);
    const list = await text(page, "#flow-0 .flow-list");
    await page.goto(THEMED_URL + "#summary/route1"); await page.waitForSelector(".tabbar"); await settle(page);
    const linked = await page.locator("#sum-routes .route-row.sel").count() + await page.locator("#flow-0").count();
    await page.goto(THEMED_URL + "#summary/route1/step2"); await page.waitForSelector(".tabbar"); await settle(page);
    const stepLinked = await page.locator('#flow-0 [data-act="flow-step"][data-k="1"][aria-current="true"]').count() && await route.getAttribute("aria-expanded") === "true";
    await page.click('#flow-0 [data-act="flow-close"]'); await settle(page);
    await page.locator("#sum-routes .route-row").click({ position: { x: 4, y: 4 } }); await settle(page);
    const rowOpens = await page.locator("#flow-0").count() === 1;
    return rowOpens && stepLinked && rows.length === 1 && /2 steps/.test(rows[0]) && nodes.length === 2 && /^1 B1 Reviewer: keep Read Converts the code while it reads each row\. archive\.js/.test(nodes[0])
      && /^2 B3 .*Read Checks the three outputs/.test(nodes[1]) && edges === 1 && /readArchive's return/.test(label)
      && /Route · step 2 of 2/.test(panel) && /Gets it from readArchive's return/.test(panel) && /Read The reviewer read this code/.test(panel) && code === 1 && /#summary\/route1\/step2$/.test(url)
      && /#summary\/route1\/step1$/.test(up) && focused === "0" && /1\. Converts the code.*Gets it from ?readArchive's return.*2\. Checks the three outputs/.test(list) && linked === 2
      || JSON.stringify({ rows, nodes, edges, label, panel: panel.slice(0, 500), code, url, up, focused, list, linked });
  }));

// ---- flows (PR 119)
// The themed record with a route that passes unchanged code, forks after its first step and stops where a finding
// says; a route of states with two triggers between two states, a state that stays and a way back; a check on the
// route with a test that asserts it and the owner's earlier observations, one at the reviewed revision; and a check
// with nothing behind it.
const flowRecord = (base) => {
  const r = structuredClone(base), confirmed = [{ ref: "/coverageStructured/0" }, { at: "test/archive.test.js:5", quote: "assert upper" }];
  r.coverageStructured[0] = { ...r.coverageStructured[0], by: "the reviewer", where: "a local checkout" };
  r.routes = [
    { title: "A code reaches the screen", requirements: [1], steps: [
      { block: 1, role: "Converts the code.", value: "\"usd\" becomes \"USD\"" },
      { at: "src/main.js:4", quote: "print(row.code)", role: "Prints the code as read.", confirmedBy: confirmed },
      { block: 3, role: "Checks the outputs." },
      { at: "src/old.js:2", quote: "legacy(row)", role: "The legacy reader.", stops: { finding: 2 } }],
      links: [{ from: 1, to: 2, via: "readArchive's return" }, { from: 1, to: 3, via: "the test's call" }, { from: 1, to: 4, via: "the legacy path", question: 2 }] },
    { title: "The list's states", kind: "states", requirements: [1], steps: [{ block: 1, role: "Closed." }, { block: 2, role: "Open." }, { block: 3, role: "Sorted." }],
      links: [{ from: 1, to: 2, via: "a click on the list" }, { from: 2, to: 3, via: "a click on a header" }, { from: 2, to: 3, via: "the S key", confirmedBy: confirmed },
        { from: 3, to: 3, via: "another header" }, { from: 3, to: 1, via: "Escape" }] },
    // a link past a step, a test at another revision, and what was found or asked at a step that goes on
    { title: "A skip", requirements: [1], steps: [{ block: 1, role: "Reads.", findings: [1], questions: [2] },
      { block: 2, role: "Tests it.", confirmedBy: [{ ref: "/coverageStructured/2" }, { at: "test/archive.test.js:5", quote: "assert upper" }] }, { block: 3, role: "Checks." }],
      links: [{ from: 1, to: 2, via: "the read" }, { from: 2, to: 3, via: "the test" }, { from: 1, to: 3, via: "the skip past the tests" }] },
    // two links that cross in the order the steps were written, and do not once the layout orders them
    { title: "Crossed", requirements: [1], steps: [{ block: 1, role: "First." }, { block: 2, role: "Second." }, { block: 3, role: "Third." }, { block: 1, role: "Fourth." }],
      links: [{ from: 1, to: 4, via: "first to fourth" }, { from: 2, to: 3, via: "second to third" }] }];
  r.coverageStructured.push({ kind: "ran", text: "An older run.", revision: "abc1234", sources: [{ at: "logs/old.txt:1", quote: "ok" }] });
  r.checks = [{ ...r.checks[0], route: { route: 1, step: 2 }, confirmedBy: confirmed,
    observations: [{ result: "pass", diff: base.diff.sha256, revision: "HEAD", conditions: "Chrome, the demo data" }, { result: "fail", diff: "f".repeat(64), revision: "abc123", note: "Lower case." }] },
    { do: ["Open the list."], expect: "It loads.", requirements: [1] }];
  return r;
};
// What `ground` saved: one place a route names, one no route names; the repository is not here, so quotes are read beside the record.
const GROUND = JSON.stringify({ diff_sha256: record.diff.sha256, repo: "/nowhere", candidates: [
  { kind: "listener", name: "keydown", at: "src/invoices/archive.js:4", quote: "on keydown" }, { kind: "call", name: "printAll", at: "src/print.js:7", quote: "printAll(rows)" }] });
const GROUND_IN = JSON.stringify({ diff_sha256: record.diff.sha256, repo: "/nowhere", candidates: [
  { kind: "listener", name: "keydown", at: "src/invoices/archive.js:4", quote: "on keydown" }, { kind: "call", name: "readArchive", at: "src/invoices/archive.js:3", quote: "export function readArchive(rows) {" }] });
const FLOWS = flowRecord(record), FLOWS_RU = flowRecord(RU), FLOW_URL = render("flows", FLOWS, diff, true, { "ground.json": GROUND }), FLOW_RU_URL = render("flows-ru", FLOWS_RU, diff, true, { "ground.json": GROUND });
const OLD_RUN = (() => {
  const r = structuredClone(FLOWS);
  r.checks[0].confirmedBy = [{ ref: "/coverageStructured/2" }, { at: "test/archive.test.js:5", quote: "assert upper" }];
  r.checks[0].observations = [{ result: "pass", diff: r.diff.sha256, revision: "abc1234" }];
  return r;
})();
const NO_HEAD = (() => { const r = structuredClone(OLD_RUN); delete r.passport; return r; })();
const BRANCH = (() => {
  const r = structuredClone(FLOWS);
  r.routes.push({ title: "Branch", steps: [{ block: 1, role: "Start." }, { block: 2, role: "End A." }, { block: 3, role: "End B." }],
    links: [{ from: 1, to: 2, via: "A" }, { from: 1, to: 3, via: "B" }] });
  return r;
})();
const MANY = (() => {
  const r = structuredClone(FLOWS);
  const steps = Array.from({ length: 20 }, (_, i) => ({ block: 1, role: `Step ${i + 1}.` }));
  const links = [...Array.from({ length: 19 }, (_, i) => ({ from: i + 1, to: i + 2, via: `next ${i + 1}` })),
    ...Array.from({ length: 18 }, (_, i) => ({ from: 1, to: i + 3, via: `skip ${i + 3}` }))];
  r.routes = [{ title: "Many edges", steps, links }];
  return r;
})();
const OLD_RUN_URL = render("old-run", OLD_RUN), NO_HEAD_URL = render("no-head", NO_HEAD),
  BRANCH_URL = render("branch", BRANCH), MANY_URL = render("many-edges", MANY);

test("a flow passes unchanged code, forks and stops: each step says what shows it — read, or confirmed by a run, who ran it and where, and the quoted line that shows it — a stop names its finding, and a link opens its own context",
  "a flow that drew every step alike would show read code as tested, and a defect as an end",
  cased(FLOW_URL + "#summary/route1", {}, async (page) => {
    const nodes = await page.locator("#flow-0 .flow-n").evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " ").trim()));
    const rows = await page.locator("#flow-0 .flow-row").evaluateAll((els) => els.map((e) => e.querySelectorAll(".flow-n").length));
    const labels = await page.locator("#flow-0 button.flow-lbl").count();
    await page.click('#flow-0 .flow-n[data-k="1"]'); await settle(page); const confirmed = await text(page, "#ctx-summary");
    await page.click('#flow-0 .flow-n[data-k="3"]'); await settle(page); const stop = await text(page, "#ctx-summary");
    await page.click('#flow-0 button.flow-lbl[data-j="2"]'); await settle(page); const link = await text(page, "#ctx-summary"), url = page.url();
    return JSON.stringify(rows) === "[1,3]" && labels === 3 && /Unchanged code Confirmed by a run Prints the code as read\. main\.js:4/.test(nodes[1]) && /Stops here · F2/.test(nodes[3]) && /"usd" becomes "USD"/.test(nodes[0])
      && /Confirmed by a run Run ?The suite ran on the working copy\. at head · by the reviewer · in a local checkout Assertion ?test\/archive\.test\.js:5 assert upper/.test(confirmed) && /print\(row\.code\)/.test(confirmed)
      && /The path ends at this step/.test(stop) && /A defect/.test(stop) && /the legacy path/.test(link) && /From 1\. Converts the code\. To 4\. The legacy reader\./.test(link) && /Q2/.test(link) && /#summary\/route1\/link3$/.test(url)
      || JSON.stringify({ rows, labels, nodes, confirmed: confirmed.slice(0, 700), stop: stop.slice(0, 400), link: link.slice(0, 400), url });
  }));

test("a route of states opens as its transition table, one row per trigger; its diagram draws two triggers between two states as one edge and a state that stays as a loop, and a trigger opens the transition with the others beside it",
  "a state machine drawn as a list of steps hides which moves a test asserts and which were only read",
  cased(FLOW_URL + "#summary/route2", {}, async (page) => {
    const rows = await page.locator("#flow-1 .flow-table tbody tr").count(), tag = await text(page, '#sum-routes .route-row[data-sel="route:1"]');
    await page.click('#flow-1 [data-act="flow-view"][data-view="flow"]'); await settle(page);
    const edges = await page.locator("#flow-1 path.fe").count(), lbls = await page.locator("#flow-1 .flow-lbl").allInnerTexts(), ok = await page.locator("#flow-1 path.fe.ok").count();
    const mixed = await page.locator("#flow-1 path.fe.mixed").count(), plainLabel = await page.locator('#flow-1 button.flow-lbl.plain[data-j="1"]').count();
    await page.click('#flow-1 button.flow-lbl[data-j="1"]'); await settle(page);
    const panel = await text(page, "#ctx-summary");
    return rows === 5 && /States/.test(tag) && edges === 4 && lbls.some((l) => /a click on a header · \+1/.test(l)) && ok === 0 && mixed === 1 && plainLabel === 1 && /Transition/.test(panel)
      && /Triggers between these steps a click on a header Read the S key Confirmed by a run/.test(panel) || JSON.stringify({ rows, tag, edges, lbls, ok, mixed, plainLabel, panel: panel.slice(0, 500) });
  }));

test("a check says what stands behind it, kept apart — proposed and not run, confirmed by a run, observed by the owner at this revision or an earlier one — and the owner's result goes into the export at the reviewed revision, not into the decisions",
  "an owner's observation and a test result read alike, and an old observation could pass for a result on the new revision (PR 119)",
  cased(FLOW_URL + "#details/checks", {}, async (page) => {
    const card = await text(page, '#det-body [data-check-status="0"]'), bare = await text(page, '#det-body [data-check-status="1"]');
    await page.click('#det-body [data-sel="check:0"]'); await settle(page);
    await page.click('[data-act="check-result"][data-result="pass"]'); await settle(page);
    await page.fill("#check-cond-0", "Firefox, my data"); await page.fill("#check-note-0", "All upper case."); await settle(page);
    const status = await text(page, '#det-body [data-check-status="0"]'), p = await payload(page), t = await exported(page);
    await page.reload(); await page.waitForSelector(".tabbar"); await settle(page);
    const kept = await text(page, '#det-body [data-check-status="0"]');
    await page.click('#det-body [data-sel="check:0"]'); await settle(page); await page.click('#ctx-details [data-act="flow-step"]'); await settle(page);
    const url = page.url();
    return /Confirmed by a run/.test(card) && /the owner observed at HEAD: pass/.test(card) && /the owner observed at abc123, not this revision: fail/.test(card) && !/Proposed/.test(card) && /Proposed, not run/.test(bare)
      && /Your result: pass/.test(status) && JSON.stringify(p.checks) === JSON.stringify([{ check: 1, result: "pass", conditions: "Firefox, my data", note: "All upper case." }]) && p.revision === "HEAD"
      && p.progress.done === 0 && /Your check results\n- check 1: pass · Conditions: Firefox, my data — All upper case\./.test(t) && /Your result: pass/.test(kept) && /#summary\/route1\/step2$/.test(url)
      || JSON.stringify({ card, bare, status, checks: p.checks, revision: p.revision, progress: p.progress, t: t.slice(0, 700), kept, url });
  }));

test("old and unknown test revisions are not shown as confirmed here, and a skipped check is not called run",
  "a check's badge ignored the run's revision, no passport made any revision current, and the export called a skipped check run",
  async () => {
    const old = await open(OLD_RUN_URL + "#details/checks/check:0"), unknown = await open(NO_HEAD_URL + "#summary/route3/step2"), plain = await open(OLD_RUN_URL, { js: false });
    try {
      const card = await text(old.page, '#det-body [data-check-status="0"]'), step = await text(unknown.page, '#flow-2 .flow-n[data-k="1"]');
      const staticText = await plain.page.evaluate(() => document.body.innerText);
      await old.page.click('[data-act="check-result"][data-result="could-not-run"]'); await settle(old.page);
      const exportedText = await exported(old.page);
      return /Run on other code/.test(card) && /not this revision/.test(card) && /Run; revision match unknown/.test(step)
        && /Run on other code/.test(staticText) && /not established on this revision/.test(staticText)
        && /Your check results\n- check 1: could not run/.test(exportedText) && !/Checks you ran/.test(exportedText)
        || JSON.stringify({ card, step, staticText: staticText.slice(0, 500), exportedText: exportedText.slice(0, 400) });
    } finally { await old.close(); await unknown.close(); await plain.close(); }
  });

test("code context follows actual branch links, grouped triggers stay selected, and a direct step link reveals its node",
  "the array's next step invented a branch, a grouped trigger lost selection, and a deep-linked step stayed below the viewport",
  async () => {
    const branch = await open(BRANCH_URL + "#diff/b2"), flow = await open(FLOW_URL + "#summary/route2"), direct = await open(FLOW_URL + "#summary/route1/step4", { viewport: { width: 1440, height: 900 } });
    try {
      if (!(await branch.page.locator("#ctx-diff").isVisible())) await branch.page.click('.toolbar [data-act="ctx"]');
      const panel = await text(branch.page, "#ctx-diff"), section = panel.slice(panel.indexOf("Branch step"));
      await flow.page.click('#flow-1 [data-act="flow-view"][data-view="flow"]'); await settle(flow.page);
      await flow.page.click('#flow-1 button.flow-lbl[data-j="1"]'); await settle(flow.page);
      await flow.page.click('#ctx-summary [data-act="flow-link"][data-j="2"]'); await settle(flow.page);
      const selected = await flow.page.locator('#flow-1 .flow-lbl[aria-current="true"]').count();
      await settle(direct.page);
      const visible = await direct.page.locator('#flow-0 .flow-n[data-k="3"]').evaluate((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
      return /from\s+B1/.test(section) && !/next\s*→\s*B3/.test(section) && selected === 1 && visible
        || JSON.stringify({ section: section.slice(0, 400), selected, visible });
    } finally { await branch.close(); await flow.close(); await direct.close(); }
  });

test("many outgoing links still start on their source node",
  "the fixed-width port offsets ran beyond the card on a valid graph with many outgoing links",
  cased(MANY_URL + "#summary/route1", {}, async (page) => {
    return page.evaluate(() => {
      const canvas = document.querySelector("#flow-0 .flow-canvas"), box = canvas.getBoundingClientRect(), r = canvas.querySelector('.flow-n[data-k="0"]').getBoundingClientRect();
      const left = r.left - box.left, right = r.right - box.left;
      const outside = [...canvas.querySelectorAll('path.fe[data-from="0"]')].filter((p) => { const x = p.getPointAtLength(0).x; return x < left || x > right; });
      return outside.length === 0 || `${outside.length} links start outside the source`;
    });
  }));

test("a flow keeps its edges off the steps they pass, its labels apart, and its evidence true to the code: a link past a step runs at the side, a test on other code is not «Confirmed», and a step names what was found at it",
  "an edge past a step ran under it and read as a straight path, labels in one gap covered each other, and a run at another revision read as tested here (PR 119 critic, trial)",
  cased(FLOW_URL + "#summary/route3", {}, async (page) => {
    const box = (sel) => page.locator(sel).first().evaluate((el) => { const r = el.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
    const step2 = await box('#flow-2 .flow-n[data-k="1"]'), skip = await box('#flow-2 button.flow-lbl[data-j="2"]');
    const node = await text(page, '#flow-2 .flow-n[data-k="1"]'), first = await text(page, '#flow-2 .flow-n[data-k="0"]');
    await page.click('#flow-2 .flow-n[data-k="0"]'); await settle(page); const found = await text(page, "#ctx-summary");
    await page.goto(FLOW_URL + "#summary/route1"); await page.waitForSelector(".tabbar"); await settle(page);
    // no label covers another label or a step, on the fork and on the states with their loop and way back
    let overlaps = 0;
    for (const card of ["#flow-0", "#flow-1"]) {
      if (card === "#flow-1") { await page.goto(FLOW_URL + "#summary/route2"); await page.waitForSelector(".tabbar"); await settle(page); await page.click('#flow-1 [data-act="flow-view"][data-view="flow"]'); await settle(page); }
      const boxes = (sel) => page.locator(`${card} ${sel}`).evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; }));
      const lbls = await boxes(".flow-lbl"), steps = await boxes(".flow-n"), hit = (a, b) => a[0] < b[1] && a[1] > b[0] && a[2] < b[3] && a[3] > b[2];
      overlaps += lbls.flatMap((a, i) => [...lbls.slice(i + 1), ...steps].filter((b) => hit(a, b))).length;
    }
    return skip.l >= step2.r && /Run on other code/.test(node) && !/Confirmed by a run/.test(node) && /F1 Q2/.test(first) && /Found or asked here/.test(found) && /A finding/.test(found) && overlaps === 0
      || JSON.stringify({ step2, skip, node, first, found: found.slice(0, 400), overlaps });
  }));

// Every point along every edge of a drawn flow, every 3 px, against every step's box less a pixel, its own two steps excepted.
const edgeCrossings = (page, card) => page.evaluate((card) => {
  const canvas = document.querySelector(`${card} .flow-canvas`), box = canvas.getBoundingClientRect(), out = [];
  const steps = [...canvas.querySelectorAll(".flow-n")].map((el) => { const r = el.getBoundingClientRect(); return { k: el.dataset.k, l: r.left - box.left + 1, r: r.right - box.left - 1, t: r.top - box.top + 1, b: r.bottom - box.top - 1 }; });
  for (const p of canvas.querySelectorAll("path.fe")) {
    const len = p.getTotalLength();
    for (let at = 0; at <= len; at += 3) {
      const { x, y } = p.getPointAtLength(at);
      for (const s of steps) if (s.k !== p.dataset.from && s.k !== p.dataset.to && x > s.l && x < s.r && y > s.t && y < s.b) out.push(`${p.dataset.from}→${p.dataset.to} crosses ${s.k}`);
    }
  }
  return [...new Set(out)];
}, card);
// And no edge at the side runs along another edge where it meets a step: merged, the two read as one leading elsewhere.
const edgesMerged = (page, card) => page.evaluate((card) => {
  const canvas = document.querySelector(`${card} .flow-canvas`), out = [];
  const all = [...canvas.querySelectorAll("path.fe")].map((p) => { const len = p.getTotalLength(), pts = []; for (let at = 0; at <= len; at += 2) { const { x, y } = p.getPointAtLength(at); pts.push([x, y]); } return { p, pts, side: / L/.test(p.getAttribute("d")) }; });
  for (const a of all.filter((e) => e.side)) for (const b of all) {
    if (a === b) continue;
    const shared = a.pts.filter(([x, y]) => b.pts.some(([u, v]) => Math.hypot(x - u, y - v) < 1)).length;
    if (shared > 4) out.push(`${a.p.dataset.from}→${a.p.dataset.to} runs along ${b.p.dataset.from}→${b.p.dataset.to} for ${shared * 2} px`);
  }
  return out;
}, card);
test("no edge of a flow touches a step but its own two: a link past a row or back up runs through the empty gaps beside the steps, and a state that stays loops over its own top",
  "an edge at the side entered its step level with a neighbour and seemed to lead into it — on the first real review, 6→4 read as 6→5 — and a state's loop lay over the step beside it (PR 119)",
  cased(FLOW_URL + "#summary/route1", {}, async (page) => {
    const crossings = (card) => edgeCrossings(page, card), merged = (card) => edgesMerged(page, card);
    const found = { fork: await crossings("#flow-0"), forkMerged: await merged("#flow-0") };
    await page.goto(FLOW_URL + "#summary/route2"); await page.waitForSelector(".tabbar"); await settle(page);
    await page.click('#flow-1 [data-act="flow-view"][data-view="flow"]'); await settle(page);
    found.states = await crossings("#flow-1"); found.statesMerged = await merged("#flow-1");
    // the loop of the state that stays begins and ends on its own top
    const loop = await page.evaluate(() => { const p = document.querySelector('#flow-1 path.fe[data-from="2"][data-to="2"]'), n = document.querySelector('#flow-1 .flow-n[data-k="2"]').getBoundingClientRect(), c = document.querySelector("#flow-1 .flow-canvas").getBoundingClientRect();
      if (!p) return "no loop"; const a = p.getPointAtLength(0), z = p.getPointAtLength(p.getTotalLength()); return Math.abs(a.y - (n.top - c.top)) < 1 && Math.abs(z.y - (n.top - c.top)) < 1 || JSON.stringify({ a, z, top: n.top - c.top }); });
    await page.goto(FLOW_URL + "#summary/route3"); await page.waitForSelector(".tabbar"); await settle(page);
    found.skip = await crossings("#flow-2"); found.skipMerged = await merged("#flow-2");
    return Object.values(found).every((x) => !x.length) && loop === true || JSON.stringify({ found, loop });
  }));

test("a flow's rows are ordered to cross the fewest edges, in the order the steps run while that gains nothing; a route counts what a test confirms of what it lists and names the rest; what the script found and no route names is listed apart",
  "one ordering pass left crossings a few sweeps remove, a route's evidence had no count, and the places in the changed code no route followed were nowhere (PR 119, Fable's research)",
  cased(FLOW_URL + "#summary/route4", {}, async (page) => {
    const order = await page.locator("#flow-3 .flow-row").evaluateAll((rows) => rows.map((r) => [...r.querySelectorAll(".flow-n")].map((n) => n.dataset.k).join(",")));
    const ends = await page.locator("#flow-3 path.fe").evaluateAll((ps) => ps.map((p) => { const a = p.getPointAtLength(0), z = p.getPointAtLength(p.getTotalLength()); return [a.x, z.x]; }));
    const crossed = ends.length === 2 && (ends[0][0] - ends[1][0]) * (ends[0][1] - ends[1][1]) < 0;
    await page.goto(FLOW_URL + "#summary/route1"); await page.waitForSelector(".tabbar"); await settle(page);
    const row = await text(page, '#sum-routes .route-row[data-sel="route:0"]'), panel = await text(page, "#ctx-summary");
    const found = await text(page, "#panel-summary details.ground summary");
    await page.click("#panel-summary details.ground summary"); await settle(page);
    const list = await text(page, "#panel-summary .ground-list");
    return JSON.stringify(order) === '["0,1","3,2"]' && !crossed && /1 of 7 listed confirmed by a run/.test(row) && /Not confirmed on this code/.test(panel) && /1 → 3: the test's call/.test(panel)
      && /Found by script in the changed code, on no route: 1 of 2/.test(found) && /call printAll src\/print\.js:7 printAll\(rows\)/.test(list) && !/keydown/.test(list)
      || JSON.stringify({ order, ends, row, panel: panel.slice(0, 600), found, list });
  }));

test("a place the script found in the diff and no route names opens at its line in Diff",
  "the rename to Diff left this one link at #code/line/..., which then opened nothing (the critic and the verifier of the page's change, 2026-11-29)",
  async () => {
    const url = render("ground-in", flowRecord(record), diff, true, { "ground.json": GROUND_IN });
    const o = await open(url + "#summary"), page = o.page;
    try {
      await page.click("#panel-summary details.ground summary"); await settle(page);
      const link = page.locator("#panel-summary details.ground .ground-list a").first(), href = await link.getAttribute("href");
      await link.click(); await settle(page); await page.waitForTimeout(300);
      const landed = await page.getAttribute("#tab-diff", "aria-selected") === "true" && await page.locator(`tr.r[data-lk="${href.split("/line/")[1]}"]`).count() === 1;
      return /^#diff\/line\/0:\+3$/.test(href) && landed && !o.errors.length || JSON.stringify({ href, landed, errors: o.errors });
    } finally { await o.close(); }
  });

test("the other side of the disagreement is listed apart: a route's step the script found no entry point for, as a way into that step, and the page without JavaScript lists it too",
  "Fable's research: the script's list is never complete, so the steps that stand on the review's reading alone are shown beside the places no route follows (PR 119)",
  cased(FLOW_URL + "#summary", {}, async (page) => {
    const head = await text(page, "#panel-summary details.ground-unseen summary");
    await page.click("#panel-summary details.ground-unseen summary"); await settle(page);
    const first = page.locator("#panel-summary details.ground-unseen .ground-list a").first(), href = await first.getAttribute("href"), label = await first.innerText();
    await first.click(); await settle(page);
    const current = await page.evaluate(() => ({ hash: location.hash, step: document.querySelector('.flow-n[aria-current="true"]')?.textContent.replace(/\s+/g, " ").trim() ?? null }));
    const plain = await open(FLOW_URL, { js: false });
    const noJs = await plain.page.evaluate(() => document.body.innerText).finally(() => plain.close());
    return /^On a route, not found by script: \d+ of \d+ steps$/.test(head) && current.hash === href && current.step !== null && current.step.includes(label.split(". ").slice(1).join(". ").slice(0, 20))
      && noJs.includes(head) || JSON.stringify({ head, href, label, current, noJs: noJs.includes("On a route") });
  }));

test("leaving a flow for another item leaves none of its steps current; a result chosen keeps the focus; the List view walks by the arrow keys; Coverage names who ran a statement and where",
  "a step stayed announced as current after the selection moved on, choosing a result dropped the focus to the page, and the List view's note promised keys it did not answer (PR 119 critic)",
  cased(FLOW_URL + "#summary/route1/step2", {}, async (page) => {
    await page.click('#panel-summary [data-sel^="req:"]'); await settle(page);
    const current = await page.locator('#flow-0 [aria-current="true"]').count(), rowSel = await page.locator("#sum-routes .route-row.sel").count();
    await page.click('#flow-0 [data-act="flow-view"][data-view="list"]'); await settle(page);
    await page.focus('#flow-0 .flow-li[data-k="0"]'); await page.keyboard.press("ArrowDown"); await settle(page);
    const walked = page.url(), focus = await page.evaluate(() => document.activeElement?.dataset.k);
    await page.goto(FLOW_URL + "#details/checks"); await page.waitForSelector(".tabbar"); await settle(page);
    await page.click('#det-body [data-sel="check:0"]'); await settle(page); await page.click('[data-act="check-result"][data-result="observed"]'); await settle(page);
    const kept = await page.evaluate(() => document.activeElement?.dataset.result ?? document.activeElement?.tagName);
    await page.goto(FLOW_URL + "#details/coverage"); await page.waitForSelector(".tabbar"); await settle(page);
    const coverage = await text(page, "#det-body .cov-ran");
    return current === 0 && rowSel === 0 && /#summary\/route1\/step2$/.test(walked) && focus === "1" && kept === "observed" && /by the reviewer · in a local checkout/.test(coverage)
      || JSON.stringify({ current, rowSel, walked, focus, kept, coverage });
  }));

test("without JavaScript a flow's steps at unchanged code, values, links, stops and confirmations, and a check's earlier observations, are in the document",
  "a reader without scripts got a route as blocks in a line and no check's results",
  async () => {
    const o = await open(FLOW_URL, { js: false });
    try {
      const t = (await o.page.evaluate(() => document.body.textContent)).replace(/\s+/g, " ");
      const want = ["src/main.js:4 «print(row.code)» (unchanged code): Prints the code as read.", "Value: \"usd\" becomes \"USD\"", "1 → 4: the legacy path (Q2)", "Stops here: F2",
        "· Confirmed by a run", "The list's states (states)", "2 → 3: the S key · Confirmed by a run", "Observed by the owner at abc123 (another diff): fail — Lower case.",
        "route 1, step 2", "B1: Reads. (F1, Q2)", "by the reviewer; in a local checkout"];
      const missing = want.filter((w) => !t.includes(w));
      return !missing.length || `missing ${JSON.stringify(missing)}`;
    } finally { await o.close(); }
  });

test("a Russian flow, its step, link and transition panels, its table, a check's panel and the export speak Russian: no English word but the record's own",
  "the flow's words are new to both catalogs; one left in English would reach a Russian reader",
  async () => {
    // the record's words, its diff's and the code's names the script found are the change's own
    const own = new Set(`${JSON.stringify(FLOWS_RU)}\n${diff}\n${GROUND}`.match(/[A-Za-z]{2,}/g)), english = new Map();
    const scan = (where, words) => { for (const w of words.replace(/\b[QFRBI]\d+\b|\b[0-9a-f]{7,64}\b|\b(Ctrl|Shift|Enter|Esc|JSON|PDF|JavaScript|Diff)\b/g, " ").match(/[A-Za-z]{2,}/g) ?? []) if (!own.has(w) && !english.has(w)) english.set(w, where); };
    const seen = (page) => page.evaluate(() => [document.body.innerText, ...[...document.querySelectorAll("[aria-label], [title], [placeholder]")].flatMap((el) => ["aria-label", "title", "placeholder"].map((a) => el.getAttribute(a) ?? ""))].join("\n"));
    const o = await open(FLOW_RU_URL), page = o.page;
    try {
      const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(200); await settle(page); };
      for (const hash of ["summary/route1", "summary/route1/step2", "summary/route1/step4", "summary/route1/link3", "summary/route2", "summary/route2/link2"]) { await go(hash); scan(hash, await seen(page)); }
      await page.click('#flow-1 [data-act="flow-view"][data-view="flow"]'); await settle(page); scan("the states' diagram", await seen(page));
      await go("summary/route1"); await page.click('#flow-0 [data-act="flow-view"][data-view="list"]'); await settle(page); scan("a route as a list", await seen(page));
      for (const hash of ["summary/route3/step1", "summary/route3/step2", "details/coverage"]) { await go(hash); scan(hash, await seen(page)); }
      await go("details/checks"); await page.click('#det-body [data-sel="check:0"]'); await settle(page); await page.click('[data-act="check-result"][data-result="fail"]'); await settle(page);
      scan("a check", await seen(page));
      await page.click('[data-act="export"]'); await settle(page); scan("the export", await seen(page)); await page.keyboard.press("Escape");
      const plain = await open(FLOW_RU_URL, { js: false });
      try { scan("without JavaScript", await plain.page.evaluate(() => document.body.innerText)); } finally { await plain.close(); }
      return !english.size && !o.errors.length || `English words: ${[...english].map(([w, where]) => `${w} (${where})`).join(", ")}${o.errors.length ? `; page errors: ${o.errors.join("; ")}` : ""}`;
    } finally { await o.close(); }
  });

// ---- who acts, the routes side by side and the places that cite the diff (review v1)
// A skill reviewed as an all-added change: its page, an agent's brief and its check script. Three routes say who acts —
// the user's word, a fresh reader and a final reader the session starts, whose initials are the same, the script it
// runs and the returns on its exits —
// and one route through the script says nothing of it. What `ground` saved lists five places outside the diff that cite
// its lines: one the record follows by an idea at its section, two by a coverage statement naming their directory, one
// past the end of the page and one nothing follows.
function skillFixture(language) {
  const SKILL = ["---", "name: notes", "description: Writes a note from a request. Use when the user asks for a note.", "---", "# Notes", "",
    "## Step 1. Read the request", "Read the user's request and the folder it names.", "",
    "## Step 2. Plan, then wait", "Write the plan and show it. Wait for the user's word before any edit.", "",
    "## Step 3. Have it read fresh", "Start a fresh reader with the paths only: [its brief](references/brief.md).", "",
    "## Step 4. Run the check", "Run `node scripts/check.mjs <dir>` until it exits 0.", "",
    "## Step 5. Report", "Tell the user what changed and what is left open."];
  const BRIEF = ["# The fresh reader's brief", "", "You get the paths and nothing else.", "Read SKILL.md cold and return each place you had to guess."];
  const CHECK = ["#!/usr/bin/env node", "// Checks a note's folder: every line of the copy before the edit stands in it.", "import fs from \"node:fs\";", "const dir = process.argv[2];",
    "if (!dir || !fs.existsSync(dir)) { console.error(\"usage: check.mjs <dir>\"); process.exit(2); }",
    "const lost = fs.readFileSync(`${dir}/lost.txt`, \"utf8\").split(\"\\n\").filter(Boolean);", "for (const line of lost) console.log(`lost: ${line}`);", "process.exit(lost.length ? 1 : 0);"];
  const added = (p, lines) => `diff --git a/${p} b/${p}\nnew file mode 100644\n--- /dev/null\n+++ b/${p}\n@@ -0,0 +1,${lines.length} @@\n${lines.map((l) => `+${l}`).join("\n")}\n`;
  const P = { skill: "skills/notes/SKILL.md", brief: "skills/notes/references/brief.md", check: "skills/notes/scripts/check.mjs" };
  const bytes = added(P.skill, SKILL) + added(P.brief, BRIEF) + added(P.check, CHECK), sha = createHash("sha256").update(bytes).digest("hex");
  // a Russian reviewer names the agents in Russian
  const fresh = language === "ru" ? "свежий читатель" : "fresh reader", auditor = language === "ru" ? "аудитор" : "final reader";
  const ran = [{ ref: "/coverageStructured/0" }, { at: "logs/session-1.md:14", quote: "check exits 0" }], older = [{ ref: "/coverageStructured/1" }, { at: "logs/session-0.md:9", quote: "check exits 1" }];
  const r = {
    title: "The notes skill, whole", range: "4b825dc..HEAD", language, diff: { file: "source.diff", sha256: sha },
    change: { goal: "A skill that writes a note after the user's word.", parts: ["The page and its steps.", "The fresh reader's brief.", "The check script."], sources: ["TASK-7"] },
    verdict: "The skill does its task.\n- Step 2 names no word to wait for.", now: "No skill.", target: "The skill as written.", recommendation: "Name the word in step 2.",
    steps: [{ text: "Name the word the session waits for.", findings: [1] }],
    requirements: [{ id: 1, text: "A note is written only after the user's word.", source: "task", met: "read", sources: [{ at: "TASK-7", quote: "only after the user's word" }] },
      { id: 2, text: "A fresh reader reads the text before the check.", source: "task", met: "read", sources: [{ at: "TASK-7", quote: "a fresh reader" }] }],
    findings: [{ id: 1, title: "Step 2 names no word to wait for", direction: "behavior", evidence: "read", at: `${P.skill}:11`, what: "The session cannot tell a word from a question.", shown_by: "Step 2's text.", fix: "Name the word." }],
    questions: [{ at: `${P.skill}:17`, text: "What does the session do on exit 2?", kind: "fact", resolver: "author" }],
    ideas: [{ title: "Close the ledger's entry", at: "plugins/notes/ISSUES.md:10", text: "E4 is this finding." }],
    blocks: [
      { path: P.skill, added: "1-5", does: "Names the skill and when it triggers.", serves: [1], verdict: "keep" },
      { path: P.skill, added: "7-8", does: "Step 1: read the request.", serves: [1], verdict: "keep" },
      { path: P.skill, added: "10-11", does: "Step 2: plan, then wait for the user's word.", serves: [1], verdict: "fix", findings: [1] },
      { path: P.skill, added: "13-14", does: "Step 3: start a fresh reader with the paths.", serves: [2], verdict: "keep" },
      { path: P.skill, added: "16-17", does: "Step 4: run the check until it exits 0.", serves: [1], verdict: "question", questions: [1] },
      { path: P.skill, added: "19-20", does: "Step 5: report to the user.", serves: [1], verdict: "keep" },
      { path: P.brief, added: "1-4", does: "The fresh reader's brief.", serves: [2], verdict: "keep" },
      { path: P.check, added: "1-5", does: "Reads the folder; exits 2 on a bad call.", serves: [1], verdict: "keep" },
      { path: P.check, added: "6-8", does: "Exits 1 on a lost line, 0 otherwise.", serves: [1], verdict: "keep" }],
    routes: [
      { title: "Create a note", requirements: [1, 2], steps: [
        { block: 2, role: "Reads the request and its folder." }, { block: 3, role: "Plans and shows the plan.", findings: [1] },
        { block: 3, actor: "user", role: "Gives the word on the plan." }, { block: 4, role: "Starts the fresh reader with the paths." },
        { block: 7, actor: fresh, role: "Reads the text cold; returns its guesses." }, { block: 5, role: "Runs the check.", questions: [1], confirmedBy: ran },
        { block: 9, role: "Exits 1 on a lost line, 0 otherwise." }, { block: 6, role: "Reports what changed." }, { block: 6, actor: "user", role: "Reads the report." }],
        links: [{ from: 1, to: 2, via: "the request" }, { from: 2, to: 3, via: "the plan, shown" }, { from: 3, to: 4, via: "the user's word" },
          { from: 4, to: 5, via: "the paths, SKILL.md:14" }, { from: 5, to: 6, via: "the guesses it returns" }, { from: 6, to: 7, via: "node scripts/check.mjs <dir>" },
          { from: 7, to: 6, via: "exit 1: restore and run again" }, { from: 7, to: 8, via: "exit 0" }, { from: 8, to: 9, via: "the report" }] },
      { title: "Change a note", requirements: [1], steps: [
        { block: 2, role: "Reads the change asked for." }, { block: 3, role: "Plans the change and shows it." }, { block: 3, actor: "user", role: "Gives the word." },
        { block: 4, role: "Starts the fresh reader." }, { block: 7, actor: fresh, role: "Reads the changed text cold." }, { block: 5, role: "Runs the check.", confirmedBy: older },
        { block: 9, role: "Exits 1 on a lost line." }, { block: 6, role: "Reports what changed." }, { block: 6, actor: auditor, role: "Reads the report against the plan." }],
        links: [{ from: 1, to: 2, via: "the request" }, { from: 2, to: 3, via: "the plan" }, { from: 3, to: 4, via: "the user's word" }, { from: 4, to: 5, via: "the paths" },
          { from: 5, to: 6, via: "its guesses" }, { from: 6, to: 7, via: "node scripts/check.mjs <dir>" }, { from: 7, to: 6, via: "exit 1" }, { from: 7, to: 8, via: "exit 0" },
          { from: 8, to: 9, via: "the report" }, { from: 9, to: 8, via: "its marks" }] },
      { title: "Repair after a bad call", requirements: [1], steps: [
        { block: 5, role: "Runs the check on the reported folder." }, { block: 8, role: "Exits 2 on a bad call." }, { block: 3, role: "Plans the repair." },
        { block: 3, actor: "user", role: "Gives the word." }, { block: 6, role: "Reports the repair." }],
        links: [{ from: 1, to: 2, via: "node scripts/check.mjs" }, { from: 2, to: 3, via: "exit 2: the call was wrong" }, { from: 3, to: 4, via: "the plan" },
          { from: 4, to: 1, via: "the word: run again" }, { from: 2, to: 5, via: "exit 0" }] },
      { title: "The check reads the folder", requirements: [1], steps: [{ block: 8, role: "Reads the folder." }, { block: 9, role: "Prints each lost line and exits.", via: "lost, check.mjs:6" }] }],
    challenges: [], coverage: "The text and the script were read; two recorded sessions ran.",
    coverageStructured: [
      { kind: "ran", text: "A recorded session followed the text on a new note.", revision: "HEAD", by: "the owner", where: "logs/session-1.md", sources: [{ at: "logs/session-1.md:1", quote: "session" }] },
      { kind: "ran", text: "An earlier session, on the text before step 3 was added.", revision: "abc1234", by: "the owner", where: "logs/session-0.md", sources: [{ at: "logs/session-0.md:1", quote: "session" }] },
      { kind: "read", text: "`research/` holds records of earlier revisions; their citations were not followed.", sources: [{ at: "research/run-1/notes.md:1", quote: "notes" }] }],
    passport: { repository: "example/skills", base: "4b825dc", head: "HEAD", reviewedAt: "2026-11-30" },
  };
  const ground = { diff_sha256: sha, repo: "/nowhere", candidates: [], citations_more: 0, citations: [
    { at: "plugins/notes/ISSUES.md:12", cites: `${P.skill}:11`, quote: "E4. Step 2 says wait and names no word: skills/notes/SKILL.md:11", in: [10, 14] },
    { at: "plugins/notes/ISSUES.md:31", cites: `${P.skill}:31`, quote: "E9. The report at skills/notes/SKILL.md:31 lists nothing left open.", in: [30, 33], beyond: true, lines: 20 },
    { at: "plugins/notes/DECISIONS.md:7", cites: `${P.check}:8`, quote: "D2 stands at skills/notes/scripts/check.mjs:8: exit 1 on a lost line.", in: [5, 9] },
    { at: "research/run-1/notes.md:40", cites: `${P.skill}:14`, quote: "The fresh reader started at skills/notes/SKILL.md:14 guessed twice.", in: [38, 44] },
    { at: "research/run-1/notes.md:52", cites: `${P.skill}:17`, quote: "skills/notes/SKILL.md:17 ran three times before exit 0.", in: [50, 56] }] };
  return { bytes, record: r, ground };
}
const SKILL = skillFixture("en"), SKILL_RU = skillFixture("ru");
const SKILL_URL = render("skill", SKILL.record, SKILL.bytes, false, { "ground.json": JSON.stringify(SKILL.ground) });
const SKILL_RU_URL = render("skill-ru", SKILL_RU.record, SKILL_RU.bytes, false, { "ground.json": JSON.stringify(SKILL_RU.ground) });

const PHASED = skillFixture("en");
const [phasedRoute] = PHASED.record.routes;
phasedRoute.steps[2].userWait = true;
phasedRoute.links[7].confirmedBy = phasedRoute.steps[5].confirmedBy;
PHASED.record.questions.push({ at: "skills/notes/SKILL.md:20", kind: "fact", text: "What happens if the user requests changes to the report?" });
phasedRoute.steps[8].stops = { question: PHASED.record.questions.length };
phasedRoute.phases = [
  { title: "Agree on the plan", outcome: "The user approves the plan.", steps: [1, 2, 3] },
  { title: "Run the check", outcome: "The note is ready to check.", steps: [4, 5, 6] },
  { title: "Read the exit", outcome: "A loss returns to the check.", steps: [7] },
  { title: "Deliver the note", outcome: "The user reads the report.", steps: [8, 9] },
];
const PHASED_URL = render("phased-skill", PHASED.record, PHASED.bytes);
test("Summary opens a short verdict and a phase graph; waits, returns and evidence stay reachable at phone width",
  "a long skill route should not hide the owner wait or the outcome of the gate below the entire route matrix",
  cased(PHASED_URL, { viewport: { width: 390, height: 844 } }, async (page) => {
    const headings = await page.locator(".phase-card strong").allTextContents();
    const columns = await page.locator(".phase-board").evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length);
    const compact = await page.locator(".phase-verdict").evaluate((el) => !el.open);
    const fits = await page.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth);
    await page.locator('.phase-card[data-phase="0"]').click();
    const wait = await text(page, '.phase-step[data-k="2"]');
    await page.locator('.phase-card[data-phase="2"]').click();
    const phaseLink = /\/phase3$/.test(page.url());
    await page.locator(".phase-contents").getByRole("button", { name: /exit 1: restore and run again/ }).click();
    const retry = await text(page, ".phase-context");
    await page.locator(".phase-context").getByRole("button", { name: /Runs the check/ }).click();
    const landed = await text(page, ".phase-contents h4");
    await page.locator('.phase-card[data-phase="2"]').click();
    await page.locator(".phase-contents").getByRole("button", { name: /exit 0/ }).click();
    const evidence = await text(page, ".phase-context");
    await page.goto(PHASED_URL + "#summary/route1/phase4");
    const unknown = await text(page, '.phase-step[data-k="8"]');
    await page.locator("#sum-route-picker").selectOption("1");
    const legacy = await page.locator("#flow-1 .lanes").count();
    return headings.length === 4 && columns === 1 && compact && fits && phaseLink && /Waiting for the user/.test(wait)
      && /exit 1: restore and run again/.test(retry) && landed === "Run the check" && /Confirmed by a run.*check exits 0/.test(evidence) && legacy === 1
      && /Next step unknown.*Q2/.test(unknown) || JSON.stringify({ headings, columns, compact, fits, phaseLink, wait, retry, landed, evidence, unknown, legacy });
  }));

test("Keyboard activation moves focus into the phase answer at phone width",
  "Enter scrolled the inline answer into view but left focus on the transition, so Tab returned to the list",
  cased(PHASED_URL + "#summary/route1/phase3", { viewport: { width: 390, height: 844 } }, async (page) => {
    const retry = page.locator(".phase-contents").getByRole("button", { name: /exit 1: restore and run again/ });
    await retry.press("Enter");
    const answer = page.locator(".phase-context:not([hidden])");
    const opening = await answer.evaluate((panel) => {
      const { top, bottom } = panel.querySelector(".panel-head").getBoundingClientRect();
      const tabsBottom = document.querySelector(".tabbar").getBoundingClientRect().bottom;
      return { focused: document.activeElement === panel, headingVisible: top >= tabsBottom && bottom <= innerHeight };
    });
    await page.keyboard.press("Tab");
    const tabInside = await answer.evaluate((panel) => panel.contains(document.activeElement));
    return opening.focused && opening.headingVisible && tabInside || JSON.stringify({ ...opening, tabInside });
  }));

const SKILL_UNKNOWN = skillFixture("en");
delete SKILL_UNKNOWN.record.passport;
const SKILL_UNKNOWN_URL = render("skill-unknown", SKILL_UNKNOWN.record, SKILL_UNKNOWN.bytes, false, { "ground.json": JSON.stringify(SKILL_UNKNOWN.ground) });
test("the matrix names an unknown run revision without calling it other code",
  "a missing reviewed revision was labeled as a known mismatch",
  cased(SKILL_UNKNOWN_URL + "#summary", {}, async (page) => {
    const cell = page.locator('#sum-matrix tbody tr:nth-child(1) td.mx-c:nth-of-type(4) button');
    const label = await cell.getAttribute("aria-label"), legend = await text(page, "#sum-matrix .mx-legend");
    return /Run; revision match unknown/.test(label) && /Run; revision match unknown/.test(legend) && !/Run on other code/.test(label) || JSON.stringify({ label, legend });
  }));

test("a route that says who acts opens in lanes: a column for each who acts in it, in the order user, session, agent, script, each step in its lane's column and an agent by its name; no edge touches a step but its own two; a step's panel says who acts, by the record's word or by its file's lane",
  "the record held the order of a skill's steps and nothing of who acts, so the user's word and an agent the session starts read as any other step (review v1, C1; mock-up frame b)",
  cased(SKILL_URL + "#summary/route1", {}, async (page) => {
    const views = await page.locator('#flow-0 [data-act="flow-view"]').evaluateAll((els) => els.map((e) => `${e.dataset.view}:${e.getAttribute("aria-pressed")}`));
    const columns = (card) => page.locator(`${card} .lane-h`).evaluateAll((els) => els.map((e) => e.textContent).join());
    const heads = await columns("#flow-0");
    // each step's left edge lies in the column of the lane its actor, or else its file, puts it in: a page is the session's, code a script's
    const want = ["Session", "Session", "User", "Session", "Agent", "Session", "Script", "Session", "User"];
    const misplaced = await page.evaluate((want) => {
      const cols = Object.fromEntries([...document.querySelectorAll("#flow-0 .lane-h")].map((h) => { const r = h.getBoundingClientRect(); return [h.textContent, [r.left, r.right]]; }));
      return [...document.querySelectorAll("#flow-0 .flow-n")].filter((n) => { const [l, r] = cols[want[+n.dataset.k]] ?? [0, 0], x = n.getBoundingClientRect().left; return !(x >= l && x < r); }).map((n) => n.dataset.k);
    }, want);
    const found = { create: [...await edgeCrossings(page, "#flow-0"), ...await edgesMerged(page, "#flow-0")] };
    const agent = await text(page, '#flow-0 .flow-n[data-k="4"]');
    await page.click('#flow-0 .flow-n[data-k="4"]'); await settle(page); const agentPanel = await text(page, "#ctx-summary");
    await page.click('#flow-0 .flow-n[data-k="0"]'); await settle(page); const sessionPanel = await text(page, "#ctx-summary");
    await page.click('#flow-0 [data-act="flow-view"][data-view="flow"]'); await settle(page);
    const asFlow = await page.locator("#flow-0 .flow-row").count(), lanesLeft = await page.locator("#flow-0 .lane-h").count();
    // a return from the auditor, and a fork in one lane with a way back to the first step
    const heads2 = [];
    for (const [i, name] of [[1, "change"], [2, "repair"]]) {
      await page.goto(`${SKILL_URL}#summary/route${i + 1}`); await page.waitForSelector(".tabbar"); await settle(page);
      heads2.push(await columns(`#flow-${i}`)); found[name] = [...await edgeCrossings(page, `#flow-${i}`), ...await edgesMerged(page, `#flow-${i}`)];
    }
    return views.join() === "flow:false,list:false,lanes:true" && heads === "User,Session,Agent,Script" && heads2.join("|") === "User,Session,Agent,Script|User,Session,Script"
      && !misplaced.length && Object.values(found).every((x) => !x.length) && /fresh reader/.test(agent) && /Who acts Agent fresh reader/.test(agentPanel)
      && /Who acts Session Leads on by/.test(sessionPanel) && asFlow > 0 && lanesLeft === 0
      || JSON.stringify({ views, heads, heads2, misplaced, found, agent, agentPanel: agentPanel.slice(0, 400), sessionPanel: sessionPanel.slice(0, 400), asFlow, lanesLeft });
  }));

test("the routes that say who acts stand side by side: a row for each, a column for each step of the session two of them share; a cell shows who else acts at it, a return into it, what was found there and the run that confirms it, and opens its step in its route's flow; a step a route skips is a ring, not a button; at phone width the table scrolls in its card",
  "which routes wait for the user, start an agent or run a script at the same step was the mock-up author's reading of the skill, never the record's (review v1, C1; mock-up frame a)",
  async () => {
    const o = await open(SKILL_URL + "#summary"), phone = await open(SKILL_URL + "#summary", { viewport: { width: 390, height: 844 } }), page = o.page;
    try {
      const cols = await page.locator("#sum-matrix thead .mx-b").allInnerTexts(), rows = await page.locator("#sum-matrix tbody .mx-rh").allInnerTexts();
      const cell = (r, c) => `#sum-matrix tbody tr:nth-child(${r}) td.mx-c:nth-of-type(${c})`;
      const marks = (r, c) => page.locator(`${cell(r, c)} .mx-m`).evaluateAll((els) => els.map((e) => e.classList.contains("items") ? `items ${e.textContent}` : e.classList[1]).join());
      // Create at its check: the fresh reader leads into it, it runs the script, the script returns into it, a question asks there, a run at the head confirms it
      const check = await marks(1, 4), plan = await marks(1, 2), agent = await page.locator(`${cell(1, 4)} .mx-m.l-agent`).getAttribute("title");
      // two agents whose initials are the same keep letters of their own, each with its whole name in its title
      const short = (r, c) => page.locator(`${cell(r, c)} .mx-m.l-agent`).evaluate((e) => [e.textContent, e.title.split(" · ")[0]]);
      const [fresh, final] = [await short(1, 4), await short(2, 5)];
      const here = await page.locator(`${cell(1, 4)} button`).getAttribute("class"), other = await page.locator(`${cell(2, 4)} button`).getAttribute("class");
      const otherLabel = await page.locator(`${cell(2, 4)} button`).getAttribute("aria-label"), otherTitle = await page.locator(`${cell(2, 4)} button`).getAttribute("title");
      const rings = await page.locator("#sum-matrix tbody tr:nth-child(3) .mx-ring").count(), ringButtons = await page.locator(`${cell(3, 1)} button, ${cell(3, 3)} button`).count();
      const confirmed = await page.locator("#sum-matrix tbody .mx-conf").allInnerTexts(), legend = await text(page, "#sum-matrix .mx-legend");
      await page.click(`${cell(1, 4)} button`); await settle(page);
      const url = page.url(), current = await page.locator('#flow-0 .flow-n[aria-current="true"]').getAttribute("data-k"), lanes = await page.locator("#flow-0 .lane-h").count();
      const selected = await page.locator(`${cell(1, 4)} button`).getAttribute("aria-current"), panel = await text(page, "#ctx-summary");
      // at phone width the table scrolls inside its card, the routes' names stay at its left, and the page does not scroll sideways
      const narrow = await phone.page.evaluate(() => {
        const box = document.querySelector("#sum-matrix .mx-scroll"), name = () => document.querySelector("#sum-matrix tbody .mx-rh").getBoundingClientRect().left - box.getBoundingClientRect().left;
        const before = name(); box.scrollLeft = 200; return { scrolls: box.scrollWidth > box.clientWidth, page: document.scrollingElement.scrollWidth <= innerWidth, stays: Math.abs(name() - before) < 1 };
      });
      return cols.join("|") === "B2 SKILL.md +7-8|B3 SKILL.md +10-11|B4 SKILL.md +13-14|B5 SKILL.md +16-17|B6 SKILL.md +19-20"
        && rows.join("|") === "Create a note|Change a note|Repair after a bad call"
        && check === "l-agent,l-script,back,items 1" && plan === "l-user,items 1" && /fresh reader/.test(agent) && /\bok\b/.test(here) && /\bwarn\b/.test(other)
        && /Run on other code/.test(otherLabel) && /Run on other code/.test(otherTitle) && /Run on other code/.test(legend)
        && fresh[1] === "fresh reader" && final[1] === "final reader" && fresh[0] !== final[0]
        && rings === 2 && ringButtons === 0 && confirmed.join("|") === "1 of 18|0 of 19|0 of 10" && /fresh reader/.test(legend) && /final reader/.test(legend)
        && /#summary\/route1\/step6$/.test(url) && current === "5" && lanes > 0 && selected === "true" && /Route · step 6 of 9 Runs the check\./.test(panel)
        && narrow.scrolls && narrow.page && narrow.stays && !phone.errors.length
        || JSON.stringify({ cols, rows, check, plan, agent, fresh, final, here, other, otherLabel, otherTitle, rings, ringButtons, confirmed, legend, url, current, lanes, selected, panel: panel.slice(0, 200), narrow, errors: phone.errors });
    } finally { await o.close(); await phone.close(); }
  });

test("a record whose routes name no one who acts draws its flows as before: Flow and List, no lanes, no routes side by side, no «Who acts»",
  "v1 leaves a code review's page as it was but for the words of the evidence (review v1, the writers' amendment 6)",
  async () => {
    const flows = await open(FLOW_URL + "#summary/route1/step2"), themed = await open(THEMED_URL + "#summary/route1/step1");
    try {
      const views = await flows.page.locator('#flow-0 [data-act="flow-view"]').evaluateAll((els) => els.map((e) => e.dataset.view).join());
      const themedViews = await themed.page.locator('#flow-0 [data-act="flow-view"]').evaluateAll((els) => els.map((e) => e.dataset.view).join());
      const extra = await flows.page.locator("#sum-matrix, .lane-h, .fn-actor").count() + await themed.page.locator("#sum-matrix, .lane-h, .fn-actor").count();
      const panels = await text(flows.page, "#ctx-summary") + await text(themed.page, "#ctx-summary");
      return views === "flow,list" && themedViews === "flow,list" && extra === 0 && !/Who acts/.test(panels) || JSON.stringify({ views, themedViews, extra, panels: panels.slice(0, 300) });
    } finally { await flows.close(); await themed.close(); }
  });

test("the places outside the diff that cite its lines are listed apart under what the script found, by the file that cites them, those the record does not follow first; a cited line opens in Diff and one past its file's end says so; a step's panel names the places that cite its block",
  "ledger entries that cite a skill's lines were found by search, one of them citing line 191 of a file of 140 (review v1, C3; mock-up frame d)",
  cased(SKILL_URL + "#summary", {}, async (page) => {
    const head = await text(page, "#panel-summary details.ground-cited > summary");
    await page.click("#panel-summary details.ground-cited > summary"); await settle(page);
    const summaries = page.locator("#panel-summary details.cite-file > summary"), files = await summaries.evaluateAll((els) => els.map((e) => e.textContent.replace(/\s+/g, " ").trim()));
    for (const s of await summaries.all()) await s.click();
    const issues = await page.locator("#panel-summary details.cite-file").first().locator(".cite").evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " ").trim()));
    const pastLinks = await page.locator('#panel-summary .cite:has-text("SKILL.md:31") a').count();
    const link = page.locator('#panel-summary .cite a:has-text("check.mjs:8")'), href = await link.getAttribute("href");
    await link.click(); await settle(page); await page.waitForTimeout(300);
    const landed = await page.getAttribute("#tab-diff", "aria-selected") === "true" && await page.locator('tr.r[data-lk="2:+8"]').count() === 1;
    const panelOf = async (hash) => { await page.goto(SKILL_URL + hash); await page.waitForSelector(".tabbar"); await settle(page); return text(page, "#ctx-summary"); };
    const plan = await panelOf("#summary/route1/step2"), script = await panelOf("#summary/route1/step7"), none = await panelOf("#summary/route1/step1");
    return head === "Cited from outside the diff: 5 places · 3 files · 1 past the end of a file · 2 not followed by the record"
      && files.join("|") === "plugins/notes/ISSUES.md 2 1 not followed by the record|plugins/notes/DECISIONS.md 1 1 not followed by the record|Archived research 2 places in 1 files (covered by directory)"
      && /^:31 → skills\/notes\/SKILL\.md:31 not followed past the end of its file its file has 20 lines E9\./.test(issues[0]) && /^:12 → skills\/notes\/SKILL\.md:11 followed E4\./.test(issues[1]) && pastLinks === 0
      && href === "#diff/line/2:+8" && landed && /Cited by 1 plugins\/notes\/ISSUES\.md:12 → skills\/notes\/SKILL\.md:11 followed E4\./.test(plan)
      && /Cited by 1 plugins\/notes\/DECISIONS\.md:7 → skills\/notes\/scripts\/check\.mjs:8 not followed D2/.test(script) && !/Cited by/.test(none)
      || JSON.stringify({ head, files, issues, pastLinks, href, landed, plan: plan.slice(plan.indexOf("Cited")), script: script.slice(script.indexOf("Cited")), none: /Cited by/.test(none) });
  }));

test("without JavaScript a route's step says who acts there, and the places outside the diff that cite its lines are listed by the file that cites them",
  "a reader without scripts got neither the lanes nor the citations (review v1, C1 and C3)",
  async () => {
    const o = await open(SKILL_URL, { js: false });
    try {
      const t = (await o.page.evaluate(() => document.body.textContent)).replace(/\s+/g, " ");
      const want = ["B3: Gives the word on the plan. Who acts: User", "B7: Reads the text cold; returns its guesses. Who acts: fresh reader", "B5: Runs the check. (Q1) · Confirmed by a run",
        "Cited from outside the diff: 5 places · 3 files · 1 past the end of a file · 2 not followed by the record", "plugins/notes/ISSUES.md (2)",
        "plugins/notes/ISSUES.md:31 → skills/notes/SKILL.md:31 (past the end of its file; its file has 20 lines) · not followed: E9.", "plugins/notes/DECISIONS.md:7 → skills/notes/scripts/check.mjs:8 · not followed: D2"];
      const missing = want.filter((w) => !t.includes(w));
      return !missing.length && !t.includes("B2: Reads the request and its folder. Who acts") || `missing ${JSON.stringify(missing)}`;
    } finally { await o.close(); }
  });

test("in Russian the lanes, the routes side by side, «Who acts» and the places that cite the diff speak Russian: no English word but the record's own",
  "the words of v1's views are new to both catalogs; one left in English would reach a Russian reader",
  async () => {
    const own = new Set(`${JSON.stringify(SKILL_RU.record)}\n${SKILL_RU.bytes}\n${JSON.stringify(SKILL_RU.ground)}`.match(/[A-Za-z]{2,}/g)), english = new Map();
    const scan = (where, words) => { for (const w of words.replace(/\b[QFRBI]\d+\b|\b[0-9a-f]{7,64}\b|\b(Ctrl|Shift|Enter|Esc|JSON|PDF|JavaScript|Diff)\b/g, " ").match(/[A-Za-z]{2,}/g) ?? []) if (!own.has(w) && !english.has(w)) english.set(w, where); };
    const seen = (page) => page.evaluate(() => [document.body.innerText, ...[...document.querySelectorAll("[aria-label], [title], [placeholder]")].flatMap((el) => ["aria-label", "title", "placeholder"].map((a) => el.getAttribute(a) ?? ""))].join("\n"));
    const o = await open(SKILL_RU_URL + "#summary"), page = o.page;
    try {
      await page.click("#panel-summary details.ground-cited > summary"); for (const s of await page.locator("#panel-summary details.cite-file > summary").all()) await s.click();
      await settle(page); scan("summary", await seen(page));
      const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(200); await settle(page); };
      for (const hash of ["summary/route1", "summary/route1/step1", "summary/route1/step2", "summary/route1/step5", "summary/route2/step9", "summary/route3"]) { await go(hash); scan(hash, await seen(page)); }
      const plain = await open(SKILL_RU_URL, { js: false });
      try { scan("without JavaScript", await plain.page.evaluate(() => document.body.innerText)); } finally { await plain.close(); }
      const lanes = await page.locator("#flow-2 .lane-h").evaluateAll((els) => els.map((e) => e.textContent).join());
      return !english.size && lanes === "Пользователь,Сессия,Скрипт" && !o.errors.length
        || `English words: ${[...english].map(([w, where]) => `${w} (${where})`).join(", ")}; lanes ${lanes}${o.errors.length ? `; page errors: ${o.errors.join("; ")}` : ""}`;
    } finally { await o.close(); }
  });

test("a kept block's panel says what the record knows about it — what it does, its unit with its jobs, the requirements it serves in words and its place in a route — not a bare «Kept code»",
  "selecting kept code showed the verdict, not what the code is for",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.click('.toolbar .seg [data-mode="all"]'); await settle(page);
    await page.goto(THEMED_URL + "#diff/b1"); await page.waitForSelector(".tabbar"); await settle(page);
    if (!(await page.locator("#ctx-diff").isVisible())) await page.click('.toolbar [data-act="ctx"]');
    await settle(page);
    const panel = await text(page, "#ctx-diff");
    await page.click('#ctx-diff [data-act="goroute"]'); await settle(page);
    const routed = await page.getAttribute("#tab-summary", "aria-selected") === "true" && await page.locator("#panel-summary .route-row.sel").count() === 1;
    return /Converts the code/.test(panel) && /About this code/.test(panel) && /readArchive/.test(panel) && /reads the archive/.test(panel) && /A requirement that fails/.test(panel)
      && /step 1 of 2/.test(panel) && !/Kept code/.test(panel) && routed || JSON.stringify({ panel: panel.slice(0, 600), routed });
  }));

test("a block's reason for one verdict shows beside the verdict: in its note in Diff, in its panel, in an excerpt and in the page without JavaScript",
  "the reason a reviewer gave for one verdict over many lines reached the critic but never the owner, who reads the same lines (PR 119)",
  cased(WHOLE_URL + "#diff", {}, async (page) => {
    // each block with a note in Diff says why its lines are one decision: the block to fix, and the kept one the items sit on
    const note = await text(page, '#note-2 .note-whole'), notes = await page.locator(".note-whole").count();
    await page.goto(WHOLE_URL + "#diff/b1"); await page.waitForSelector(".tabbar"); await settle(page);
    if (!(await page.locator("#ctx-diff").isVisible())) await page.click('.toolbar [data-act="ctx"]');
    await settle(page);
    const panel = await text(page, "#ctx-diff");
    await page.goto(WHOLE_URL + "#summary/route1/step1"); await page.waitForSelector(".tabbar"); await settle(page);
    const excerpt = await page.locator('#ctx-summary .excerpt[data-ex="1"] .ex-whole').isVisible();
    const o = await open(WHOLE_URL, { js: false });
    // the files sit in closed sections, so their text is read whole, not as shown
    let plain; try { plain = (await o.page.evaluate(() => document.querySelector('.sfile tr.bn[id="diff/b1"]')?.textContent ?? "")).replace(/\s+/g, " "); } finally { await o.close(); }
    return /^One decision ?one test$/.test(note) && panel.includes(`One decision ${WHOLE}`) && excerpt && notes === 2 && plain.includes(`One decision: ${WHOLE}`)
      || JSON.stringify({ note, panel: panel.slice(0, 400), excerpt, notes, plain });
  }));

// ---- comments on a selection (PR 109: C1, C5, C6)
// Selects characters from..to of a code line (its sign left out) or of a paragraph (its comment parts left out), then
// lifts the mouse, as a person selecting with it does.
const selectIn = (page, spec) => page.evaluate((spec) => {
  const point = (root, at, skip) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let pos = 0;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { if (at <= pos + n.data.length) return [n, at - pos]; pos += n.data.length; }
    return null;
  };
  const cell = (s) => s.lk ? document.querySelector(`#files tr.r[data-lk="${s.lk}"] td.cd`) : document.querySelector(s.css);
  const skip = spec.from.lk ? ".sg" : ".pc-x, .pc-btn";
  const a = point(cell(spec.from), spec.from.at, skip), z = point(cell(spec.to), spec.to.at, spec.to.lk ? ".sg" : ".pc-x, .pc-btn");
  const r = document.createRange(); r.setStart(...a); r.setEnd(...z);
  const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
  return sel.toString();
}, spec);
const marked = (page) => page.evaluate(() => (typeof CSS !== "undefined" && CSS.highlights?.get("review-comment")?.size) ?? -1);

test("selected code on one line takes a comment from «Comment» below the selection: the comment keeps its characters and words, quotes them, and marks them in place after a reload",
  "a comment could only name a whole line, so the owner had to copy the words they meant into it",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.click('.toolbar .seg [data-mode="all"]'); await settle(page);
    const words = await selectIn(page, { from: { lk: "0:+4", at: 9 }, to: { lk: "0:+4", at: 17 } });
    await page.waitForSelector("#sel-adder:not([hidden])");
    const over = await page.evaluate(() => { const a = document.querySelector("#sel-adder").getBoundingClientRect(); return [...getSelection().getRangeAt(0).getClientRects()].some((r) => r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top); });
    await page.click("#sel-adder");
    const quoted = await text(page, "#files .lc .sel-quote");
    await page.fill("#lc-input", "why map here?"); await page.click('[data-act="lc-save"]'); await settle(page);
    const data = await payload(page), c = data.lineComments[0];
    const now = await marked(page);
    await page.reload(); await page.waitForSelector(".tabbar"); await page.click('.toolbar .seg [data-mode="all"]'); await settle(page); await page.waitForTimeout(100);
    const after = await marked(page);
    return words === "rows.map" && !over && quoted === "rows.map" && c?.line === 4 && c.from === 9 && c.to === 17 && c.quote === "rows.map" && c.end === undefined && now === 1 && after === 1
      || JSON.stringify({ words, over, quoted, c, now, after });
  }));

test("a selection over two lines of one side takes one comment drawn below its last line; across a removed and an added line, or two files, it is refused with a word",
  "a comment on a five-line expression named only its first line, and a selection across sides or files has no single place",
  cased(THEMED_URL + "#diff", {}, async (page) => {
    await page.click('.toolbar .seg [data-mode="all"]'); await settle(page);
    await selectIn(page, { from: { lk: "0:+2", at: 3 }, to: { lk: "0:-3", at: 4 } });
    await page.waitForSelector("#sel-adder:not([hidden])");
    const mixed = { disabled: await page.locator("#sel-adder").isDisabled(), words: await text(page, "#sel-adder") };
    await selectIn(page, { from: { lk: "0:+4", at: 2 }, to: { lk: "1:+1", at: 3 } });
    await page.waitForSelector("#sel-adder:not([hidden])");
    const files = await page.locator("#sel-adder").isDisabled();
    await selectIn(page, { from: { lk: "0:+2", at: 3 }, to: { lk: "0:+3", at: 6 } });
    await page.waitForSelector("#sel-adder:not([disabled])");
    await page.keyboard.press("c");
    const head = await text(page, "#files .lc .lc-h");
    await page.fill("#lc-input", "both lines"); await page.click('[data-act="lc-save"]'); await settle(page);
    const c = (await payload(page)).lineComments[0], under = await page.locator('#files tr.r[data-lk="0:+3"] + tr.lc-row').count();
    return mixed.disabled && /one side/.test(mixed.words) && files && /lines 2–3/.test(head) && c?.line === 2 && c.end === 3 && c.from === 3 && c.to === 6 && under === 1
      || JSON.stringify({ mixed, files, head, c, under });
  }));

test("selected words of a paragraph take a comment that quotes them, is listed with the quote and marks them in place",
  "a paragraph comment could not say which words of a long paragraph it meant",
  cased(THEMED_URL + "#decisions", {}, async (page) => {
    const css = '#card-f2 .pc[data-anchor="f2/fix"] .pf';
    await page.locator(css).scrollIntoViewIfNeeded(); await settle(page); await page.waitForTimeout(150);
    // from the label «Proposed fix» into the field: the page's own words are no part of the field, so it is refused
    await page.evaluate(() => { const pc = document.querySelector('#card-f2 .pc[data-anchor="f2/fix"]'), r = document.createRange();
      r.setStart(pc.querySelector("b").firstChild, 0); r.setEnd(pc.querySelector(".pf").firstChild, 3);
      getSelection().removeAllRanges(); getSelection().addRange(r); document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true })); });
    await page.waitForSelector("#sel-adder:not([hidden])");
    const labelRefused = await page.locator("#sel-adder").isDisabled();
    const words = await selectIn(page, { from: { css, at: 4 }, to: { css, at: 7 } });
    await page.waitForSelector("#sel-adder:not([hidden])"); await page.click("#sel-adder");
    await page.locator(".pc-input").fill("which fix?"); await page.click('[data-act="pc-save"]'); await settle(page);
    const c = (await payload(page)).paragraphComments[0], now = await marked(page);
    await page.click('[data-sub="comments"]'); await settle(page);
    const listed = await text(page, ".cmt-list .cmt");
    return labelRefused && words === "fix" && c?.item === "f2" && c.field === "fix" && c.from === 4 && c.to === 7 && c.quote === "fix" && now === 1 && listed.includes(words) || JSON.stringify({ labelRefused, words, c, now, listed });
  }));

// A revised record whose Q3 now recommends another variant on new context: its answer is not offered back.
const REVISED_URL = render("revised", { ...structuredClone(record), title: "Where the conversion lives, revised",
  previous: { record: "../themed/review.json", sha256: createHash("sha256").update(JSON.stringify(record)).digest("hex") },
  questions: record.questions.map((q, i) => i === 2 ? { ...q, context: [{ text: "The display now converts too.", sources: [{ ref: "/blocks/0" }] }], recommendation: { ...q.recommendation, variant: "extend" } } : q) });
test("the earlier answers are offered only for items that read the same in full: a question whose context or recommendation changed gets none",
  "an answer came back on a card that now recommends the other variant, as if it read the same",
  cased(REVISED_URL + "#decisions", { init: `localStorage.setItem("review-report:6:${PREV_KEY}", JSON.stringify({ decisions: { answers: { q3: { choice: "status-quo" }, f1: { choice: "fix" } }, lines: [], paragraphs: [] } }))` }, async (page) => {
    const offer = await text(page, "#carry");
    await page.click('[data-act="carry-take"]'); await settle(page);
    const q3 = await statusOf(page, "q3"), f1 = await statusOf(page, "f1");
    return /^1 answer you gave/.test(offer) && q3 === "Open" && f1 === "Decided" || JSON.stringify({ offer, q3, f1 });
  }));

test("the comparison shows both source contexts and the current report exports its answer",
  "a continuation must let the owner compare the previous route and answer only the current record",
  cased(NEXT_URL, {}, async (page) => {
    await page.click('#sum-routes [data-act="route-open"][data-route="0"]');
    const comparison = await text(page, ".compare-routes");
    const controls = await page.locator(".compare-routes input, .compare-routes textarea, .compare-routes button").count();
    await page.click('[data-tab="decisions"]'); await page.click('#card-f2 [data-act="pick"][data-opt="leave"]'); await settle(page);
    const out = await payload(page);
    return comparison.includes("Previous review (read only)") && comparison.includes("Current review") && comparison.includes("src/invoices/archive.js")
      && controls === 0 && out.record_sha256 === createHash("sha256").update(JSON.stringify(NEXT)).digest("hex")
      && out.items.some((x) => x.item === "f2" && x.status === "decided") || JSON.stringify({ comparison, controls, out });
  }));

for (const [language, heading, fates, searched] of [
  ["en", "Obligations across revisions", "Lost,Unknown,Changed,Moved,Preserved", "Area searched after the change"],
  ["ru-RU", "Обязательства в двух ревизиях", "Потеряно,Неизвестно,Изменено,Перенесено,Сохранено", "Проверенная область после изменения"],
]) {
  const { record, diff, beside, marker } = skillComparisonFixture();
  const url = render(`skill-fates-${language}`, { ...record, language }, diff, false, beside);
  test(`skill comparison shows reader-assigned fates, revisions, and literal witnesses in ${language}`,
    "the compared route must show a seeded loss even with stable roles, and must render source and annotation as data",
    cased(url, {}, async (page) => {
      await page.click('#sum-routes [data-act="route-open"][data-route="0"]');
      const box = page.locator("#flow-0 .skill-comparison");
      const displayed = await box.innerText();
      const labels = await box.locator(".skill-obligation .tag").allTextContents();
      // a loss is drawn first (VQ 1)
      const loss = await box.locator(".skill-obligation").nth(0).innerText();
      return displayed.includes(heading) && labels.join() === fates
        && displayed.includes("previous-head") && displayed.includes("seeded-head")
        && displayed.includes("skills/upload/SKILL.md:3") && displayed.includes("- Upload up to 2 files.")
        && displayed.includes("- Upload up to 4 files.") && loss.includes(searched)
        && loss.includes("skills/upload/SKILL.md:4-8") && loss.includes("- Escalate after rejection.")
        && displayed.split(marker).length >= 3 && await page.locator("[data-skill-probe]").count() === 0
        || JSON.stringify({ displayed, labels, loss });
    }));
}

{
  const { record, diff, beside } = skillComparisonFixture();
  record.routes[0].phases = [
    { title: "Approve", outcome: "The owner gives the word.", steps: [1] },
    { title: "Handle the result", outcome: "The outcome is recorded.", steps: [2] },
  ];
  record.skillComparison.routes[0].obligations[3].currentStep = 2;
  const url = render("phased-skill-loss", record, diff, false, beside);
  test("a phase marks a lost obligation where it should still apply and opens its witnesses",
    "matching step titles must not hide a lost obligation or imply it applies to the whole route",
    cased(url, {}, async (page) => {
      const tags = await page.locator(".phase-card .tag.bad").allTextContents();
      await page.locator('.phase-card[data-phase="1"]').click();
      await page.getByRole("button", { name: "Escalate after rejection." }).click();
      const loss = await text(page, '.skill-obligation[data-obligation="3"]');
      const focus = await page.evaluate(() => document.activeElement?.dataset.obligation);
      return tags.join() === "Lost obligations: 1" && focus === "3" && /Area searched after the change/.test(loss)
        || JSON.stringify({ tags, focus, loss });
    }));
}

// ---- review v3: a skill's pages read by meaning, its scripts by their jobs and exits, and the page fixes of the visual check
// The meanings fixture (report-fixtures.mjs), in English and in Russian, phased as written; a copy with a second route
// whose steps stand at the block with the long line and at an unchanged line of a Markdown page; a copy whose script has
// no unit. Each case below was run against the page as it was before review v3 and failed there.
const MEANING = meaningsFixture(), MF = MEANING.facts;
const MEANING_URL = render("meanings", MEANING.record, MEANING.diff, false, MEANING.beside);
const MEANING_RU = { ...structuredClone(MEANING.record), language: "ru" }, MEANING_RU_URL = render("meanings-ru", MEANING_RU, MEANING.diff, false, MEANING.beside);
test("Back from a source line restores the filtered meaning and the line still opens by address",
  "following a meaning's source rewrote the original history entry and lost the reading view",
  cased(MEANING_URL, {}, async (page) => {
    await page.click("#tab-diff"); await page.fill("#file-q", "limits.md");
    const meaning = page.locator('.meaning[data-m="4.2"]');
    await meaning.locator('[data-act="meaning"]').click();
    await meaning.locator('[data-act="goline"]').click(); await settle(page);
    const address = new URL(page.url()).hash;
    await page.goBack(); await meaning.waitFor();
    const restored = await page.inputValue("#file-q") === "limits.md" && await meaning.locator('[data-act="meaning"]').getAttribute("aria-expanded") === "true";
    await page.goForward(); await page.reload(); await page.waitForSelector('#files tr.r[data-lk="1:+3"]');
    return restored && address === "#diff/line/1:+3" && new URL(page.url()).hash === address || JSON.stringify({ restored, address });
  }));

test("Changes only reveals source lines across skill files and returns to the same reading position",
  "the Diff tab opened on meanings and changing the scope alone did not reveal the lines",
  cased(MEANING_URL + "#diff", {}, async (page) => {
    const toggle = page.locator('[data-act="show-lines"]');
    await settle(page); await page.evaluate(() => window.scrollTo(0, 320)); await settle(page);
    const start = await page.evaluate(() => window.scrollY);
    await toggle.click(); await settle(page);
    const lines = await page.locator("#files tr.r.a").count(), cards = await page.locator("#files .meaning").count();
    await toggle.click(); await settle(page);
    const restored = await page.locator("#files .meaning").count(), end = await page.evaluate(() => window.scrollY);
    return lines === 36 && !cards && restored === 15 && start > 0 && Math.abs(start - end) <= 1
      || JSON.stringify({ lines, cards, restored, start, end });
  }));
const MEANING_RU_FLAT = (() => { const r = structuredClone(MEANING_RU); delete r.routes[0].phases; return r; })();
const MEANING_RU_FLAT_URL = render("meanings-ru-flat", MEANING_RU_FLAT, MEANING.diff, false, MEANING.beside);
const LONG_WORDS = "When the user names several files, ask about each one in turn and upload only those the user agrees to; keep a receipt for every upload, ";
const MEANING_WIDE_URL = (() => {
  const r = structuredClone(MEANING.record);
  r.routes.push({ title: "Upload a batch", steps: [{ block: 3, actor: "session", role: "Asks about each named file in turn." },
    { at: "skills/demo/README.md:3", quote: LONG_WORDS.repeat(2) + MF.longLine.lastWord, actor: "session", role: "Points to the batch rule of the page.", via: "the batch rule, SKILL.md:16" }] });
  return render("meanings-wide", r, MEANING.diff, false, MEANING.beside);
})();
const MEANING_NO_UNIT_URL = (() => {
  const r = structuredClone(MEANING.record);
  delete r.units; delete r.blocks[4].unit;
  return render("meanings-no-unit", r, MEANING.diff, false, MEANING.beside);
})();
// A Markdown page outside a skill whose links lead to the web, to nowhere and to script.
const LINKS_URL = (() => {
  const lines = ["# Links", "Read [the guide](https://example.com/guide) first.", "Never follow [this](javascript:alert(1)).", "See [the notes](../notes/missing.md#top)."];
  const bytes = `diff --git a/docs/links.md b/docs/links.md\nnew file mode 100644\n--- /dev/null\n+++ b/docs/links.md\n@@ -0,0 +1,${lines.length} @@\n${lines.map((l) => `+${l}`).join("\n")}\n`;
  const r = { ...structuredClone(big), title: "Links", diff: { file: "source.diff", sha256: createHash("sha256").update(bytes).digest("hex") }, units: [], findings: [], questions: [],
    blocks: [{ path: "docs/links.md", added: "1-4", does: "Links out.", serves: [1], verdict: "keep" }] };
  return render("links", r, bytes, false);
})();
const fileSection = (page, path) => page.locator(`section.file[aria-label="${path}"]`);
// The segments of a Markdown file as drawn, and the first line of each meaning listed in them, top to bottom.
const segmentsOf = (page, path) => fileSection(page, path).locator(".pblock").evaluateAll((els) => els.map((el) => ({ b: el.dataset.b, from: +el.dataset.from, to: +el.dataset.to,
  firsts: [...el.querySelectorAll(".meaning")].map((m) => +m.dataset.first), top: el.getBoundingClientRect().top })));
const pressIfThere = async (locator) => { if (await locator.count()) { await locator.first().click(); return true; } return false; };

test("a skill's Markdown page opens in Diff by meaning: each block's meanings listed with their addresses, no source words on screen until a meaning's lines are asked for, and «Text» the prose",
  "the owner works with meanings, and wants the lines when he asks for them (item 26); the page drew a skill's text as lines with one description per block",
  cased(MEANING_URL + "#diff", {}, async (page) => {
    await settle(page);
    const toolbar = await page.locator('.toolbar [data-act="diff-view"]').allTextContents();
    const file = fileSection(page, MF.page);
    const listed = await file.locator(".meaning").count(), limits = await fileSection(page, MF.limits).locator(".meaning").count();
    const pressed = await file.locator('.fh [data-act="md-view"][aria-pressed="true"]').allTextContents();
    const quiet = await file.innerText({ timeout: 3000 }).catch(() => "");
    const two = file.locator(`.meaning[data-m="${MF.twoDuties.block}.${MF.twoDuties.meanings[1]}"]`);
    const closedWords = /stop on refusal/.test(quiet) || quiet.includes(MF.longLine.lastWord);
    await pressIfThere(two.locator('[data-act="meaning"]'));
    const opened = (await two.count()) ? await two.innerText() : "";
    const expanded = (await two.count()) ? await two.locator('[data-act="meaning"]').getAttribute("aria-expanded") : null;
    await pressIfThere(file.locator('.fh [data-act="md-view"][data-mode="text"]'));
    const prose = await file.innerText({ timeout: 3000 }).catch(() => "");
    return toolbar.join() === "By meaning,Diff" && listed === 12 && limits === 3 && pressed.join() === "By meaning" && !closedWords
      && expanded === "true" && opened.includes(`${MF.page}:${MF.twoDuties.line}`) && opened.includes("1. Ask before uploading; stop on refusal.")
      && /Show in Diff/.test(opened) && /Copy path:line/.test(opened)
      && prose.includes("Ask before uploading; stop on refusal.") && await file.locator(".meaning").count() === 0
      || JSON.stringify({ toolbar, listed, limits, pressed, closedWords, opened, expanded, prose: prose.slice(0, 200) });
  }));

test("a session's step whose block has meanings lists them in its panel, each opening its lines, with the block's excerpt folded",
  "a step's panel ended in the block's lines, so the owner read the source to learn what the step promises",
  cased(MEANING_URL + "#summary/route1/step1", {}, async (page) => {
    await settle(page);
    const panel = page.locator(".phase-context:not([hidden]), #ctx-summary:not([hidden])").first();
    const head = (await panel.locator("h3").allTextContents()).map((s) => s.trim());
    const listed = await panel.locator(".meaning").count();
    const folded = await panel.locator("details.step-code").evaluateAll((els) => els.map((d) => d.open));
    const words = await panel.innerText();
    await pressIfThere(panel.locator('.meaning[data-m="2.3"] [data-act="meaning"]'));
    const lines = await panel.locator('.meaning[data-m="2.3"]').innerText().catch(() => "");
    return head.includes("Meanings") && listed === 4 && folded.join() === "false" && !words.includes("2. Check the file with")
      && lines.includes(`${MF.page}:8`) && lines.includes("2. Check the file with `node scripts/check.mjs <file>`.")
      || JSON.stringify({ head, listed, folded, words: words.slice(0, 300), lines });
  }));

test("VQ 7: a script's card says what it does by its unit's jobs, and each exit by the link that leaves its step with that code; with no unit, the script's header comment, never a count of lines",
  "the card put «504 lines in diff hunks» where the purpose belongs and listed raw process.exit lines with no meaning (visual check, defect 7)",
  async () => {
    const card = async (url) => {
      const o = await open(url + "#diff");
      try {
        await settle(o.page);
        await o.page.click('.toolbar [data-act="mode"][data-mode="all"]'); await settle(o.page);
        const box = fileSection(o.page, MF.script);
        await pressIfThere(box.locator('.fh [data-act="script-view"][data-mode="summary"]'));
        await o.page.waitForTimeout(150);
        const purpose = await box.locator(".scard-purpose").innerText({ timeout: 3000 }).catch(() => "");
        const exits = await box.locator(".scard-exits > li").evaluateAll((els) => els.map((li) => ({ code: li.dataset.code, text: li.innerText.replace(/\s+/g, " ") })));
        const details = await box.locator("details.scard-details").evaluateAll((els) => els.map((d) => [d.open, d.querySelector("summary")?.textContent.trim()]));
        const all = await box.innerText({ timeout: 3000 }).catch(() => "");
        return { purpose, exits, details, all, errors: o.errors };
      } finally { await o.close(); }
    };
    const withUnit = await card(MEANING_URL), noUnit = await card(MEANING_NO_UNIT_URL);
    const [jobA, jobB] = MEANING.record.units[0].jobs, codes = withUnit.exits.map((e) => e.code).join();
    const row = (code) => withUnit.exits.find((e) => e.code === code)?.text ?? "";
    return !withUnit.errors.length && !noUnit.errors.length && withUnit.purpose.includes(jobA) && withUnit.purpose.includes(jobB) && codes === "0,1,2"
      && row("0").includes("the check passes the file") && row("1").includes("the file is over the limit")
      && row("2").includes("No link, finding or question explains this exit") && /:8/.test(row("2"))
      && withUnit.details.length === 1 && withUnit.details[0].join() === "false,Code details"
      && /Purpose not recorded/.test(noUnit.purpose) && noUnit.purpose.includes("Checks a file before it is uploaded: exits 2 on a call without a file,")
      && !/\d+ lines/.test(noUnit.all)
      || JSON.stringify({ withUnit: { ...withUnit, all: undefined }, noUnit: { ...noUnit, all: noUnit.all.slice(0, 300) } });
  });

{
  const { record, diff, beside } = skillComparisonFixture();
  const flat = render("vq1-fates", record, diff, false, beside);
  const phased = structuredClone(record);
  phased.routes[0].phases = [{ title: "Approve", outcome: "The owner gives the word.", steps: [1] }, { title: "Handle the result", outcome: "The outcome is recorded.", steps: [2] }];
  const phasedUrl = render("vq1-fates-phased", phased, diff, false, beside);
  test("VQ 1: a comparison counts its obligations by fate above the cards, a loss first and in a style of its own, and a fate pressed leaves only its cards; the folded comparison of a phase graph says the same counts",
    "four lost obligations sat among twenty cards with no count and no filter, styled as «changed» (visual check, defect 1)",
    async () => {
      const o = await open(flat + "#summary");
      let flatSeen;
      try {
        await o.page.click('#sum-routes [data-act="route-open"][data-route="0"]'); await settle(o.page);
        const box = o.page.locator("#flow-0 .skill-comparison");
        const counts = (await box.locator(".fate-counts [data-fate]").allTextContents()).map((s) => s.replace(/\s+/g, " ").trim());
        const first = await box.locator(".skill-obligation .tag").first().innerText();
        const indices = await box.locator(".skill-obligation").evaluateAll((els) => els.map((el) => el.dataset.obligation).join());
        const bg = (fate) => box.locator(`.skill-obligation[data-fate="${fate}"] .tag`).first().evaluate((el) => getComputedStyle(el).backgroundColor).catch(() => null);
        const lost = await bg("lost"), changed = await bg("changed");
        await pressIfThere(box.locator('.fate-counts [data-fate="lost"]'));
        const visible = await box.locator(".skill-obligation:visible").count();
        flatSeen = { counts, first, indices, lost, changed, visible, errors: o.errors };
      } finally { await o.close(); }
      const p = await open(phasedUrl + "#summary");
      try {
        const summary = await p.page.locator(".phase-comparison > summary").innerText().catch(() => "");
        const { counts, first, indices, lost, changed, visible, errors } = flatSeen;
        return !errors.length && !p.errors.length && counts.join() === "Lost 1,Unknown 1,Changed 1,Moved 1,Preserved 1" && first === "Lost" && indices === "3,4,2,1,0"
          && lost && changed && lost !== changed && visible === 1 && /Lost 1/.test(summary)
          || JSON.stringify({ ...flatSeen, summary });
      } finally { await p.close(); }
    });
}

test("VQ 2: «Show in Diff» from a script's step opens the script's code at the block, the «Code» view pressed, the block's rows in view",
  "from a script step the address became #diff/b25 and nothing scrolled: the file was drawn by meaning, where no block has a row (visual check, defect 2)",
  cased(MEANING_URL + "#summary/route1/step3", {}, async (page) => {
    await settle(page);
    const panel = page.locator(".phase-context:not([hidden]), #ctx-summary:not([hidden])").first();
    await panel.locator("details.step-code > summary").click();
    await panel.locator('details.step-code .ex-more [data-go="b:5"]').click();
    await page.waitForTimeout(900);
    const hash = await page.evaluate(() => location.hash);
    const row = await page.evaluate(() => { const r = document.querySelector('#files tr.r[data-b="5"]')?.getBoundingClientRect(); return r ? { top: r.top, bottom: r.bottom, h: innerHeight } : null; });
    const code = await fileSection(page, MF.script).locator('.fh [data-act="script-view"][data-mode="code"]').getAttribute("aria-pressed").catch(() => null);
    return hash === "#diff/b5" && row && row.top >= 0 && row.bottom <= row.h && code === "true" || JSON.stringify({ hash, row, code });
  }));

test("VQ 3: a Markdown excerpt in a step's panel wraps, its last word inside the panel, and an unchanged Markdown line quoted at a step wraps too; a script's excerpt keeps whole lines",
  "excerpts were cut after about 45 characters, so the one word that differed could not be seen (visual check, defect 3)",
  async () => {
    const o = await open(MEANING_WIDE_URL + "#summary/route2/step1");
    try {
      const page = o.page;
      await settle(page);
      const panel = page.locator("#ctx-summary");
      await pressIfThere(panel.locator("details.step-code:not([open]) > summary"));
      const md = await panel.locator(".ex-code").first().evaluate((el, word) => {
        const box = el.closest(".panel").getBoundingClientRect(), range = document.createRange(), walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let hit = null;
        for (let t = walker.nextNode(); t && !hit; t = walker.nextNode()) { const i = t.textContent.indexOf(word); if (i >= 0) { range.setStart(t, i); range.setEnd(t, i + word.length); hit = range.getBoundingClientRect(); } }
        return { fits: el.scrollWidth <= el.clientWidth, word: Boolean(hit), inside: Boolean(hit) && hit.left >= box.left && hit.right <= box.right };
      }, MF.longLine.lastWord);
      await page.goto(MEANING_WIDE_URL + "#summary/route2/step2"); await page.waitForSelector(".tabbar"); await settle(page);
      const quote = await page.locator("#ctx-summary .quote-line").evaluate((el) => el.scrollWidth <= el.clientWidth).catch(() => null);
      await page.goto(MEANING_WIDE_URL + "#summary/route1/step3"); await page.waitForSelector(".tabbar"); await settle(page);
      const inline = page.locator(".phase-context:not([hidden])");
      await pressIfThere(inline.locator("details.step-code:not([open]) > summary"));
      const script = await inline.locator(".ex-code td.cd").first().evaluate((el) => getComputedStyle(el).whiteSpace).catch(() => null);
      return !o.errors.length && md.fits && md.word && md.inside && quote === true && script === "pre" || JSON.stringify({ md, quote, script, errors: o.errors });
    } finally { await o.close(); }
  });

test("VQ 4: a Markdown file is drawn in the order of its lines, a block that resumes after another drawn again where it resumes, in «Text» and by meaning",
  "«As prose» drew blocks by id, so a block with a gap ran its parts together and a sentence ran into the list after it (visual check, defect 4)",
  cased(MEANING_URL + "#diff", {}, async (page) => {
    await settle(page);
    const ascending = (list) => list.every((x, i) => i === 0 || x > list[i - 1]), rising = (list) => list.every((x, i) => i === 0 || x >= list[i - 1]);
    const byMeaning = await segmentsOf(page, MF.page);
    await pressIfThere(fileSection(page, MF.page).locator('.fh [data-act="md-view"][data-mode="text"]'));
    await settle(page);
    const text = await segmentsOf(page, MF.page);
    const resumed = await fileSection(page, MF.page).locator('.pblock[data-b="1"]').nth(1).innerText().catch(() => "");
    const order = MF.segments.join();
    return text.map((s) => s.b).join() === order && ascending(text.map((s) => s.from)) && /B1 continues/.test(resumed)
      && byMeaning.map((s) => s.b).join() === order && ascending(byMeaning.map((s) => s.from)) && rising(byMeaning.flatMap((s) => s.firsts)) && byMeaning.flatMap((s) => s.firsts).length === 12
      || JSON.stringify({ text, byMeaning, resumed });
  }));

test("VQ 6: a step has one number everywhere, its number in the route: the rows of an open phase, its panel and the edges that name it",
  "a phase's row read «1. 8 Check the format» beside the edges' «9 → 8» (visual check, defect 6)",
  cased(MEANING_URL + "#summary/route1/phase2", {}, async (page) => {
    await settle(page);
    const rows = await page.locator(".phase-steps > li").evaluateAll((els) => els.map((li, i) => {
      const marker = getComputedStyle(li).display === "list-item" && getComputedStyle(li).listStyleType !== "none" ? `${i + 1}. ` : "";
      return (marker + li.innerText).replace(/\s+/g, " ").trim();
    }));
    const twice = rows.filter((t) => /^\d+\.?\s+\d+\b/.test(t));
    const shown = (await page.locator('.phase-step[data-k="2"]').innerText()).trim().split(/\s+/)[0];
    const edge = await page.locator('.phase-contents [data-act="flow-link"]').first().innerText();
    await page.locator('.phase-step[data-k="2"]').click(); await settle(page);
    const kicker = await page.locator(".phase-context .panel-kicker").innerText();
    return !twice.length && shown === "3" && /step 3 of 5/.test(kicker) && /^3 → /.test(edge.trim()) || JSON.stringify({ rows, twice, shown, kicker, edge });
  }));

test("VQ 8: a Markdown link to a file of the diff opens that file at the heading it names, a link to the web leaves the page, anything else stays text marked as outside; a source beside the record is a link to it",
  "no page held a single link to a file or a record: a skill's own cross-references were dead spans with their raw target (visual check, defect 8)",
  async () => {
    const o = await open(MEANING_URL + "#diff");
    try {
      const page = o.page;
      await settle(page);
      await pressIfThere(fileSection(page, MF.page).locator('.fh [data-act="md-view"][data-mode="text"]'));
      await settle(page);
      const link = fileSection(page, MF.page).locator('a[href^="#diff/line/"]', { hasText: "the limits" });
      const href = await link.getAttribute("href").catch(() => null);
      const spans = await fileSection(page, MF.page).locator(".pmd-link", { hasText: "the limits" }).count();
      if (href) await link.click();
      await page.waitForTimeout(900);
      const landed = await page.evaluate((path) => {
        const sec = [...document.querySelectorAll("section.file")].find((s) => s.getAttribute("aria-label") === path);
        const r = sec?.querySelector('tr.r[data-lk$=":+1"]')?.getBoundingClientRect();
        return r ? { top: r.top, bottom: r.bottom, h: innerHeight, text: sec.querySelector('tr.r[data-lk$=":+1"]').innerText.trim() } : null;
      }, MF.limits);
      await page.goto(MEANING_URL + "#summary"); await page.waitForSelector(".tabbar"); await settle(page);
      const task = await page.locator('a[href="task.md"]').count();
      const outward = await page.evaluate(() => [...document.querySelectorAll("a[href]")].filter((a) => !a.getAttribute("href").startsWith("#")).length);
      const l = await open(LINKS_URL + "#diff");
      try {
        await l.page.click('.toolbar [data-act="mode"][data-mode="all"]'); await l.page.click('.toolbar [data-act="diff-view"][data-view="prose"]'); await settle(l.page);
        const all = l.page.locator("#files");
        const web = await all.locator('a[href="https://example.com/guide"]').getAttribute("rel").catch(() => null);
        const hostile = await all.locator('a[href^="javascript"]').count(), words = await all.innerText();
        return !o.errors.length && !l.errors.length && /^#diff\/line\/\d+:\+1$/.test(href ?? "") && spans === 0 && landed && landed.top >= 0 && landed.bottom <= landed.h && /## Limits/.test(landed.text)
          && task >= 1 && outward >= 1 && /noopener/.test(web ?? "") && hostile === 0 && words.includes("javascript:alert(1)") && /outside the diff/.test(words)
          || JSON.stringify({ href, spans, landed, task, outward, web, hostile, words: words.slice(0, 300) });
      } finally { await l.close(); }
    } finally { await o.close(); }
  });

test("VQ 9: a skill's review speaks of text where a code review speaks of code, on every tab and without JavaScript; the code review keeps its words",
  "a skill's page read «step by step through the code», «Unchanged code», «Outside the code units» and «Code units» (visual check, defect 9)",
  async () => {
    const CODE = ["шаг за шагом по коду", "Неизменённый код", "Вне единиц кода", "Единицы кода"];
    const seen = [];
    for (const url of [MEANING_RU_URL, MEANING_RU_FLAT_URL]) {
      for (const hash of ["#summary", "#summary/route1", "#summary/r1", "#decisions", "#diff", "#details/structure", "#details/coverage", "#details/report"]) {
        const o = await open(url + hash);
        try {
          await settle(o.page);
          if (hash === "#diff") await o.page.click(".toolbar [data-act=find-open]");
          const words = (await o.page.locator("body").innerText()) + " " + await o.page.evaluate(() => [...document.querySelectorAll("[title], [placeholder], [aria-label]")].map((el) => [el.title, el.placeholder, el.getAttribute("aria-label")].join(" ")).join(" "));
          for (const w of CODE) if (words.includes(w)) seen.push(`${hash}: ${w}`);
          if (o.errors.length) seen.push(`${hash}: ${o.errors.join("; ")}`);
          if (hash === "#summary" && url === MEANING_RU_URL && !(await o.page.locator(".masthead .kicker").innerText()).includes("Ревью навыка")) seen.push("title");
          if (hash === "#diff" && (await o.page.locator('[data-tab="diff"]').innerText()).trim().split(/\s+/)[0] !== "Diff") seen.push("the Diff tab");
        } finally { await o.close(); }
      }
    }
    const d = await open(MEANING_RU_URL, { js: false });
    try { const words = await d.page.locator("body").innerText(); for (const w of CODE) if (words.includes(w)) seen.push(`no JavaScript: ${w}`); } finally { await d.close(); }
    // the code review keeps its words at the same keys
    const c = await open(RU_URL + "#diff");
    try {
      await settle(c.page);
      const note = await c.page.evaluate(() => document.querySelector("#find-q")?.placeholder);
      await c.page.goto(RU_URL + "#summary"); await c.page.waitForSelector(".tabbar"); await settle(c.page);
      const summary = await c.page.locator("#panel-summary").innerText();
      if (note !== "Поиск по коду — во всех файлах, отрисованных и нет") seen.push(`code review find: ${note}`);
      if (!summary.includes("шаг за шагом по коду")) seen.push("code review routes' note");
    } finally { await c.close(); }
    return !seen.length || seen.join(" | ");
  });

// ---- the next review of the same change (PR 109: C2, C7, C1.f)
test("a continuation offers the answers this browser kept for the previous report on the items that read the same, marks carried code, and lists replies to earlier comments",
  "each turn of the cycle lost the owner's answers and could not say what was read again; replies to comments lived only in a chat",
  cased(NEXT_URL + "#decisions", { init: `localStorage.setItem("review-report:6:${PREV_KEY}", JSON.stringify({ decisions: { answers: { q3: { choice: "status-quo" }, f1: { choice: "fix" } }, lines: [], paragraphs: [] } }))` }, async (page) => {
    const offer = await text(page, "#carry");
    // an answer given first is kept; the offer still takes the others
    await page.click('#card-f2 [data-act="pick"][data-opt="leave"]'); await settle(page);
    await page.click('[data-act="carry-take"]'); await settle(page);
    const q3 = await statusOf(page, "q3"), f1 = await statusOf(page, "f1"), f2 = await statusOf(page, "f2"), focus = await page.evaluate(() => document.activeElement?.id);
    // what the page kept, read in the page itself: a reload of a file page loses its storage now and then in headless
    // Chromium, and the reload case above covers keeping answers across one
    const again = await page.locator("#carry").isVisible();
    const kept = await page.evaluate((key) => Object.keys(JSON.parse(localStorage.getItem(key) ?? "{}").decisions?.answers ?? {}).sort().join(), `review-report:6:${NEXT_KEY}`);
    await page.click('[data-sub="comments"]'); await settle(page);
    const replies = await text(page, "#panel-decisions"), count = await text(page, '[data-subcount="comments"]');
    const showable = await page.locator('#panel-decisions .cmt [data-act="goline"]').count();
    await page.goto(NEXT_URL + "#details/coverage"); await page.waitForSelector(".tabbar"); await settle(page);
    const coverage = await text(page, "#panel-details");
    await page.goto(NEXT_URL + "#diff/b1"); await page.waitForSelector(".tabbar"); await settle(page);
    if (!(await page.locator("#ctx-diff").isVisible())) await page.click('.toolbar [data-act="ctx"]');
    const panel = await text(page, "#ctx-diff");
    return /2 answers you gave on the previous version/.test(offer) && q3 === "Decided" && f1 === "Decided" && f2 === "Decided" && focus === "tab-decisions" && !again && kept === "f1,f2,q3"
      && /Replies to your comments on the previous review/.test(replies) && /Why convert here\?/.test(replies) && /src\/old\.js:9/.test(replies) && showable === 0 && count === "2"
      && /1 kept block was carried from the previous review/.test(coverage) && /Carried\s*from the previous review/.test(panel) || JSON.stringify({ offer, q3, f1, f2, focus, again, kept, replies: replies.slice(0, 300), count, showable, coverage: coverage.slice(0, 200), panel: panel.slice(0, 300) });
  }));

test("a hostile id or name of any kind stays text on every tab, in every panel, and in every address the page builds, which leads back to it",
  "a requirement id with a quote ran its own handler from a chip's href, and from the «more» button of its panel",
  async () => {
    const found = [], dialogs = [];
    const scan = async (page, where) => {
      const hit = await page.evaluate(() => [...document.querySelectorAll("*")].filter((el) => el.localName === "x-pwn" || [...el.attributes].some((a) => a.name.startsWith("on")))
        .map((el) => el.outerHTML.slice(0, 160)));
      if (hit.length) found.push(`${where}: ${hit[0]}`);
    };
    // each row and card that opens a panel, one after another
    const each = async (page, where, selector) => {
      for (let i = 0, n = await page.locator(selector).count(); i < Math.min(n, 30); i++) {
        // at the row's own corner, not its middle, where a link inside it would take the click to another tab
        await page.locator(selector).nth(i).click({ force: true, position: { x: 4, y: 4 } }); await settle(page); await scan(page, `${where} ${i}`);
      }
    };
    const leads = {};
    for (const url of [HOSTILE_URL, HOSTILE_PATH_URL]) {
      const o = await open(url), page = o.page;
      page.on("dialog", (d) => { dialogs.push(d.message()); d.dismiss().catch(() => {}); });
      try {
        await scan(page, "summary");
        await each(page, "summary", "#panel-summary [data-sel]");
        await page.click("#tab-decisions"); await settle(page); await each(page, "decisions", "#dec-list .card .card-head");
        await page.click("#tab-diff"); await settle(page); await page.click('[data-act="mode"][data-mode="all"]'); await settle(page); await scan(page, "diff");
        await each(page, "diff", "#files .note");
        await page.click("#tab-details"); await settle(page);
        for (const sub of await page.locator('#panel-details [data-act="xsub"]').evaluateAll((els) => els.map((el) => el.dataset.sub))) {
          await page.click(`#panel-details [data-act="xsub"][data-sub="${sub}"]`); await settle(page); await scan(page, `details/${sub}`);
          await each(page, `details/${sub}`, "#det-body [data-sel]");
        }
        if (url === HOSTILE_URL) {
          // a requirement's chip and a scenario's source lead to them, through the address they build
          await page.goto(url + "#decisions/f1"); await page.waitForSelector(".tabbar"); await settle(page);
          await page.locator('#ctx-decisions a.chip[data-go^="r:"]').first().click(); await settle(page);
          leads.requirement = { hash: new URL(page.url()).hash, selected: await page.locator('#panel-summary [data-sel^="req:"].sel').count() };
          await page.goto(url + "#decisions/q3"); await page.waitForSelector(".tabbar"); await settle(page);
          await page.locator('#ctx-decisions a.chip[data-go^="d:scenarios"]').first().click(); await settle(page);
          leads.scenario = { hash: new URL(page.url()).hash, selected: await page.locator('#det-body [data-sel^="scen:"].sel').count() };
        }
        found.push(...o.errors.map((e) => `page error: ${e}`));
      } finally { await o.close(); }
    }
    const plain = await open(HOSTILE_URL, { js: false });
    try { await scan(plain.page, "without JavaScript"); } finally { await plain.close(); }
    return !found.length && !dialogs.length && leads.requirement?.selected === 1 && leads.scenario?.selected === 1 || JSON.stringify({ found: found.slice(0, 5), dialogs, leads });
  });

test("a requirement's code is a map: its routes step by step, then its other blocks by unit, those needing attention first, each row opening its excerpt in place, one at a time",
  "a requirement linked to many blocks showed a long stack of excerpts with no sign of which mattered or what role each played",
  cased(THEMED_URL + "#summary/r1", {}, async (page) => {
    const head = await text(page, "#ctx-summary .psec:last-child h3");
    if (!/2 blocks · 2 need attention/.test(head)) return `the heading: ${head}`;
    const groups = await page.locator("#ctx-summary .cmap-g").evaluateAll((els) => els.map((g) => ({ head: g.querySelector(".cmap-gh").innerText, rows: [...g.querySelectorAll(".cmap-tog")].map((r) => ({ id: r.dataset.b, aside: r.classList.contains("aside"), text: r.innerText.replace(/\s+/g, " ") })) })));
    const shape = groups.map((g) => g.rows.map((r) => r.id + (r.aside ? "~" : "")).join(","));
    if (groups.length !== 2 || !/^Route/.test(groups[0].head) || shape[0] !== "1~,3" || !/route step/.test(groups[0].rows[0].text) || /route step/.test(groups[0].rows[1].text) || !/readArchive/.test(groups[1].head) || shape[1] !== "2" || !/fix/i.test(groups[1].rows[0].text)) return JSON.stringify(groups);
    if (await page.locator("#ctx-summary .excerpt").count()) return "an excerpt shows before a row is opened";
    const open = () => page.locator("#ctx-summary .cmap-ex .excerpt").evaluateAll((els) => els.map((e) => e.dataset.ex));
    await page.click('#ctx-summary .cmap-tog[data-b="2"]'); const one = await open();
    await page.click('#ctx-summary .cmap-tog[data-b="3"]'); const two = await open();
    await page.click('#ctx-summary .cmap-tog[data-b="3"]'); const none = await open();
    if (JSON.stringify([one, two, none]) !== JSON.stringify([["2"], ["3"], []])) return `opened ${JSON.stringify([one, two, none])}`;
    await page.click('#ctx-summary .cmap-gh [data-act="goroute"]'); await settle(page);
    return await page.locator('[data-sel="route:0"].sel').count() === 1 || "the route's link did not open the route";
  }));

// ---- Coverage and Report details
// A record whose coverage is prose alone: no statement breaks it down.
const PROSE_ONLY = structuredClone(record);
delete PROSE_ONLY.coverageStructured;
PROSE_ONLY.screens[1] = { ...PROSE_ONLY.screens[1], sources: [{ at: "TASK-9", quote: "the old page" }] };
const PROSE_URL = render("prose-only", PROSE_ONLY);
test("Coverage says how far the review reaches: what was not checked — a requirement's own unchecked part too — and its limits first, then what ran, then the prose; a kind no statement names is not counted as none",
  "Coverage was a wall of text that repeated Report details and did not tell what was run from what was only read",
  cased(THEMED_URL + "#details/coverage", {}, async (page) => {
    const body = await text(page, "#det-body");
    const heads = await page.locator("#det-body .section-h h2").allInnerTexts();
    const limits = await text(page, "#det-body .cov-limits"), ran = await text(page, "#det-body .cov-ran"), read = await page.locator("#det-body .cov-read").count();
    const counts = await text(page, "#det-body .cov-counts");
    if (!/How far the review's conclusions reach/.test(body) || counts !== "Ran: 1 Not checked: 2"
      || JSON.stringify(heads) !== JSON.stringify(["Not checked and limits", "Ran", "The reviewer's note"]) || !/The list was not seen on screen\./.test(limits) || !/R1 How the list draws it\./.test(limits)
      || !/1 kept block serves only requirements to confirm/.test(limits) || !/The suite ran on the working copy\. at head/.test(ran) || read !== 0
      || !/The reviewer's note What was read\./.test(body) || /Legacy keeps the old path/.test(body)) return JSON.stringify({ heads, counts, limits, ran, read, body: body.slice(0, 500) });
    await page.goto(PROSE_URL + "#details/coverage"); await page.waitForSelector(".tabbar"); await settle(page);
    const plain = await text(page, "#det-body"), only = await text(page, "#det-body .cov-counts");
    return only === "Not checked: 1" && /The reviewer's note as the reviewer wrote it, not broken down into run, read and not checked/.test(plain) && /Not checked and limits/.test(plain) || `prose only: ${only} | ${plain.slice(0, 400)}`;
  }));

test("Report details names the review a continuation continues, its date and digest, and how many blocks it carried and comments it answered",
  "the iteration history of a review was nowhere on the page",
  cased(NEXT_URL + "#details/report", {}, async (page) => {
    const body = await text(page, "#det-body");
    return /Continues “Where the conversion lives”, 2026-01-01 sha256 [0-9a-f]{64} 1 block carried · 2 replies to earlier comments/.test(body) || body.slice(0, 600);
  }));

test("the theme is an icon whose menu offers light, dark and automatic, marks the current one and names it on the button",
  "the theme was a text button cycling through modes, its next mode unknown until pressed",
  cased(THEMED_URL, {}, async (page) => {
    const label = () => page.getAttribute("#theme-btn", "aria-label");
    const first = { label: await label(), text: (await page.innerText("#theme-btn")).trim(), icon: await page.locator("#theme-btn svg").count() };
    await page.click("#theme-btn");
    const items = await page.locator('#theme-pop [data-act="theme-pick"]').evaluateAll((els) => els.map((e) => `${e.innerText.trim()}${e.getAttribute("aria-pressed") === "true" ? "*" : ""}`));
    await page.click('#theme-pop [data-theme="dark"]'); await settle(page);
    const dark = { attr: await page.evaluate(() => document.documentElement.dataset.theme), label: await label(), menu: await page.locator("#theme-pop .pop-menu").isVisible(), focus: await page.evaluate(() => document.activeElement?.id) };
    await page.click("#theme-btn"); await page.keyboard.press("Escape"); await settle(page);
    const closed = { menu: await page.locator("#theme-pop .pop-menu").isVisible(), focus: await page.evaluate(() => document.activeElement?.id) };
    return /automatic, as the system/.test(first.label) && first.text === "" && first.icon === 1 && JSON.stringify(items) === JSON.stringify(["Light", "Dark", "Automatic: as the system*"])
      && dark.attr === "dark" && /Theme: dark/.test(dark.label) && !dark.menu && dark.focus === "theme-btn" && !closed.menu && closed.focus === "theme-btn"
      || JSON.stringify({ first, items, dark, closed });
  }));

// ---- the picture viewer
const PICS_URL = render("pictures", record, diff, { "before.png": png(200, 100), "after.png": png(3000, 1500) });
test("the picture viewer fits a picture to the window, up to twice its own size, closes around it, zooms on a click on it and closes on a click outside it",
  "a small screenshot stayed small in a viewer the size of the window, and only its Close button closed it",
  cased(PICS_URL + "#details/screens", {}, async (page) => {
    const geo = () => page.evaluate(() => { const d = document.querySelector("#zoom-dialog"), img = d.querySelector("img"), s = d.querySelector(".zoom-stage"), dr = d.getBoundingClientRect(), ir = img.getBoundingClientRect();
      return { open: d.open, nw: img.naturalWidth, dw: Math.round(dr.width), dh: Math.round(dr.height), iw: Math.round(ir.width), ih: Math.round(ir.height), scroll: s.scrollWidth > s.clientWidth, cursor: img.style.cursor, vw: innerWidth, vh: innerHeight }; });
    await page.locator('#det-body [data-act="zoom"]').first().click(); await settle(page); await page.waitForTimeout(100);
    const small = await geo();
    if (small.nw !== 200 || small.iw !== 400 || small.ih !== 200 || small.dw > 600 || small.cursor !== "zoom-out") return `a small picture: ${JSON.stringify(small)}`;
    await page.click("#zoom-dialog img"); await settle(page);
    const own = await geo();
    if (own.iw !== 200 || own.cursor !== "zoom-in" || !own.open) return `a click on the picture did not show its own size: ${JSON.stringify(own)}`;
    await page.keyboard.press("ArrowRight"); await settle(page); await page.waitForTimeout(100);
    const large = await geo();
    if (large.nw !== 3000 || large.iw !== 3000 || !large.scroll || large.dw > large.vw * 0.96 + 1 || large.dh > large.vh * 0.94 + 1) return `a large picture at its size: ${JSON.stringify(large)}`;
    await page.click('[data-act="zoom-fit"]'); await settle(page);
    const fitted = await geo();
    if (fitted.iw > fitted.vw * 0.96 || fitted.dh > fitted.vh * 0.94 + 1 || fitted.scroll || fitted.cursor !== "zoom-in") return `a large picture fitted: ${JSON.stringify(fitted)}`;
    // a key on a control inside clicks it without closing the viewer; a click outside the picture closes it
    await page.focus('[data-act="zoom-full"]'); await page.keyboard.press("Enter"); await settle(page);
    if (!(await geo()).open) return "a key on a control closed the viewer";
    await page.mouse.click(5, 5); await settle(page);
    return !(await geo()).open || "a click on the backdrop left the viewer open";
  }));

test("a screen says, from the record alone, the pictures given, its match or differences, the requirements and findings it relates to and what was not compared, and the viewer's caption says the same",
  "the Screens tab showed pictures and differences without saying what they were compared with, what they relate to or what stayed unchecked",
  cased(THEMED_URL + "#details/screens", {}, async (page) => {
    const box = await text(page, "#det-body .screen-box");
    for (const want of ["Pictures Mockup, Before, After", "Outcome 2 differences", "Related to", "Not compared The empty state."])
      if (!box.includes(want)) return `the first screen lacks «${want}»: ${box}`;
    if (!(await page.locator('#det-body .screen-box').first().locator('.screen-facts [data-go="r:1"]').count()) || !(await page.locator('#det-body .screen-box').first().locator('.screen-facts [data-go="f:1"]').count())) return "the related requirement or finding is not linked";
    const second = await text(page, "#det-body .screen-box >> nth=1");
    if (!second.includes("Pictures no pictures") || /Outcome|Compared/.test(second)) return `the second screen: ${second}`;
    await page.locator('#det-body [data-act="zoom"]').first().click(); await settle(page);
    const caption = await text(page, "#zoom-caption");
    if (!caption.includes("Pictures: Mockup, Before, After") || !caption.includes("Outcome: 2 differences")) return `the caption: ${caption}`;
    await page.click('#zoom-caption [data-go="r:1"]'); await settle(page); await page.waitForTimeout(100);
    const after = { open: await page.evaluate(() => document.querySelector("#zoom-dialog").open), tab: await page.getAttribute("#tab-summary", "aria-selected"), sel: await page.locator('[data-sel="req:1"].sel').count() };
    return !after.open && after.tab === "true" && after.sel === 1 || `a link in the caption: ${JSON.stringify(after)}`;
  }));

const BROKEN_URL = render("broken-picture", record, diff, { "before.png": png(200, 100), "after.png": Buffer.from("not a picture") });
test("a picture that does not load keeps no size or zoom of the picture before it",
  "after a broken picture the viewer showed the icon in the last picture's grey field with a zoom cursor that did nothing",
  cased(BROKEN_URL + "#details/screens", {}, async (page) => {
    await page.locator('#det-body [data-act="zoom"]').first().click(); await settle(page); await page.waitForTimeout(100);
    await page.keyboard.press("ArrowRight"); await settle(page); await page.waitForTimeout(150);
    const r = await page.evaluate(() => { const img = document.querySelector("#zoom-dialog img"); return { w: img.style.width, h: img.style.height, cursor: img.style.cursor, nw: img.naturalWidth }; });
    return r.nw === 0 && r.w === "" && r.h === "" && r.cursor === "default" || JSON.stringify(r);
  }));

// ---- parity with the page it replaces
test("the picture viewer fits or shows a picture at its size and steps between pictures; a screen's revision and sources show",
  "the old page's zoom viewer and the provenance of a screen that is not historical had to carry over",
  cased(THEMED_URL + "#details/screens", {}, async (page) => {
    const body = await text(page, "#det-body");
    if (!/Pictures of revision head/.test(body) || !(await page.locator('#det-body .srcs [data-go="r:1"]').count())) return "the screen's revision or source is missing";
    await page.locator('#det-body [data-act="zoom"]').first().click(); await settle(page);
    const first = await text(page, "#zoom-count");
    await page.keyboard.press("ArrowRight"); await page.click('[data-act="zoom-full"]'); await settle(page);
    const r = { first, second: await text(page, "#zoom-count"), fit: await page.locator("#zoom-dialog img.fit").count() };
    await page.keyboard.press("Escape");
    return r.first === "1 of 2" && r.second === "2 of 2" && r.fit === 0 && !(await page.evaluate(() => document.querySelector("#zoom-dialog").open)) || JSON.stringify(r);
  }));

test("an internal source names its entry as a link that opens it",
  "a source that points into the record is only useful when it can be followed",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    const link = page.locator('#ctx-decisions a[href="#details/structure/target:1"]');
    if (!(await link.count())) return "the variant's source to a target unit is not a link";
    await link.first().click(); await settle(page);
    if (await text(page, "#ctx-details .unit-name") !== "upper") return "opened a current unit instead of the target";
    await page.reload(); await page.waitForSelector("#ctx-details .unit-name");
    if (!await page.locator('[data-sel="target:1"].sel').count() || !/Q3.*Move it/.test(await text(page, "#ctx-details"))) return "lost the target or its variant after reload";
    return await page.getAttribute("#tab-details", "aria-selected") === "true" && /Structure/.test(await text(page, '#panel-details [aria-selected="true"]')) || "the link did not open Details › Structure";
  }));

// ---- persistence, export, no JavaScript, print
test("answers, an own answer, a deferral, comments, «Viewed» and the theme survive a reload",
  "the owner's work must outlive the tab; it is kept under a key of the record and the stored format",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    await page.locator('#card-q3 input[data-opt="extend"]').check();
    await page.locator('#card-q2 textarea[data-act="text"]').fill("the display reads it"); await page.locator('#card-q2 textarea[data-act="text"]').blur();
    await page.click('#card-f1 [data-act="defer"]'); await page.locator('#card-f1 textarea[data-act="reason"]').fill("after the release"); await page.click('#card-f1 [data-act="defer-save"]');
    await page.locator('#card-f2 [data-anchor="f2/what"] .pc-btn').click({ force: true }); await page.locator(".pc-input").fill("unclear"); await page.click('[data-act="pc-save"]');
    await page.click("#theme-btn"); await page.click('#theme-pop [data-theme="light"]');
    await page.keyboard.press("g"); await page.keyboard.press("f"); await page.waitForTimeout(300);
    await page.locator('#files [data-act="viewed"]').first().check();
    const keys = await page.evaluate(() => Object.keys(localStorage));
    await page.reload(); await page.waitForSelector(".tabbar"); await page.goto(THEMED_URL + "#decisions"); await page.waitForSelector(".tabbar"); await settle(page);
    const r = { q3: await statusOf(page, "q3"), q2: await statusOf(page, "q2"), f1: await statusOf(page, "f1"), theme: await page.evaluate(() => document.documentElement.dataset.theme), progress: await text(page, "#progress") };
    const p = await payload(page);
    return keys.length === 1 && /^review-report:6:[0-9a-f]{10}$/.test(keys[0]) && r.q3 === "Decided" && r.q2 === "Answered" && r.f1 === "Deferred" && r.theme === "light" && /Files viewed 1 of 3/.test(r.progress)
      && p.paragraphComments[0]?.text === "unclear" || JSON.stringify({ keys, r, comments: p.paragraphComments });
  }));

test("the page shows what is true of its storage: a refused save, a browser that keeps nothing, saved answers it cannot read — and the message stays while it is true",
  "answers that live only in memory must not look saved, and a warning no longer true must not stay",
  async () => {
    const seen = async (page) => ({ visible: await page.locator("#storage").isVisible(), text: (await page.locator("#storage").textContent()).trim() });
    const out = {}, errors = [];
    const visit = async (name, hash, init, act) => {
      const o = await open(THEMED_URL + hash, { init });
      try { out[name] = await seen(o.page); if (act) { await o.page.keyboard.press("f"); await settle(o.page); out[name + " then a save"] = await seen(o.page); } errors.push(...o.errors); }
      finally { await o.close(); }
    };
    await visit("refused", "#decisions/f1", () => { Storage.prototype.setItem = () => { throw new Error("refused"); }; }, true);
    await visit("blocked", "#decisions/f1", () => { Object.defineProperty(window, "localStorage", { get() { throw new DOMException("denied", "SecurityError"); } }); }, true);
    await visit("unreadable", "#decisions/f1", () => { const get = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") ? "{broken" : get.call(this, key); }; }, true);
    // JSON that is not this page's kind of object cannot be read either, at any level the page reads, nor a stored null
    await visit("not an object", "#decisions/f1", () => { const get = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") ? "[1, 2]" : get.call(this, key); }; });
    await visit("nested", "#decisions/f1", () => { const get = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") ? '{"decisions":"owner note to recover"}' : get.call(this, key); }; });
    await visit("null", "#decisions/f1", () => { const get = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { return key.startsWith("review-report:") ? "null" : get.call(this, key); }; });
    const shown = (name, words) => out[name]?.visible && words.test(out[name].text);
    return !errors.length && !out.refused.visible && shown("refused then a save", /refused to save/) && shown("blocked", /keeps nothing for this page/)
      && shown("blocked then a save", /keeps nothing for this page/) && shown("unreadable", /could not be read/) && shown("unreadable then a save", /could not be read/) && shown("not an object", /could not be read/) && shown("nested", /could not be read/) && shown("null", /could not be read/)
      || JSON.stringify({ out, errors });
  });

test("where the page says the answers are kept follows the storage: in the keys, the Decisions hint and the export, only this page's memory when the browser keeps nothing",
  "with the storage refused, the hint and the keys still said the answers were kept in this browser",
  cased(THEMED_URL + "#decisions", { init: () => { Object.defineProperty(window, "localStorage", { get() { throw new DOMException("denied", "SecurityError"); } }); } }, async (page) => {
    const words = { hint: await text(page, "#dec-note") };
    await page.keyboard.press("?"); await settle(page); words.keys = await text(page, "#keys-dialog"); await page.keyboard.press("Escape");
    await page.click('[data-act="export"]'); await settle(page); words.export = await text(page, "#export-dialog .dialog-in > p"); await page.keyboard.press("Escape");
    const wrong = Object.entries(words).filter(([, w]) => /kept in this browser/.test(w) || !/this page's memory/.test(w));
    return !wrong.length || JSON.stringify(Object.fromEntries(wrong));
  }));

test("the page reads what a page of the same stored format kept: an answer, a deferral with its draft, an own answer with a marked zone, a line comment, «Viewed» and the view choices",
  "a change to what the page stores must bump the key's number; this case fails when it does not and an earlier value is misread",
  cased(THEMED_URL + "#decisions", { init: () => {
    // as entrust 0.43.0 stored it
    const kept = { decisions: { answers: { q3: { choice: "status-quo" }, f1: { deferred: true, reason: "after the release", draft: { choice: "fix" } },
      q1: { zones: { 0: true }, text: "seen on a phone" } }, lines: [{ path: "src/invoices/archive.js", side: "head", line: 2, text: "why here?" }], paragraphs: [] },
      viewed: ["test/archive.test.js"], ui: { theme: "dark", tree: true, dirsClosed: [], order: "attention" } };
    const get = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) { return key.startsWith("review-report:6:") ? JSON.stringify(kept) : get.call(this, key); };
  } }, async (page) => {
    const r = { q3: await statusOf(page, "q3"), q3answer: await text(page, '#card-q3 [data-answer="q3"]'), f1: await statusOf(page, "f1"),
      f1draft: await text(page, "#card-f1 .choice"), q1: await statusOf(page, "q1"), zone: await page.locator('#card-q1 input[data-act="zone"]').first().isChecked(),
      comments: await text(page, '[data-subcount="comments"]'), progress: await page.getAttribute("#progress > span[title]", "title"),
      viewed: await text(page, "#progress"), theme: await page.evaluate(() => document.documentElement.dataset.theme) };
    return r.q3 === "Decided" && /Keep the conversion in the reader/.test(r.q3answer) && r.f1 === "Deferred" && /after the release/.test(r.f1draft)
      && r.q1 === "Answered" && r.zone && r.comments === "1" && /Files viewed 1 of 3/.test(r.viewed) && r.theme === "dark" || JSON.stringify(r);
  }));

test("the export is one schema-9 payload behind the preview, the text and the JSON, with line and paragraph comments anchored",
  "a second builder would let the preview, the text and the file disagree; comments need anchors to travel",
  cased(THEMED_URL + "#decisions/q3", {}, async (page) => {
    await page.locator('#card-q3 input[data-opt="status-quo"]').check();
    await page.locator('#card-q3 [data-anchor="q3/text"] .pc-btn').click({ force: true }); await page.locator(".pc-input").fill("say why"); await page.click('[data-act="pc-save"]');
    await page.goto(THEMED_URL + "#diff/line/0:+4"); await page.waitForSelector(".tabbar"); await page.waitForTimeout(300);
    await page.keyboard.press("c"); await page.keyboard.type("check this"); await page.keyboard.press("Control+Enter"); await settle(page);
    const p = await payload(page), t = await exported(page);
    const q3 = p.items.find((x) => x.item === "q3");
    return p.schema_version === 9 && p.diff_sha256 === record.diff.sha256 && q3.variant.id === "status-quo"
      && p.lineComments[0]?.path === "src/invoices/archive.js" && p.lineComments[0].side === "head" && p.lineComments[0].line === 4
      && p.paragraphComments[0]?.item === "q3" && p.paragraphComments[0].field === "text" && t.includes("Q3: Keep the conversion in the reader") && t.includes("check this")
      || JSON.stringify({ q3, lines: p.lineComments, paragraphs: p.paragraphComments });
  }));

test("without JavaScript the page is the whole report, the code once",
  "a reader without scripts must get the summary, every card and every file with its verdicts",
  async () => {
    const o = await open(THEMED_URL, { js: false });
    try {
      const r = await o.page.evaluate(() => ({ cards: document.querySelectorAll(".scard").length, rows: document.querySelectorAll(".sfile tr.r").length,
        verdicts: document.querySelectorAll(".sfile tr.bn").length, text: document.body.innerText }));
      return r.cards === 8 && r.rows === 27 && r.verdicts === 3 && /Keep the conversion in the reader/.test(r.text) && /Changes tried|Scenarios/.test(r.text) || JSON.stringify({ ...r, text: r.text.length });
    } finally { await o.close(); }
  });

test("the page and its document without JavaScript word each requirement's state and each unit's lines alike",
  "two renderers that each derive a fact drift apart; the model owns it, and both only word it",
  async () => {
    const doc = await open(THEMED_URL, { js: false }), live = await open(THEMED_URL + "#summary");
    try {
      // a unit's lines as «verdict count» pairs, in one order
      const pairs = (list) => list.map((s) => s.trim()).filter(Boolean).sort().join("; ");
      const written = await doc.page.evaluate(() => ({
        states: [...document.querySelectorAll("#summary tr")].filter((tr) => tr.querySelector(".sstate")).map((tr) => `${tr.cells[0].innerText} ${tr.querySelector(".sstate").innerText}`),
        shares: [...document.querySelectorAll(".sshares")].map((td) => `${td.closest("tr").cells[0].innerText}: ${td.innerText}`) }));
      const states = await live.page.evaluate(() => [...document.querySelectorAll('[data-sel^="req:"]')].map((tr) => `${tr.cells[0].innerText} ${tr.querySelector(".req-status .tag").innerText}`));
      await live.page.goto(THEMED_URL + "#details/structure"); await live.page.waitForSelector(".unit-name");
      const shares = await live.page.evaluate(() => [...document.querySelectorAll('[data-sel^="unit:"]')].map((tr) => `${tr.querySelector(".unit-name").innerText}: ${[...tr.querySelectorAll(".shares span")].map((s) => s.innerText).join(", ")}`));
      const r = { states: [written.states, states].map((x) => x.join("; ")), shares: [written.shares, shares].map((x) => x.map((row) => { const [name, list] = row.split(": "); return `${name}: ${pairs(list.split(", "))}`; }).join(" | ")) };
      return r.states[0] === r.states[1] && r.shares[0] === r.shares[1] && ["Permission", "Fails", "Met", "Not checked"].every((w) => r.states[0].includes(w)) && /fix \d+; keep \d+/.test(r.shares[0])
        || JSON.stringify(r);
    } finally { await doc.close(); await live.close(); }
  });

test("the print holds every decision whole with the owner's answer and no screen-only words, from the browser's Print or the export dialog, and Report details has no print section",
  "the print hid the variants, cut text with «…», printed screen hints, and lazily drawn files printed blank",
  cased(THEMED_URL + "#decisions/f1", {}, async (page) => {
    await page.keyboard.press("f"); await settle(page);
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await page.emulateMedia({ media: "print" });
    const owner = await page.evaluate(() => ({ text: document.querySelector("#print").innerText, rows: document.querySelectorAll("#print tr.r").length,
      clamped: [...document.querySelectorAll("#print *")].filter((el) => !["none", ""].includes(getComputedStyle(el).webkitLineClamp)).length,
      f1: document.querySelector('#print [id="decisions/f1"]')?.innerText ?? "" }));
    await page.emulateMedia({ media: "screen" });
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    const q3 = THEMED.questions[2], must = [...q3.variants.flatMap((v) => [v.text, ...v.consequences.map((x) => x.text)]), q3.recommendation.text, LONG];
    const missing = must.filter((t) => !owner.text.includes(t)), screen = ["Show all", "See the table", "select a row", "Click a line number", "Start review", "Show in Diff", "Answer here"].filter((t) => owner.text.includes(t));
    await page.goto(THEMED_URL + "#details/report"); await page.waitForSelector(".tabbar"); await settle(page);
    const section = await page.locator('#det-body [data-act="print"]').count();
    await page.evaluate(() => { window.print = () => window.dispatchEvent(new Event("beforeprint")); });
    await page.click('[data-act="export"]'); await page.click('#export-dialog [data-act="print"]'); await settle(page);
    const dialog = { open: await page.evaluate(() => document.querySelector("#export-dialog").open), f1: await page.evaluate(() => document.querySelector('#print [id="decisions/f1"]')?.innerText ?? ""), rows: await page.locator("#print tr.r").count() };
    return !missing.length && !screen.length && !owner.clamped && owner.rows === 0 && /Decided · Your answer: Fix it/.test(owner.f1) && !section && !dialog.open && /Your answer: Fix it/.test(dialog.f1) && dialog.rows === 0
      || JSON.stringify({ missing, screen, clamped: owner.clamped, rows: owner.rows, f1: owner.f1.slice(-80), section, dialog: { ...dialog, f1: dialog.f1.slice(-80) } });
  }));

test("printing with the picture viewer open prints the report, not the viewer, and the viewer is still open after",
  "the open viewer stayed in the top layer over the first printed page",
  cased(THEMED_URL + "#details/screens", {}, async (page) => {
    await page.locator('#det-body [data-act="zoom"]').first().click(); await settle(page);
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint"))); await page.emulateMedia({ media: "print" });
    const printed = await page.evaluate(() => ({ viewer: getComputedStyle(document.querySelector("#zoom-dialog")).display, backdrop: getComputedStyle(document.querySelector("#zoom-dialog"), "::backdrop").display,
      report: getComputedStyle(document.querySelector("#print")).display }));
    await page.emulateMedia({ media: "screen" }); await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    const after = await page.evaluate(() => document.querySelector("#zoom-dialog").open);
    return printed.viewer === "none" && printed.backdrop === "none" && printed.report === "block" && after || JSON.stringify({ printed, after });
  }));

test("the Russian page speaks Russian on every tab, in its toasts, dialogs, export and print and without JavaScript: no English word but the record's own",
  "every word the page writes is in both catalogs; an English literal in the runtime or the document would reach a Russian reader",
  async () => {
    // The record's words, its key names among them, and its diff's are its own; ids, digests, keys, JavaScript and the Diff tab are names.
    const own = new Set(`${JSON.stringify(RU)}\n${diff}`.match(/[A-Za-z]{2,}/g)), english = new Map();
    const scan = (where, text) => {
      for (const word of text.replace(/\b[QFRBI]\d+\b|\b[0-9a-f]{7,64}\b|\b(Ctrl|Shift|Enter|Esc|JSON|PDF|JavaScript|Diff)\b/g, " ").match(/[A-Za-z]{2,}/g) ?? [])
        if (!own.has(word) && !english.has(word)) english.set(word, where);
    };
    // what a reader sees, hears from a screen reader, or types into
    const seen = (page) => page.evaluate(() => [document.title, document.body.innerText, document.querySelector("#toast")?.textContent ?? "",
      ...[...document.querySelectorAll("[aria-label], [title], [placeholder]")].flatMap((el) => ["aria-label", "title", "placeholder"].map((a) => el.getAttribute(a) ?? "")),
      ...[...document.querySelectorAll("textarea")].map((el) => el.value)].join("\n"));
    const o = await open(RU_URL), page = o.page, errors = [];
    try {
      const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(250); await settle(page); };
      for (const hash of ["summary", "decisions", "diff", ...["structure", "mechanisms", "scenarios", "checks", "challenges", "screens", "coverage", "report"].map((x) => `details/${x}`)]) {
        await go(hash); scan(hash, await seen(page));
      }
      await go("details/structure"); await page.click('[data-act="sview"][data-view="graph"]'); await settle(page); scan("the units' graph", await seen(page));
      await go("decisions");
      for (const sub of await page.locator('#dec-seg [data-act="dsub"]').evaluateAll((els) => els.map((el) => el.dataset.sub))) {
        await page.click(`#dec-seg [data-sub="${sub}"]`); await settle(page); scan(`decisions/${sub}`, await seen(page));
      }
      // the toasts: a key out of view, an answer, Undo, Undo of an answer changed since
      await go("decisions/f1"); await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await settle(page);
      for (const [where, act] of [["a key out of view", () => page.keyboard.press("f")], ["a keyed answer", () => page.keyboard.press("f")], ["Undo", () => page.keyboard.press("u")],
        ["an answer changed since", async () => { await page.keyboard.press("f"); await page.click('#card-f1 [data-act="pick"][data-opt="leave"]'); await page.keyboard.press("u"); }]]) {
        await act(); await settle(page); scan(where, await seen(page));
      }
      await page.click('#card-f2 [data-act="defer"]'); await settle(page); scan("a deferral's reason", await seen(page));
      await page.keyboard.press("Escape"); await page.keyboard.press("?"); await settle(page); scan("the keys", await seen(page)); await page.keyboard.press("Escape");
      await page.click('[data-act="export"]'); await settle(page); scan("the export", await seen(page)); await page.keyboard.press("Escape");
      // the print, from the export dialog, and the theme's menu
      await page.evaluate(() => { window.print = () => window.dispatchEvent(new Event("beforeprint")); });
      await page.click('[data-act="export"]'); await page.click('#export-dialog [data-act="print"]'); await page.emulateMedia({ media: "print" });
      scan("the print", await page.evaluate(() => document.querySelector("#print").innerText));
      await page.emulateMedia({ media: "screen" }); await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await page.click("#theme-btn"); await settle(page); scan("the theme's menu", (await seen(page)) + " " + await page.getAttribute("#theme-btn", "aria-label")); await page.keyboard.press("Escape");
      errors.push(...o.errors);
    } finally { await o.close(); }
    const plain = await open(RU_URL, { js: false });
    try { scan("without JavaScript", await plain.page.evaluate(() => document.body.innerText)); } finally { await plain.close(); }
    return !english.size && !errors.length || `English words: ${[...english].map(([w, where]) => `${w} (${where})`).join(", ")}${errors.length ? `; page errors: ${errors.join("; ")}` : ""}`;
  });

// ---- the large record
test("the large record opens fast, keeps its DOM bounded while scrolling, lands tree clicks and finds text in files not drawn",
  "a diff of any size must stay easy to inspect: the 274-block record's page opened in about 0.2 s in the prototype",
  async () => {
    const o = await open(BIG_URL), page = o.page;
    try {
      const timing = await page.evaluate(() => Math.round(performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd));
      await page.click("#tab-diff"); await page.click('[data-act="mode"][data-mode="all"]'); await page.waitForTimeout(300);
      // Each scrolled frame gives back the rows of files more than 6,000 px from the view, so once a frame has passed no
      // drawn file lies beyond that; a file here is about 3,750 px and 2,000 elements, so at most five are drawn at once.
      let peak = 0, far = 0;
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 2500) {
        await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(40); await settle(page);
        const m = await page.evaluate(() => ({ elements: document.getElementsByTagName("*").length, far: [...document.querySelectorAll("#files .fb:not(.pending)")]
          .filter((el) => { const r = el.getBoundingClientRect(); return r.bottom < -6000 || r.top > innerHeight + 6000; }).length }));
        peak = Math.max(peak, m.elements); far = Math.max(far, m.far);
      }
      const misses = [];
      for (const fi of [3, 17, 39, 8, 25, 1]) {
        await page.click(`#tree [data-act="gofile"][data-f="${fi}"]`); await page.waitForTimeout(700);
        const d = await page.evaluate((fi) => document.querySelector(`#file-${fi}`).getBoundingClientRect().top - document.querySelector(".toolbar").getBoundingClientRect().bottom - 6, fi);
        if (Math.abs(d) > 3) misses.push(`${fi}: ${Math.round(d)} px`);
      }
      await page.keyboard.press("Control+f"); await page.keyboard.type("needleToken"); await page.waitForTimeout(400);
      const count = await text(page, "#find-count");
      let landed = 0;
      for (let i = 0; i < 15; i++) {
        await page.keyboard.press("Enter"); await page.waitForTimeout(500);
        if (await page.evaluate(() => { const r = document.querySelector("#files tr.findhit")?.getBoundingClientRect(); return Boolean(r) && r.top > 0 && r.bottom < innerHeight; })) landed++;
      }
      // All 40 files drawn would be about 80,000 elements; five and the page around them stay under 12,000.
      return o.errors.length ? o.errors.join("; ") : timing < 2000 && !far && peak < 12000 && !misses.length && /15 matches/.test(count) && landed === 15
        || JSON.stringify({ timing, peak, far, misses, count, landed });
    } finally { await o.close(); }
  });

const failed = await runCases(TESTS);
await browser.close();
process.exit(summarize(failed, TESTS.length));
