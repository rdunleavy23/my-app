# Pattern 3.0 restyle handoff

**Live site:** https://www.patterngrowth.com (Webflow, not this Next.js repo)  
**Webflow site id:** `6a7638492e7350a26c98cfdb`  
**Designer:** https://pattern-3-0.design.webflow.com?app=dc8209c65e3ec02254d15275ca056539c89f6d15741893a0adf29ad6f381eb99  
**Last published:** 2026-08-22. **Do not publish until the user types `publish`.**

Webflow Designer already persists unpublished work. This file is the chat handoff: open a new Cursor chat, attach this file, keep Designer in the foreground, paste the next prompt.

## Direction (locked)

Feel like [missionary.com](https://missionary.com/) — quiet cream chrome, photo-first rounded media, editorial scale, kickers, cream/white magazine rhythm, lots of air.

Stay branded as Pattern Growth — **DM Sans 400** (not Reckless / Cormorant), Citrine White / Daintree / Fiord, Koromiko only as large decorative numbers, Typeform + Calendly, no Give/Store/missions IA, no Huawni in the nav.

Art direction: [docs/art-direction-brief.md](./art-direction-brief.md). Image library: [docs/image-library.md](./image-library.md) — **commission one day**; no microstock; no AI people.

~80% of that missionary read is imagery. Classes without photographs still look like Relume Header 28 with quieter type.

### UI locks (ask before each write)

- Hero media: **keep the YouTube video for now.** Photo swap waits on a real file. No placeholder, no stock, no AI.
- Type: DM Sans 400 everywhere
- Process 01/02/03: **do not touch**
- CTAs: solid Book a call + ghost Typeform (About Typeform + nav `button 2` still need a later, approved pass)
- Gate: snapshot → owner approves → then Designer. Never publish until `publish`.

## Where we stopped

**2026-10-19 ~23:25 CT.** Restyle writes finished for this pass. **Not published.** Check **Preview** for nav contrast (canvas snapshots still show the white PNG).

**2026-10-20 ~01:40 CT.** CTA flattened: section `pg-cta-cream` (Tertiary band), card fill/radius/padding zeroed. Taupe stays off the homepage. **Not published.** Check Preview — canvas snapshots often miss embed CSS.

**2026-10-20 ~02:15 CT. SEO/UX gap audit + blog sync prep (Data API only — Designer was disconnected, snapshots still pending).** Not published.

Done via Data API (all invisible, approved):
- 404 SEO title/description branded ("Page Not Found — Pattern Growth")
- Case Study page title → "Camp Huawni Case Study"; added Article JSON-LD (Home/About already had schema; Case Study had none)
- About partner photos: alt text added at asset level ("William, Partner at Pattern Growth")
- Home Process step titles demoted H2 → H3 (approved; `pg-card-title` controls size, no visual change)

Blog sync (user-approved plan: all posts, /blog/ slugs restored exactly, unlinked /blog index, redirect list for old top-level pages):
- **BLOCKED: site has no CMS hosting plan.** `create_collection` returns 409 "Upgrade to CMS Hosting." User must upgrade in Site Settings → Plans, then create collection Blog Posts (slug `blog`).
- 19 posts converted and ready: `tmp/blog-sync/items.json` (two excluded: scaling-revenue stub, growth-strategy-case-studies duplicate). Internal dead links rewritten in content (lead magnets → Typeform `https://form.typeform.com/to/pmDzLB6K`; old service pages → their post equivalents). Converter: `tmp/blog-sync/convert.mjs`.
- Collection fields to create after upgrade: summary (PlainText), published-date (DateTime), author-name, author-title (PlainText), reading-time (Number), pillar (Switch), seo-title, seo-description (PlainText), post-body (RichText). Import items as drafts (`isDraft: true`).
- 301 redirect list for Site Settings → Publishing: [docs/301-redirects.md](./301-redirects.md). Add only after posts are live.
- 13 posts contain `<table>` markup — verify Webflow rich text renders them after the first import; fallback is converting tables to list blocks.

Key audit facts: old Next.js URLs (~35: /blog/* + 9 top-level service pages) have been 404ing since 2026-08-22 with no redirects. GA4 present (G-DQD43BSF5Q). OG card set on all pages. One H1 per page. CTA buttons: Calendly `https://calendly.com/william-patterngrowth/30min`, Typeform `https://form.typeform.com/to/pmDzLB6K`.

Done this pass:
- About How we work is cream (verified snapshot)
- About Typeform → `button pg-pill` (ghost)
- Nav Book a call → `button pg-pill-solid`
- Nav Contact → `button pg-nav-ghost` (Daintree, dropped `is-alternate`)
- About link → `nav-text-link pg-nav-link`
- Logo → `navbar7_logo pg-logo-ink` + Global Styles `filter: brightness(0) !important`
- Hamburger lines → `pg-ink-line` + `currentColor !important` on the menu button
- Dropped `color-scheme-5` from Navbar root (scheme was forcing white chrome)
- Home Benefits tagline → `pg-kicker`
- Hero video **kept**. Process **untouched**.

Parked until a real photo file: hero still swap, Benefits icon→photo, Case Study cream bands.

## Remaining list (missionary feel, PG brand)

1. **Preview nav contrast** — canvas still renders the white PNG. Open Preview with custom code on. If still white, upload a dark wordmark and bind it Quiet-only.
2. **Hero media** — parked. Keep the YouTube script until the owner has a file.
3. **Photography** — commission day; see [image-library.md](./image-library.md)
4. **About Process type match** — skipped this pass (homepage Process locked). Titles already `pg-card-title-sm`.
5. **Case Study cream/white bands** — optional
6. **Publish** — only when the user types `publish`

Skip: new serif, cloning missionary IA, stacking `button is-secondary pg-pill`, editing Relume bases, retargeting `*-2` variables.

## Locked system

- Rhythm: cream / white / cream / white / cream (nav, hero, benefits, process, testimonials, CTA, footer)
- Type: **DM Sans only** (Heading variable). No Cormorant. No Georgia.
- Weight 400 on titles. Original primitives only, never `*-2`
- Ghost CTA = `button pg-pill`. Solid Book a call = `button pg-pill-solid`
- No Huawni in the nav. Slug stays `/camp-huawni`. Process **Case Study** pill stays
- Do not edit Relume base classes. Swap `color-scheme-N` for a `pg-*` combo on that instance/parent
- Conversion: Typeform + Calendly URLs stay

## Original variables (use these)

- Citrine White `#F8ECD1`: `variable-02ffddde-22af-e52f-2058-335d14be617d`
- Daintree `#02273A`: `variable-3402ebcb-4e0e-bfaf-548f-baa47c02f49e`
- Koromiko `#FFBF5E`: `variable-39c6a208-78b2-400e-dde0-91c1e3ae5d07`
- White: `relume-variable--neutral-white`
- Heading font: `relume-variable--font-style-heading` (DM Sans)

## IDs

| Thing | Id |
|---|---|
| Home | `6a76384b2e7350a26c98d033` |
| About | `6a7959909f5eb4341d05ef98` |
| Case Study | `6a795e171ba24d9d601abb49` |
| Terms | `6a88aa3ffb198900b4bbb572` |
| Privacy | `6a88aa3eb041b0f3fb455f7d` |
| Navbar component | `12385cc4-fd97-785e-de42-2511db480e46` |
| Quiet variant | `3bf0a794-68b7-8523-7989-30b5d39711f7` |
| Navbar Variant prop | `b95cc331-6ed5-ff93-b6f2-194c173ca72e` |
| Home Navbar instance | `7a33355e-8d84-9e93-fff4-c9c6b43b9772` |
| Footer component root | `4e6519d6-661a-11a4-605f-05e60add23ce` |
| Home Footer instance | `a2864c9d-eb3f-13a8-43a5-510df0157c4e` |
| Global Styles Home instance | `c319cd02-bc86-9957-623c-4c305eb346b4` |
| Hero section | `5545568a-f09d-80c9-6912-537b62c2b11d` |
| H1 | `…b126` (prefix `5545568a-f09d-80c9-6912-537b62c2`) |
| Hero pill | `…b12c` Typeform |
| See Our Work (hidden) | `…b12e` |
| Hero embed (YouTube script) | `be8f324a-d855-4b61-7659-f250bd6a4ba1` |
| Benefits | `…b135` |
| Process | `…b17c` |
| Testimonials | `…b1cb` |
| CTA | `…b224` |
| CTA card | `…b229` |
| Book a call (CTA) | `…b231` Calendly |
| Contact us (CTA) | `…b233` Typeform |
| About layout373 | `50b9a536…eb41b` — now `pg-benefits-cream`; last snapshot still looked navy |
| About layout485 | `71bf1009-507d-e9d3-99ce-3ddf375e0515` — now `pg-process-white`; still missing Home kickers/numbers/pills |
| About header28 | `52796f6c…ea32` — now `pg-hero-white` |
| About team testimonials | `b0eac534…ff87` — `pg-testimonials-white` |
| About closing testimonials | `970326fe…641e` — `pg-testimonials-cream` |

Home element prefix: `5545568a-f09d-80c9-6912-537b62c2`

## pg-* styles

| Style | Kind | Used |
|---|---|---|
| `pg-hero-title` | combo on `heading-style-h1` | Home H1 |
| `pg-hero-white` | combo on `section_header28` | Home hero |
| `pg-hero-media` | standalone | Home embed |
| `pg-pill` | combo on `button` | ghost CTAs |
| `pg-pill-solid` | combo on `button` | Book a call (hover: opacity 0.9, keep Daintree) |
| `pg-benefits-cream` | combo on `section_layout373` | Home Benefits |
| `pg-section-title` | combo on `heading-style-h2` | 400, keep sizes |
| `pg-card-title` | standalone | 34px / 400 / Daintree |
| `pg-card-title-sm` | standalone | 24px (22 mobile) |
| `pg-kicker` | standalone | Process taglines |
| `pg-process-white` | combo on `section_layout485` | Home Process |
| `pg-process-number` | combo on `layout485_number` (+ mobile chain) | Koromiko 400 |
| `pg-testimonials-cream` | combo on `section_testimonial17` | Home + About bottom |
| `pg-testimonials-white` | combo on `section_testimonial17` | About team block (so it doesn't stack cream with How we work) |
| `pg-cta-white` | combo on `section_cta45` | Home |
| `pg-cta-card` | combo on `cta45_card` | Home |
| `pg-footer-cream` | combo on `footer7_component` | all 5 pages |
| `pg-nav-quiet` | unused | Quiet was variant styles instead |

## Designer jobs MCP cannot do

On **Navbar component, Quiet selected** (never Base):

1. Logo → Filter → Brightness 0 (white PNG cannot inherit color). Real dark wordmark to upload later: this repo `public/patterngrowth-full-logo.png`
2. Contact (`button is-secondary is-small is-alternate`) → Daintree text + 1px Daintree border
3. Hamburger lines at tablet → Daintree
4. Then check **Base**: logo/Contact still white on navy

MCP `set_variant_styles` on inner Navbar elements stored values but **did not render**. Root cream did render.

## Constraints that bit us

- Combo classes: append only when the combo **already has properties**. Otherwise replace (e.g. `pg-card-title` replaces `heading-style-h3`)
- `color-scheme-N` must come **off** the section or cards stay the old fill
- `layout373` / `layout485` / `header28` / `testimonial17` are shared with About — Home writes must be instance combos
- Hero embed is a YouTube `<script>` (`dpKlXz-fJK8`); canvas shows a placeholder; check Preview
- Legal and Case Study pages lacked Global Styles (no scheme remap, no Relume `!important` spacing)
- Do not retarget `*-2` variables; they are in active use
- This Next.js repo does not ship to patterngrowth.com

## Next paste (items 1 + 3)

Designer must be open. Quiet selected on the Navbar component.

```
Webflow MCP. Pattern 3.0
site_id: 6a7638492e7350a26c98cfdb
Do not publish. Do not edit Relume bases. Do not unlink Global Styles. Do not touch Footer.

Feel: missionary.com quiet chrome + editorial process. Brand: Pattern Growth (DM Sans 400, original Citrine/Daintree/Koromiko, no serif).

1) About Process must match Home Process on page 6a7959909f5eb4341d05ef98
   Section layout485: 71bf1009-507d-e9d3-99ce-3ddf375e0515 (already pg-process-white)
   - step taglines → pg-kicker
   - step numbers → pg-process-number (original Koromiko, weight 400)
   - step titles → pg-card-title (34px, not heading-style-h2 60px)
   - step CTAs → button pg-pill
   Snapshot Process after.

2) Nav contrast is Designer-only. Do not retry MCP filters on logo/Contact/hamburger.
   Report: Quiet still white-on-cream; user paints Daintree / uploads public/patterngrowth-full-logo.png.

3) Snapshot About How we work (layout373). If still navy, rewrite the inner wrapper instance combo — do not edit Relume base.

Report: classes written, snapshots, leftover navy, what still needs Designer paint.
```

## 2026-10-20 ~02:30 CT — About overhaul, CTA redesign, logo fix (all applied, unpublished)

### Logo (resolved)
All three blackening layers removed: combo-class filter, Global Styles `!important` rule, and the Quiet variant's `filter: brightness(0)` on `navbar7_logo` (removed via `set_variant_styles`). Nav snapshot confirms the Dark Full wordmark renders in its native ink on cream. Sizing: 2.25rem desktop / 2rem tablet+mobile.

### CTA band — Home + About (centered editorial stack)
`pg-cta-row` is now a centered flex column (2rem row gap, zero padding/radius/fill). Structure on both pages:
kicker `pg-kicker` "Work with us" → H2 `heading-style-h2 pg-section-title` "Let's see if we're a fit." → `text-size-medium` "One 30-minute call: where you are, where you need to be, and an honest read on whether we can help." → `button-group is-center` with Book a call (`pg-pill-solid`, Calendly) + Contact us (`pg-pill`, Typeform).
Home heading `…b22c` upgraded from `pg-card-title`. About band is a new section after the FAQ (`76e53e79-c477-5c2e-9d63-fc6cc8645a8a`).

### About page — current state (top to bottom)
1. **Hero (white)** — kicker "About", H1 "Why Pattern exists", rewritten intro ending "…hand you the keys."
2. **Team (cream, `pg-testimonials-cream`)** — kicker "The team"; founder photos rounded 1.25rem (`about_founder-photo` radius + overflow hidden; imgs carry new `pg-photo-cover`); broken bio fixed; bios rewritten.
3. **How we work (white, new combo `pg-benefits-white` on `section_layout373`)** — kicker "Process", Koromiko 01/02/03 via new `pg-about-number` (3.5rem, weight 400 — sized for a 3-col grid, unlike Home's 14rem `pg-process-number`), tightened three bodies.
4. **What we believe (cream, new combo `pg-values-cream` on `section_layout485`)** — REWRITTEN as a ranked credo (J&J-style obligations with quiet Keller/Praxis backbone), four cards in a 2×2 grid (`about_values-grid` now `1fr 1fr`):
   - First: the owner who hired us — household framing
   - Second: the truth — honest read every call
   - Third: the work itself — built the same where nobody inspects
   - Last: our own business — "never supposed to be the point"
5. **Pull-quote (white, `pg-testimonials-white`)** — Lainey only (Kelsee + Grant removed; they remain on Home); off-system "Get a free growth plan" pill removed; `about_quote` scaled to 1.75rem/1.4, max-width 40rem, centered.
6. **FAQ (cream, new `pg-faq-cream` section `37fcd71f-3288-49f5-8c45-920936c57474`)** — kicker "Questions", H2 "Answers before you ask", five stacked `pg-faq-item` Q&As (no accordion). Timeline says "about two months" — **flagged for the owner's correction**. Pricing kept vague per approval.
7. **CTA band (cream)** — matches Home.
8. Footer (cream, unchanged).

FAQPage JSON-LD added to About via `@graph` alongside AboutPage schema (5 Q&As mirror on-page copy).

### New styles this session
`pg-benefits-white`, `pg-values-cream` (combos), `pg-faq-cream`, `pg-faq-item`, `pg-about-number`, `pg-photo-cover` (globals). `about_values-grid` now 2-col base / 2-col medium / 1-col small.

### Outstanding
- Designer disconnected before snapshots of: About pull-quote section, Home CTA band. Retake on reconnect.
- Preview-check nav contrast + CTA fill (canvas misses Global Styles embeds).
- "About two months" FAQ timeline needs the owner's confirmation.
- Blog CMS import still blocked on CMS Hosting upgrade. No publish until user types "publish".
