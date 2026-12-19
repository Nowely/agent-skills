#!/usr/bin/env node
// Does a skill keep the mechanical rules its hosts apply to it? This file owns the numbers and the checks.
//
//   node check.mjs <skill-directory> [<skill-directory> ...] [--installed <directory>]
//   node check.mjs <directory> --against <base> [--dispositions <file>] [--max-growth <pct>]
//
// Reads <dir>/SKILL.md and every markdown file it reaches by relative links inside the skill's folder. A link that
// leaves the folder must open; its file is not read further. Prints each failed rule with its violations, then
// one line per skill with every limit and what the skill uses of it. Exits 1 when a skill has a violation and 2
// on a bad call. It changes nothing.
//
// Not read: reference-style links (`[a]: path`) and anything inside a code span or a fenced block. Not checked:
// whether a file under scripts/ or assets/ is used.
// The frontmatter reader takes plain, quoted and folded (`>`, `>-`) scalars for name, description and
// when_to_use and refuses any other form of those three, so that no length is counted on a guess.
//
// `--against` names the state before the edit, a directory that holds a copy; the agent sets
// it, because work that spans commits has no "before" a script could guess, and without it a cut that drops a fact
// passes. `--dispositions` names the file that answers the listed lines; the agent sets it, because the script
// cannot know where a run keeps its files, and without it no listed line can be answered.
//
// Each rule's title names what it rests on: the open specification (https://agentskills.io/specification), which
// every host of the format follows, or one host's documented behaviour. `rules`, `skillAt` and `LIMITS` are
// exported, so that a repository's own suite can import them and add which skills it reads and what else its
// walk covers.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const LIMITS = { name: 64, description: 1024, bodyLines: 500 };

export const read = (file) => fs.readFileSync(file, "utf8");
export const lineCount = (text) => (text.match(/\n/g) ?? []).length; // as `wc -l` counts
export const lineAt = (text, index) => lineCount(text.slice(0, index)) + 1;
const inside = (dir, p) => p.startsWith(dir + path.sep);
// Resolve existing targets before reading them; lexical containment alone permits symlink escapes.
const contained = (root, dest) => {
  if (!dest || !(dest === root || inside(root, dest))) return false;
  try {
    const r = fs.realpathSync(root), d = fs.realpathSync(dest);
    return d === r || inside(r, d);
  } catch { return false; }
};

// The default installation boundary is the skill's parent. Callers that know a wider installed root pass it.
export function skillAt(dir, { bound, follows, skips, installed } = {}) {
  const root = path.resolve(dir), file = path.join(root, "SKILL.md");
  const beside = path.dirname(root);
  const skill = { name: path.basename(root), dir: root, file, bound: bound ?? root, skips: skips ?? (() => false),
    installed: installed ? path.resolve(installed) : beside };
  skill.follows = follows ?? ((dest) => inside(skill.bound, dest));
  skill.heldFollows = follows ?? ((dest) => inside(skill.installed, dest));
  return skill;
}

