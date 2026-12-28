// Builds the Pagefind search index for the built site (public/), plus one record per entry that only
// appears inside a list (feats, talents, perks, ...), linked to its row or heading there.
// Run after build-content.mjs and `quartz build` (npm run build does all three).
import fs from "fs"
import path from "path"
import yaml from "js-yaml"
import * as pagefind from "pagefind"

const SITE = "public"
const check = (r) => {
  if (r.errors.length) throw new Error(r.errors.join("\n"))
  return r
}
const { exclude_selectors } = yaml.load(fs.readFileSync("pagefind.yml", "utf8"))
const { index } = check(await pagefind.createIndex({ excludeSelectors: exclude_selectors }))
const { page_count } = check(await index.addDirectory({ path: SITE }))

const entries = JSON.parse(fs.readFileSync(".quartz-cache/search-entries.json", "utf8"))
for (const e of entries) {
  check(
    await index.addCustomRecord({
      url: e.url,
      // the name leads the content so it carries the most weight in such a short record
      content: `${e.title}. ${e.title}. ${e.text}`,
      language: "en",
      meta: { title: `${e.title} — ${e.kind}` },
      filters: { Section: [e.section] },
      sort: { title: e.title },
    }),
  )
}
check(await index.writeFiles({ outputPath: path.join(SITE, "pagefind") }))
await pagefind.close()
console.log(`Search: ${page_count} pages, ${entries.length} list entries`)
