import { PatternMark } from "@/components/marketing/PatternMark"
import { cn } from "@/lib/utils"

interface PageHeroProps {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  subhead?: React.ReactNode
  /** Primary action, e.g. <GetStartedButton />. One CTA only. */
  cta?: React.ReactNode
  /** Small utility row rendered above the eyebrow (breadcrumbs, jump links). */
  top?: React.ReactNode
  /** Surface: warm cream band (default, Root-style) or page background. */
  variant?: "warm" | "base"
  width?: "page" | "narrow"
  /** Faint pattern watermark in the corner. */
  mark?: boolean
  className?: string
  children?: React.ReactNode
}

/**
 * The one page-opening hero: quiet eyebrow, oversized serif headline,
 * short subhead, single CTA, generous air. Used by every page.
 */
export function PageHero({
  eyebrow,
  title,
  subhead,
  cta,
  top,
  variant = "warm",
  width = "page",
  mark = true,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        variant === "warm"
          ? "bg-tertiary text-tertiary-foreground"
          : "bg-background text-foreground",
        className
      )}
    >
      {mark && (
        <PatternMark className="absolute -top-16 -right-20 w-[26rem] h-[26rem] text-primary opacity-[0.04] hidden md:block" />
      )}
      <div
        className={cn(
          "relative mx-auto px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28",
          width === "page" ? "max-w-page" : "max-w-3xl"
        )}
      >
        {top && <div className="mb-10">{top}</div>}
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="text-display text-foreground text-balance max-w-[20ch] mb-6">
          {title}
        </h1>
        {subhead && (
          <p className="text-body-lg text-muted-foreground max-w-[65ch] mb-8">
            {subhead}
          </p>
        )}
        {cta}
        {children}
      </div>
    </section>
  )
}
