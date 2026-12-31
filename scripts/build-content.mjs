// Turns the Obsidian vault (vault/) into plain Markdown pages for Quartz (content/).
//
//   npm run build     vault -> content -> public, plus the search index
//   npm run serve     the same without the index, with a local preview
//
// The vault is the source of truth: content/ is deleted and rewritten on every run. This script
// - runs each note's own `dataview` / `dataviewjs` blocks and `= this.field` expressions, which
//   Quartz can't do, and writes their output into the page
// - publishes a note as a page only when it has `share: true`; the other notes appear in the lists
//   that query them (and in search, linked to their row or heading there)
// - turns a folder's own page into the folder's index (see landingOf)
// - resolves links to their final address, and unlinks the ones that lead nowhere
// Folders starting with "_" (_meta, _drafts) are never published.
// Anything that looks wrong in the notes is listed in build-report.md.
import fs from "fs"
import path from "path"
import yaml from "js-yaml"
import GithubSlugger from "github-slugger"

const VAULT = "vault"
const OUT = "content"
const REPORT = "build-report.md"
const SEARCH_ENTRIES = ".quartz-cache/search-entries.json"

// Published although they lack `share: true`: other pages link to them, and their siblings are shared.
const ALSO_PUBLISH = new Set([
  "index",
  "Races/Intelligent Weapon/Intelligent Weapon",
  "Feats/Stance Feats/Reckless",
  "Magic/Rituals/Planar Adaptation",
])

const report = {}
const flag = (kind, line) => (report[kind] ??= new Set()).add(line)

// ---------------------------------------------------------------- reading the notes
const splitNote = (text) => {
  const m = text.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/)
  return m ? [m[1], text.slice(m[0].length)] : [null, text]
}

