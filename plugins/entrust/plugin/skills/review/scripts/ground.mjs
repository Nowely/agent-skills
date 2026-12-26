// What a record says against the code it is about, read mechanically: every quoted place checked at its file and line
// at the reviewed commit, and the entry points a script finds in the changed code — the functions the change touches
// and their callers, dispatch cases, listeners, handlers, routes — matched against the record's routes. The script's
// list is never complete: static search misses calls made through names it cannot see, and finds functions that are no
// behaviour. What it is for is the disagreement: a quote that is not where it says, and a place no route follows.
// It also lists the places outside the diff that cite the diff's lines as `path:line` — a ledger's entry, a note, a
// comment — for the record to follow or to say it did not. That search has its limits: it reads `path:line` only, so a
// decision that names a heading is not found; it cannot tell a citation of an earlier revision from one of this one; a
// citation of an unchanged line that insertions above have moved is not found; a bare base name that several tracked
// files share, and a path written relative to the citing file with ./ or ../, name no file and are left out.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { address } from "./diff.mjs";
import { purposeOfPath, sameRevision } from "./review.mjs";

const git = (dir, args) => spawnSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
// A line of `git grep -n <commit>`: its path, its line number and its text.
const grepRow = (row) => /^[^:]+:(.+?):(\d+):(.*)$/.exec(row);
// A Markdown heading: where scaffold divides a page into blocks, and where a citation's section begins.
export const HEADING = /^#{1,6}\s/;
// The text without its whitespace, but whitespace inside a quoted string is kept: `"a b"` is not `"ab"`. `open` is the
// string the text begins in, when it begins inside one.
function strip(s, open = "") {
  let out = "", quote = open, escaped = false;
  for (const c of String(s)) {
    if (quote) {
      out += c;
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = "";
    } else if (c === "'" || c === '"' || c === "`") { quote = c; out += c; }
    else if (!/\s/.test(c)) out += c;
  }
  return out;
}
// A place `path:line` or `path:line-line`; one marked `(base)` is at the base and is not read here.
export const placeOf = (at) => { const m = /^(.+?):(\d+)(?:-(\d+))?$/.exec(String(at).trim()); return m ? { path: m[1], from: +m[2], to: +(m[3] ?? m[2]) } : null; };
const looksLikeFile = (p) => /[/\\]/.test(p) || /\.[A-Za-z0-9]{1,6}$/.test(p);

// The checkout a review was made from: its top level and the commit it is at, or the directory alone when it is no git
// checkout. Files are read at that commit, so a later checkout, rebase or edit of the working tree changes nothing.
export function checkoutOf(dir) {
  const top = git(dir, ["rev-parse", "--show-toplevel"]);
  if (top.status !== 0) return { root: path.resolve(dir), sha: null };
  const root = top.stdout.trim(), head = git(root, ["rev-parse", "HEAD"]);
  return { root, sha: head.status === 0 ? head.stdout.trim() : null };
}
// A file's lines in a root, never outside it: at a commit through git, or on disk for a directory. A directory is no
// file, and a line keeps no carriage return. `many` reads a list of files at the commit in one git process.
const linesOf = (text) => text.split("\n").map((l) => l.replace(/\r$/, ""));
function reader(root, sha) {
  const cache = new Map(), diagnostics = new Map();
  let failed = false;
  const inside = (rel) => { const abs = path.resolve(root, rel); return abs !== root && abs.startsWith(root + path.sep) ? path.relative(root, abs).split(path.sep).join("/") : null; };
  const many = (rels) => {
    const want = [...new Set(rels)].filter((rel) => !cache.has(rel));
    if (!sha) { for (const rel of want) read(rel); return; }
    const ok = want.filter((rel) => { const at = inside(rel); if (!at || /\n/.test(at)) { cache.set(rel, null); return false; } return true; });
    if (!ok.length) return;
    const r = spawnSync("git", ["-C", root, "cat-file", "--batch"], { input: ok.map((rel) => `${sha}:${inside(rel)}\n`).join(""), maxBuffer: 1024 * 1024 * 1024 });
    if (r.status !== 0 || r.signal || r.error || r.stderr?.length) {
      failed = true;
      console.error(`warning: git cat-file --batch status ${r.status}${r.signal ? `, signal ${r.signal}` : ""}${r.error ? `, ${r.error}` : ""}${r.stderr?.length ? `\n${r.stderr.toString("utf8").trimEnd()}` : ""}`);
    }
    const out = r.status === 0 ? r.stdout : Buffer.alloc(0);
    let at = 0;
    for (const rel of ok) {
      const eol = out.indexOf(10, at);
      if (eol < 0) { diagnostics.set(rel, `incomplete output: ${out.subarray(at).toString("utf8")}`); cache.set(rel, null); continue; }
      const line = out.subarray(at, eol).toString("utf8"), head = line.split(" ");
      at = eol + 1;
      if (head.length !== 3) { diagnostics.set(rel, line); cache.set(rel, null); continue; }
      const size = +head[2];
      if (!Number.isSafeInteger(size) || size < 0 || at + size >= out.length || out[at + size] !== 10) {
        diagnostics.set(rel, `incomplete output after ${line}`); cache.set(rel, null); at = out.length; continue;
      }
      if (head[1] !== "blob") diagnostics.set(rel, line);
      cache.set(rel, head[1] === "blob" ? linesOf(out.subarray(at, at + size).toString("utf8")) : null);
      at += size + 1;
    }
  };
  const read = (rel) => {
    if (cache.has(rel)) return cache.get(rel);
    if (sha) { many([rel]); return cache.get(rel) ?? null; }
    let lines = null;
    const abs = path.resolve(root, rel);
    if (inside(rel) && fs.existsSync(abs)) {
      try { const real = fs.realpathSync(abs); if (real.startsWith(fs.realpathSync(root) + path.sep) && fs.statSync(real).isFile()) lines = linesOf(fs.readFileSync(real, "utf8")); } catch { lines = null; }
    }
    cache.set(rel, lines);
    return lines;
  };
  read.many = many;
  read.failed = () => failed;
  read.diagnostic = (rel) => diagnostics.get(rel);
  return read;
}

