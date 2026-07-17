import Breadcrumbs, { generateBreadcrumbs } from "@/components/ui/breadcrumbs"
import { CtaBand } from "@/components/marketing/CtaBand"
import { PageHero } from "@/components/marketing/PageHero"
import { Panel } from "@/components/marketing/Panel"
import { cn } from "@/lib/utils"

interface ArticleLayoutProps {
  /** Route path, e.g. "/what-is-fractional-cmo" — used for breadcrumbs. */
  path: string
  eyebrow?: React.ReactNode
  title: React.ReactNode
  subhead?: React.ReactNode
  /** Small utility link rendered beside the breadcrumbs (e.g. jump to sections). */
  heroAside?: React.ReactNode
  /** Short summary rendered as a warm panel under the hero copy. */
  tldr?: React.ReactNode
  /** Closing CTA. Defaults to the canonical CtaBand; pass null to omit. */
  cta?: React.ReactNode | null
  children: React.ReactNode
}

/**
 * Shared shell for long-form SEO/article pages: warm PageHero with
 * breadcrumbs, a narrow reading column (via ArticleSection), and the
 * canonical closing CTA band.
 */
export function ArticleLayout({
  path,
  eyebrow,
  title,
  subhead,
  heroAside,
  tldr,
  cta,
  children,
}: ArticleLayoutProps) {
  return (
    <div className="bg-background">
      <PageHero
        top={
          <div className="flex items-center justify-between gap-6">
            <Breadcrumbs items={generateBreadcrumbs(path)} className="mb-0" />
            {heroAside}
          </div>
        }
        eyebrow={eyebrow}
        title={title}
        subhead={subhead}
      >
        {tldr && (
          <Panel tone="sand" className="mt-4 p-6 md:p-8 max-w-[75ch]">
            {tldr}
          </Panel>
        )}
      </PageHero>

      {children}

      {cta === null ? null : cta ?? <CtaBand />}
    </div>
  )
}

interface ArticleSectionProps {
  id?: string
  /** narrow: reading column (default). page: full container for grids. */
  width?: "narrow" | "page"
  className?: string
  children: React.ReactNode
}

/** Uniform section rhythm inside articles — one background, one width system. */
export function ArticleSection({
  id,
  width = "narrow",
  className,
  children,
}: ArticleSectionProps) {
  return (
    <section id={id} className={cn("py-14 sm:py-20", className)}>
      <div
        className={cn(
          "mx-auto px-6 lg:px-8",
          width === "narrow" ? "max-w-3xl" : "max-w-page"
        )}
      >
        {children}
      </div>
    </section>
  )
}
