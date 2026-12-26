// The page: one standalone, offline HTML file drawn from the record and its saved diff. Its client is
// page/runtime.js and page/page.css, inlined here; decisions.mjs's runtime is handed to it whole, so the page and
// the tests share one owner of the owner's answers. The record travels as one JSON island. The report as a document
// (page/document.mjs) sits in <noscript> elements: a reader without JavaScript reads it, the runtime never builds it.
// The diff's code travels once, as markup: each file's rows sit in their <noscript>, which that reader sees as the
// diff and the runtime reads as text, drawing a file only when it nears the viewport.
import fs from "node:fs";
import { CATALOGS, labelsOf, languageOf } from "./labels.mjs";
import { highlight } from "./highlight.mjs";
import { esc } from "./text.mjs";
import { decisionRuntime } from "./decisions.mjs";
import path from "node:path";
import { edgesOf, hasLanes, isSkillReview, keyOf, laneOf, observationCurrent, phaseMapOf, previousOf, routeMatrix, sameRevision, sourceOf, weightOverview, LANES, PURPOSES, SHOTS } from "./review.mjs";
import { cliMismatchHtml, documentOf, skillComparisonHtml, witnessesHtml } from "./page/document.mjs";

const read = (name) => fs.readFileSync(new URL(`./page/${name}`, import.meta.url), "utf8");
const RUNTIME = read("runtime.js").trim(), STYLE = read("page.css");
const KIND = { add: 1, del: 2, ctx: 0 };

// A place written as "path:12", "path:12-20" or with " (base)", resolved against the diff when its file is in it; a
// place written as a path suffix resolves only when one touched file ends with it.
function placer(files) {
  const index = new Map(files.map((f, i) => [f.path, i]));
  return (at) => {
    if (!at) return null;
    const m = /^(.+?):(\d+)(?:-(\d+))?(\s*\(base\))?$/.exec(String(at).trim());
    if (!m) return { text: at };
    let file = index.get(m[1]);
    if (file === undefined) { const hits = files.map((f, i) => [f.path, i]).filter(([p]) => p.endsWith("/" + m[1])); if (hits.length === 1) file = hits[0][1]; }
    return { text: at, file: file ?? null, line: +m[2], end: m[3] ? +m[3] : +m[2], base: Boolean(m[4]) };
  };
}

// One order of the files for every view of the diff, the tree's: a directory's subdirectories first, then its files,
// names compared as people read numbers (m2 before m10). The page draws, walks and finds in it, and so does the reader
// without JavaScript.
function treeOrder(files) {
  const byName = new Intl.Collator("en", { numeric: true }).compare, root = { dirs: new Map(), files: [] };
  files.forEach((f, fi) => {
    let node = root;
    for (const part of f.path.split("/").slice(0, -1)) { if (!node.dirs.has(part)) node.dirs.set(part, { dirs: new Map(), files: [] }); node = node.dirs.get(part); }
    node.files.push(fi);
  });
  const order = [], visit = (node) => {
    for (const name of [...node.dirs.keys()].sort(byName)) visit(node.dirs.get(name));
    order.push(...node.files.sort((a, b) => byName(files[a].path, files[b].path)));
  };
  visit(root);
  return order;
}