// Every entry of the record that names a place, `at`, with where it stands in the record: the places the record claims
// in the reviewed code or the files beside it. A reply's place is in the previous review's diff, and the previous record
// and the comparison inventory have their own: none of theirs is taken.
function placesIn(review) {
  const out = [], SKIP = new Set(["diff", "replies", "previous", "comparisonReview", "skillComparison"]);
  const walk = (v, where) => {
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${where}/${i}`));
    if (!v || typeof v !== "object") return;
    if (typeof v.at === "string") out.push({ who: where || "/", item: v });
    for (const [k, x] of Object.entries(v)) if (!SKIP.has(k)) walk(x, `${where}/${k}`);
  };
  walk(review, "");
  return out;
}
// Every {at, quote} of those places, each to be read at its place.
export const quotedPlaces = (review) => placesIn(review).filter(({ item }) => typeof item.quote === "string" && item.quote.trim())
  .map(({ who, item }) => ({ who, at: item.at, quote: item.quote, revision: typeof item.revision === "string" ? item.revision : null }));

// The string a text is inside at position p, read from its start: "" or the quote character that opened it.
function openAt(s, p) {
  let quote = "", escaped = false;
  for (let k = 0; k < p; k++) {
    const c = s[k];
    if (quote) { if (escaped) escaped = false; else if (c === "\\") escaped = true; else if (c === quote) quote = ""; }
    else if (c === "'" || c === '"' || c === "`") quote = c;
  }
  return quote;
}
// A quote stands at its place when its words, spaces aside, begin on the lines it names and run on from there, and
// where the file is inside a string, its spaces there are the file's too. A quote may begin inside a string, or after
// an apostrophe in prose: where it begins is read from the file, not from the quote. In a JSON file the words are
// compared as the file escapes them and as they read.
function standsAt(lines, p, quote, json) {
  const want = String(quote).replace(/\s+/g, "");
  if (!want || p.from < 1 || p.from > lines.length) return false;
  const lines0 = lines.slice(p.from - 1, p.to).join(""), window = lines.slice(p.from - 1, p.to + Math.max(quote.split("\n").length, 1) + 20).join("");
  const unescape = (s) => s.replace(/\\(["\\/])/g, "$1").replace(/\\n/g, "");
  for (const as of json ? [(s) => s, unescape] : [(s) => s]) {
    const text = as(window), named = as(lines0).length, at = [];
    let bare = "";
    for (let k = 0; k < text.length; k++) if (!/\s/.test(text[k])) { bare += text[k]; at.push(k); }
    for (let i = bare.indexOf(want); i >= 0 && at[i] < named; i = bare.indexOf(want, i + 1)) {
      const open = openAt(text, at[i]);
      if (strip(text.slice(at[i]), open).startsWith(strip(String(quote).trim(), open))) return true;
    }
  }
  return false;
}

// Each quote read at its place: beside the record (the task, the discussion, the logs) and in the repository at the
// reviewed commit; it passes where it stands in either. A source at another revision, a place marked `(base)` and a
// task id or a URL are not read. What does not stand is a mismatch; a removed line cited without `(base)` is accepted
// and named; a place that reads like a file and is none, or a place in another form, is named too.
export function checkQuotes(review, { roots, diffFiles = [], heads = [] }) {
  const result = { checked: 0, skipped: 0, mismatches: [], base: [], missing: [] };
  const readers = roots.map(({ root, sha }) => reader(path.resolve(root), sha));
  const inDiff = (p) => diffFiles.find((f) => f.path === p) ?? (() => { const hits = diffFiles.filter((f) => f.path.endsWith("/" + p)); return hits.length === 1 ? hits[0] : null; })();
  for (const q of quotedPlaces(review)) {
    if (/\(base\)\s*$/.test(q.at) || (q.revision && !heads.some((h) => h && sameRevision(q.revision, h)))) { result.skipped++; continue; }
    const p = placeOf(q.at);
    if (!p) { if (/:L?\d+/.test(q.at) && looksLikeFile(q.at.split(":")[0])) result.missing.push({ who: q.who, at: q.at, why: "form" }); result.skipped++; continue; }
    const file = inDiff(p.path), paths = [p.path, ...(file && file.path !== p.path ? [file.path] : [])];
    const found = readers.flatMap((read) => paths.map((rel) => read(rel))).filter(Boolean);
    // a line the diff removes, cited by its old number without "(base)": in a file that stays or in one deleted
    const removed = file && file.hunks.flat().filter((l) => l.kind === "del" && l.old >= p.from && l.old <= p.to + 20).sort((a, b) => a.old - b.old);
    const wasRemoved = () => removed?.length && standsAt(Object.assign([], ...removed.map((l) => ({ [l.old - 1]: l.text }))), p, q.quote, false);
    if (!found.length) {
      if (wasRemoved()) { result.checked++; result.base.push({ who: q.who, at: q.at }); continue; }
      if (looksLikeFile(p.path)) result.missing.push({ who: q.who, at: q.at, why: "file" });
      result.skipped++; continue;
    }
    result.checked++;
    if (found.some((lines) => standsAt(lines, { ...p, path: paths[0] }, q.quote, /\.json$/i.test(p.path)))) continue;
    if (wasRemoved()) { result.base.push({ who: q.who, at: q.at }); continue; }
    result.mismatches.push({ who: q.who, at: q.at, quote: q.quote, line: found[0][p.from - 1] ?? null });
  }
  return result;
}

// The entry points a line of code makes: a definition, the case of a dispatch, the event a listener takes, a handler
// assigned, a route. Patterns for JavaScript and TypeScript first, with Python and Go definitions; nothing here
// understands the code, and a type's member is not taken for a handler.
const KEYWORDS = new Set(["if", "for", "while", "switch", "catch", "function", "return", "else", "do", "try", "with", "new", "typeof", "await", "constructor"]);
const DEFINITIONS = [
  /\bfunction\s*\*?\s*([A-Za-z_$][\w$]*)\s*(?:<[^>]*>)?\s*\(/,
  /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*(?::[^=]+)?=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*(?::\s*[^=]+)?=>|[A-Za-z_$][\w$]*\s*=>)/,
  /^\s*(?:export\s+)?(?:(?:public|private|protected|static|readonly|async|override|abstract|get|set)\s+)*([A-Za-z_$][\w$]*)\s*(?:<[^>]*>)?\s*\([^)]*\)\s*(?::\s*[^={;]+)?\{\s*$/,
  /^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/,
  /^\s*func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)\s*\(/,
];
const MARKS = [
  ["case", /\bcase\s+(["'`][^"'`]+["'`]|[A-Za-z_$][\w$.]*)\s*:/],
  ["listener", /\b(?:addEventListener|on|once)\(\s*(["'`][^"'`]+["'`])/],
  ["handler", /\b(on[A-Z]\w*)\s*=\s*[{(\w]/],
  ["route", /\b(?:app|router|server)\.(?:get|post|put|patch|delete|all|use)\(\s*(["'`][^"'`]+["'`])/],
];
const unquote = (s) => s.replace(/^["'`]|["'`]$/g, "");
const definitionIn = (text) => { for (const re of DEFINITIONS) { const m = re.exec(text); if (m && !KEYWORDS.has(m[1])) return m[1]; } return null; };
const indentOf = (text) => /^\s*/.exec(text)[0].replace(/\t/g, "  ").length;
const COMMENT = /^\s*(?:\/\/|#|\*|\/\*)/;
// Production code only: a test asserts behaviour and is evidence for a route, not a step of it; docs and config run nothing.
const running = (p) => purposeOfPath(p) === "production";

// Where a name is code, not prose: outside a string (inside a template's `${…}` it is code again) and before a comment.
function inCode(t, at, hash) {
  let q = null;
  const nest = [];
  for (let i = 0; i < at; i++) {
    const c = t[i];
    if (q) {
      if (c === "\\") { i++; continue; }
      if (q === "`" && c === "$" && t[i + 1] === "{") { nest.push(0); q = null; i++; continue; }
      if (c === q) q = null;
      continue;
    }
    if ((c === "/" && (t[i + 1] === "/" || t[i + 1] === "*")) || (hash && c === "#")) return false;
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (nest.length && c === "{") nest[nest.length - 1]++;
    else if (nest.length && c === "}") { if (nest[nest.length - 1] === 0) { nest.pop(); q = "`"; } else nest[nest.length - 1]--; }
  }
  return q === null;
}
// The calls on a line, in code, one for each name: a line may call two changed functions.
function callsIn(t, hash) {
  if (COMMENT.test(t)) return [];
  const names = new Set();
  return [...t.matchAll(CALL.re)].filter((m) => inCode(t, m.index, hash) && !names.has(m[2]) && names.add(m[2]));
}
const CALL = { re: null };
// The modules a file imports, by the path it names them by, across lines: `from "./a.js"`, `require("./a")`,
// `import("./a.js")`, Python's `from pkg.a import` and `import pkg.a`, Go's import paths.
function importsOf(text, file) {
  if (/\.go$/.test(file)) return [...text.matchAll(/\bimport\s*(?:\(([^)]*)\)|("[^"]+"))/g)].flatMap((m) => [...(m[1] ?? m[2]).matchAll(/"([^"]+)"/g)].map((x) => x[1]));
  if (/\.py$/.test(file)) return [...text.matchAll(/^\s*(?:from\s+([.\w]+)\s+import\b|import\s+([.\w]+))/gm)].map((m) => (m[1] ?? m[2]).replace(/\./g, "/"));
  return [...text.matchAll(/\b(?:from|import|require)\s*\(?\s*["'`]([^"'`]+)["'`]/g)].map((m) => m[1]);
}
// The statements that import names, across lines, where a name imported through an index or a package shows.
const importStatements = (text) => [...text.matchAll(/\bimport\b[^;]*?\bfrom\s*["'`][^"'`]+["'`]|\b(?:const|let|var)\s*\{[^}]*\}\s*=\s*require\s*\(|^\s*from\s+[.\w]+\s+import\s+(?:\([^)]*\)|[^\n]+)/gms)].map((m) => m[0]);
// Source files in languages whose imports are not read here: a call in one counts; a patch, a log or data is no code.
const CODE = /\.(?:rb|java|kt|kts|scala|rs|c|cc|cpp|cxx|h|hpp|cs|php|swift|m|mm|dart|ex|exs|erl|clj|lua|pl|sh|vue|svelte)$/;
const wordIn = (w, text) => new RegExp(`(?<![\\w$])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$])`).test(text);
// A call in another file reaches the changed function only when that file imports the function's file, or names the
// function in an import; a file that defines the name itself calls its own. A member call, `m.total(`, reaches it from a
// file that imports its file, or from that file itself. In Go a call reaches it from the same package, or, qualified,
// from a file importing that package. Calls through a renamed default import are not followed.
const stemOf = (f) => path.posix.basename(f).replace(/\.[^.]+$/, "");
// Whether an import in file p, by the path it is written with, names the file home: a relative path resolved from p, so
// a copy of the module elsewhere imports its own copy; a package path or a Python module by its last part.
function refersTo(p, spec, home) {
  const bare = (f) => f.replace(/\.[^./]+$/, ""), homeStem = stemOf(home), homeDir = path.posix.basename(path.posix.dirname(home));
  if (/^\.\.?\//.test(spec) && !/\.py$/.test(p)) { const at = bare(path.posix.normalize(path.posix.join(path.posix.dirname(p), spec))); return at === bare(home) || (homeStem === "index" && at === path.posix.dirname(home)); }
  const s = stemOf(spec); return s === homeStem || (homeStem === "index" && s === homeDir) || (/\.go$/.test(p) && s === homeDir);
}
// The names a file gives the module home as a whole: `import * as m`, a default import, `const m = require(...)`,
// Python's `import pkg.mod as m` and `from pkg import mod`, Go's package name.
function bindingsOf(text, p, home) {
  const out = new Set();
  if (/\.go$/.test(p)) {
    for (const spec of importsOf(text, p)) if (refersTo(p, spec, home)) out.add(path.posix.basename(spec));
    for (const m of text.matchAll(/^\s*(?:import\s+)?([A-Za-z_]\w*)\s+"([^"]+)"/gm)) if (refersTo(p, m[2], home)) out.add(m[1]);
    return out;
  }
  if (/\.py$/.test(p)) {
    for (const m of text.matchAll(/^\s*import\s+([\w.]+)(?:\s+as\s+(\w+))?/gm)) if (stemOf(m[1].replace(/\./g, "/")) === stemOf(home)) out.add(m[2] ?? m[1]);
    for (const m of text.matchAll(/^\s*from\s+[\w.]+\s+import\s+\(?([^)\n]+)/gm)) for (const part of m[1].split(",")) { const [n, as] = part.trim().split(/\s+as\s+/); if (n === stemOf(home)) out.add(as ?? n); }
    return out;
  }
  for (const s of importStatements(text)) {
    const spec = /["'`]([^"'`]+)["'`]\s*$/.exec(s)?.[1];
    if (!spec || !refersTo(p, spec, home)) continue;
    const ns = /\*\s*as\s+([A-Za-z_$][\w$]*)/.exec(s)?.[1], own = /^import\s+(?:type\s+)?([A-Za-z_$][\w$]*)\s*(?:,|from\b)/.exec(s)?.[1];
    if (ns) out.add(ns);
    if (own) out.add(own);
  }
  for (const m of text.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*require\s*\(\s*["'`]([^"'`]+)["'`]/g)) if (refersTo(p, m[2], home)) out.add(m[1]);
  return out;
}
// Whether the definition of name at line k is what its file offers others: marked export, listed in an export or
// module.exports, a Go name in capitals, a Python name without a leading underscore; in other languages, any.
function exported(lines, k, name, file) {
  if (/\.(?:[cm]?[jt]sx?)$/.test(file)) {
    if (/^\s*export\b/.test(lines[k - 1] ?? "")) return true;
    const e = name.replace(/[$]/g, "\\$"), text = lines.join("\n");
    return new RegExp(`export\\s*\\{[^}]*(?<![\\w$])${e}(?![\\w$])`).test(text) || new RegExp(`\\bexports\\.${e}\\s*=|module\\.exports\\s*=\\s*\\{[^}]*(?<![\\w$])${e}(?![\\w$])`).test(text);
  }
  if (/\.go$/.test(file)) return /^[A-Z]/.test(name);
  if (/\.py$/.test(file)) return !name.startsWith("_");
  return true;
}
function reaches(p, name, qualifier, home, textOf) {
  const lines = textOf(p), text = lines.join("\n"), owner = qualifier.slice(0, -1);
  // a member call is the function's only through the module's own name — `m.total(` after `import * as m`, a default
  // import or a require of the module, a Go package — or `this.`/`self.` in its own file; `seen.add(` is a Set's
  if (qualifier) return p === home ? owner === "this" || owner === "self" : bindingsOf(text, p, home).has(owner);
  if (p === home) return true;
  const importsHome = importsOf(text, p).some((spec) => refersTo(p, spec, home));
  if (/\.go$/.test(p)) return path.posix.dirname(p) === path.posix.dirname(home);
  if (lines.some((t) => definitionIn(t) === name)) return false;
  if (!/\.(?:[cm]?[jt]sx?|py)$/.test(p)) return CODE.test(p);
  // a name imported from another module of this repository by its relative path is that module's; one imported through
  // an index or a package may be the changed function
  const elsewhere = (s) => { const spec = /["'`]([^"'`]+)["'`]/.exec(s)?.[1] ?? ""; return /^\.\.?\//.test(spec) && !/\.py$/.test(p) && stemOf(spec) !== "index" && !/\/$|^\.\.?$/.test(spec); };
  return importsHome || importStatements(text).some((s) => wordIn(name, s) && !elsewhere(s));
}

// The last line of the definition at line k: the line that closes it at its own indentation, or, where the language
// closes by indentation, the last line indented deeper. A one-line definition ends where it starts.
function endOf(lines, k) {
  const depth = indentOf(lines[k - 1] ?? "");
  let last = k;
  for (let j = k + 1; j <= lines.length; j++) {
    const t = lines[j - 1];
    if (!t.trim()) continue;
    if (indentOf(t) > depth) { last = j; continue; }
    return /^\s*[}\])]/.test(t) ? j : last;
  }
  return last;
}
// The definition that encloses line n, found upward: the first line at a lower indentation that defines a function and
// runs past n. A block at a lower indentation that is no definition — an object, a class, a call — encloses the line
// instead, and the search goes on above it; at the top level it stops.
function enclosingOf(lines, n) {
  const own = lines[n - 1] ?? "";
  let depth = own.trim() ? indentOf(own) : Infinity;
  for (let k = n - 1; k >= 1 && depth > 0; k--) {
    const text = lines[k - 1];
    if (!text?.trim() || COMMENT.test(text) || indentOf(text) >= depth) continue;
    const name = definitionIn(text), to = name ? endOf(lines, k) : 0;
    if (!name || to < n) { depth = indentOf(text); continue; }
    return { k, name, text, to };
  }
  return null;
}
// A call's function: a route that passes through the function a call is in passes through the call.
const within = (lines, n) => { const def = enclosingOf(lines ?? [], n); return def ? { in: [def.k, def.to] } : {}; };
// A candidate's lines: a function from its definition to its end, a call the function it is in, anything else its one
// line.
const spanOf = (c) => {
  const p = placeOf(c.at);
  if (!p) return null;
  if (Array.isArray(c.in)) return { path: p.path, from: Math.min(p.from, c.in[0]), to: Math.max(p.from, c.in[1]) };
  return { ...p, to: Math.max(p.from, Number.isInteger(c.to) ? c.to : p.from) };
};
const overlaps = (a, b) => Boolean(a && b && a.path === b.path && a.from <= b.to && b.from <= a.to);

export function candidatesOf(files, checkout, { perName = 12, calls = 120 } = {}) {
  const found = [], seen = new Set(), touched = new Map(), read = reader(path.resolve(checkout.root), checkout.sha);
  const add = (c) => { const key = `${c.kind}\n${c.name}\n${c.at}`; if (!seen.has(key)) { seen.add(key); found.push(c); } };
  for (const file of files.filter((f) => running(f.path))) {
    const head = read(file.path), isNew = file.status === "A";
    const changesIn = (from, to) => file.hunks.flat().filter((l) => l.kind === "add" && l.new >= from && l.new <= to).map(address);
    for (const hunk of file.hunks) {
      for (const line of hunk.filter((l) => l.kind === "add")) {
        const name = definitionIn(line.text);
        if (name) {
          // a helper defined inside another function is reached through it, and a new file is entered by what it
          // exports: such a helper is kept as `inner`, no entry point, but code the change reaches
          const to = head ? endOf(head, line.new) : line.new;
          const inner = head && (enclosingOf(head, line.new) || (isNew && !exported(head, line.new, name, file.path)));
          add({ kind: inner ? "inner" : "function", name, at: `${file.path}:${line.new}`, to, quote: line.text.trim().slice(0, 160), changes: changesIn(line.new, to) });
          continue;
        }
        for (const [kind, re] of MARKS) { const m = re.exec(line.text); if (m) { add({ kind, name: unquote(m[1]), at: `${file.path}:${line.new}`, quote: line.text.trim().slice(0, 160) }); break; } }
      }
      // the definition that encloses each change, found upward in the file at the reviewed commit: a change to a
      // function's body changes the function, so its callers are where the change is felt
      if (!head || isNew) continue;
      // Each keeps the changes it encloses, so a block that is a step follows the function its lines are in.
      const near = new Map();
      for (const l of hunk.filter((l) => l.kind !== "ctx")) {
        const n = l.kind === "add" ? l.new : (hunk.find((x) => x.kind !== "del" && (x.old ?? 0) > l.old)?.new ?? l.old);
        if (!near.has(n)) near.set(n, []);
        near.get(n).push(address(l));
      }
      for (const [n, changes] of near) {
        let def = enclosingOf(head, n);
        for (let up = def && enclosingOf(head, def.k); up; up = enclosingOf(head, up.k)) def = up;
        if (!def) continue;
        const at = `${file.path}:${def.k}`, had = found.find((c) => c.kind === "function" && c.name === def.name && c.at === at);
        if (had) had.changes = [...new Set([...(had.changes ?? []), ...changes])];
        else add({ kind: "function", name: def.name, at, to: def.to, quote: def.text.trim().slice(0, 160), changes });
        if (def.name.length >= 3) touched.set(def.name, at);
      }
    }
    for (const c of found.filter((c) => c.kind === "function" && c.at.startsWith(file.path + ":") && c.name.length >= 3)) touched.set(c.name, c.at);
  }
  // The callers of each function the change touches, in the repository's production files at the reviewed commit.
  if (checkout.sha && touched.size) {
    const names = [...touched.keys()].map((n) => n.replace(/\$/g, "\\$"));
    const r = git(checkout.root, ["grep", "-n", "-I", "--full-name", "-w", "-E", names.join("|"), checkout.sha, "--"]);
    // a call: the name, or a member of one object, `m.total(`, `this.save(`; never one deeper in a chain
    CALL.re = new RegExp(`(?<![\\w$.])((?:[A-Za-z_$][\\w$]*\\.)?)(${names.join("|")})\\s*\\(`, "g");
    const per = new Map();
    const rows = (r.status === 0 ? r.stdout.split("\n") : []).map(grepRow).filter((m) => m && running(m[1]));
    const added = new Set(files.flatMap((f) => f.hunks.flat().filter((l) => l.kind === "add").map((l) => `${f.path}:${l.new}`)));
    const hits = rows.filter((m) => !added.has(`${m[1]}:${m[2]}`)).flatMap((m) => callsIn(m[3], /\.py$/.test(m[1])).map((hit) => ({ m, hit }))).filter(({ m, hit }) => definitionIn(m[3]) !== hit[2]);
    read.many(hits.map(({ m }) => m[1]));
    const textOf = (p) => read(p) ?? [];
    let total = 0;
    for (const { m, hit } of hits) {
      if (total >= calls) break;
      const name = hit[2], atCall = `${m[1]}:${m[2]}`;
      if ((per.get(name) ?? 0) >= perName || touched.get(name) === atCall || !reaches(m[1], name, hit[1], touched.get(name).replace(/:\d+$/, ""), textOf)) continue;
      add({ kind: "call", name, at: atCall, quote: m[3].trim().slice(0, 160), ...within(textOf(m[1]), +m[2]) }); per.set(name, (per.get(name) ?? 0) + 1); total++;
    }
    // Calls through a name the importing file gives the function: its default import, or `{ total as t }`. The files
    // that mention the module's name are read, and only an import that names the module counts.
    const homes = new Map();
    for (const [name, at] of touched) {
      const home = at.replace(/:\d+$/, "");
      if (!/\.(?:[cm]?[jt]sx?)$/.test(home)) continue;
      const e = name.replace(/[$]/g, "\\$"), text = (read(home) ?? []).join("\n");
      const isDefault = new RegExp(`export\\s+default\\s+(?:async\\s+)?(?:function\\s*\\*?\\s*)?${e}\\b|export\\s+default\\s+${e}\\s*;?\\s*$|export\\s*\\{[^}]*\\b${e}\\s+as\\s+default\\b`, "m").test(text);
      if (!homes.has(home)) homes.set(home, []);
      homes.get(home).push({ name, isDefault, e });
    }
    for (const [home, fns] of homes) {
      if (total >= calls) break;
      const listed = git(checkout.root, ["grep", "-l", "-I", "-F", stemOf(home), checkout.sha, "--"]);
      const users = (listed.status === 0 ? listed.stdout.split("\n") : []).map((l) => l.replace(/^[^:]+:/, "")).filter((p) => p && p !== home && running(p) && /\.(?:[cm]?[jt]sx?)$/.test(p));
      read.many(users);
      for (const p of users) {
        const lines = read(p) ?? [], aliases = new Map();
        for (const s of importStatements(lines.join("\n"))) {
          const spec = /["'`]([^"'`]+)["'`]\s*$/.exec(s)?.[1];
          if (!spec || !refersTo(p, spec, home)) continue;
          const own = /^import\s+(?:type\s+)?([A-Za-z_$][\w$]*)\s*(?:,|from\b)/.exec(s)?.[1];
          for (const f of fns) {
            if (f.isDefault && own && own !== f.name) aliases.set(own, f.name);
            const as = new RegExp(`(?<![\\w$])${f.e}\\s+as\\s+([A-Za-z_$][\\w$]*)`).exec(s)?.[1];
            if (as && as !== f.name) aliases.set(as, f.name);
          }
        }
        if (!aliases.size) continue;
        const re = new RegExp(`(?<![\\w$.])(${[...aliases.keys()].map((a) => a.replace(/[$]/g, "\\$")).join("|")})\\s*\\(`, "g");
        lines.forEach((t, k) => {
          if (total >= calls || COMMENT.test(t) || /^\s*import\b/.test(t) || added.has(`${p}:${k + 1}`)) return;
          for (const m of t.matchAll(re)) {
            const name = aliases.get(m[1]);
            if (total >= calls) break;
            if (!inCode(t, m.index, false) || !name || definitionIn(t) === m[1] || (per.get(name) ?? 0) >= perName) continue;
            add({ kind: "call", name, at: `${p}:${k + 1}`, quote: t.trim().slice(0, 160), ...within(lines, k + 1) }); per.set(name, (per.get(name) ?? 0) + 1); total++;
          }
        });
      }
    }
  }
  return found;
}

// A candidate a route follows: its line, or a change it encloses, falls in a block that is a step; a step's place lies in
// its lines — a function's from its definition to its end, a call's the function it is in; or the route's words name a
// place in them. A function, a case, a listener, a handler or a route is followed too when the route names it as code,
// in backticks or in a step's quoted line; a call by its place only.
export function onRoute(c, review, owner) {
  const p = placeOf(c.at), routes = Array.isArray(review.routes) ? review.routes : [];
  const blocks = new Set([p && owner?.get(`${p.path}\n+${p.from}`), ...(p ? c.changes ?? [] : []).map((a) => owner?.get(`${p.path}\n${a}`))].filter((b) => b !== undefined));
  const span = spanOf(c), same = (at) => overlaps(placeOf(at), span);
  const text = (r) => [r.title, ...(r.steps ?? []).flatMap((s) => [s.role, s.via, s.value]), ...(r.links ?? []).map((l) => l.via)].filter((x) => typeof x === "string").join("\n");
  const code = (r) => [...text(r).matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("\n") + "\n" + (r.steps ?? []).map((s) => s.quote ?? "").join("\n");
  const named = (hay) => new RegExp(`(?<![\\w$-])${c.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$-])`).test(hay);
  return routes.some((r) => (r.steps ?? []).some((s) => blocks.has(s.block - 1) || (s.at && same(s.at)))
    || [...text(r).matchAll(/([\w./-]+:\d+(?:-\d+)?)/g)].some((m) => same(m[1])) || (c.kind !== "call" && named(code(r))));
}

// The places in the repository's tracked text files at the reviewed commit that cite a line the diff adds, or a line
// past the end of a file of the diff, as `path:line` or `path:line-line`; a line the diff adds cites nothing outside it.
// One search, at the commit, for the base names of the diff's files, each followed by a colon; a token's path names a
// file when it is that tracked path or a tail of exactly one at a `/`. A citation keeps its line as its quote, and in a
// page the section it stands in, from its heading to the line before the next, where a place of the record follows it;
// one past the end keeps the file's length. Callers are not listed without a commit, nor are these: null then. `limit` bounds the list,
// as `perName` and `calls` bound the candidates, and `more` counts what it left out.
export function citationsOf(files, checkout, { limit = 2000 } = {}) {
  if (!checkout.sha) return null;
  const tree = git(checkout.root, ["ls-tree", "-r", "-z", "--name-only", checkout.sha]);
  const bases = [...new Set(files.map((f) => path.posix.basename(f.path)))];
  const hits = git(checkout.root, ["grep", "-z", "-n", "-I", "-F", "--full-name", ...bases.flatMap((b) => ["-e", `${b}:`]), checkout.sha, "--"]);
  let unconfirmed = false;
  for (const [name, result, statuses] of [["ls-tree", tree, [0]], ["grep", hits, [0, 1]]]) {
    if (result.error || result.signal || !statuses.includes(result.status) || result.stderr) {
      console.error(`warning: citation search not confirmed: git ${name} status ${result.status}${result.signal ? `, signal ${result.signal}` : ""}${result.error ? `, ${result.error}` : ""}${result.stderr ? `\n${result.stderr.trimEnd()}` : ""}`);
      unconfirmed = true;
    }
  }
  if (unconfirmed) return null;
  const tracked = tree.stdout.split("\0").filter(Boolean), read = reader(path.resolve(checkout.root), checkout.sha), named = new Map();
  const fileOf = (p) => { if (!named.has(p)) { const all = tracked.filter((t) => t === p || t.endsWith(`/${p}`)); named.set(p, all.length === 1 ? all[0] : null); } return named.get(p); };
  const inDiff = new Set(files.map((f) => f.path)), added = new Set(files.flatMap((f) => f.hunks.flat().filter((l) => l.kind === "add").map((l) => `${f.path}:${l.new}`)));
  const token = new RegExp(`([\\w.@/-]*(?:${bases.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})):(\\d+)(?:-(\\d+))?`, "g");
  // With -z, Git separates the revision:path and line number with NULs, then ends the text with a newline.
  const rows = [], output = hits.stdout, prefix = `${checkout.sha}:`;
  for (let at = 0; at < output.length;) {
    const endPath = output.indexOf("\0", at), endNumber = output.indexOf("\0", endPath + 1), endText = output.indexOf("\n", endNumber + 1);
    const name = endPath < 0 ? "" : output.slice(at, endPath), n = endNumber < 0 ? "" : output.slice(endPath + 1, endNumber);
    if (endPath < 0 || endNumber < 0 || endText < 0 || !name.startsWith(prefix) || !/^[1-9]\d*$/.test(n)) {
      console.error("warning: citation search not confirmed: git grep returned incomplete or unrecognised output");
      return null;
    }
    const rel = name.slice(prefix.length);
    if (!added.has(`${rel}:${n}`)) rows.push([null, rel, n, output.slice(endNumber + 1, endText)]);
    at = endText + 1;
  }
  if (hits.status === 0 && !output.length) {
    console.error("warning: citation search not confirmed: git grep returned no output with status 0");
    return null;
  }
  const length = (p) => { const lines = read(p); return lines && (lines.at(-1) === "" ? lines.length - 1 : lines.length); };
  // A page's headings: a citation's section runs from the one above it to the next.
  const headings = new Map(), sectionOf = (p, n) => {
    if (!headings.has(p)) headings.set(p, (read(p) ?? []).flatMap((t, k) => HEADING.test(t) ? [k + 1] : []));
    const all = headings.get(p), next = all.find((h) => h > n);
    return [all.filter((h) => h <= n).at(-1) ?? 1, (next ?? length(p) + 1) - 1];
  };
  const required = [...new Set(rows.flatMap((m) => [m[1], ...[...m[3].matchAll(token)].map((t) => fileOf(t[1])).filter((p) => p && inDiff.has(p))]))];
  read.many(required);
  for (const rel of required) if (!read(rel)) {
    console.error(`warning: citation search not confirmed: git cat-file could not read ${rel}: ${read.diagnostic(rel) ?? "no output"}`);
    return null;
  }
  const citations = [], seen = new Set();
  let more = 0;
  for (const [, at, n, text] of rows) for (const t of text.matchAll(token)) {
    const file = fileOf(t[1]), from = +t[2], to = Math.max(from, +(t[3] ?? t[2])), size = file && inDiff.has(file) ? length(file) : null;
    if (size === null) continue;
    let adds = false;
    for (let k = from; k <= Math.min(to, size) && !adds; k++) adds = added.has(`${file}:${k}`);
    const cites = `${file}:${from}${to > from ? `-${to}` : ""}`, key = `${at}:${n}\n${cites}`;
    if ((!adds && from <= size) || seen.has(key)) continue;
    seen.add(key);
    if (citations.length >= limit) { more++; continue; }
    citations.push({ at: `${at}:${n}`, cites, quote: text.trim().slice(0, 160), ...(purposeOfPath(at) === "docs" ? { in: sectionOf(at, +n) } : {}), ...(adds ? {} : { beyond: true, lines: size }) });
  }
  if (read.failed()) return null;
  return { citations, more };
}

// The places outside the diff that `ground` found citing its lines, each with its citing file and marked whether the
// record follows it: a place the record claims (an `at`, as placesIn takes them) lies in the citing file and overlaps
// the citation's section, from its heading to the next, or its line where it has none; or a coverage statement names in
// backticks the citing file, or a directory that holds it when the citing file lies under a `research/` path segment
// (records of past runs, where a directory is named for its many files), as onRoute reads a route's words for a name.
// A directory elsewhere follows nothing: a statement about a folder of live documents is not about each citation. Counted as
// listed, with those found past the limit and not listed; null when `ground` listed none, as it did not before it looked.
export function followedCitations(g, review) {
  if (!Array.isArray(g?.citations)) return null;
  const places = placesIn(review).map(({ item }) => placeOf(item.at)).filter(Boolean);
  const named = (Array.isArray(review.coverageStructured) ? review.coverageStructured : [])
    .flatMap((c) => typeof c?.text === "string" ? [...c.text.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim()).filter(Boolean) : []);
  const list = g.citations.map((c) => {
    const p = placeOf(c?.at ?? ""), span = p && (Array.isArray(c.in) ? { path: p.path, from: c.in[0], to: c.in[1] } : p);
    const followed = Boolean(p) && (places.some((q) => overlaps(q, span)) || named.some((n) => p.path === n || (/(^|\/)research\//.test(p.path) && p.path.startsWith(n.endsWith("/") ? n : `${n}/`))));
    return { at: c?.at, file: p?.path ?? c?.at, cites: c?.cites, quote: c?.quote ?? "", in: Array.isArray(c?.in) ? c.in : null, beyond: c?.beyond === true, lines: Number.isInteger(c?.lines) ? c.lines : null, followed };
  });
  return { found: list.length, files: new Set(list.map((c) => c.file)).size, beyond: list.filter((c) => c.beyond).length,
    more: Number.isInteger(g.citations_more) ? g.citations_more : 0, list };
}

// Recognize one shape only: the closed argv loop of rnd's check.mjs (and the skill checkers written like it). Any other
// parser is unread and left to the reviewer. A usage string or a collection of flag literals alone is not evidence that
// other options fail.
function closedOptions(lines) {
  const loop = /^\s*for \(let args = process\.argv\.slice\(2\), i = 0; i < args\.length; i\+\+\) \{$/;
  const option = /^\s*if \((.+)\) option\[args\[i\]\.slice\(2\)\] = args\[\+\+i\] \?\? "";$/;
  const reject = /^\s*const unknown = dirs\.find\(\(d\) => d\.startsWith\("-"\)\);$/;
  const start = lines.findIndex((line) => loop.test(line));
  if (start === -1) return null;
  const condition = option.exec(lines[start + 1] ?? "")?.[1];
  if (!condition || lines[start + 2]?.trim() !== "else dirs.push(args[i]);" || lines[start + 3]?.trim() !== "}") return null;
  const guard = lines.findIndex((line, i) => i > start && reject.test(line));
  if (guard === -1 || !/^\s*if \(unknown\) usage\(/.test(lines[guard + 1] ?? "")) return null;
  const usage = lines.findIndex((line, i) => i > start && /^\s*const usage = \(\w+\) => \{$/.test(line));
  if (usage === -1 || usage > guard || !/^\s*process\.exit\(2\);\s*\};/m.test(lines.slice(usage, guard).join("\n"))) return null;
  const options = condition.split(/\s+\|\|\s+/).map((part) => /^args\[i\] === "(--[a-z][\w-]*)"$/.exec(part)?.[1]);
  return options.every(Boolean) ? { options, line: start + 2 } : null;
}

const skillFolder = (name) => /^((?:.*\/)?skills\/[^/]+)\//.exec(name)?.[1];
const markdownPage = /\.md$/i;
const jsEntry = /\.[cm]?js$/;

// Literal words only. An unquoted # at the start of a word ends the shell example.
function literalArgs(command) {
  const words = [], word = /\s*((?:"[^"]*"|'[^']*'|[^\s"'])+)/gy;
  for (let m; (m = word.exec(command));) {
    if (m[1].startsWith("#")) return words;
    if (/[;&|$\\`]/.test(m[1])) return null;
    words.push(m[1]);
    if (word.lastIndex === command.length) return words;
  }
  return null;
}

function optionWords(args, options) {
  const flags = new Set();
  for (let k = 0; k < args.length; k++) {
    const arg = args[k].replace(/^(['"])(.*)\1$/, "$2");
    if (/^--[a-z][\w-]*(?:=.*)?$/.test(arg)) flags.add(arg);
    if (options.includes(arg)) k++;
  }
  return [...flags];
}

// Inspect documented calls in the skill whose page or script changed. The closed
// parser also supplies the script card's accepted options, separate from each invocation.
export function cliEvidenceOf(files, checkout) {
  const changed = new Map(files.filter((f) => markdownPage.test(f.path) || jsEntry.test(f.path)).map((f) => [f.path,
    new Set(f.hunks.flat().filter((l) => l.kind === "add").map((l) => l.new))]));
  const skills = [...new Set([...changed.keys()].map(skillFolder).filter(Boolean))];
  const mismatches = [], contracts = new Map();
  if (!skills.length) return { mismatches, contracts };
  let pages = [...changed.keys(), ...skills.map((folder) => `${folder}/SKILL.md`)];
  if (checkout.sha) {
    const tree = git(checkout.root, ["ls-tree", "-r", "-z", "--name-only", checkout.sha, "--", ...skills]);
    if (tree.status !== 0 || tree.stderr) return { mismatches, contracts };
    pages = tree.stdout.split("\0");
  }
  const read = reader(path.resolve(checkout.root), checkout.sha), parsers = new Map();
  const docs = [...new Set(pages)].filter((name) => markdownPage.test(name) && skills.includes(skillFolder(name)));
  read.many(docs);
  const inspect = (script, parser, source, args) => {
    const { at, quote } = source;
    for (const flag of optionWords(args, parser.options).filter((flag) => !parser.options.includes(flag))) {
      mismatches.push({ at, quote, flag, scriptAt: `${script}:${parser.line}`, options: parser.options });
    }
  };
  for (const name of docs) {
    const calls = [], additions = [];
    let step = null, last = null;
    const lines = read(name) ?? [];
    for (const [i, line] of lines.entries()) {
      const trimmed = line.trim(), numbered = /^(\d+)\.\s+(?:\*\*([^*]+)\*\*)?/.exec(trimmed);
      if (numbered) step = { number: numbered[1], title: numbered[2] ?? null };
      if (numbered || !trimmed || /^(?:#{1,6}\s|```)/.test(trimmed)) last = null;
      if (/^#{1,6}\s/.test(trimmed)) step = null;
      const at = `${name}:${i + 1}`, edited = changed.get(name)?.has(i + 1);
      // rnd writes this immediately after the command it modifies, in the same paragraph or numbered step.
      const addition = /^When\b.*\badd `(--[a-z][\w-]* <[\w-]+>)` to this command(?: and step (\d+)'s)?\.$/.exec(trimmed);
      if (addition && last) additions.push({ call: last, also: addition[2], at, quote: trimmed, edited, args: addition[1].split(" ") });
      const inline = [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      for (const code of inline.length && !/^node\s/.test(trimmed) ? inline : [trimmed]) {
        const quote = code.trim(), call = /^(node\s+(?:"<skill-dir>\/([^"]+)"|'<skill-dir>\/([^']+)'|<skill-dir>\/([^\s]+)))\s+(.+)$/.exec(quote);
        if (!call) continue;
        last = null;
        const entry = call[2] ?? call[3] ?? call[4];
        if (!/^scripts\/(?:[\w.-]+\/)*[\w.-]+\.[cm]?js$/.test(entry) || entry.split("/").includes("..")) continue;
        const args = literalArgs(call[5]);
        if (!args) continue;
        const script = `${skillFolder(name)}/${entry}`;
        if (!changed.has(name) && !changed.has(script)) continue;
        if (!parsers.has(script)) parsers.set(script, closedOptions(read(script) ?? []));
        if (!parsers.get(script)) continue;
        const command = [call[1], ...args].join(" ");
        last = { at, quote, step, script, command, args, edited, additions: [] };
        calls.push(last);
        if (edited || changed.has(script)) inspect(script, parsers.get(script), last, args);
      }
    }
    for (const addition of additions) {
      const { call, also, at, quote, args, edited } = addition, { script } = call;
      const source = { at, quote };
      call.additions.push(source);
      const other = also ? calls.filter((c) => c.step?.number === also && c.script === script && c !== call) : [];
      if (other.length === 1) other[0].additions.push(source);
      if (edited || call.edited || changed.has(script) || (other.length === 1 && other[0].edited))
        inspect(script, parsers.get(script), source, args);
    }
    for (const { script, at, command, step, additions } of calls) {
      if (!changed.has(script)) continue;
      const parser = parsers.get(script);
      if (!contracts.has(script)) contracts.set(script, { at: `${script}:${parser.line}`, options: parser.options, commands: [] });
      contracts.get(script).commands.push({ at, command, title: step?.title ?? null, additions });
    }
  }
  return { mismatches, contracts };
}

export function followedCliMismatches(ground, review) {
  const issues = [...(Array.isArray(review.findings) ? review.findings : []), ...(Array.isArray(review.questions) ? review.questions : [])]
    .map((item) => placeOf(item?.at)).filter(Boolean);
  return (Array.isArray(ground?.cliMismatches) ? ground.cliMismatches : []).flatMap((m) => {
    const place = placeOf(m?.at), script = placeOf(m?.scriptAt);
    if (!place || !script || typeof m.flag !== "string" || typeof m.quote !== "string" || !Array.isArray(m.options) ||
      !m.options.every((option) => typeof option === "string")) return [];
    return [{ ...m, followed: issues.some((other) => overlaps(place, other)) }];
  });
}

// The places the script found that enter the change: all but the helpers it keeps as `inner`.
export const entriesOf = (candidates) => candidates.filter((c) => c.kind !== "inner");
// The other side of the disagreement: a route's step in production code where the script found no entry point — not
// its line, not a change in a function it found or a helper of the change, not a call at its place. Such a step stands on the review's reading
// alone, which may be right: static search misses calls made through names it cannot see. `of` counts the steps the
// script could have found, those in production code.
export function unseenSteps(review, candidates, owner) {
  const blocks = new Set(), places = [], out = [];
  let of = 0;
  for (const c of candidates) {
    const p = placeOf(c.at);
    if (!p) continue;
    places.push(spanOf(c));
    for (const a of [`+${p.from}`, ...(c.changes ?? [])]) { const b = owner?.get(`${p.path}\n${a}`); if (b !== undefined) blocks.add(b); }
  }
  (Array.isArray(review.routes) ? review.routes : []).forEach((r, i) => (Array.isArray(r.steps) ? r.steps : []).forEach((s, k) => {
    if (Number.isInteger(s.block)) {
      const b = review.blocks?.[s.block - 1];
      if (!b || !running(b.path)) return;
      of++;
      if (!blocks.has(s.block - 1)) out.push({ route: i, step: k, block: s.block, at: b.path });
      return;
    }
    const q = placeOf(s.at ?? "");
    if (!q || !running(q.path)) return;
    of++;
    if (!places.some((p) => overlaps(p, q))) out.push({ route: i, step: k, block: null, at: s.at });
  }));
  return { unseen: out, of };
}

// What `ground` saves beside the record: the diff it read, the checkout's top level and commit, and the candidates.
// `check` reads it back, checks every quote at that commit again and matches the candidates against the routes as they
// stand.
export const GROUND = "ground.json";
export function readGround(review, directory) {
  const file = directory && path.join(directory, GROUND);
  if (!file || !fs.existsSync(file)) return null;
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return { fault: `${GROUND} is not JSON` }; }
}
// The checkout is at the reviewed state when every line the diff adds stands at its number in a file at its commit.
export function driftOf(files, checkout, head) {
  if (head && checkout.sha) {
    const wanted = git(checkout.root, ["rev-parse", "--verify", `${head}^{commit}`]);
    if (wanted.status !== 0) return `the reviewed head ${head} cannot be resolved`;
    if (wanted.stdout.trim() !== checkout.sha) return `the checkout is not at the reviewed head ${head}`;
  }
  const read = reader(path.resolve(checkout.root), checkout.sha);
  for (const file of files) {
    const lines = read(file.path), added = file.hunks.flat().filter((l) => l.kind === "add");
    if (file.status === "D" && lines) return `${file.path} was deleted by the diff but exists in the checkout`;
    if (!added.length) continue;
    if (!lines) return `${file.path} is not in the checkout`;
    const off = added.find((l) => (lines[l.new - 1] ?? null) !== l.text.replace(/\r$/, ""));
    if (off) return `${file.path}:${off.new} reads «${(lines[off.new - 1] ?? "").trim()}», and the diff adds «${off.text.trim()}» there`;
  }
  return null;
}
