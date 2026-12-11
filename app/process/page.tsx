import type { Metadata } from "next"
import { openGraphImages, twitterImages } from "@/lib/social"
import Link from "next/link"
import dynamic from "next/dynamic"
import { GetStartedButton } from "@/components/ui/get-started-button"
import Breadcrumbs from "@/components/ui/breadcrumbs"
import { ErrorBoundary } from "@/components/error-boundary"
import { createServiceSchema, createWebPageSchema, createFAQSchema, createBreadcrumbListSchema } from "@/lib/schemas"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeader } from "@/components/marketing/SectionHeader"
import { FaqList } from "@/components/marketing/FaqList"
import { PageHero } from "@/components/marketing/PageHero"
import { CtaBand } from "@/components/marketing/CtaBand"
import { testimonials } from "@/components/Testimonials"
import { cn } from "@/lib/utils"
import {
  heroContent,
  ctaContent,
  faqs,
  processMetadata
} from "@/config/process"

const ComparisonTable = dynamic(() => import("@/components/ui/comparison-table").then(mod => mod.ComparisonTable), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg mb-12" />
})

export const metadata: Metadata = {
  title: processMetadata.title,
  description: processMetadata.description,
  keywords: processMetadata.keywords,
  alternates: { canonical: "https://www.patterngrowth.com/process" },
  openGraph: {
    type: "website",
    url: "https://www.patterngrowth.com/process",
    title: processMetadata.title,
    description: processMetadata.description,
    siteName: "Pattern Growth",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    images: twitterImages,
    title: processMetadata.title,
    description: processMetadata.description,
  },
  robots: { index: true, follow: true },
}

function splitOnce(text: string, highlight: string) {
  if (!highlight) return null
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const match = new RegExp(escaped, "i").exec(text)
  if (!match) return null
  return {
    before: text.slice(0, match.index),
    matched: match[0],
    after: text.slice(match.index + match[0].length),
  }
}