// Frontmatter YAML can't parse (an unquoted ": " or a leading quote in a description): read it line
// by line instead, so the entry isn't lost.
function looseYaml(src) {
  const out = {}
  let key = null
  const chunks = {}
  for (const line of src.split("\n")) {
    const m = line.match(/^([A-Za-z0-9_][\w ]*):(?:\s+(.*)|\s*)$/)
    if (m && !(m[1] in chunks)) chunks[(key = m[1])] = [m[2] ?? ""]
    else if (m && m[1] in chunks && !m[2]) key = null // a repeated, empty key
    else if (key) chunks[key].push(line)
  }
  for (const [k, lines] of Object.entries(chunks)) {
    const raw = lines.join("\n").trim()
    if (/^\|-?/.test(raw)) {
      out[k] = raw.replace(/^\|-?\s*\n/, "").replace(/^ {2}/gm, "").trim()
      continue
    }
    if (/^(\[|- )/.test(raw)) {
      try {
        out[k] = yaml.load(raw)
        continue
      } catch {}
    }
    out[k] = raw === "" ? null : /^true$/i.test(raw) ? true : /^false$/i.test(raw) ? false : raw.replace(/^"([\s\S]*)"$/, "$1")
  }
  return out
}

const notes = []
for (const f of fs.readdirSync(VAULT, { recursive: true })) {
  const rel = f.replaceAll("\\", "/")
  if (!rel.endsWith(".md") || rel.split("/").some((s) => s.startsWith(".")) || rel.startsWith("_meta/")) continue
  const text = fs.readFileSync(path.join(VAULT, rel), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n")
  const [src, body] = splitNote(text)
  let fm = {}
  if (src !== null) {
    try {
      fm = yaml.load(src, { schema: yaml.CORE_SCHEMA }) ?? {}
    } catch (e) {
      fm = looseYaml(src)
      flag("Broken frontmatter (Obsidian and Dataview can't read these; the build recovers them)", `${rel}: ${e.reason ?? e.message}`)
    }
  }
  const id = rel.slice(0, -3)
  const name = path.posix.basename(id)
  const folder = id.includes("/") ? path.posix.dirname(id) : ""
  const draft = rel.startsWith("_")
  notes.push({
    id, name, folder, fm, body,
    tags: [fm.tags ?? []].flat().filter(Boolean).map(String),
    published: !draft && (fm.share === true || ALSO_PUBLISH.has(id)),
    draft,
    listedOn: [],
  })
}
notes.sort((a, b) => a.id.localeCompare(b.id))
const byId = new Map(notes.map((n) => [n.id.toLowerCase(), n]))
const byName = Map.groupBy(notes, (n) => n.name.toLowerCase())

// ---------------------------------------------------------------- page addresses
// A folder's own page: the note with the folder's name inside it, else its only "List of ..." note,
// else a note with the folder's name beside it.
const landingOf = new Map()
for (const folder of new Set(notes.map((n) => n.folder))) {
  if (!folder || folder.startsWith("_")) continue
  const own = path.posix.basename(folder)
  const lists = notes.filter((n) => n.folder === folder && n.published && n.name.startsWith("List of "))
  const landing =
    byId.get(`${folder}/${own}`.toLowerCase()) ??
    (lists.length === 1 ? lists[0] : undefined) ??
    byId.get(folder.toLowerCase())
  if (landing?.published) landingOf.set(folder.toLowerCase(), landing)
}
for (const n of notes) n.out = n.id
for (const [folder, n] of landingOf) {
  // keep the folder's own capitalization
  const real = notes.find((x) => x.folder.toLowerCase() === folder).folder
  n.out = `${real}/index`
}
// the same rules as Quartz's slugifyFilePath
const slug = (p) =>
  p.split("/").map((s) => s.replace(/\s/g, "-").replace(/&/g, "-and-").replace(/%/g, "-percent").replace(/[?#]/g, "")).join("/")
const urlOf = (n) => "/" + slug(n.out).replace(/(^|\/)index$/, "$1")

// ---------------------------------------------------------------- links
const esc = (s) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/"/g, "&quot;")

function findNote(target, from) {
  const t = target.replace(/^\/+|\/+$/g, "").replace(/\.md$/, "").toLowerCase()
  const exact = byId.get(t) ?? landingOf.get(t)
  if (exact && target.includes("/")) return exact
  const shared = (n) => {
    const a = n.id.split("/"), b = from.id.split("/")
    let i = 0
    while (i < a.length && a[i] === b[i]) i++
    return i
  }
  // by name: a published page other than the current one, the nearest first
  return (byName.get(path.posix.basename(t)) ?? [])
    .filter((n) => !n.draft)
    .sort((a, b) => b.published - a.published || (a === from) - (b === from) || shared(b) - shared(a))[0]
}

function link(target, text, from) {
  if (/^(https?:|mailto:)/.test(target)) return `<a href="${esc(target)}">${text}</a>`
  let [page, anchor] = target.split("#")
  try {
    page = decodeURIComponent(page)
  } catch {}
  const hash = anchor ? "#" + new GithubSlugger().slug(decodeURIComponent(anchor)) : ""
  if (!page) return `<a href="${hash}">${text}</a>`
  const n = findNote(page, from)
  if (!n) flag("Links to pages that don't exist (shown as plain text)", `${from.id} → ${target}`)
  else if (!n.published) flag("Links to notes that aren't shared (shown as plain text)", `${from.id} → ${n.id}`)
  if (!n?.published) return text
  from.linked?.add(n)
  return `<a href="${urlOf(n)}${hash}">${text}</a>`
}

const wikilinks = (s, from) =>
  s.replace(/(?<!!)\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, label) =>
    link(t, label ?? path.posix.basename(t.replace(/\/$/, "")).replace(/^.*#/, ""), from))
const allLinks = (s, from) =>
  wikilinks(s, from)
    .replace(/(?<!!)\[([^\][]+)\]\(((?:[^()]|\([^()]*\))+)\)/g, (_, text, t) => link(t.trim(), text, from))
    .replace(/<a href="([^"]*)">([\s\S]*?)<\/a>/g, (m, t, text) => {
      // links already resolved above start from a known page; hand-written ones get resolved here
      const [p] = t.split("#")
      return resolved.has(p) || /^https?:/.test(t) ? m : link(t, text, from)
    })
const resolved = new Set(["", ...notes.filter((n) => n.published).map(urlOf)])

// ---------------------------------------------------------------- field values -> HTML
const inline = (s, from) =>
  allLinks(s, from)
    .replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<![\w*])\*(?=[^\s*])([^*]+?)(?<=\S)\*(?![\w*])/g, "<em>$1</em>")
    .replace(/(?<![\w])_(?=[^\s_])([^_]+?)(?<=\S)_(?!\w)/g, "<em>$1</em>")

// One value as a single line of HTML: Markdown tables and lists inside it, line breaks, links.
function html(value, from) {
  if (Array.isArray(value)) return value.map((v) => html(v, from)).join(", ")
  if (value !== null && typeof value === "object")
    return Object.entries(value).map(([k, v]) => `${k}: ${html(v, from)}`).join("<br>")
  const lines = String(value).trim().split("\n").map((l) => l.trim())
  const out = []
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("|") && /^\|[\s:|-]+\|$/.test(lines[i + 1] ?? "")) {
      const cells = (l) => l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim(), from))
      const row = (l, tag) => `<tr>${cells(l).map((c) => `<${tag}>${c}</${tag}>`).join("")}</tr>`
      let t = `<table><thead>${row(lines[i], "th")}</thead><tbody>`
      for (i += 2; i < lines.length && lines[i].startsWith("|"); i++) t += row(lines[i], "td")
      i--
      out.push({ block: `${t}</tbody></table>` })
    } else if (/^[-*] \S/.test(lines[i])) {
      let t = "<ul>"
      for (; i < lines.length && /^[-*] \S/.test(lines[i]); i++) t += `<li>${inline(lines[i].slice(2), from)}</li>`
      i--
      out.push({ block: `${t}</ul>` })
    } else out.push({ text: inline(lines[i], from) })
  }
  return out.map((o, i) => o.block ?? o.text + (out[i + 1]?.text !== undefined ? "<br>" : "")).join("")
}

