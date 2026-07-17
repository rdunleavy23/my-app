import type { Metadata } from "next"
import Link from "next/link"
import { GetStartedButton } from "@/components/ui/get-started-button"
import dynamic from "next/dynamic"
import { Suspense } from "react"
import { ApproachSkeleton } from "@/components/skeletons/approach-skeleton"
import { createServiceSchema, createFAQSchema, createReviewSchema } from "@/lib/schemas"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { SectionHeader } from "@/components/marketing/SectionHeader"
import { FaqList } from "@/components/marketing/FaqList"
import { PageHero } from "@/components/marketing/PageHero"
import { CtaBand } from "@/components/marketing/CtaBand"
import { Testimonials, testimonials } from "@/components/Testimonials"

const Approach = dynamic(() => import("./(marketing)/_sections/approach-enhanced").then(mod => mod.default), {
  loading: () => <ApproachSkeleton />,
})

export const metadata: Metadata = {
  title: "Pattern Growth | A Marketing Partner Who Works Like Part of Your Team",
  description: "Pattern Growth embeds with boutique businesses and solo founders. Senior partners only, no agency layers — we learn your business, build the strategy with you, and take marketing off your plate.",
  keywords: "marketing partner, boutique business marketing, solo founder marketing, embedded marketing strategy, senior marketing strategist",
  alternates: { canonical: "https://www.patterngrowth.com" },
  robots: { index: true, follow: true },
  other: {
    'article:modified_time': '2026-07-06',
  },
  openGraph: {
    title: "Pattern Growth | A Marketing Partner Who Works Like Part of Your Team",
    description: "Senior partners only, no agency layers. We learn your business, build the strategy with you, and take marketing off your plate.",
    type: "website",
    siteName: "Pattern Growth",
  },
}

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.patterngrowth.com/#website",
    name: "Pattern Growth",
    alternateName: ["Pattern", "PatternGrowth"],
    url: "https://www.patterngrowth.com",
    publisher: {
      "@id": "https://www.patterngrowth.com/#organization"
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.patterngrowth.com/blog?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const serviceSchema = createServiceSchema({
    name: "Embedded Marketing Partnership",
    description: "A senior-led marketing partnership for boutique businesses and solo founders. We learn your business, build the strategy with you, and take marketing off your plate — senior partners only, no agency layers.",
    url: "https://www.patterngrowth.com/",
    provider: "Pattern Growth"
  });

  const reviewSchemas = testimonials.map((t) =>
    createReviewSchema({
      reviewBody: t.quote,
      author: {
        name: t.name,
        jobTitle: t.title,
        worksFor: t.company,
      },
    })
  );

  const faqSchema = createFAQSchema([
    {
      "@type": "Question",
      name: "How involved do we need to be?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most at the start, while we're learning your business — that goes best when we can spend real time with you and whoever makes decisions. After that it's lighter: reviews, feedback, key calls. This only works as a real partnership, but we're not asking you to clear your calendar."
      }
    },
    {
      "@type": "Question",
      name: "What makes you different from an agency or a fractional CMO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You work directly with a senior strategist who learns your business and treats it like their own — no account managers, no handoffs, no recycled playbook. Clients tell us it feels like an extension of their team."
      }
    },
    {
      "@type": "Question",
      name: "Can we start right away?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If we have capacity, yes — shortly after we shape the work together. If we're at capacity, we'll tell you our next opening rather than rushing your engagement. Quality matters more than filling slots."
      }
    }
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {reviewSchemas.map((schema, i) => (
        <script
          key={`review-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="bg-background">

        {/* Hero */}
        <PageHero
          title="A marketing partner who works like part of your team."
          subhead={
            <>Pattern Growth embeds with boutique businesses and solo founders. We learn your business like it&rsquo;s our own, build the strategy with you, and take marketing off your plate&nbsp;&mdash; senior partners only, no agency layers.</>
          }
          cta={<GetStartedButton />}
        >
          <div className="mt-20 lg:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-sm">
            <div className="border-t border-primary/20 pt-5">
              <p className="eyebrow mb-2">Senior partners only</p>
              <p className="text-muted-foreground leading-relaxed">The person you meet on the first call is the person doing the work. No handoffs, no junior teams.</p>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <p className="eyebrow mb-2">Deeply embedded</p>
              <p className="text-muted-foreground leading-relaxed">We learn your business&nbsp;&mdash; your product, your customers, your numbers&nbsp;&mdash; until we think like you do.</p>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <p className="eyebrow mb-2">Yours, always</p>
              <p className="text-muted-foreground leading-relaxed">The strategy, playbooks, and systems: built in your voice, living in your tools, yours to keep.</p>
            </div>
          </div>
        </PageHero>

        {/* Their Situation */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader
              eyebrow="The situation"
              title={<>You shouldn&rsquo;t have to carry marketing alone.</>}
            />
            <div className="space-y-4 text-body-lg text-muted-foreground max-w-[65ch]">
              <p>
                If you run a boutique business, marketing probably lives on your plate by default. You know it matters. Maybe you&rsquo;ve tried handing it off&nbsp;&mdash; and got an account manager instead of a thinker, or a freelancer who needed more managing than the work saved. So it stays with you, wedged between everything only you can do.
              </p>
              <p>
                What you need isn&rsquo;t a vendor. It&rsquo;s a partner you trust enough to hand it to.
              </p>
            </div>
          </div>
        </MarketingSection>

        {/* The Partnership */}
        <Suspense fallback={<ApproachSkeleton />}>
          <Approach />
        </Suspense>

        {/* Proof */}
        <Testimonials />

        {/* Honest Counsel */}
        <MarketingSection variant="warm">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader
              eyebrow="Our stance"
              title="A senior partner, not another vendor."
            />
            <div className="space-y-4 text-body-lg text-muted-foreground max-w-[65ch]">
              <p>
                If marketing at your company is a department, hire a full-time CMO. If you have a team of marketers who need leadership, a fractional CMO is worth every penny. If you know exactly what you need and want volume, an agency can produce it.
              </p>
              <p>
                But if you&rsquo;re the one carrying marketing&nbsp;&mdash; no team to lead, no brief to hand an agency&nbsp;&mdash; what you need is a senior partner who learns your business, thinks alongside you, and takes it off your plate. That&rsquo;s what we&rsquo;re built for.
              </p>
              <p>
                Weighing your options? Here&rsquo;s our{" "}
                <Link href="/sprint-vs-fractional-cmo" className="text-primary hover:underline font-medium">
                  honest take on all of them
                </Link>
                . And if we&rsquo;re not your answer, we&rsquo;ll say so on the first call.
              </p>
            </div>
          </div>
        </MarketingSection>

        {/* Common Questions */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader eyebrow="FAQ" title="Common Questions" />

            <FaqList
              items={[
                {
                  question: "How involved do we need to be?",
                  answer: (
                    <div className="space-y-3">
                      <p>Most at the start, while we&rsquo;re learning your business&nbsp;&mdash; that goes best when we can spend real time with you and whoever makes decisions. After that it&rsquo;s lighter: reviews, feedback, key calls. This only works as a real partnership, but we&rsquo;re not asking you to clear your calendar.</p>
                    </div>
                  ),
                },
                {
                  question: "What makes you different from an agency or a fractional CMO?",
                  answer: (
                    <div className="space-y-3">
                      <p>You work directly with a senior strategist who learns your business and treats it like their own&nbsp;&mdash; no account managers, no handoffs, no recycled playbook. Clients tell us it feels like an extension of their team.</p>
                      <p>Our <Link href="/sprint-vs-fractional-cmo" className="text-primary hover:underline">honest comparison of your options</Link> is here.</p>
                    </div>
                  ),
                },
                {
                  question: "Can we start right away?",
                  answer: (
                    <div className="space-y-3">
                      <p>If we have capacity, yes&nbsp;&mdash; shortly after we shape the work together. If we&rsquo;re at capacity, we&rsquo;ll tell you our next opening rather than rushing your engagement. Quality matters more than filling slots.</p>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </MarketingSection>

        {/* The Ask */}
        <CtaBand location="hero" />

      </div>
    </>
  )
}