// The places a Markdown file's links may name, each at its line on the head side: a heading by its slug, as GitHub
// writes it (a repeated one with -1, -2), and an element by its id.
function anchorsOf(file) {
  if (!/\.mdx?$/i.test(file.path)) return null;
  const anchors = {}, seen = new Map();
  for (const l of file.hunks.flat()) {
    if (l.kind === "del") continue;
    const heading = /^ {0,3}#{1,6}\s+(.*?)\s*#*\s*$/.exec(l.text);
    if (heading) {
      const base = heading[1].toLowerCase().replace(/<[^>]*>/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-"), k = seen.get(base) ?? 0;
      seen.set(base, k + 1);
      anchors[k ? `${base}-${k}` : base] ??= l.new;
    }
    for (const m of l.text.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)) anchors[m[1]] ??= l.new;
  }
  return anchors;
}
// A meaning's witnesses as the page draws them: each address with its lines; the lines themselves only when the diff's
// rows of the file do not hold them all, since the code travels once.
function meaningsOf(meanings, file) {
  if (!meanings) return null;
  const shown = new Set((file?.hunks.flat() ?? []).filter((l) => l.kind !== "del").map((l) => l.new));
  return meanings.map((m) => ({ n: m.n, text: m.text, lines: m.lines, witnesses: m.witnesses.map((w) => {
    const held = Array.from({ length: w.to - w.from + 1 }, (_, k) => w.from + k).every((line) => shown.has(line));
    return held ? { at: w.at, from: w.from, to: w.to } : { at: w.at, from: w.from, to: w.to, quote: w.quote };
  }) }));
}

// The fates in the order the page counts and draws a comparison's obligations, what was lost first: the one order both
// renderers take, from the page's data.
const FATE_ORDER = ["lost", "unknown", "changed", "moved", "preserved"];

// The screens a list of sources cites, by their index: their pictures are shown beside the claim.
const screensCited = (list) => [...new Set((list ?? []).map((x) => /^\/screens\/(\d+)$/.exec(String(x?.ref))?.[1]).filter((i) => i !== undefined).map(Number))];

// A source's place as a link to a file beside the record: a relative path, with no "..", of a file under the record's
// folder, its line left off; anything else is not linked.
function besideOf(at, directory) {
  const file = typeof at === "string" ? at.trim().replace(/:\d+(?:-\d+)?$/, "") : "";
  if (!directory || !file || path.isAbsolute(file) || /^[a-z][a-z\d+.-]*:/i.test(file) || file.split(/[\\/]/).some((part) => part === ".." || part === "")) return null;
  try { return fs.statSync(path.join(directory, file)).isFile() ? file.split("/").map(encodeURIComponent).join("/") : null; } catch { return null; }
}

// Sources as the page links them: an internal ref to a requirement, finding, question, idea, block or mechanism
// becomes its id; one to an entry of Details becomes its tab and, where it has one, its row; an external place stays
// the text sourceOf gives it, linked when it names a file beside the record.
function sourcer(review, directory, t) {
  const KINDS = { requirements: "r", findings: "f", questions: "q", ideas: "i", blocks: "b", mechanisms: "m" };
  const DETAILS = { units: ["structure", (i) => `unit:${i}`], target_units: ["structure", (i) => `target:${i}`], checks: ["checks", (i) => `check:${i}`],
    scenarios: ["scenarios", (i) => `scen:${review.scenarios[i].id}`], challenges: ["challenges", (i) => `chal:${i}`], screens: ["screens"],
    coverageStructured: ["coverage"], tradeoffs: ["coverage"] };
  return (list) => (list ?? []).map((s) => {
    const { text } = sourceOf(s, review);
    const m = s?.ref !== undefined && /^\/([A-Za-z_]+)\/(\d+)$/.exec(String(s.ref));
    if (m && DETAILS[m[1]] && review[m[1]]?.[+m[2]] !== undefined) {
      const [sub, sel] = DETAILS[m[1]], index = +m[2];
      const label = m[1] === "target_units" ? `${t("p.units.target")} · ${review.target_units[index].name}` : text;
      return { ref: "d", sub, sel: sel ? sel(index) : "", text: label };
    }
    const kind = m && KINDS[m[1]];
    if (!kind) { const href = s?.ref === undefined ? besideOf(s?.at, directory) : null; return href ? { text, href } : { text }; }
    const id = m[1] === "requirements" ? review.requirements[+m[2]]?.id : m[1] === "findings" ? review.findings[+m[2]]?.id : +m[2] + 1;
    return id === undefined ? { text } : { ref: kind, id: String(id), text };
  });
}

