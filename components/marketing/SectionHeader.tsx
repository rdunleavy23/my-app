import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: React.ReactNode
  subhead?: React.ReactNode
  align?: "left" | "center"
  headingLevel?: "h1" | "h2"
  titleId?: string
  className?: string
  eyebrowClassName?: string
  titleClassName?: string
  subheadClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subhead,
  align = "left",
  headingLevel = "h2",
  titleId,
  className,
  eyebrowClassName,
  titleClassName,
  subheadClassName,
}: SectionHeaderProps) {
  const Heading = headingLevel

  return (
    <div className={cn("mb-14", align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-3", eyebrowClassName)}>{eyebrow}</p>
      )}
      <Heading
        id={titleId}
        className={cn("text-display-2 text-foreground", titleClassName)}
      >
        {title}
      </Heading>
      {subhead && (
        <p
          className={cn(
            "mt-5 text-body-lg text-primary/70 max-w-[60ch]",
            align === "center" && "mx-auto",
            subheadClassName
          )}
        >
          {subhead}
        </p>
      )}
    </div>
  )
}
