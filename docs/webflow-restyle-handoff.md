# Pattern 3.0 restyle handoff

**Live site:** https://www.patterngrowth.com (Webflow, not this Next.js repo)  
**Webflow site id:** `6a7638492e7350a26c98cfdb`  
**Designer:** https://pattern-3-0.design.webflow.com?app=dc8209c65e3ec02254d15275ca056539c89f6d15741893a0adf29ad6f381eb99  
**Last published:** 2026-08-22. **Do not publish until the user types `publish`.**

Webflow Designer already persists unpublished work. This file is the chat handoff: open a new Cursor chat, attach this file, keep Designer in the foreground, paste the next prompt.

## Where we stopped

**2026-10-19 ~23:00 CT.** Steps 6–10 written. Designer MCP timed out after About snapshots. **Not published.**

Reopen Designer: [Pattern 3.0 with MCP app](https://pattern-3-0.design.webflow.com?app=dc8209c65e3ec02254d15275ca056539c89f6d15741893a0adf29ad6f381eb99)

| Step | Status |
|---|---|
| 6 GS + Quiet default | Done. GS on CS/Terms/Privacy/404 too. All 5 Navbars Quiet. 404 has no Navbar. |
| 7–8 About | Classes written. Hero `pg-hero-white` + `pg-hero-title`. Team testimonials `pg-testimonials-white` (avoids cream-on-cream). How we work `pg-benefits-cream`. Process `pg-process-white`. Bottom testimonials `pg-testimonials-cream`. h2s `pg-section-title`. h3s `pg-card-title-sm`. Typeform `button pg-pill-solid`. **Canvas snapshot of How we work still looked navy** — likely stale; no `color-scheme-5` remains on About. Reload canvas and check. |
| 9 Case Study | H1 `pg-hero-title`, tagline `pg-kicker`, h2s `pg-section-title`, h3s `pg-card-title-sm`, Book a call `pg-pill-solid`, Typeform `pg-pill`. Slug still `camp-huawni`. |
| 10 Legal | `legal-h1` / `legal-h2` now Heading font + weight 400 (affects Terms and Privacy). |
| 11 Nav contrast | Still Designer-only on Quiet: logo Brightness 0, Contact Daintree, hamburger Daintree, cream mobile panel. White logo/Contact/hamburger on cream on all 5 pages. |
| 13 Publish | Only when user types `publish` |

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
| About layout373 (still navy) | `50b9a536…eb41b` |
| About layout485 (still scheme 2) | `71bf1009-507d-e9d3-99ce-3ddf375e0515` |
| About header28 | `52796f6c…ea32` still `color-scheme-2` |
| About testimonial17 | `b0eac534…ff87` and `970326fe…641e` still `color-scheme-3` |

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

## Next paste (step 6)

If Case Study / Terms / Privacy already have a Global Styles instance, skip inserts. Then About.

```
Webflow MCP. Pattern 3.0
site_id: 6a7638492e7350a26c98cfdb

Do not publish. Do not edit Relume Base styles. Do not unlink or duplicate Global Styles. Do not touch Footer. Do not restyle About sections yet.

Site default going forward:
- Global Styles instance on every static page
- Navbar Variant = Quiet on every instance
Home already has both. About already has Global Styles; its nav may still be Base.

Pages that should get Global Styles if missing:
- Case Study: 6a795e171ba24d9d601abb49
- Terms: 6a88aa3ffb198900b4bbb572
- Privacy: 6a88aa3eb041b0f3fb455f7d
Try 404 if list_pages returns it. Skip Password, Home, About, Style Guide.

Global Styles: look up by name. Home instance c319cd02-bc86-9957-623c-4c305eb346b4 sits BEFORE the Navbar.
Quiet variant: 3bf0a794-68b7-8523-7989-30b5d39711f7
Navbar Variant prop: b95cc331-6ed5-ff93-b6f2-194c173ca72e
Navbar component: 12385cc4-fd97-785e-de42-2511db480e46

A. For each missing page: snapshot top (nav + first section). Insert Global Styles as sibling BEFORE Navbar (insert_component_instance, creation_position before). One instance per page. Snapshot after. If a page breaks, remove only that new instance and stop that page.

B. If A did not need a rollback: set Variant = Quiet on About, Case Study, Terms, Privacy (and 404 if it has a Navbar). Do not change Base variant styles. Snapshot About navbar. Cream bar expected; logo/Contact may still be white — report, do not retry MCP filters.

Report: new GS instance ids, before/after notes, which navs are Quiet, any rollback.
```

## After step 6: About (step 7)

Reuse Home combos on About only. Do not edit Relume bases.

- header28 → `pg-hero-white` (drop `color-scheme-2`)
- both testimonial17 → `pg-testimonials-cream` (drop `color-scheme-3`)
- layout373 navy → `pg-benefits-cream` (drop `color-scheme-5`)
- layout485 → `pg-process-white` (drop `color-scheme-2`)
- If two cream sections stack, make the team block white (new combo)
- H1 → `pg-hero-title`; h2s → `pg-section-title`; h3s → `pg-card-title-sm`; Typeform → `pg-pill-solid`

## Constraints that bit us

- Combo classes: append only when the combo **already has properties**. Otherwise replace (e.g. `pg-card-title` replaces `heading-style-h3`)
- `color-scheme-N` must come **off** the section or cards stay the old fill
- `layout373` / `layout485` / `header28` / `testimonial17` are shared with About — Home writes must be instance combos
- Hero embed is a YouTube `<script>` (`dpKlXz-fJK8`); canvas shows a placeholder; check Preview
- Legal and Case Study pages lacked Global Styles (no scheme remap, no Relume `!important` spacing)
- Do not retarget `*-2` variables; they are in active use
- This Next.js repo does not ship to patterngrowth.com
