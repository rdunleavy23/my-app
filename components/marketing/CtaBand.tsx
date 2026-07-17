import { GetStartedButton } from "@/components/ui/get-started-button"
import { PatternMark } from "@/components/marketing/PatternMark"
import { cn } from "@/lib/utils"

interface CtaBandProps {
  eyebrow?: string
  title?: React.ReactNode
  body?: React.ReactNode
  note?: React.ReactNode
  buttonText?: string
  location?: "hero" | "content" | "footer"
  className?: string
}

/**
 * The one canonical closing CTA: a full-bleed primary band with the
 * pattern watermark and the golden GetStartedButton. Used identically
 * on every page.
 */
export function CtaBand({
  eyebrow = "Next step",
  title = <>See If We&rsquo;re a Fit</>,
  body = (
    <>We&rsquo;ll talk about where you are, where you need to be, and whether this makes sense.</>
  ),
  note = (
    <>If we&rsquo;re not the right fit, we&rsquo;ll point you toward someone who can help.</>
  ),
  buttonText = "Schedule a Call",
  location = "footer",
  className,
}: CtaBandProps) {
  return (
    <section className={cn("relative overflow-hidden py-24 lg:py-36 bg-primary", className)}>
      <PatternMark className="absolute -bottom-20 -left-16 w-[24rem] h-[24rem] text-tertiary opacity-[0.05] hidden md:block" />
      <div className="relative mx-auto max-w-3xl px-6 lg:px-8 text-center">
        {eyebrow && <p className="eyebrow mb-3 text-tertiary/70">{eyebrow}</p>}
        <h2 className="text-display-2 text-tertiary mb-4">{title}</h2>
        {body && <p className="text-body-lg text-tertiary mb-2">{body}</p>}
        {note && (
          <p className="text-sm sm:text-base text-tertiary/80 italic mb-8">{note}</p>
        )}
        <GetStartedButton size="lg" location={location}>
          {buttonText}
        </GetStartedButton>
      </div>
    </section>
  )
}