// The rows of one file: [kind 0 context | 1 added | 2 removed, old number, new number, block, code markup, length].
// A blank changed line no block owns belongs, for drawing only, to the block on both sides of it.
function rowsOf(file, model, hl) {
  return file.hunks.map((hunk) => {
    const rows = hunk.map((l) => [KIND[l.kind], l.old ?? null, l.new ?? null,
      l.kind === "ctx" ? 0 : (model.owner.get(`${file.path}\n${l.kind === "add" ? "+" + l.new : "-" + l.old}`) ?? -1) + 1, hl(l, file.path), l.text.length]);
    rows.forEach((r, i) => {
      if (r[0] === 0 || r[3]) return;
      let a = i - 1, b = i + 1;
      while (a >= 0 && rows[a][0] && !rows[a][3]) a--;
      while (b < rows.length && rows[b][0] && !rows[b][3]) b++;
      const before = a >= 0 && rows[a][0] ? rows[a][3] : 0, after = b < rows.length && rows[b][0] ? rows[b][3] : 0;
      if (before && before === after) r[3] = before;
    });
    return rows;
  });
}

// One file's diff as the no-JavaScript reader sees it, with a line for each block's verdict. One
// row per line of source, in a shape runtime.js parses: a hunk opens with <tbody>, a row carries its numbers in data-r
// and its code as the last cell; a block's line is not a row.
function fileMarkup(fi, file, hunks, blocks, blockLine) {
  const row = (r) => `<tr class="r ${"cad"[r[0]]}" data-r="${r[0]},${r[1] ?? ""},${r[2] ?? ""},${r[3] || ""},${r[5]}"><td class="lo">${r[1] ?? ""}</td><td class="ln">${r[2] ?? ""}</td><td class="cd">${r[4]}</td></tr>`;
  const seen = new Set();
  let last = 0;
  const rows = (list) => list.map((r) => {
    const line = r[0] && r[3] && r[3] !== last ? blockLine(blocks[r[3] - 1], seen.has(r[3])) + "\n" : "";
    if (r[0]) { if (r[3]) seen.add(r[3]); last = r[3]; }
    return line + row(r);
  }).join("\n");
  return `<noscript id="diff-${fi}"><section class="sfile"><h3>${esc(file.path)}</h3><table class="diff">
${hunks.map((list) => { last = 0; return `<tbody>\n${rows(list)}\n</tbody>`; }).join("\n")}
</table></section></noscript>`;
}

// A question as the owner answered it, with the condition it applied under: its parent read the same way in full —
// what each variant says and changes, the parent's own condition — and the variants it applies under.
function questionRead(r, i, seen = new Set()) {
  const q = r.questions?.[i], p = q?.parent;
  if (!p || seen.has(i)) return { ...q, parent: null };
  seen.add(i);
  return { ...q, parent: [questionRead(r, p.question - 1, seen), p.variants] };
}
// An item as the owner answered it: a later record holding an item that reads the same — the same question with the
// same variants under the same condition, the same finding, the same idea — asks the same thing, whatever its number.
const itemReads = (r) => new Map([
  ...(r.questions ?? []).map((q, i) => [`q${i + 1}`, JSON.stringify(["q", questionRead(r, i)])]),
  ...(r.findings ?? []).map((f) => [`f${f.id}`, JSON.stringify(["f", f])]),
  ...(r.ideas ?? []).map((x, i) => [`i${i + 1}`, JSON.stringify(["i", x])])]);
