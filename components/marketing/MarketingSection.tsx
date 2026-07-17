import { cn } from "@/lib/utils"

interface MarketingSectionProps {
  /**
   * Surface system (flat-panel language):
   * - base: page background
   * - warm: full-bleed cream band (tertiary)
   * - band: full-bleed dark statement band (primary)
   */
  variant?: "base" | "warm" | "band"
  className?: string
  children: React.ReactNode
}

export function MarketingSection({
  variant = "base",
  className,
  children
}: MarketingSectionProps) {
  const variantClasses = {
    base: "bg-background text-foreground",
    warm: "bg-tertiary text-tertiary-foreground",
    band: "bg-primary text-primary-foreground"
  }

  return (
    <section className={cn("py-24 lg:py-36", variantClasses[variant], className)}>
      {children}
    </section>
  )
}