// The strict subset of YAML these frontmatters use. Another form of a field a rule reads is refused, not
// guessed at; a field no rule reads is kept as written.
const READ = new Set(["name", "description", "when_to_use"]);
export function frontmatter(file) {
  const lines = read(file).split("\n");
  if (lines[0] !== "---") throw new Error("no YAML frontmatter");
  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error("unterminated YAML frontmatter");
  const data = {};
  for (let i = 1; i < end; i++) {
    if (!lines[i].trim() || /^#/.test(lines[i])) continue;
    const m = lines[i].match(/^([A-Za-z][\w-]*):(?:[ \t]+(.*?))?[ \t]*$/);
    if (!m) throw new Error(`line ${i + 1}: unsupported YAML line`);
    const [, key, raw = ""] = m;
    if (Object.hasOwn(data, key)) throw new Error(`line ${i + 1}: duplicate key ${key}`);
    if (raw === ">-" || raw === ">") {
      const rows = [];
      while (i + 1 < end && (lines[i + 1] === "" || /^ {2}\S/.test(lines[i + 1]))) rows.push(lines[++i].slice(2));
      if (i + 1 < end && /^\s/.test(lines[i + 1])) throw new Error(`line ${i + 2}: unsupported block indentation`);
      while (rows.length && rows.at(-1) === "") rows.pop();
      if (!rows.length || rows[0] === "") throw new Error(`line ${i + 1}: empty or blank-led folded scalar`);
      data[key] = rows.join("\n").replace(/\n+/g, (n) => n.length === 1 ? " " : "\n".repeat(n.length - 1))
        + (raw === ">" ? "\n" : "");
    } else if (raw === "") {
      while (i + 1 < end && /^ {2,}\S/.test(lines[i + 1])) i++; // a nested map no rule reads
      data[key] = {};
    } else if (!READ.has(key)) {
      while (i + 1 < end && /^\s+\S/.test(lines[i + 1])) i++;
      data[key] = raw;
    } else {
      if (i + 1 < end && /^\s+\S/.test(lines[i + 1])) throw new Error(`line ${i + 2}: unsupported continuation`);
      data[key] = scalar(raw, i + 1);
    }
  }
  return data;
}

function scalar(raw, line) {
  // A plain null or a comment in place of a value leaves the field without text.
  if (raw.startsWith("#") || /^(?:~|null|Null|NULL)$/.test(raw)) return null;
  if (raw.startsWith('"')) {
    try { return JSON.parse(raw); } catch { throw new Error(`line ${line}: unsupported double-quoted scalar`); }
  }
  if (raw.startsWith("'")) {
    if (!/^'(?:[^']|'')*'$/.test(raw)) throw new Error(`line ${line}: invalid single-quoted scalar`);
    return raw.slice(1, -1).replace(/''/g, "'");
  }
  if (/^[>|\[{&*!%@`]/.test(raw) || /: | #/.test(raw)) throw new Error(`line ${line}: unsupported plain scalar`);
  return raw;
}

// A SKILL.md's body: everything after the frontmatter's closing `---` line, with its offset in the file.
export function body(text) {
  const lines = text.split("\n");
  const end = lines[0] === "---" ? lines.indexOf("---", 1) : -1;
  const start = end < 0 ? 0 : lines.slice(0, end + 1).join("\n").length + 1;
  return { text: text.slice(start), start };
}
export const bodyLines = (file) => {
  const text = body(read(file)).text;
  return text === "" ? 0 : text.replace(/\n$/, "").split("\n").length;
};

// Fenced blocks and code spans hold examples, not links: blanked, so the offsets and line numbers stay.
const blank = (s) => s.replace(/[^\n]/g, " ");
const FENCE = /^[ \t]*(```+|~~~+)[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm;
const prose = (text) => text.replace(FENCE, blank).replace(/`[^`\n]*`/g, blank);

// Every place a link can land in a file, with its line: each heading, by GitHub's ids (lower case, anything but
// letters, digits, `_`, `-` and spaces dropped, each space a hyphen, a repeat numbered; code spans stay in a
// heading's text), with its level; and every <a id> or <a name> as written, as level 0.
export function targets(file) {
  const text = read(file), seen = new Map(), found = [];
  const fenceless = text.replace(FENCE, blank);
  for (const m of fenceless.matchAll(/^ {0,3}(#{1,6})[ \t]+(.+?)[ \t#]*$/gm)) {
    const words = m[2].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, "");
    const base = words.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, "").replace(/ /g, "-");
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    found.push({ id: n ? `${base}-${n}` : base, level: m[1].length, line: lineAt(text, m.index) });
  }
  for (const m of fenceless.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) found.push({ id: m[1], level: 0, line: lineAt(text, m.index) });
  return found;
}

// Capture only the destination. A quoted or parenthesized title belongs to the link, outside its path and anchor.
const LINK_DESTINATION = /\]\(([^)\s]*)(?:[ \t]+(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\((?:[^()\\\n]|\\.)*\)))?[ \t]*\)/g;

// Every inline link that is not a URL: its target as written, its line, and the path it names.
export function links(file) {
  const text = prose(read(file));
  return [...text.matchAll(LINK_DESTINATION)]
    .filter(([, target]) => target && !/^[a-z][a-z0-9+.-]*:/i.test(target))
    .map((m) => {
      const [path_, anchor] = m[1].split("#");
      let dest = file;
      if (path_) {
        try { dest = path.resolve(path.dirname(file), decodeURIComponent(path_)); } catch { dest = null; }
      }
      return { target: m[1], line: lineAt(text, m.index), dest, anchor };
    });
}

// The walk reads a markdown file that exists, is not the skill's own page, and that the skill follows.
const walked = (skill, dest) => Boolean(dest) && dest.endsWith(".md") && dest !== skill.file && fs.existsSync(dest)
  && contained(skill.installed, dest) && skill.follows(dest);

// A link to a directory counts as a direct link to each markdown file directly in it: the model lists the
// directory and opens a file with no page between. The walk reads the pages SKILL.md's directory links list.
const listed = (dest) => dest && fs.existsSync(dest) && fs.statSync(dest).isDirectory()
  ? fs.readdirSync(dest, { withFileTypes: true }).filter((f) => f.isFile() && f.name.endsWith(".md"))
    .map((f) => path.join(dest, f.name))
  : [dest];

// The files SKILL.md links directly, and every file its walk reaches, with the link that first reached it.
function walk(skill) {
  const safeList = (d) => d && contained(skill.installed, d) && skill.follows(d) ? listed(d) : [d];
  const direct = new Set(links(skill.file).flatMap((l) => safeList(l.dest)));
  const reached = new Map(), queue = [skill.file];
  while (queue.length) {
    const from = queue.shift();
    // Only SKILL.md's directory links list their pages; a page's own link to a directory is not followed.
    for (const l of links(from)) for (const dest of from === skill.file ? safeList(l.dest) : [l.dest]) {
      if (!walked(skill, dest) || reached.has(dest)) continue;
      reached.set(dest, { from, line: l.line });
      queue.push(dest);
    }
  }
  return { skill, direct, reached };
}

// Rule 12 follows owned links and directory members transitively, independently of rule 6.
function held(skill, excluded = () => false) {
  if (!contained(skill.dir, skill.file) || excluded(skill.file)) return [];
  const pages = new Set(), queue = [skill.file];
  while (queue.length) {
    const f = queue.shift();
    if (pages.has(f) || excluded(f)) continue;
    pages.add(f);
    for (const l of links(f)) {
      const d = l.dest;
      if (excluded(d) || !contained(skill.installed, d) || skill.skips(d) || !skill.heldFollows(d)) continue;
      for (const member of listed(d)) if (member && member.endsWith(".md") && !excluded(member) && !skill.skips(member)
        && skill.heldFollows(member) && contained(skill.installed, member)) queue.push(member);
    }
  }
  return [...pages];
}

const markdownUnder = (dir) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? markdownUnder(path.join(dir, f.name)) : f.isFile() && f.name.endsWith(".md") ? [path.join(dir, f.name)] : []);

// The rules over a set of skills, each `[number, title, violations]`, and the files read. `rel` names a file in a
// violation. Every violation fails its rule; no list excuses one.
export function rules(skills, rel = (p) => p) {
  const walks = skills.map(walk);
  // Every SKILL.md, every file a walk reaches, and every existing markdown file a SKILL.md links inside its
  // bound that the skill does not skip.
  const pages = [...new Set(walks.flatMap(({ skill, direct, reached }) => [
    skill.file, ...reached.keys(),
    ...[...direct].filter((d) => d && d.endsWith(".md") && inside(skill.bound, d) && !skill.skips(d) && contained(skill.installed, d)),
  ]))].sort();
  const field = (s, collect) => {
    let fm;
    try { fm = frontmatter(s.file); } catch (e) { return [`${rel(s.file)}: ${e.message}`]; }
    return collect(fm);
  };
  const found = [
    [1, "name uses lowercase letters, digits and hyphens only (open specification)", () => skills.flatMap((s) => field(s, (fm) =>
      // The vendor: "the `name` field must use lowercase letters, numbers, and hyphens only."
      typeof fm.name === "string" && /^[a-z0-9-]+$/.test(fm.name) ? [] : [`${rel(s.file)}: name is ${JSON.stringify(fm.name)}`]))],
    [3, "SKILL.md's body is under 500 lines (open specification)", () => skills.flatMap((s) => {
      // The vendor: "Keep SKILL.md body under 500 lines". Counted over the body, after the frontmatter, as lines of text:
      // one trailing newline is dropped before splitting, so a last line counts once whether or not one ends it.
      const n = bodyLines(s.file);
      return n < LIMITS.bodyLines ? [] : [`${rel(s.file)}: ${n} lines of body`];
    })],
    [6, "every file SKILL.md reaches is linked from SKILL.md itself (open specification: references one level deep)", () => walks
      .flatMap(({ skill, direct, reached }) => [...reached]
        // The vendor: "Keep references one level deep from SKILL.md". "All reference files should link directly
        // from SKILL.md to ensure complete files are read when needed."
        .filter(([dest]) => !direct.has(dest))
        .map(([dest, { from, line }]) => `${rel(skill.file)} reaches ${rel(dest)} only through ${rel(from)}:${line}`))],
    [8, "every relative link opens, its anchor included", () => pages.flatMap((f) => links(f).flatMap((l) => {
      const at = `${rel(f)}:${l.line}: ${l.target}`;
      if (!l.dest || !fs.existsSync(l.dest)) return [`${at}: no such file`];
      if (l.anchor && l.dest.endsWith(".md") && skills.some((s) => contained(s.installed, f) && contained(s.installed, l.dest)) && !new Set(targets(l.dest).map((t) => t.id)).has(l.anchor)) return [`${at}: no such anchor`];
      return [];
    }))],
    [9, "name is the folder's name, at most 64 characters, with no hyphen at an end or doubled (open specification)",
      () => skills.flatMap((s) => field(s, (fm) => {
        const name = typeof fm.name === "string" ? fm.name : "";
        return [
          name !== s.name && `name ${JSON.stringify(name)} is not the folder's name, ${s.name}`,
          name.length > LIMITS.name && `name is ${name.length} characters`,
          /^-|-$|--/.test(name) && `name ${JSON.stringify(name)} has a hyphen at an end or doubled`,
        ].filter(Boolean).map((what) => `${rel(s.file)}: ${what}`);
      }))],
    [10, "description is present and at most 1,024 characters (open specification)", () => skills.flatMap((s) => field(s, (fm) => {
      const d = typeof fm.description === "string" ? fm.description.trim() : "";
      if (!d) return [`${rel(s.file)}: no description`];
      return d.length <= LIMITS.description ? [] : [`${rel(s.file)}: ${d.length} characters`];
    }))],
    [11, "every file under the skill's references/ is linked from SKILL.md", () => walks.flatMap(({ skill, direct }) =>
      markdownUnder(path.join(skill.dir, "references")).filter((f) => !direct.has(f))
        .map((f) => `${rel(skill.file)} does not link ${rel(f)}`))],
    [12, "every relative link stays among the files installed with the skill", () => walks.flatMap(({ skill, reached }) =>
      held(skill).flatMap((f) => links(f)
        .filter((l) => l.dest && (!(l.dest === skill.installed || inside(skill.installed, l.dest)) || (fs.existsSync(l.dest) && !contained(skill.installed, l.dest))))
        .map((l) => `${rel(f)}:${l.line}: ${l.target} leaves the installed folders`)))],
  ].map(([n, title, collect]) => {
    try { return [n, title, collect()]; } catch (e) { return [n, title, [`threw: ${e.stack}`]]; }
  });
  return { found, pages };
}