export default function ProcessPage() {
  const serviceSchema = createServiceSchema({
    name: "Embedded Marketing Partnership",
    description: processMetadata.description,
    url: "https://www.patterngrowth.com/process",
    provider: "Pattern Growth"
  })

  const webPageSchema = createWebPageSchema(
    processMetadata.title,
    processMetadata.description,
    "https://www.patterngrowth.com/process"
  )

  const faqSchema = createFAQSchema(
    faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.join(" ")
      }
    }))
  )

  const breadcrumbSchema = createBreadcrumbListSchema([
    { label: 'Home', href: '/', position: 1 },
    { label: 'How We Work', position: 2 }
  ])

  const lainey = testimonials.find(t => t.name === "Lainey Buchanan")
  const kelsee = testimonials.find(t => t.name === "Kelsee McGee")
  const featuredTestimonials = [lainey, kelsee].filter(Boolean)

  return (
    <ErrorBoundary>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="min-h-screen bg-background">

        {/* Hero */}
        <PageHero
          top={<Breadcrumbs items={[{ label: 'How We Work' }]} className="mb-0" />}
          eyebrow={heroContent.eyebrow}
          title={heroContent.headline}
          subhead={heroContent.subheadline}
          cta={<GetStartedButton />}
        />

        {/* The Shift */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader
              eyebrow="The shift"
              title={<>You&rsquo;ve had two options. Neither felt right.</>}
            />
            <div className="space-y-4 text-body-lg text-muted-foreground max-w-[65ch]">
              <p>
                Keep doing marketing yourself&nbsp;&mdash; nights, weekends, wherever it fits around the work only you can do. Or hire an agency, and get a layer of account managers between you and whoever&rsquo;s actually thinking about your business.
              </p>
              <p>
                There&rsquo;s a third way: a partner who embeds. We sit inside your business&nbsp;&mdash; your numbers, your customers, your goals&nbsp;&mdash; until we understand it the way you do. Then we build the strategy together, and help you run it.
              </p>
            </div>
          </div>
        </MarketingSection>

        {/* Comparison Table */}
        <MarketingSection variant="base" className="border-t border-primary/10">
          <div className="mx-auto max-w-page px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="How Pattern Growth compares"
              title={
                <>
                  A senior partner,
                  <br />
                  <span className="italic">not another vendor.</span>
                </>
              }
              className="mb-8"
            />

            <ComparisonTable
              columns={["Strategy", "Customization", "Speed", "Independence", "Cost"]}
              rows={[
                {
                  label: "Pattern Growth",
                  isHighlighted: true,
                  values: {
                    Cost: "check",
                    Speed: "check",
                    Strategy: "check",
                    Customization: "check",
                    Independence: "check",
                  },
                },
                {
                  label: "Full-time CMO",
                  values: {
                    Cost: "x",
                    Speed: "x",
                    Strategy: "check",
                    Customization: "check",
                    Independence: "question",
                  },
                },
                {
                  label: "Fractional CMO",
                  values: {
                    Cost: "x",
                    Speed: "check",
                    Strategy: "check",
                    Customization: "check",
                    Independence: "x",
                  },
                },
                {
                  label: "Marketing agency",
                  values: {
                    Cost: "question",
                    Speed: "check",
                    Strategy: "question",
                    Customization: "question",
                    Independence: "x",
                  },
                },
                {
                  label: "DIY tools",
                  values: {
                    Cost: "check",
                    Speed: "check",
                    Strategy: "x",
                    Customization: "x",
                    Independence: "check",
                  },
                },
              ]}
              className="mt-8"
            />
          </div>
        </MarketingSection>

        {/* How the Partnership Works */}
        <MarketingSection variant="warm">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader
              eyebrow="The arc"
              title="How the partnership works"
              subhead="Every engagement is shaped around your business, but the arc is always the same: we learn, we build with you, we hand you the keys."
            />

            <div className="space-y-10">
              <div>
                <h3 className="text-title font-semibold text-foreground mb-3">
                  We learn your business.
                </h3>
                <p className="text-body-lg text-muted-foreground max-w-[65ch]">
                  Before we recommend anything, we listen. We go through your numbers&nbsp;&mdash; what you&rsquo;ve spent, what came back, which customers stuck around. We talk with you and anyone who touches your marketing. You&rsquo;ll see every finding, including the uncomfortable ones.
                </p>
              </div>

              <div>
                <h3 className="text-title font-semibold text-foreground mb-3">
                  We build the strategy with you.
                </h3>
                <p className="text-body-lg text-muted-foreground max-w-[65ch]">
                  Not for you&nbsp;&mdash; with you. Together we decide where to focus, what to say, and what to stop doing. When someone asks about your marketing plan, you won&rsquo;t be repeating ours. You&rsquo;ll be explaining yours.
                </p>
              </div>

              <div>
                <h3 className="text-title font-semibold text-foreground mb-3">
                  We help you run it, and hand you the keys.
                </h3>
                <p className="text-body-lg text-muted-foreground max-w-[65ch]">
                  The first campaigns, the messaging, the systems that keep it moving. Everything documented in plain language, in tools you already use. When the work wraps, the strategy, playbooks, and dashboards are yours&nbsp;&mdash; and so is our number.
                </p>
              </div>
            </div>
          </div>
        </MarketingSection>

        {/* What You Can Expect / What We'll Ask */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-page px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="The exchange"
              title={<>What you can expect&nbsp;&mdash; and what we&rsquo;ll ask of you</>}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-xl font-semibold text-foreground mb-5">From us</h3>
                <ul className="space-y-4 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">A senior partner start to finish</span>&nbsp;&mdash; the person you meet is the person doing the work.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">Everything in plain language</span>&nbsp;&mdash; if you can&rsquo;t explain the strategy back to us, we haven&rsquo;t finished the job.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">Work shaped to what you need</span>&nbsp;&mdash; you&rsquo;ll never pay for things your business doesn&rsquo;t.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">Nothing held hostage</span>&nbsp;&mdash; everything lives in your tools, under your logins.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">And the truth, kindly</span>&nbsp;&mdash; if a favorite channel isn&rsquo;t working, we&rsquo;ll show you why, with your numbers.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-xl font-semibold text-foreground mb-5">From you</h3>
                <ul className="space-y-4 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">Openness with your numbers</span>&nbsp;&mdash; analytics, ad platforms, CRM, even the tools you&rsquo;re a little embarrassed about.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span><span className="text-foreground font-medium">Real time early on</span>, with whoever makes decisions.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                    <span>And a <span className="text-foreground font-medium">willingness to hear</span> that a favorite channel might be the problem.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </MarketingSection>

        {/* What It Feels Like */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-page px-6 lg:px-8">
            <SectionHeader
              eyebrow="Proof"
              title="What it feels like"
              subhead={
                <>
                  Clients say it better than we can&nbsp;&mdash;{" "}
                  <Link href="/" className="text-primary hover:underline font-medium">
                    more of what clients say about Pattern Growth
                  </Link>{" "}
                  is on our homepage.
                </>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredTestimonials.map((t) => {
                if (!t) return null
                const parts = splitOnce(t.quote, t.highlight)
                return (
                  <div key={t.name} className="h-full pt-6 border-t border-primary/20 flex flex-col text-left">
                    <blockquote className="text-base text-foreground leading-relaxed mb-6">
                      {parts ? (
                        <>
                          &ldquo;{parts.before}
                          <mark className={cn("rounded px-1 font-medium", t.highlightClass)}>
                            {parts.matched}
                          </mark>
                          {parts.after}&rdquo;
                        </>
                      ) : (
                        <>&ldquo;{t.quote}&rdquo;</>
                      )}
                    </blockquote>
                    <footer className="mt-auto pt-5">
                      <p className="text-base font-semibold text-primary leading-tight">
                        {t.name}
                      </p>
                      <p className="text-sm text-primary/60 mt-1">
                        {t.title}, {t.company}
                      </p>
                    </footer>
                  </div>
                )
              })}
            </div>
          </div>
        </MarketingSection>

        {/* Common Questions */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader eyebrow="FAQ" title="Common Questions" />

            <FaqList
              items={faqs.map((faq) => ({
                question: faq.question,
                answer: (
                  <div className="space-y-3">
                    {faq.answer.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                ),
              }))}
            />
          </div>
        </MarketingSection>

        {/* The Ask */}
        <CtaBand
          title={ctaContent.heading}
          body={ctaContent.body}
          note={
            <>
              {ctaContent.subtext}
              <br />
              <span className="italic">P.S. {ctaContent.postscript}</span>
            </>
          }
          buttonText={ctaContent.ctaText}
        />

      </div>
    </ErrorBoundary>
  )
}
