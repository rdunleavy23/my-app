# Image library — decision and production spec

**Decision (locked, not a poll):** **Commission one editorial day.** Licensing is a bridge, not the system. No Unsplash/Pexels. No AI people. No “business team.”

Missionary’s look is subject-true photography. Pattern’s equivalent is owner-operated places and the work on a real table. Stock can copy lighting. It cannot copy *us*.

## Budget

| Line | Range | Notes |
|------|-------|--------|
| Photographer (editorial, not headshots), 1 day | $2,500–$6,000 | 3 locations + still-life table |
| Usage (web + ads, 3 years, non-exclusive) | $500–$2,000 | Buy-out if the day is cheap |
| Travel / locations | $200–$800 | Camp Huawni + one shop + studio table |
| Color / film grade of the set | included or +$300 | One recipe on every file |
| **Day total** | **$3,200–$8,800** | Plan’s $2.5k–$8k plus usage |
| Bridge: 2 editorial still-lifes (Stocksy / Offset / Connected Archives) | $80–$350 each | Hero + CTA only, while the day is booked |
| Microstock / AI | $0 | Do not buy |

**Bridge search (objects only):** “notebook window light still life,” “printed paper desk analog,” “linen table empty natural light.” Never “consultant,” “laptop meeting,” “missionary.”

If the homepage must ship a photo before the day, license **two** still-lifes and replace them after the shoot. Do not build the whole site on the bridge.

## 10-shot list (8 required, 2 spare)

Grade as one set. 4:5 and 16:9 crops from each. Deliver color + a match-grade.

| # | Subject | Use | Must | Must not |
|---|---------|-----|------|----------|
| 01 | Desk still life (campaign print, notebook, pencil) | Home hero | Window light, analog, close | Laptop as hero, wide office |
| 02 | Empty wood / linen table | Home CTA + quote overlay | Cream/warm, negative space | Busy kitchen stock |
| 03 | Shop interior dusk | Mid-page / About | Real client space | Pointing at a monitor |
| 04 | Workbench tools | Card / Benefits later | Tight crop, metal + wood | Clip-art tools |
| 05 | Hands + markup | Proof / process support | Real papers | Handshake, stock diversity pose |
| 06 | Whiteboard mid-work | About | Legible marks, tight | Empty board, staged Sharpies |
| 07 | Storefront overcast | Texture / OG | Weather, no signage we can't use | Blue-sky “success” exterior |
| 08 | Camp Huawni architecture | Case Study only | Building / land crop | Faces of minors; not in global nav |
| 09 spare | Printed one-pager as object | Cards | Paper as the subject | Screenshot of a website |
| 10 spare | Partner at a table, not looking at camera | About | Available light | Headshot smile |

## Grade recipe (on the files, not in CSS)

- Slight film: lift blacks a little, warm midtones toward Citrine, keep Daintree in the shadows.
- Grain: fine, consistent. No heavy green LUT (that is Missionary’s olive, not ours).
- Saturation: down a notch. Koromiko objects can stay; don't grade gold out.
- Tool: Dehancer or a single Camera Raw preset named `pg-editorial-v1`. Apply to every file.

## Delivery

```
01-hero-desk-still-v1.tif
01-hero-desk-still-v1-16x9.jpg
01-hero-desk-still-v1-4x5.jpg
…
```

- Master: TIFF, Adobe RGB, 16-bit, longest edge ≥ 6000px
- Web: JPEG sRGB, 2400px long edge, plus WebP
- Names: `nn-role-subject-v#`
- Upload to Webflow Assets only after the owner approves the crop in a snapshot

## Photographer one-pager

Shoot like a magazine, not a brand film. Analog, close, no pointing-at-laptops. We are a consultancy for owner-operated businesses. Pictures of the work and the places — Camp Huawni (architecture only), one shop, a table of still lifes. People if they appear are in the work, not posing. No AI. No extra stock. Usage: website + social + ads, 3 years.

## Status

- Spec: written.
- Files: **none yet.** Do not put a random photo on the homepage.
- Next UI moment (hero) waits on: (1) layout approval, (2) a real file or an explicit placeholder.
