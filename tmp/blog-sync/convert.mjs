// Convert content/posts/*.md to Webflow CMS-ready items.
// Output: tmp/blog-sync/items.json (array of { fieldData } entries for data_cms_tool create_collection_items)
// Run: node tmp/blog-sync/convert.mjs
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import remarkRehype from "remark-rehype"
import rehypeStringify from "rehype-stringify"

const POSTS_DIR = "content/posts"
const OUT = "tmp/blog-sync/items.json"

// Old-site URLs that no longer exist → new destinations.
// Links to /blog/<slug> that exist as posts are kept verbatim (URLs are restored exactly).
const LINK_MAP = {
  "/lead-magnets/growth-diagnostic": "https://form.typeform.com/to/pmDzLB6K",
  "/lead-magnets/fractional-cmo-cost-calculator": "https://form.typeform.com/to/pmDzLB6K",
  "/sprint-vs-fractional-cmo": "/blog/fractional-cmo-vs-strategy-sprint",
  "/fractional-cmo-hourly-rate": "/blog/fractional-cmo-cost-real-pricing-2025",
  "/what-is-fractional-cmo": "/blog/fractional-cmo-complete-guide-2025",
  "/fractional-cmo-services": "/blog/fractional-cmo-services-what-included",
  "/fractional-cmo-responsibilities": "/blog/fractional-cmo-services-what-included",
  "/benefits-of-fractional-cmo": "/blog/fractional-cmo-complete-guide-2025",
  "/fractional-marketing-services": "/blog/marketing-leadership-options-comparison",
  "/blog/fractional-cmo-kpis": "/blog/fractional-cmo-roi-measurement",
  "/blog/growth-strategy-case-studies": "/blog/growth-strategy-framework",
  "/blog/scaling-revenue-without-scale-debt": "/blog/growth-strategy-framework",
  "/blog/b2b-abm-strategy": "/blog/fractional-cmo-for-b2b-companies",
  "/services": "/about",
  "/process": "/",
  "/thank-you": "/",
}

// Excluded: "Coming soon" stub, and exact duplicate of growth-strategy-framework
// (growth-strategy-case-studies gets a 301 to growth-strategy-framework instead).
const EXCLUDE = new Set(["scaling-revenue-without-scale-debt.md", "growth-strategy-case-studies.md"])

const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") && !EXCLUDE.has(f))
const existingSlugs = new Set(files.map((f) => f.replace(/\.md$/, "")))

function rewriteLink(href) {
  if (!href.startsWith("/")) return href
  const clean = href.replace(/\/$/, "")
  if (LINK_MAP[clean]) return LINK_MAP[clean]
  const blogMatch = clean.match(/^\/blog\/([a-z0-9-]+)$/)
  if (blogMatch) {
    if (existingSlugs.has(blogMatch[1])) return clean
    console.warn(`  ! unmapped dead blog link: ${clean} -> /blog (index)`)
    return "/blog"
  }
  if (clean === "/blog" || clean === "" || clean === "/about" || clean === "/camp-huawni") return clean || "/"
  console.warn(`  ! unmapped internal link kept as-is: ${clean}`)
  return clean
}

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify)

const items = []
const report = []
for (const file of files.sort()) {
  const slug = file.replace(/\.md$/, "")
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8")
  const { data, content } = matter(raw)

  // Rewrite markdown links before conversion
  const rewritten = content.replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${rewriteLink(href)})`)

  let html = String(processor.processSync(rewritten))
  const hasTable = /<table>/.test(html)

  items.push({
    isDraft: true,
    fieldData: {
      name: data.title,
      slug,
      summary: data.description ?? "",
      "published-date": new Date(data.publishedAt).toISOString(),
      "author-name": data.author?.name ?? "Pattern Growth",
      "author-title": data.author?.title ?? "",
      "reading-time": data.readingTime ?? null,
      pillar: data.priority === "blog-pillar",
      "seo-title": data.seo?.title ?? data.title,
      "seo-description": data.seo?.description ?? data.description ?? "",
      "post-body": html,
    },
  })
  report.push({ slug, title: data.title, publishedAt: data.publishedAt, pillar: data.priority === "blog-pillar", hasTable, htmlBytes: html.length })
}

fs.writeFileSync(OUT, JSON.stringify(items, null, 2))
console.log(`\nWrote ${items.length} items to ${OUT}`)
console.table(report)
