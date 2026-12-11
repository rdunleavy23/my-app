import { Panel } from "@/components/marketing/Panel"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeader } from "@/components/marketing/SectionHeader"
import { cn } from "@/lib/utils"

interface Testimonial {
  quote: string
  highlight: string
  name: string
  title: string
  company: string
  initials: string
  highlightClass: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with Pattern is personal in the best way. I feel heard and understood, as if they have genuinely become students of our product. What sets them apart is that they truly learned our organization. They didn't offer generic, untested methods. Although operating as a third party, they felt like an extension of our full-time team.",
    highlight: "extension of our full-time team",
    name: "Lainey Buchanan",
    title: "Director",
    company: "Camp Huawni",
    initials: "LB",
    highlightClass: "bg-primary/10 text-foreground",
  },
  {
    quote:
      "Solo marketing is hard when you're juggling strategy, execution, and constantly shifting priorities. Having a marketing partner with the ability to zoom out and also get tactical is hard to find. Pattern Growth helped elevate our strategy, and they provided strong guidance on the efforts that would actually move the needle.",
    highlight: "zoom out and also get tactical",
    name: "Kelsee McGee",
    title: "Director of Marketing",
    company: "Pursuit Sales Solutions",
    initials: "KM",
    highlightClass: "bg-primary/10 text-foreground",
  },
  {
    quote:
      "Pattern doesn't just make your site look good, they make it look like you. From first conversation to final product, they do brand elevation like no one I've seen.",
    highlight: "make it look like you",
    name: "Grant Price",
    title: "Owner",
    company: "Magician Grant Price",
    initials: "GP",
    highlightClass: "bg-primary/10 text-foreground",
  },
]

type SplitResult =
  | { matched: true; before: string; after: string }
  | { matched: false; before: ""; after: "" }

function splitOnce(quote: string, highlight: string): SplitResult {
  if (!highlight) return { matched: false, before: "", after: "" }
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const match = new RegExp(escaped, "i").exec(quote)
  if (!match) return { matched: false, before: "", after: "" }
  return {
    matched: true,
    before: quote.slice(0, match.index),
    after: quote.slice(match.index + match[0].length),
  }
}

function TestimonialCard({
  quote,
  highlight,
  name,
  title,
  company,
  highlightClass,
  featured = false,
}: Testimonial & { featured?: boolean }) {
  const parts = splitOnce(quote, highlight)

  const Wrapper = featured ? Panel : "div"

  return (
    <Wrapper
      {...(featured ? { tone: "warm" as const } : {})}
      className={cn(
        "h-full flex flex-col text-left",
        featured
          ? "p-7 lg:p-9 lg:col-span-2 lg:row-span-2"
          : "pt-6 border-t border-primary/20"
      )}
    >
      <blockquote
        className={cn(
          "text-foreground leading-relaxed mb-6 text-left",
          featured ? "text-body-lg" : "text-base"
        )}
      >
        {parts.matched ? (
          <>
            &ldquo;{parts.before}
            <mark className={cn("rounded px-1 font-medium", highlightClass)}>
              {highlight}
            </mark>
            {parts.after}&rdquo;
          </>
        ) : (
          <>&ldquo;{quote}&rdquo;</>
        )}
      </blockquote>
      <footer className="mt-auto not-italic pt-5">
        <p className="text-base font-semibold text-primary leading-tight">
          {name}
        </p>
        <p className="text-sm text-primary/60 mt-1">
          {title}, {company}
        </p>
      </footer>
    </Wrapper>
  )
}

interface TestimonialsProps {
  eyebrow?: string
  title?: React.ReactNode
  subhead?: React.ReactNode
  variant?: "base" | "warm"
}

export function Testimonials({
  eyebrow = "Proof",
  title = "What clients say",
  subhead = (
    <>The three things we most want to be true&nbsp;&mdash; in our clients&rsquo; words.</>
  ),
  variant = "base",
}: TestimonialsProps = {}) {
  // Feature the longest quote: it leads and spans two columns on desktop
  const featuredIndex = testimonials.reduce(
    (longest, t, i) =>
      t.quote.length > testimonials[longest].quote.length ? i : longest,
    0
  )
  const featured = testimonials[featuredIndex]
  const rest = testimonials.filter((_, i) => i !== featuredIndex)

  return (
    <MarketingSection variant={variant}>
      <div className="mx-auto max-w-page px-6 lg:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} subhead={subhead} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
          <TestimonialCard {...featured} featured />
          {rest.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </MarketingSection>
  )
}