// ---------------------------------------------------------------- Dataview
// FROM / dv.pages(): #tag, "folder", and, or, parentheses, - or ! for not
function source(src, where) {
  const tokens = src.match(/#[\w/-]+|"[^"]*"|\(|\)|\band\b|\bor\b|[-!]/gi) ?? []
  let i = 0
  const atom = () => {
    const t = tokens[i++]
    if (t === "(") {
      const e = or()
      i++
      return e
    }
    if (t === "-" || t === "!") {
      const e = atom()
      return (n) => !e(n)
    }
    if (t?.startsWith("#")) {
      const tag = t.slice(1).toLowerCase()
      return (n) => n.tags.some((x) => x.toLowerCase() === tag || x.toLowerCase().startsWith(tag + "/"))
    }
    if (t?.startsWith('"')) {
      const dir = t.slice(1, -1)
      if (!notes.some((n) => n.folder === dir || n.folder.startsWith(dir + "/")))
        flag("Queries for a folder that doesn't exist", `${where}: ${dir}`)
      return (n) => n.id === dir || n.folder === dir || n.folder.startsWith(dir + "/")
    }
    throw new Error(`can't read query source: ${src}`)
  }
  const and = () => {
    let l = atom()
    while (/^and$/i.test(tokens[i] ?? "")) {
      i++
      const a = l, r = atom()
      l = (n) => a(n) && r(n)
    }
    return l
  }
  const or = () => {
    let l = and()
    while (/^or$/i.test(tokens[i] ?? "")) {
      i++
      const a = l, r = and()
      l = (n) => a(n) || r(n)
    }
    return l
  }
  return notes.filter(or())
}

const compare = (a, b) => {
  a ??= null
  b ??= null
  if (a === b) return 0
  if (a === null) return -1
  if (b === null) return 1
  if (typeof a === "number" && typeof b === "number") return a - b
  return String(a).localeCompare(String(b))
}

// A field by name; Dataview also accepts the lower-case, dashed form of a key.
function field(n, name) {
  if (name === "file.name") return n.name
  if (name === "file.folder") return n.folder
  if (name in n.fm) return n.fm[name]
  const canon = (k) => k.toLowerCase().replace(/[\s_]+/g, "-")
  const key = Object.keys(n.fm).find((k) => canon(k) === canon(name))
  if (key === undefined) return null
  if (canon(key) !== name && canon(key) !== canon(key).replace(/-/g, "_") && n.fm[key] != null)
    flag("Fields matched despite a different spelling", `${name} ← ${key} (${n.folder})`)
  else if (name !== name.toLowerCase() && n.fm[key] != null)
    flag("Fields matched despite a different spelling", `${name} ← ${key} (${n.folder})`)
  return n.fm[key]
}

const splitTop = (s, sep) => {
  const parts = [""]
  let quoted = false
  for (const c of s) {
    if (c === '"') quoted = !quoted
    if (c === sep && !quoted) parts.push("")
    else parts[parts.length - 1] += c
  }
  return parts.map((p) => p.trim())
}
const evaluate = (expr, n) => {
  const vals = splitTop(expr, "+").map((p) => (p.startsWith('"') ? p.slice(1, -1) : field(n, p)))
  return vals.length === 1 ? vals[0] : vals.map((v) => v ?? "").join("")
}

// Entries without a page of their own can be linked at their row or heading in a list.
function listEntry(n, page, anchor) {
  if (!n.published && !n.draft) n.listedOn.push({ page, anchor })
}

function dqlTable(src, note, page) {
  const m = src.replace(/\s+/g, " ").trim()
    .match(/^table without id (.+?) from (.+?)(?: where (.+?))?(?: sort (.+))?$/i)
  if (!m) throw new Error(`can't read query: ${src}`)
  const cols = splitTop(m[1], ",").map((c) => {
    const [, expr, label] = c.match(/^(.*?)(?:\s+as\s+("[^"]*"|\S+))?$/i)
    return { expr, label: (label ?? expr).replace(/^"|"$/g, "").trim() }
  })
  let rows = source(m[2], note.id).filter((n) => !n.draft)
  if (m[3]) {
    const [, f, op, v] = m[3].match(/^(\S+)\s*(!=|=)\s*(.+)$/)
    const want = v === "null" ? null : v.replace(/^"|"$/g, "")
    rows = rows.filter((n) => (op === "=") === ((field(n, f) ?? null) === want))
  }
  const keys = splitTop(m[4] ?? "file.name", ",").map((k) => k.match(/^(\S+)(?:\s+(\w+))?$/)).filter(Boolean)
  rows.sort((a, b) => {
    for (const [, k, dir] of keys) {
      const c = compare(field(a, k), field(b, k)) * (/^desc/i.test(dir ?? "") ? -1 : 1)
      if (c) return c
    }
    return a.name.localeCompare(b.name)
  })
  if (!rows.length) flag("Queries that find nothing", `${note.id}: ${m[2]}`)
  const head = cols.map((c) => `<th>${c.label}</th>`).join("")
  const body = rows.map((n) => {
    const anchor = page.anchor(n.name)
    listEntry(n, note, anchor)
    const cells = cols.map((c) => {
      const v = evaluate(c.expr, n)
      return `<td>${v === null || v === "" ? "-" : html(v, note)}</td>`
    })
    return `<tr${n.published ? "" : ` id="${anchor}"`}>${cells.join("")}</tr>`
  })
  return `<table><thead><tr>${head}</tr></thead><tbody>\n${body.join("\n")}\n</tbody></table>`
}

class DataArray extends Array {
  static from2(a) {
    return Object.setPrototypeOf([...a], DataArray.prototype)
  }
  where(f) {
    return DataArray.from2(Array.prototype.filter.call(this, f))
  }
  sort(f = (x) => x, dir = "asc") {
    const sign = dir === "desc" ? -1 : 1
    return DataArray.from2(Array.prototype.sort.call([...this], (a, b) => sign * compare(f(a), f(b))))
  }
  groupBy(f) {
    const groups = Map.groupBy([...this], f)
    return DataArray.from2([...groups].map(([key, rows]) => ({ key, rows: DataArray.from2(rows) }))).sort((g) => g.key)
  }
}

// Runs a note's own dataviewjs with the part of the `dv` API the notes use.
function runJs(src, note, page) {
  const out = []
  const asPage = (n) => ({
    ...n.fm,
    tags: n.tags,
    file: {
      name: n.name, folder: n.folder, path: n.id + ".md",
      get frontmatter() {
        lastRead = n
        return Object.fromEntries(Object.entries(n.fm).map(([k, v]) => [k, v == null || v === "" ? null : html(v, note)]))
      },
    },
  })
  let lastRead = null
  const heading = (level, text) => {
    const anchor = page.anchor(text)
    if (lastRead && lastRead !== note && text.startsWith(lastRead.name)) listEntry(lastRead, note, anchor)
    out.push(`\n${"#".repeat(level)} ${text}\n`)
  }
  const block = (text) => {
    text = wikilinks(String(text), note)
    if (text.trim() === "---" || text.trim() === "<hr>") out.push("\n<hr>\n")
    else if (text.trim()) out.push(/^\s*<table>/.test(text) ? `\n${text.trim()}\n` : `\n<p>${text.trim().replace(/(<br>)+$/, "")}</p>\n`)
  }
  const dv = {
    current: () => asPage(note),
    pages: (s) => DataArray.from2(source(s, note.id).filter((n) => !n.draft).map(asPage)),
    compare,
    header: heading,
    el: (tag, text) => (/^h[1-6]$/.test(tag) ? heading(Number(tag[1]), String(text)) : out.push(`\n<${tag}>${text}</${tag}>\n`)),
    paragraph: block,
    span: block,
  }
  new Function("dv", src)(dv)
  return out.join("\n")
}

// ---------------------------------------------------------------- writing the pages
fs.rmSync(OUT, { recursive: true, force: true })
let queries = 0
for (const note of notes.filter((n) => n.published)) {
  note.linked = new Set()
  // the closing fence may have a link stuck to it
  const FENCE = /^```(dataviewjs|dataview)[^\n]*\n([\s\S]*?)^```(?:[ \t]*$|(?=\[\[))/gm
  const parts = []
  let at = 0
  for (const m of note.body.matchAll(FENCE)) {
    parts.push({ md: note.body.slice(at, m.index) }, { lang: m[1], src: m[2] })
    at = m.index + m[0].length
  }
  parts.push({ md: note.body.slice(at) })

  // Heading ids have to match the ones Quartz gives: one slugger over the whole page, in order.
  // Row ids share it, so they never clash with a heading further up.
  const slugger = new GithubSlugger()
  const later = new Set()
  for (const p of parts)
    for (const h of (p.md ?? "").matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)) later.add(new GithubSlugger().slug(h[1]))
  const page = {
    anchor(text) {
      const base = new GithubSlugger().slug(text)
      return later.has(base) ? `${base}-entry` : slugger.slug(text)
    },
  }
  let text = ""
  for (const p of parts) {
    if (p.md !== undefined) {
      const md = p.md
        .replace(/`=\s*this\.([\w]+)\s*`/g, (_, f) => {
          const v = field(note, f)
          return v == null || v === "" ? "-" : html(v, note)
        })
      text += allLinks(md, note)
      continue
    }
    queries++
    try {
      text += p.lang === "dataview" ? `\n${dqlTable(p.src, note, page)}\n` : runJs(p.src, note, page)
    } catch (e) {
      flag("Queries that failed", `${note.id}: ${e.message}`)
    }
  }
  // a stray fence left behind a query block would show up as an empty code box
  if ((text.match(/^```/gm) ?? []).length % 2) {
    text = text.replace(/^```[ \t]*$(?![\s\S]*^```)/m, "")
    flag("Stray ``` in the note (dropped)", note.id)
  }
  note.text = text
}
for (const note of notes.filter((n) => n.published)) {
  const fm = { title: String(note.fm.title ?? note.name) }
  if (note.fm.title && note.fm.title !== note.name && note.id !== "index")
    flag("Page title differs from the note's name", `${note.id}: "${note.fm.title}"`)
  // the folder listing under a folder's page is left out when the page already links to everything
  if (note.out.endsWith("/index")) {
    const dir = note.out.slice(0, -"/index".length)
    const inside = notes.filter((n) => n !== note && n.published && n.out.startsWith(dir + "/"))
    if (inside.every((n) => note.linked.has(n))) fm.listing = false
  }
  const file = path.join(OUT, note.out + ".md")
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, `---\n${yaml.dump(fm)}---\n${note.text.replace(/\n{3,}/g, "\n\n")}`)
}
fs.writeFileSync(path.join(OUT, "Search.md"), '---\ntitle: Search\nnosearch: true\n---\n\n<div id="search-page"></div>\n')

// ---------------------------------------------------------------- search records and report
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
const SKIP = new Set(["share", "tags", "fileClass", "title", "name", "spell", "ability"])
const entries = []
for (const n of notes) {
  if (n.published || n.draft) continue
  if (!n.listedOn.length && /^```dataview/m.test(n.body) && !n.tags.length) continue // an unshared list page
  if (!n.listedOn.length) {
    flag("Entries no page shows (not shared, and no published list finds them)", `${n.id}  [${n.tags.join(", ")}]`)
    continue
  }
  const near = (p) => p.page.id.split("/").filter((s, i) => s === n.id.split("/")[i]).length
  const best = n.listedOn.toSorted((a, b) => near(b) - near(a))[0]
  entries.push({
    title: n.name,
    kind: n.fm.spell || n.fm.ability ? `${n.fm.spell || n.fm.ability} talent` : path.posix.basename(n.folder),
    section: n.id.split("/")[0],
    url: `${urlOf(best.page)}#${best.anchor}`,
    text: Object.entries(n.fm).filter(([k, v]) => !SKIP.has(k) && v != null).map(([, v]) => strip(String(v))).join(" "),
  })
}
fs.mkdirSync(path.dirname(SEARCH_ENTRIES), { recursive: true })
fs.writeFileSync(SEARCH_ENTRIES, JSON.stringify(entries))

const pages = notes.filter((n) => n.published).length
fs.writeFileSync(
  REPORT,
  `# Build report\n\nWritten by scripts/build-content.mjs on every build. ${pages} pages, ${entries.length} entries shown inside lists, ${queries} queries run.\n` +
    Object.entries(report).map(([k, v]) => `\n## ${k} (${v.size})\n\n${[...v].map((l) => `- ${l}`).join("\n")}\n`).join(""),
)
console.log(`${pages} pages, ${entries.length} list entries, ${queries} queries`)
for (const [k, v] of Object.entries(report)) console.log(`  ${v.size} ${k}`)
if (report["Queries that failed"]) process.exitCode = 1