// A revised record of the same diff: the previous record's key and its items this record holds unchanged in full, each
// matched once by what it says, never by number. A record of a new revision takes the owner's answers through the
// export instead, as the data contract says.
// The review this one continues, as its record reads — its title, date and digest — for Report details.
function historyOf(review, directory) {
  if (!review.previous) return null;
  const prev = directory ? previousOf(review, directory) : { fault: true }, at = prev.fault ? null : prev.review;
  return { record: review.previous.record, sha256: review.previous.sha256, title: at?.title ?? null, reviewedAt: at?.passport?.reviewedAt ?? null };
}
function previousAnswers(review, directory) {
  if (!review.previous || !directory) return null;
  const prev = previousOf(review, directory);
  if (prev.fault || prev.review.diff?.sha256 !== review.diff?.sha256) return null;
  const count = (map) => [...map.values()].reduce((m, v) => m.set(v, (m.get(v) ?? 0) + 1), new Map());
  const before = itemReads(prev.review), now = itemReads(review), onceBefore = count(before), onceNow = count(now);
  const byRead = new Map([...before].filter(([, v]) => onceBefore.get(v) === 1).map(([k, v]) => [v, k]));
  return { key: keyOf(prev.review), pairs: [...now].filter(([, v]) => onceNow.get(v) === 1 && byRead.has(v)).map(([k, v]) => [k, byRead.get(v)]) };
}

// Reserve annotated pairs first; pair other routes by unique title, then unique route-name prefix.
function routeComparison(review, files, owner, directory, skillComparison) {
  if (!review.previous || !directory) return null;
  const prev = previousOf(review, directory);
  if (prev.fault || !Array.isArray(prev.review.routes ?? [])) return null;
  const historical = prev.review.routes ?? [];
  const usable = (r) => r && Array.isArray(r.steps) && r.steps.every((s) => s && (s.block == null || prev.review.blocks?.[s.block - 1]))
    && (r.links == null || (Array.isArray(r.links) && r.links.every(Boolean)));
  if (!skillComparison && historical.some((r) => !usable(r))) return null;
  const side = (record, sourceFiles, sourceOwner, routes) => ({
    revision: record.passport?.head ?? null, record: record.title, diff: record.diff.sha256,
    routes: routes.map((r) => r && ({ title: r.title, links: r.links ?? null,
      steps: r.steps.map((s) => {
        if (s.block == null) return { role: s.role, actor: s.actor ?? null, via: s.via ?? null, at: s.at, lines: [s.quote] };
        const block = record.blocks[s.block - 1], file = sourceFiles.find((f) => f.path === block.path);
        const lines = (file?.hunks.flat() ?? []).filter((l) => l.kind !== "ctx" && sourceOwner.get(`${block.path}\n${l.kind === "add" ? "+" + l.new : "-" + l.old}`) === s.block - 1)
          .map((l) => `${l.kind === "add" ? "+" + l.new : "-" + l.old} ${l.text}`);
        return { role: s.role, actor: s.actor ?? null, via: s.via ?? null, at: block.path, lines };
      }) })) });
  const before = side(prev.review, prev.files, prev.owner, historical.map((r) => usable(r) ? r : null));
  const now = side(review, files, owner, review.routes ?? []);
  const annotated = skillComparison?.routes ?? [];
  const explicit = new Map(annotated.filter((r) => r.currentRoute !== null).map((r) => [r.currentRoute, r.previousRoute]));
  const reserved = new Set(annotated.map((r) => r.previousRoute));
  const count = (routes, title) => routes.filter((r) => r && r.title === title).length;
  const pairs = now.routes.map((r, i) => {
    if (explicit.has(i)) return { current: i, previous: explicit.get(i), by: "record" };
    const index = count(now.routes, r.title) === 1 && count(before.routes, r.title) === 1
      ? before.routes.findIndex((p) => p && p.title === r.title) : -1;
    return { current: i, previous: index !== -1 && !reserved.has(index) ? index : null };
  });
  const pairedPrev = new Set(pairs.map((p) => p.previous).filter((i) => i !== null));
  // Fallback for retitled routes: unique prefix before `:` / `—` / `–` (e.g. "Create: ..." -> "Create — ...")
  const prefixOf = (t) => { const m = /^([^:—–]{3,}?)\s*[:—–]/.exec(String(t ?? "").trim()); return m ? m[1].trim().toLowerCase() : ""; };
  const freeNow = pairs.filter((p) => p.previous === null).map((p) => [p, prefixOf(now.routes[p.current].title)]).filter(([, k]) => k);
  const freePrev = before.routes.map((r, i) => [i, prefixOf(r?.title)]).filter(([i, k]) => !pairedPrev.has(i) && !reserved.has(i) && k);
  const countKey = (list, key) => list.filter(([, k]) => k === key).length;
  for (const [pair, key] of freeNow) {
    if (countKey(freeNow, key) !== 1 || countKey(freePrev, key) !== 1) continue;
    const prevIdx = freePrev.find(([, k]) => k === key)[0];
    pair.previous = prevIdx; pair.by = "prefix"; pairedPrev.add(prevIdx);
  }
  before.routes.forEach((r, i) => { if (r && !pairedPrev.has(i)) pairs.push({ previous: i, current: null }); });
  return { before, now, pairs };
}

