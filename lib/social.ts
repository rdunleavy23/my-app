/**
 * Site-wide social preview image (Open Graph + Twitter/X): the Pattern Growth logo.
 *
 * Source file: public/patterngrowth-full-logo.png (2236x467).
 * Next.js replaces a parent's `openGraph` / `twitter` objects wholesale when a
 * page defines its own, so every page references these explicitly.
 *
 * To change the preview: swap SOCIAL_IMAGE_URL (and dimensions). If platforms keep
 * showing the old image, bump the `?v=` query so crawlers treat it as a new URL.
 */
const SOCIAL_IMAGE_URL = "/patterngrowth-full-logo.png?v=1"
const SOCIAL_IMAGE_ALT = "Pattern Growth"

export const openGraphImages = [
  {
    url: SOCIAL_IMAGE_URL,
    width: 2236,
    height: 467,
    alt: SOCIAL_IMAGE_ALT,
    type: "image/png",
  },
]

export const twitterImages = [{ url: SOCIAL_IMAGE_URL, alt: SOCIAL_IMAGE_ALT }]
