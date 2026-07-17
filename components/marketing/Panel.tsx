import { cn } from "@/lib/utils"

interface PanelProps {
  /**
   * Flat tonal surfaces (no borders, no shadows):
   * - warm: cream (tertiary) — quiet emphasis on light sections
   * - sand: warm taupe — secondary emphasis
   * - dark: primary — statement panel with light text
   * - navy: deep navy — critical emphasis with light text
   */
  tone?: "warm" | "sand" | "dark" | "navy"
  className?: string
  children: React.ReactNode
}

export function Panel({ tone = "warm", className, children }: PanelProps) {
  const toneClasses = {
    warm: "bg-tertiary text-tertiary-foreground",
    sand: "bg-accent-warm-taupe/25 text-foreground",
    dark: "bg-primary text-primary-foreground",
    navy: "bg-accent-deep-navy text-accent-deep-navy-foreground"
  }

  return (
    <div className={cn("rounded-panel p-8 md:p-12", toneClasses[tone], className)}>
      {children}
    </div>
  )
}