// ---- The preservation list: was a line of the files as they were lost?
//
// A line of a Markdown file under `dir` at `base` is carried when its text, with white space, backticks,
// asterisks and table bars collapsed, link destinations dropped and case folded, still stands somewhere in the
// Markdown now under `dir` or in a page its skills link inside the installed folders; a sibling skill's page that
// no such link reaches carries nothing. Re-wrapping, a move to another file and a changed link destination
// therefore list nothing. Not held to it: a line of 12 characters or fewer once collapsed (a rule, a short
// heading), and a line that is only links (a contents list). A line that differs from what stands in its own
// file by one misspelt word is carried too: one letter added, dropped, changed or swapped with its neighbour,
// in a word of four letters or more that the files no longer hold anywhere. A real word
// changed into its neighbour (`affect`, `effect`) passes that test only when the old word was the last of its
// kind in the tree; the quality read is what catches it.
//
// Not counted as the Markdown now: a directory given as `base` that lies under what is checked, and the
// dispositions file, since a line that stands only in the copy from before, or in its own answer, was lost. A line
// stands only as whole tokens: `wait at most 10` is not carried by `wait at most 100`. The place of a `moved`
// line must be one of the files the Markdown now is read from; a note outside them, the dispositions file and
// the copy from before carry nothing.
//
// Each candidate needs evidence. One source range can name a coherent block. Step 7 checks
// the meaning of the whole block and every duty in it, including on mixed lines.
// A quote starts on the cited line or the four after it. See the CLI for kinds and roots.
//
// A lost line may take several `moved` lines, one for each place a part of it went, and together they must
// carry it: cut at each table bar, semicolon and sentence end, every part of the lost line that has a word of
// four letters or more outside its code spans shares such a word with one of the quotes. This lexical
// test applies to line moves. For grouped preservation a quote must anchor the block, not
// every physical line of the old wrapping. Code spans and bold
// runs are left out as a Pareto mechanical filter (short identifiers and renamed headings); semantic equivalence
// and changed values are verified by the dispositions reader of step 7. The script cannot tell whether a quote still
// says what the lost line said, whether two facts inside one part both went somewhere, nor whether the messages file
// is the user's.
const collapse = (s) => s.replace(LINK_DESTINATION, "]").replace(/[\s`*|]+/g, " ").trim().toLowerCase();
const onlyLinks = (line) => !/[\p{L}\p{N}]/u.test(line.replace(/\[[^\]]*\]\([^)]*\)/g, ""));
const WORD = /[\p{L}][\p{L}'’-]*/gu;
const longWords = (s) => new Set((collapse(s).match(WORD) ?? []).filter((w) => w.length >= 4));
// The parts of a line that a disposition must carry, each as its words of four letters or more.
const parts = (line) => line.replace(/`[^`\n]*`|\*\*[^*\n]*\*\*/g, " ").split(/[|;]|[.!?](?=\s|$)/)
  .map((part) => ({ text: part.trim(), words: longWords(part) })).filter((part) => part.words.size);
// Does `was` stand in `now` as whole tokens: the characters just around a match are not letters or digits, so
// `wait at most 10` is not found in `wait at most 100`? Rewrapping is already folded into spaces by `collapse`.
function stands(now, was) {
  const edge = (c) => c === undefined || !/[\p{L}\p{N}_]/u.test(c);
  for (let at = now.indexOf(was); at >= 0; at = now.indexOf(was, at + 1))
    if (edge(now[at - 1]) && edge(now[at + was.length])
      && !(now[at - 1] === "." && /\d/.test(now[at - 2] ?? "") && /^\d/.test(was))
      && !(now[at + was.length] === "." && /\d/.test(now[at + was.length + 1] ?? "") && /\d$/.test(was))) return true;
  return false;
}
// A directory snapshot holds the Markdown files before the edit, including untracked files.
function before(dir, base) {
  if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) throw new Error(`${base} is not a directory snapshot`);
  const root = path.resolve(base), files = new Map();
  for (const f of markdownUnder(root)) files.set(path.relative(root, f).split(path.sep).join("/"), read(f).split("\n"));
  return files;
}

// One letter added, dropped or changed, or two neighbours swapped.
function oneSlip(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const x = a.slice(i, a.length - j), y = b.slice(i, b.length - j);
  return (x.length <= 1 && y.length <= 1) || (x.length === 2 && y.length === 2 && x[0] === y[1] && x[1] === y[0]);
}
const letters = (token) => token.match(/^([^\p{L}]*)([\p{L}][\p{L}'’-]*)?([^\p{L}]*)$/u);
// Does `now`, a file's words, hold `was`, a line's words, but for one misspelt word that `words` no longer has?
function respelt(was, now, words) {
  scan: for (let at = 0; at + was.length <= now.length; at++) {
    let slip = -1;
    for (let k = 0; k < was.length; k++) {
      if (was[k] === now[at + k]) continue;
      if (slip >= 0) continue scan;
      slip = k;
    }
    if (slip < 0) return true;
    const a = letters(was[slip]), b = letters(now[at + slip]);
    if (a?.[2] && b?.[2] && a[1] === b[1] && a[3] === b[3] && a[2].length >= 4 && oneSlip(a[2], b[2]) && !words.has(a[2]))
      return true;
  }
  return false;
}

function uncarried(text, rows) {
  // A method replacement or authorized cut can deliberately remove every shared word.
  // Validate all references regardless. Step 7 must check every duty in a mixed passage.
  if (rows.some((a) => a.kind !== "moved" && a.kind !== "preserved")) return [];
  const carried = new Set(rows.flatMap((row) => [...longWords(row.quote)]));
  return parts(text).filter((part) => ![...part.words].some((w) => carried.has(w))).map((part) => part.text);
}

function answers(file, originals) {
  const found = new Map(), problems = [], groups = [];
  read(file).split("\n").forEach((line, i) => {
    if (!line.trim() || line.trim().startsWith("#")) return;
    const m = line.match(/^\s*(preserved|moved|replaced|removed|retired)\s*\|\s*(\S+):(\d+)(?:-(\d+))?\s*\|\s*(\S+):(\d+)\s*\|\s*(.+?)\s*$/);
    if (!m) return void problems.push(`line ${i + 1} is neither a comment nor a disposition: kind | old:line[-end] | evidence:line | quote`);
    const [, kind, source, start, end = start, target, at, quote] = m;
    const first = Number(start), last = Number(end);
    if (!first || last < first || last > (originals.get(source)?.length ?? 0) || !Number(at))
      return void problems.push(`line ${i + 1}: invalid source range or evidence line`);
    const ids = Array.from({ length: last - first + 1 }, (_, n) => `${source}:${first + n}`);
    const answer = { kind, file: target, line: Number(at), quote: quote.replace(/^"(.*)"$/, "$1"), at: i + 1 };
    if (kind === "preserved" && first < last) {
      answer.block = originals.get(source).slice(first - 1, last).join(" ");
      groups.push({ answer, ids });
    }
    for (const id of ids) found.set(id, [...(found.get(id) ?? []), answer]);
  });
  // Rejoin wrapped lines before testing clauses. Citations for a subrange also count.
  for (const { answer, ids } of groups) {
    const rows = new Set(ids.flatMap((id) => found.get(id)));
    answer.missing = uncarried(answer.block, [...rows]);
  }
  return { found, problems };
}

// The lines of `dir` at `base` that nothing carries now: `lost` have no answer that holds, each with the `parts`
// its `moved` lines leave uncarried; `answered` have dispositions that hold and carry them; `problems` says why
// a disposition does not hold. A dispositions file that does not exist is read as empty. Changes nothing.
export function preserved(dir, base, dispositions, { installed, makeSkill = skillAt } = {}) {
  const root = path.resolve(dir);
  const isBaseDir = fs.existsSync(base) && fs.statSync(base).isDirectory();
  const isSkill = fs.existsSync(path.join(root, "SKILL.md"));
  const within = (outer, p) => p === outer || inside(outer, p);
  // A copy from before the edit that lies inside what is checked, and the dispositions file, are not the files now.
  const apart = [isBaseDir && path.resolve(base), dispositions && path.resolve(dispositions)].filter(Boolean);
  // The files now are the checked skill's, or, for a folder of skills, those of each folder inside it that holds a
  // SKILL.md, and the pages they link inside the installed folders; a sibling skill's page that no such link
  // reaches, and any other Markdown file, carry no line.
  const near = (top) => fs.readdirSync(top, { withFileTypes: true })
    .filter((f) => f.isDirectory() && fs.existsSync(path.join(top, f.name, "SKILL.md"))).map((f) => path.join(top, f.name));
  const excluded = (f) => Boolean(f) && apart.some((a) => within(a, f)
    || (fs.existsSync(a) && fs.existsSync(f) && within(fs.realpathSync(a), fs.realpathSync(f))));
  const roots = (isSkill ? [root] : near(root))
    .filter((dir) => !excluded(dir) && (!installed || contained(path.resolve(installed), dir))
      && contained(dir, path.join(dir, "SKILL.md")));
  const shared = roots.flatMap((dir) => held(makeSkill(dir, { installed }), excluded));
  const files = [...new Set([...roots.flatMap(markdownUnder), ...shared])].filter((f) => !excluded(f));
  const texts = files.map(read);
  const now = texts.map(collapse).join(" \n ");
  const words = new Set(texts.flatMap((t) => t.toLowerCase().match(WORD) ?? []));
  const originals = before(root, base);
  const { found, problems } = dispositions && fs.existsSync(dispositions) ? answers(dispositions, originals)
    : { found: new Map(), problems: [] };
  // Why one disposition for `line` does not hold, or null.
  const refused = (answer, line) => {
    const external = answer.kind === "retired" || answer.kind === "removed";
    const from = external ? path.dirname(path.resolve(dispositions)) : root;
    const place = path.resolve(from, answer.file);
    if (excluded(place)) return "evidence cannot come from the before-edit copy or the dispositions file";
    if (external) {
      if (within(root, place) || (fs.existsSync(place) && within(fs.realpathSync(root), fs.realpathSync(place))))
        return "removal evidence and user decisions must stand outside the directory checked";
    } else if (!files.includes(place)) {
      if (answer.kind !== "replaced" || !contained(installed ? path.resolve(installed) : root, place)
        || /\.md$/i.test(fs.realpathSync(place))) return "cite current skill Markdown or a replacement in installed code";
    }
    // Keep legacy moved quotes readable. Do not silently drop link targets in owner decisions.
    const normalize = answer.kind === "moved" ? collapse : (s) => s.trim().replace(/\s+/g, " ");
    const quote = normalize(answer.quote);
    const window = fs.existsSync(place) && fs.statSync(place).isFile()
      ? normalize(read(place).split("\n").slice(answer.line - 1, answer.line + 4).join("\n")) : null;
    const sourceWords = longWords(answer.block ?? line), cited = longWords(answer.quote);
    return window === null ? `${answer.file} is not a file`
      : quote.length <= 12 ? "the quote is too short to find"
      : !stands(window, quote) ? `the quote is not at ${answer.file}:${answer.line}; copy it from the named line or the four after it`
      : (answer.kind === "moved" || answer.kind === "preserved") && sourceWords.size
        && ![...sourceWords].some((w) => cited.has(w)) ? "the quote shares no word with the source passage"
      : null;
  };
  const lost = [], answered = [];
  for (const [rel, lines] of originals) {
    const same = path.join(root, rel);
    const here = files.includes(same) ? collapse(read(same)).split(" ") : [];
    lines.forEach((line, i) => {
      const id = `${rel}:${i + 1}`, given = found.get(id) ?? [];
      // Even an unchanged line can supply evidence to a neighbouring passage.
      const bad = given.map((answer) => [answer, refused(answer, line)]).filter(([, why]) => why);
      for (const [answer, why] of bad) problems.push(`line ${answer.at}, for ${id}: ${why}`);
      const was = collapse(line);
      if (was.length <= 12 || onlyLinks(line) || stands(now, was) || respelt(was.split(" "), here, words)) return;
      const candidate = { id, text: line.trim(), parts: [] };
      if (!given.length || bad.length) return void lost.push(candidate);
      const groups = given.filter((a) => a.block);
      candidate.parts = groups.length ? [...new Set(groups.flatMap((a) => a.missing))] : uncarried(line, given);
      (candidate.parts.length ? lost : answered).push(candidate);
    });
  }
  const wordCount = (s) => s.match(/\S+/g)?.length ?? 0;
  const beforeWords = [...originals.values()].reduce((sum, lines) => sum + wordCount(lines.join("\n")), 0);
  const afterWords = markdownUnder(root).filter((f) => !excluded(f)).reduce((sum, f) => sum + wordCount(read(f)), 0);
  return { lost, answered, problems, growth: { beforeWords, afterWords, deltaWords: afterWords - beforeWords } };
}

// Every limit and what the skill uses of it, for the summary line.
function room(skill) {
  let fm = {};
  try { fm = frontmatter(skill.file); } catch { return ""; }
  const len = (v) => typeof v === "string" ? v.trim().length : 0;
  return `name ${len(fm.name)}/${LIMITS.name}, description ${len(fm.description)}/${LIMITS.description}, `
    + `body ${bodyLines(skill.file)}/${LIMITS.bodyLines - 1} lines`;
}

export function main({ check = rules, makeSkill = skillAt, describe = room } = {}) {
  const dirs = [], option = {};
  for (let args = process.argv.slice(2), i = 0; i < args.length; i++) {
    if (["--against", "--dispositions", "--installed", "--max-growth"].includes(args[i])) option[args[i].slice(2)] = args[++i] ?? "";
    else dirs.push(args[i]);
  }
  const usage = (refused) => {
    console.error(`check.mjs: ${refused}\n`
      + "usage: node check.mjs <skill-directory> [<skill-directory> ...] [--installed <directory>]\n"
      + "       node check.mjs <directory> --against <directory snapshot> [--dispositions <file>] [--installed <directory>] [--max-growth <pct>]");
    process.exit(2);
  };
  for (const [name, value] of Object.entries(option)) if (value === "") usage(`--${name} needs a value after it`);
  const unknown = dirs.find((d) => d.startsWith("-"));
  if (unknown) usage(`${unknown} is not an option`);
  const limit = option["max-growth"];
  if (limit !== undefined) {
    if (!option.against) usage("--max-growth is read only with --against");
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(limit) || !Number.isFinite(Number(limit)))
      usage("--max-growth must be a non-negative number");
  }
  if (!dirs.length) usage("no directory was named");
  for (const dir of dirs) if (!fs.existsSync(dir)) usage(`${dir} does not exist`);
  if ("installed" in option) {
    option.installed = path.resolve(option.installed);
    if (!fs.existsSync(option.installed) || !fs.statSync(option.installed).isDirectory()) usage("--installed must name an existing directory");
    for (const dir of dirs) if (!contained(option.installed, path.resolve(dir))) usage(`--installed does not contain ${dir}`);
  }
  if ("against" in option) {
    if (dirs.length !== 1) usage(`--against takes one directory, and ${dirs.length} were named: ${dirs.join(", ")}`);
    let result;
    try { result = preserved(dirs[0], option.against, option.dispositions, { installed: option.installed, makeSkill }); }
    catch (error) { usage(error.message); }
    const { lost, answered, problems } = result, file = option.dispositions;
    if (file && !fs.existsSync(file)) console.log(`note  ${file} does not exist yet and is read as empty; write the answers there`);
    for (const c of lost) {
      console.log(`LOST  ${c.id}: ${c.text}`);
      if (c.parts.length) console.log(`      no \`moved\` line carries: ${c.parts.join(" / ")}\n      add a line for the place that part went:`);
      console.log(`      moved | ${c.id} | <file>:<line where it stands now> | <words copied from that place>`);
    }
    for (const p of problems) console.log(`BAD   ${file}: ${p}`);
    if (lost.length) console.log(`      In ${file ?? "the --dispositions file"} use one row per decision, repeating it for separate duties:
      kind | old.md:line[-end] | evidence:line | exact quote (# starts a comment line)
      preserved: current Markdown (legacy moved checks line by line); replaced: new enforcement point. Paths relative to the skill.
      removed: checked evidence of redundancy; retired: owner's decision changing the duty.
      Cite those external files relative to the dispositions file. Restore anything unaccounted for.`);
    if (answered.length) console.log("note  References checked. An independent reader must verify meaning and authority.");
    const { beforeWords, afterWords, deltaWords } = result.growth;
    const pct = beforeWords ? 100 * deltaWords / beforeWords : null;
    const over = limit !== undefined && (pct === null ? deltaWords > 0 : pct > Number(limit));
    if (over) console.log(`GROWTH exceeds --max-growth ${limit}%. Review additions before another pass.`);
    const failed = lost.length || problems.length || over;
    const delta = `${deltaWords >= 0 ? "+" : ""}${deltaWords}`;
    console.log(`${failed ? "FAIL" : "ok  "}  ${dirs[0]} against ${option.against}: ${lost.length} line(s) lost, `
      + `${answered.length} answered by a disposition; words ${beforeWords} -> ${afterWords} (${delta}${pct === null ? "" : `, ${Number(pct.toFixed(4))}%`})`);
    process.exit(failed ? 1 : 0);
  }
  if ("dispositions" in option) usage("--dispositions is read only with --against");
  let failed = 0;
  for (const dir of dirs) {
    const skill = makeSkill(dir, { installed: option.installed });
    if (!fs.existsSync(skill.file)) { failed++; console.log(`FAIL  ${dir}: no SKILL.md`); continue; }
    const { found, pages } = check([skill], (p) => path.relative(skill.bound, p).split(path.sep).join("/"));
    const bad = found.filter(([, , list]) => list.length);
    for (const [n, title, list] of bad) console.log(`FAIL  ${n}. ${title}\n      ${list.join("\n      ")}`);
    if (bad.length) failed++;
    console.log(`${bad.length ? "FAIL" : "ok  "}  ${dir}: ${found.length - bad.length} of ${found.length} rules passed, `
      + `${pages.length} file(s) read; ${describe(skill)}`);
  }
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main();
