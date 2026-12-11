# 301 redirects for Webflow Site Settings

Paste each pair into **Site Settings → Publishing → 301 redirects** on Pattern 3.0.
These cover every old Next.js URL that currently 404s on the live site and is not
restored by the Blog Posts CMS collection (collection slug `blog` restores all
/blog/post-slug URLs exactly — no redirects needed for those).

Webflow redirect targets must be site-relative paths.

## Old top-level SEO pages → closest surviving content

| Old path | Redirect to |
|---|---|
| `/what-is-fractional-cmo` | `/blog/fractional-cmo-complete-guide-2025` |
| `/benefits-of-fractional-cmo` | `/blog/fractional-cmo-complete-guide-2025` |
| `/fractional-cmo-services` | `/blog/fractional-cmo-services-what-included` |
| `/fractional-cmo-responsibilities` | `/blog/fractional-cmo-services-what-included` |
| `/fractional-cmo-hourly-rate` | `/blog/fractional-cmo-cost-real-pricing-2025` |
| `/fractional-marketing-services` | `/blog/marketing-leadership-options-comparison` |
| `/sprint-vs-fractional-cmo` | `/blog/fractional-cmo-vs-strategy-sprint` |
| `/process` | `/` |
| `/thank-you` | `/` |

## Old blog URLs that have no matching post (dropped or never written)

| Old path | Redirect to |
|---|---|
| `/blog/growth-strategy-case-studies` | `/blog/growth-strategy-framework` |
| `/blog/scaling-revenue-without-scale-debt` | `/blog/growth-strategy-framework` |
| `/blog/fractional-cmo-kpis` | `/blog/fractional-cmo-roi-measurement` |
| `/blog/b2b-abm-strategy` | `/blog/fractional-cmo-for-b2b-companies` |

## Old lead magnet pages (Webflow cannot 301 to external URLs)

| Old path | Redirect to |
|---|---|
| `/lead-magnets/growth-diagnostic` | `/` |
| `/lead-magnets/fractional-cmo-cost-calculator` | `/` |

Notes:
- `scaling-revenue-without-scale-debt` was a "Coming soon" stub — not imported.
- `growth-strategy-case-studies` was an exact duplicate of `growth-strategy-framework` — not imported.
- Do not add these until the blog posts are live, or the redirects will land on 404s themselves.