// Keep every unfollowed, past-the-end, or active-file citation in full; collapse bulk-followed historical research/
// citations into per-folder summaries so the standalone HTML stays fast and focused on live links.
function citationsForPage(cites, placedOn, placeOf) {
  if (!cites) return null;
  const list = [], arch = new Map();
  for (const c of cites.list) {
    const m = c.followed && !c.beyond ? /^((?:.*\/)?research\/[^/]+)\//.exec(c.file) : null;
    if (m) {
      const entry = arch.get(m[1]) ?? { dir: m[1], places: 0, files: new Set() };
      entry.places++; entry.files.add(c.file); arch.set(m[1], entry);
    } else list.push({ ...c, block: placedOn(c.cites)[0] ?? null, place: placeOf(c.cites) });
  }
  const archived = [...arch.values()].map((a) => ({ dir: a.dir, places: a.places, files: a.files.size })).sort((a, b) => b.places - a.places);
  return { ...cites, list, archived };
}

export function page(review, files, model, { syntax, directory, cliContracts } = {}) {
  const language = languageOf(review), labels = CATALOGS[language];
  // The render-time Shiki syntax when the caller built it; the built-in pattern highlighter otherwise.
  const hl = syntax ? (l) => syntax.line(l) : (l, path) => highlight(l.text, path);
  const skill = isSkillReview(files), t = labelsOf(review, skill);
  const placeOf = placer(files), sources = sourcer(review, directory, t);
  const claims = (list) => (list ?? []).map((c) => ({ text: c.text, sources: sources(c.sources) }));
  const hunks = files.map((f) => rowsOf(f, model, hl));
  // A mechanism's weight as the printout words it, by kind, with the blocks it shares.
  const weightOf = (weight) => weight && { rows: weightOverview(weight, t, language).map((row) => ({ kind: t(`weight.category.${row.kind}`), text: row.text })), shared: weight.shared };
  // A run that confirms a step, a link or a check, as the page shows it: each run it cites, with who ran it and where,
  // and each line that shows it at its place with its quote.
  // A run on other code than the reviewed head — another revision, or none named — is shown as such.
  const confirm = (list) => list?.length ? {
    runs: list.map((s) => /^\/coverageStructured\/(\d+)$/.exec(String(s.ref ?? ""))).filter(Boolean).map((m) => review.coverageStructured[+m[1]]).filter((c) => c?.kind === "ran")
      .map((c) => ({ text: c.text, revision: c.revision ?? null, by: c.by ?? null, where: c.where ?? null,
        here: c.revision && review.passport?.head ? sameRevision(c.revision, review.passport.head) : null })),
    asserts: list.filter((s) => s.ref === undefined && s.at).map((s) => ({ at: s.at, quote: s.quote ?? "" })) } : null;
  // The blocks an item sits on: those that name it, else the block that owns a changed line its place names. An item
  // whose place is unchanged code, or outside the diff, sits on none. The blocks' own lists below are read from this.
  const placedOn = (at) => {
    const p = placeOf(at);
    if (p?.file == null) return [];
    const lines = files[p.file].hunks.flat().filter((l) => l.kind === (p.base ? "del" : "add"))
      .map((l) => p.base ? l.old : l.new).filter((line) => line >= p.line && line <= p.end).sort((a, b) => a - b);
    for (const line of lines) {
      const owner = model.owner.get(`${files[p.file].path}\n${p.base ? "-" : "+"}${line}`);
      if (owner !== undefined) return [owner + 1];
    }
    return [];
  };
  const on = (named, at) => named.length ? named : placedOn(at);
  const findingBlocks = review.findings.map((f) => on(model.blocks.filter((b) => b.findings.includes(f.id)).map((b) => b.id), f.at));
  const questionBlocks = model.questions.map((q) => on(model.blocks.filter((b) => b.questions.includes(q.id)).map((b) => b.id), q.at));
  const ideaBlocks = (review.ideas ?? []).map((i) => placedOn(i.at));
  const sitting = (lists, ids, bid) => lists.flatMap((list, n) => list.includes(bid) ? [String(ids[n])] : []);
  const data = {
    title: review.title, range: review.range, language, labels, skill,
    change: review.change, verdict: review.verdict, now: review.now, target: review.target, recommendation: review.recommendation,
    steps: (review.steps ?? []).map((s) => ({ text: s.text, findings: (s.findings ?? []).map(String) })),
    coverage: review.coverage, coverageStructured: (review.coverageStructured ?? []).map((c) => ({ kind: c.kind, text: c.text, revision: c.revision, by: c.by ?? null, where: c.where ?? null, sources: sources(c.sources) })),
    tradeoffs: (review.tradeoffs ?? []).map((x) => ({ text: x.text, consequence: x.consequence, sources: sources(x.sources) })),
    passport: review.passport ?? null,
    // what the script found in the changed code and no route names, each at its place in the diff when it is there;
    // and the places outside the diff that cite its lines, each with the block that owns the cited line and its place
    ground: model.ground ? { found: model.ground.found, checked: model.ground.checked,
      unlisted: model.ground.unlisted.map((c) => ({ kind: c.kind, name: c.name, at: c.at, quote: c.quote, place: placeOf(c.at) })),
      steps: model.ground.steps ?? 0, unseen: (model.ground.unseen ?? []).map((u) => ({ route: u.route, step: u.step, block: u.block, at: u.at })),
      citations: citationsForPage(model.ground.citations, placedOn, placeOf), cliMismatches: model.ground.cliMismatches ?? [] } : null,
    screens: model.screens.map((s) => ({ name: s.name, match: Boolean(s.match), missing: s.missing, revision: s.revision ?? null, provenance: s.provenance,
      sources: sources(s.sources), differences: s.differences.map((d) => ({ what: d.what, why: d.why, finding: d.finding === undefined ? null : String(d.finding) })),
      // A picture given as a file travels once, in the document's <img data-pic>; the runtime takes it from there.
      pictures: SHOTS.filter((k) => s[k]).map((k) => ({ kind: k, link: s[k].link, embedded: Boolean(s[k].data) })) })),
    scenarios: model.scenarios.map((x) => ({ id: String(x.id), change: x.change, requirements: x.requirements.map(String), findings: x.findings.map(String),
      now: { edit: x.now.edit, read: x.now.read }, target: x.target && { edit: x.target.edit, read: x.target.read } })),
    digest: { diff: review.diff.sha256, record: model.recordSha ?? model.key, key: model.key, diffFile: review.diff.file },
    counters: model.counters,
    requirements: model.requirements.map((r) => ({ id: String(r.id), text: r.text, source: r.source, met: r.met, not_checked: r.not_checked, doubt: r.doubt, state: r.state,
      established: r.established, sources: sources(r.sources), screens: screensCited(r.sources),
      blocks: r.blocks.map((b) => b.id), broken: r.broken.map(String), untested: r.untested.map(String) })),
    findings: review.findings.map((f, n) => ({ ...f, id: String(f.id), breaks: (f.breaks ?? []).map(String), untested: (f.untested ?? []).map(String), scenarios: (f.scenarios ?? []).map(String),
      place: placeOf(f.at), blocks: findingBlocks[n] })),
    ideas: (review.ideas ?? []).map((i, n) => ({ ...i, id: String(n + 1), place: placeOf(i.at), sources: sources(i.sources), blocks: ideaBlocks[n] })),
    questions: model.questions.map((q) => ({ id: String(q.id), at: q.at, place: placeOf(q.at), text: q.text, kind: q.kind, resolver: q.resolver,
      multiple: q.multiple === true, context: claims(q.context), variants: (q.variants ?? []).map((v) => ({ id: v.id, text: v.text, consequences: claims(v.consequences) })),
      recommendation: q.recommendation ? { text: q.recommendation.text, variant: q.recommendation.variant, variants: q.recommendation.variants, sources: sources(q.recommendation.sources) } : null,
      remainingEvidence: (q.remainingEvidence ?? []).map(String), zones: claims(q.zones), children: q.children.map(String),
      blocks: questionBlocks[q.id - 1],
      // the parent's variants this question applies under, by their words
      parent: q.parent ? { question: String(q.parent.question), variants: q.parent.variants,
        texts: q.parent.variants.map((id) => model.questions[q.parent.question - 1].variants.find((v) => v.id === id).text) } : null })),
    // an observation made on this diff is current; one made on another is earlier, whatever its revision is called
    checks: (review.checks ?? []).map((c) => ({ from: c.from, do: c.do, expect: c.expect, requirements: (c.requirements ?? []).map(String), route: c.route ?? null,
      confirmedBy: confirm(c.confirmedBy), observations: (c.observations ?? []).map((o) => ({ result: o.result, revision: o.revision ?? o.diff.slice(0, 12), conditions: o.conditions ?? null,
        note: o.note ?? null, by: o.by ?? null, current: observationCurrent(o, review), sameDiff: o.diff === review.diff.sha256,
        revisionKnown: Boolean(o.revision && review.passport?.head) })) })),
    // a route's steps, each with who acts there when the route says it, and its edges as review.mjs derives them
    routes: (review.routes ?? []).map((r, i) => {
      const edges = edgesOf(r), lanes = hasLanes(r);
      const obligations = model.skillComparison?.routes.find((c) => c.currentRoute === i)?.obligations;
      return { title: r.title, kind: r.kind ?? "path", requirements: (r.requirements ?? []).map(String), lanes, edges,
        phaseMap: phaseMapOf(r, edges, obligations),
        steps: r.steps.map((s) => ({ block: s.block ?? null, at: s.at ?? null, quote: s.quote ?? null, role: s.role, via: s.via ?? "", value: s.value ?? null,
          actor: s.actor ?? null, lane: lanes ? laneOf(s, review) : null, userWait: s.userWait === true,
          stops: s.stops ? { finding: s.stops.finding === undefined ? null : String(s.stops.finding), question: s.stops.question ?? null } : null, confirmedBy: confirm(s.confirmedBy),
          findings: (s.findings ?? []).map(String), questions: s.questions ?? [] })),
        links: r.links ? r.links.map((l) => ({ from: l.from, to: l.to, via: l.via, question: l.question ?? null, exit: l.exit ?? null, confirmedBy: confirm(l.confirmedBy) })) : null };
    }),
    // the routes that say who acts, side by side at the session's steps they share; the lanes in the order they are drawn
    matrix: routeMatrix(review), laneOrder: LANES,
    challenges: (review.challenges ?? []).map((c) => ({ ...c, place: placeOf(c.at) })),
    units: model.units.map((u) => ({ name: u.name, jobs: u.jobs ?? [], uses: u.uses, verdict: u.verdict, reason: u.reason, existing: Boolean(u.existing),
      findings: u.findings.map(String), questions: u.questions.map(String), blocks: u.blocks.map((b) => b.id), lines: u.lines })),
    targetUnits: model.target.map((u) => ({ name: u.name, jobs: u.jobs ?? [], uses: u.uses, existing: Boolean(u.existing) })),
    mechanisms: model.mechanisms.map((m) => ({ name: m.name, change: m.change, units: m.units ?? [], purpose: m.purpose, basis: m.basis, instead: m.instead,
      benefit: m.benefit, cost: m.cost, decision: m.decision, evidence: m.evidence, findings: (m.findings ?? []).map(String), blocks: m.blocks ?? [], weight: weightOf(m.weight) })),
    together: model.together && { names: model.together.names, ...weightOf(model.together) },
    blocks: model.blocks.map((b) => ({ id: b.id, path: b.path, file: model.blockFile[b.id], verdict: b.verdict, unit: b.unit ?? null, does: b.does, whole: b.whole ?? null, kind: b.kind ?? null,
      serves: b.serves.map(String), findings: sitting(findingBlocks, review.findings.map((f) => f.id), b.id),
      questions: sitting(questionBlocks, model.questions.map((q) => q.id), b.id), ideas: sitting(ideaBlocks, ideaBlocks.map((_, n) => n + 1), b.id), where: b.where, size: b.size, purpose: model.purpose.block[b.id],
      meanings: meaningsOf(model.meanings?.byBlock[b.id], files.find((f) => f.path === b.path)) })),
    // the meanings of the skill's pages, counted by page; each block's own are on the block
    meanings: model.meanings ? { count: model.meanings.count, files: model.meanings.files } : null,
    unasked: model.unasked,
    carried: model.carried ?? [], history: historyOf(review, directory),
    previous: previousAnswers(review, directory),
    comparison: routeComparison(review, files, model.owner, directory, model.skillComparison),
    skillComparison: model.skillComparison ? { ...model.skillComparison, fates: FATE_ORDER } : null,
    replies: (review.replies ?? []).map((x) => ({ comment: x.comment, place: x.place, text: x.text, at: x.at ?? null, quote: x.quote ?? null, sources: sources(x.sources) })),
    purposes: PURPOSES, purposeCounts: model.purpose.counts,
    order: treeOrder(files),
    files: files.map((f, fi) => ({ path: f.path, status: model.files[fi].status, purpose: model.files[fi].purpose,
      // a script's exit codes as review.mjs's exitsOf reads them, from JavaScript and TypeScript alone: null for another language
      cli: cliContracts?.get(f.path), exits: /\.(?:[cm]?[jt]s|[jt]sx)$/i.test(f.path) ? model.exits?.[f.path] ?? [] : null, anchors: anchorsOf(f),
      add: f.hunks.flat().filter((l) => l.kind === "add").length, del: f.hunks.flat().filter((l) => l.kind === "del").length })),
  };
  const doc = documentOf(data, t, (si, kind) => model.screens[si][kind].data);
  const json = JSON.stringify(data).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, (c) => "\\u" + c.charCodeAt(0).toString(16));
  return `<!doctype html>
<html lang="${esc(Intl.getCanonicalLocales(review.language ?? "en")[0])}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t("kind"))}: ${esc(review.title)}</title>
<style>
${STYLE}${syntax?.css ?? ""}
</style>
</head>
<body>
<div id="app"></div>
${doc.report}
${data.order.map((fi) => fileMarkup(fi, files[fi], hunks[fi], data.blocks, doc.blockLine)).join("\n")}
${doc.details}
<script type="application/json" id="data">${json}</script>
<script>
${RUNTIME}(${decisionRuntime.toString()}, ${skillComparisonHtml.toString()}, ${cliMismatchHtml.toString()}, ${witnessesHtml.toString()});
</script>
</body>
</html>
`;
}
