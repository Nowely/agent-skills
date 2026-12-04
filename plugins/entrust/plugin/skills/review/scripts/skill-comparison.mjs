// Verify the source addresses of a skill comparison, and the meanings a review of a skill gives its pages' blocks.
// The reader supplies the fates, the meanings' texts and the search limits.
import { spawnSync } from "node:child_process";
import { changedLines } from "./diff.mjs";
import { HEADING, placeOf } from "./ground.mjs";
import { compact, isSkillReview } from "./review.mjs";

export const SKILL_FATES = ["preserved", "moved", "changed", "lost", "unknown"];
const text = (value) => typeof value === "string" && value.trim() !== "";
const list = (value) => Array.isArray(value) && value.length > 0;
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const noCR = (line) => line.replace(/\r$/, "");

export function sourceSide(files, side, revision, diff, repo) {
  const saved = new Map(), committed = new Map();
  const missing = new Set(files.filter((file) => file.status === (side === "old" ? "A" : "D")).map((file) => file.path));
  const git = (...args) => spawnSync("git", ["--no-replace-objects", "-C", repo, "cat-file", ...args],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  // A working-tree label can identify a saved diff but cannot authorize reading from the checkout.
  const hasCommit = repo && typeof revision === "string" && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(revision)
    && git("-t", revision).stdout?.trim() === "commit";
  // A file's lines on this side as the saved diff holds them, by index from 0: a line no hunk shows is left out, and
  // one two hunks give differently is null.
  const patchLines = (file) => {
    if (!saved.has(file)) {
      const index = [];
      for (const f of files.filter((f) => f.path === file)) for (const row of f.hunks.flat()) {
        const n = row[side];
        if (n === undefined) continue;
        const line = noCR(row.text);
        index[n - 1] = index[n - 1] !== undefined && index[n - 1] !== line ? null : line;
      }
      saved.set(file, index);
    }
    return saved.get(file);
  };
  const commitLines = (file) => {
    if (!committed.has(file)) {
      const result = git("blob", `${revision}:${file}`);
      const content = result.status === 0 ? result.stdout : "";
      const lines = content ? content.replace(/\n$/, "").split("\n").map(noCR) : [];
      committed.set(file, lines);
    }
    return committed.get(file);
  };
  return {
    // Both are displayed: patch-only witnesses are tied to the saved bytes even for an uncommitted revision.
    label: { revision: text(revision) ? revision : null, diff },
    lines: patchLines,
    fault(p, quoteLines) {
      if (missing.has(p.path)) return "the file is absent on this side of the saved diff";
      const inPatch = patchLines(p.path);
      const inCommit = hasCommit ? commitLines(p.path) : null;
      for (let i = 0; i < quoteLines.length; i++) {
        const n = p.from + i, patch = inPatch[n - 1], commit = inCommit?.[n - 1];
        if (inCommit && commit === undefined) return `line ${n} is absent from the trusted commit ${revision}`;
        if (patch === undefined && commit === undefined) return `line ${n} is outside this side of the saved diff; supply the trusted repository and a full commit hash, or use a saved diff with more context`;
        if ((patch !== undefined && patch !== quoteLines[i]) || (commit !== undefined && commit !== quoteLines[i]))
          return `the quote differs at line ${n} in this revision's ${patch !== undefined && patch !== quoteLines[i] ? "saved diff" : "trusted commit"}`;
      }
      return null;
    },
  };
}

// The witnesses of one entry, each {at, quote} read on one side: a repository-relative address and its full lines as they
// stand there. Each fault goes to `errors` under `at`, the entry's name, and the witness's number from 1.
export function witnessesOf(at, values, required, side, errors) {
  if (values === undefined && !required) return [];
  if (!list(values)) { errors.push(`${at}: give a nonempty list of {at, quote}`); return []; }
  return values.map((value, i) => {
    const who = `${at} ${i + 1}`, p = typeof value?.at === "string" && placeOf(value.at);
    if (!object(value) || Object.keys(value).some((key) => key !== "at" && key !== "quote") || !text(value.quote)
      || !p || value.at !== value.at.trim() || /[\\\x00-\x1f]/.test(p.path)
      || p.path.split("/").some((part) => !part || part === "." || part === "..")
      || !Number.isSafeInteger(p.from) || !Number.isSafeInteger(p.to) || p.from < 1 || p.to < p.from) {
      errors.push(`${who}: cite a repository-relative path:line or path:first-last and quote its full lines`);
      return null;
    }
    const lines = value.quote.split("\n").map(noCR);
    const fault = lines.length !== p.to - p.from + 1 ? "quote exactly the number of lines the address names" : side.fault(p, lines);
    if (fault) errors.push(`${who}: ${value.at}: ${fault}`);
    return { at: value.at, quote: lines.join("\n") };
  });
}

export function checkSkillComparison(review, files, previous, trustedRepo) {
  const input = review.skillComparison;
  if (input === undefined) return { comparison: null, errors: [] };
  const errors = [], invalid = (error) => ({ comparison: null, errors: [error] });
  if (!object(input) || !["base", "previous"].includes(input.basis) || !list(input.routes))
    return invalid('skillComparison needs "basis" ("base" or "previous") and a nonempty "routes" list');
  const fromPrevious = input.basis === "previous";
  if (!fromPrevious && review.previous !== undefined) return invalid('skillComparison with a previous record needs basis "previous"');
  if (fromPrevious && (!previous || previous.fault)) return invalid('skillComparison basis "previous" needs a digest-checked previous record and diff');

  const before = fromPrevious
    ? sourceSide(previous.files, "new", previous.review.passport?.head, previous.review.diff.sha256, trustedRepo)
    : sourceSide(files, "old", review.passport?.base, review.diff.sha256, trustedRepo);
  const after = sourceSide(files, "new", review.passport?.head, review.diff.sha256, trustedRepo);
  const seenCurrent = new Set(), seenPrevious = new Set();
  const routeOf = (routes, n) => Number.isInteger(n) && n > 0 && Array.isArray(routes) && text(routes[n - 1]?.title) ? routes[n - 1] : null;

  const routes = input.routes.map((entry, i) => {
    const who = `skillComparison route ${i + 1}`;
    if (!object(entry)) { errors.push(`${who}: give a route comparison object`); return null; }
    const past = fromPrevious ? routeOf(previous.review.routes, entry.previousRoute) : null;
    const now = routeOf(review.routes, entry.currentRoute);
    if (fromPrevious && !past) errors.push(`${who}: previousRoute must name a route of the previous review (from 1)`);
    if (!fromPrevious && entry.previousRoute !== undefined) errors.push(`${who}: previousRoute is for basis "previous"`);
    if ((!fromPrevious || entry.currentRoute !== undefined) && !now) errors.push(`${who}: currentRoute must name a route of this review (from 1)`);
    if (now && seenCurrent.has(entry.currentRoute)) errors.push(`${who}: currentRoute ${entry.currentRoute} already has a skill comparison`);
    if (past && seenPrevious.has(entry.previousRoute)) errors.push(`${who}: previousRoute ${entry.previousRoute} already has a skill comparison`);
    if (now) seenCurrent.add(entry.currentRoute);
    if (past) seenPrevious.add(entry.previousRoute);
    for (const field of ["reader", "limits"]) if (!text(entry[field])) errors.push(`${who}: give "${field}"`);
    if (entry.secondRead !== undefined && (!text(entry.secondRead?.by) || !text(entry.secondRead?.note)))
      errors.push(`${who}: secondRead needs "by" and "note", or is left out if no second read took place`);
    if (!list(entry.obligations)) { errors.push(`${who}: give a nonempty list of obligations`); return null; }
    const obligations = entry.obligations.map((row, j) => {
      const where = `${who} obligation ${j + 1}`;
      if (!text(row?.text) || !text(row?.reason)) errors.push(`${where}: name the obligation in "text" and explain its fate in "reason"`);
      if (!SKILL_FATES.includes(row?.fate)) errors.push(`${where}: fate is one of ${SKILL_FATES.join(", ")}`);
      if (row?.fate === "lost" && row.after !== undefined) errors.push(`${where}: a lost obligation cites the searched area, without "after"`);
      const step = row?.currentStep;
      if (step !== undefined && (!Number.isInteger(step) || step < 1 || !now?.steps?.[step - 1]))
        errors.push(`${where}: currentStep must name a step of the current route (from 1)`);
      else if (step !== undefined && row.fate !== "lost") errors.push(`${where}: currentStep is for a lost obligation`);
      return {
        text: row?.text, fate: row?.fate, reason: row?.reason, currentStep: step === undefined ? null : step - 1,
        before: witnessesOf(`${where} before`, row?.before, true, before, errors),
        after: witnessesOf(`${where} after`, row?.after, ["preserved", "moved", "changed"].includes(row?.fate), after, errors),
        searched: witnessesOf(`${where} searched`, row?.searched, row?.fate === "lost", after, errors),
      };
    });
    return { previousTitle: past?.title ?? null, currentTitle: now?.title ?? null,
      previousRoute: past ? entry.previousRoute - 1 : null, currentRoute: now ? entry.currentRoute - 1 : null,
      reader: entry.reader, limits: entry.limits,
      secondRead: entry.secondRead ? { by: entry.secondRead.by, note: entry.secondRead.note } : null, obligations,
      counts: Object.fromEntries(SKILL_FATES.map((fate) => [fate, obligations.filter((row) => row.fate === fate).length])) };
  });
  return { comparison: errors.length ? null : { before: before.label, after: after.label, routes }, errors };
}

// The lines of a Markdown page no meaning has to cover, by one rule: a blank line, a heading, a fence of a code block or
// of frontmatter, and a table's delimiter row with the header row directly above it. `lines` holds a side's lines by
// index from 0, a line the diff does not show left out; a meaning may still cite any of these.
const delimiterRow = (line) => typeof line === "string" && line.includes("|") && line.includes("-") && /^[\s|:-]+$/.test(line);
export function structuralLine(lines, i) {
  const line = lines[i] ?? "";
  return line.trim() === "" || HEADING.test(line) || /^\s*(?:`{3,}|~{3,})/.test(line) || /^---\s*$/.test(line)
    || delimiterRow(line) || (line.includes("|") && delimiterRow(lines[i + 1]));
}

// The keys of a page's frontmatter, each with the lines of its value, from 1: the key's line, then each line more
// indented that continues its value. A key more indented under one with no value of its own is a key of its own. A page
// whose frontmatter the diff does not show whole gives none.
const FRONT_KEY = /^\s*([\w.-]+)\s*:(?:\s+(\S.*))?$/;
function frontmatterKeys(lines) {
  if (!/^---\s*$/.test(lines[0] ?? "")) return [];
  const keys = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (typeof line !== "string") return [];
    if (/^---\s*$/.test(line)) return keys;
    if (line.trim() === "") continue;
    const open = keys.at(-1), key = FRONT_KEY.exec(line), indent = line.search(/\S/);
    if (key && (!open || indent <= open.indent || !open.value)) keys.push({ key: key[1], indent, value: key[2] !== undefined, from: i + 1, to: i + 1 });
    else if (open) open.to = i + 1;
  }
  return [];
}

// The lines inside a fenced code block, by number from 1: after an opening fence, up to the fence of the same
// character at least as long that closes it. At a line the diff does not show, the scan starts again outside a block.
function fencedLines(side) {
  const inside = new Set();
  let open = null;
  for (let i = 0; i < side.length; i++) {
    const line = side[i];
    if (typeof line !== "string") { open = null; continue; }
    const fence = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (!open) open = fence ?? null;
    else if (fence && fence[0] === open[0] && fence.length >= open.length && line.trim() === fence) open = null;
    else inside.add(i + 1);
  }
  return inside;
}

// The two cuts of the rule of one meaning that a count can see: a table row gives one for each filled cell after the
// first, and a value in frontmatter gives one. `own` holds the page's meanings with their lines, `added` the numbers
// of its added lines, `carried` whether a carried block owns a line: a carried block keeps the cut the previous record
// made, not read again, so neither cut is asked of its lines. A `|` line inside a fenced code block is no row.
const cellsOf = (row) => row.trim().replace(/^\|/, "").replace(/(?<!\\)\|$/, "").split(/(?<!\\)\|/);
function cutWarnings(path, side, added, own, carried = () => false) {
  const witnessing = (from, to) => own.filter((m) => m.lines.some((n) => n >= from && n <= to)).length, fenced = fencedLines(side);
  const place = (from, to) => `${path}:${from}${to > from ? `-${to}` : ""}`;
  const values = frontmatterKeys(side).flatMap(({ key, from, to }) => {
    const lines = Array.from({ length: to - from + 1 }, (_, k) => from + k).filter((n) => String(side[n - 1]).trim() !== "");
    if (lines.every(carried)) return [];
    const count = witnessing(from, to);
    return count > 1 ? [`${place(from, to)}: ${count} meanings witness the frontmatter value of ${key}; a value in frontmatter gives one`] : [];
  });
  const rows = added.flatMap((n) => {
    const line = side[n - 1];
    if (typeof line !== "string" || !/^\s*\|/.test(line) || structuralLine(side, n - 1) || fenced.has(n) || carried(n)) return [];
    const cells = cellsOf(line).slice(1).filter((cell) => cell.trim() !== "").length, count = witnessing(n, n);
    return count && count < cells ? [`${place(n, n)}: a table row with ${cells} filled cells after the first is witnessed by ${count} meaning${count === 1 ? "" : "s"}; a row gives one for each that holds a rule`] : [];
  });
  return [...values, ...rows];
}

// The meanings of a skill's pages: a block of a Markdown page lists the facts and duties its added lines state, each
// with the full lines that state it, quoted at the head. A meaning stands in the block that owns its first witnessed
// line and may run on past it; in a page any block of which has meanings, every added line but a structural one is
// witnessed, a carried block's included. The check proves the addresses, the quotes and the cover, never that a text is
// true of its lines; of the cut it warns only of a table row and a frontmatter value, never on a carried block's lines.
// `owner` is check's map of changed lines.
export function checkMeanings(review, files, owner, trustedRepo) {
  const errors = [], warnings = [], blocks = Array.isArray(review.blocks) ? review.blocks : [];
  const head = sourceSide(files, "new", review.passport?.head, review.diff?.sha256, trustedRepo);
  const markdown = (p) => /\.mdx?$/i.test(p);
  const pages = new Set(), witnessed = new Set(), byBlock = {};
  let count = 0;
  blocks.forEach((block, index) => {
    if (block?.meanings === undefined) return;
    const who = `block ${index + 1}`, file = files.find((f) => f.path === block.path);
    if (!file) return;
    const owns = (n) => owner.get(`${file.path}\n+${n}`) === index;
    if (!markdown(file.path)) return errors.push(`${who}: meanings are for a Markdown page (.md, .mdx), and ${file.path} is not one`);
    if (!changedLines(file).some((l) => l.kind === "add" && owns(l.new))) return errors.push(`${who}: meanings are for a block with added lines, and it has none`);
    if (!list(block.meanings)) return errors.push(`${who}: meanings is a nonempty list of {text, witnesses}, or is left out`);
    pages.add(file.path);
    byBlock[index + 1] = block.meanings.map((meaning, j) => {
      const where = `${who} meaning ${j + 1}`;
      if (!object(meaning) || Object.keys(meaning).some((key) => key !== "text" && key !== "witnesses") || !text(meaning.text))
        errors.push(`${where}: a meaning is {text, witnesses}, its text one fact or duty the lines state`);
      const read = witnessesOf(`${where} witness`, meaning?.witnesses, true, head, errors);
      const witnesses = read.flatMap((w, k) => {
        if (!w) return [];
        const p = placeOf(w.at);
        if (p.path !== file.path) { errors.push(`${where} witness ${k + 1}: ${w.at} is in ${p.path}, and its block's page is ${file.path}`); return []; }
        return [{ ...w, from: p.from, to: p.to }];
      });
      const lines = [...new Set(witnesses.flatMap((w) => Array.from({ length: w.to - w.from + 1 }, (_, k) => w.from + k)))].sort((a, b) => a - b);
      if (witnesses.length === read.length && lines.length && !owns(lines[0]))
        errors.push(`${where}: its first line, ${file.path}:${lines[0]}, is not an added line of ${who}; a meaning stands in the block that owns its first line`);
      for (const n of lines) witnessed.add(`${file.path}\n${n}`);
      count++;
      return { n: j + 1, text: meaning?.text, lines, witnesses };
    });
  });
  // Each Markdown page's added lines: structural, or a meaning's to cover. A carried block's are covered too, by the
  // meanings carry brought with it.
  const skill = isSkillReview(files), stats = [];
  for (const file of files.filter((f) => markdown(f.path))) {
    const side = head.lines(file.path);
    const added = changedLines(file).filter((l) => l.kind === "add");
    const cover = added.filter((l) => !structuralLine(side, l.new - 1)).map((l) => l.new);
    if (pages.has(file.path)) {
      const loose = cover.filter((n) => !witnessed.has(`${file.path}\n${n}`));
      if (loose.length) errors.push(`${file.path}: no meaning covers added ${compact(loose)}`);
      const own = blocks.flatMap((b, i) => b?.path === file.path ? byBlock[i + 1] ?? [] : []);
      stats.push({ path: file.path, count: own.length, cover: cover.length, structural: added.length - cover.length });
      const carried = (n) => blocks[owner.get(`${file.path}\n+${n}`)]?.carried === true;
      warnings.push(...cutWarnings(file.path, side, added.map((l) => l.new), own, carried));
    } else if (skill && cover.length && !blocks.some((b) => b?.path === file.path && b.meanings !== undefined))
      warnings.push(`${file.path}: ${cover.length} added lines of a skill's page have no meanings`);
  }
  return { errors, warnings, meanings: errors.length || !pages.size ? null : { count, files: stats, byBlock } };
}
