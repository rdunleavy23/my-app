import type { Metadata } from "next"
import { openGraphImages } from "@/lib/social"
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
import { Square, CheckCircle2 } from "lucide-react"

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
    images: openGraphImages,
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

        {/* The Engagement — pricing/package overview */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-page px-6 lg:px-8">
            <SectionHeader
              eyebrow="The engagement"
              title="One partnership. No packages."
              subhead={
                <>We don&rsquo;t sell tiers, because your business isn&rsquo;t a tier. Here&rsquo;s how the engagement is shaped&nbsp;&mdash; and how the price is set.</>
              }
            />

            <div className="rounded-panel border border-primary/15 p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div>
                  <h3 className="text-title font-semibold text-foreground mb-4">
                    Embedded marketing partnership
                  </h3>
                  <p className="text-body-lg text-muted-foreground mb-6">
                    A senior partner learns your business, builds the strategy with you, and takes marketing off your plate. Every engagement is scoped on the first call to what your business actually needs&nbsp;&mdash; nothing more.
                  </p>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>A senior partner start to finish&nbsp;&mdash; the person you meet is the person doing the work</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Everything in plain language, documented in your voice</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Nothing held hostage&nbsp;&mdash; it all lives in your tools, under your logins</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:border-l lg:border-primary/10 lg:pl-16">
                  <p className="eyebrow mb-3">The investment</p>
                  <p className="text-display-2 font-serif text-primary mb-3">Custom-scoped</p>
                  <p className="text-muted-foreground mb-6">
                    You&rsquo;ll know the exact number before we start, and you&rsquo;ll never pay for things your business doesn&rsquo;t need.
                  </p>
                  <p className="text-sm text-muted-foreground mb-8">
                    Weighing your options first? Here&rsquo;s our{" "}
                    <Link href="/sprint-vs-fractional-cmo" className="text-primary hover:underline font-medium">
                      honest take on all of them
                    </Link>
                    &nbsp;&mdash; and if we&rsquo;re not your answer, we&rsquo;ll say so on the first call.
                  </p>
                  <GetStartedButton location="content" />
                </div>
              </div>
            </div>
          </div>
        </MarketingSection>

        {/* Self-qualification */}
        <MarketingSection variant="warm">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <SectionHeader
              eyebrow="Sound familiar?"
              title={<>You shouldn&rsquo;t have to carry marketing alone.</>}
              subhead="Check all that apply."
            />

            <ul className="space-y-5 mb-10">
              <li className="flex items-start gap-4">
                <Square className="h-5 w-5 text-primary/50 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-body-lg text-foreground">Marketing lives on your plate by default, wedged between everything only you can do.</span>
              </li>
              <li className="flex items-start gap-4">
                <Square className="h-5 w-5 text-primary/50 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-body-lg text-foreground">You&rsquo;ve tried an agency&nbsp;&mdash; and got an account manager instead of a thinker.</span>
              </li>
              <li className="flex items-start gap-4">
                <Square className="h-5 w-5 text-primary/50 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-body-lg text-foreground">A freelancer helped, but needed more managing than the work saved.</span>
              </li>
              <li className="flex items-start gap-4">
                <Square className="h-5 w-5 text-primary/50 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-body-lg text-foreground">There&rsquo;s no team to lead and no brief to hand off&nbsp;&mdash; marketing is just&hellip; you.</span>
              </li>
              <li className="flex items-start gap-4">
                <Square className="h-5 w-5 text-primary/50 shrink-0 mt-1" aria-hidden="true" />
                <span className="text-body-lg text-foreground">You know it matters. It happens in the gaps&nbsp;&mdash; nights, weekends, whenever the real work lets up.</span>
              </li>
            </ul>

            <p className="text-body-lg text-muted-foreground max-w-[65ch]">
              Checked more than one? That&rsquo;s exactly who we built this for. What you need isn&rsquo;t a vendor&nbsp;&mdash; it&rsquo;s a partner you trust enough to hand it to.
            </p>
          </div>
        </MarketingSection>

        {/* Deliverables */}
        <MarketingSection variant="base">
          <div className="mx-auto max-w-page px-6 lg:px-8">
            <SectionHeader
              eyebrow="Deliverables"
              title="What you actually get"
              subhead="Not advice that evaporates after the call. Working assets, built with you, yours to keep."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-title font-semibold text-foreground mb-3">A complete strategy, in your voice</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Positioning, focus, and message&nbsp;&mdash; documented in plain language. If you can&rsquo;t explain it back to us, we haven&rsquo;t finished the job.
                </p>
              </div>
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-title font-semibold text-foreground mb-3">Campaign playbooks</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The campaigns and messaging, templated step by step so they can be run with confidence&nbsp;&mdash; by you, your team, or whoever comes next.
                </p>
              </div>
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-title font-semibold text-foreground mb-3">Measurement you trust</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dashboards that answer &ldquo;is it working?&rdquo;&nbsp;&mdash; living in your tools, under your logins.
                </p>
              </div>
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-title font-semibold text-foreground mb-3">A long-term roadmap</h3>
                <p className="text-muted-foreground leading-relaxed">
                  What to do next, in what order, and why&nbsp;&mdash; so momentum doesn&rsquo;t depend on us being in the room.
                </p>
              </div>
            </div>
          </div>
        </MarketingSection>

        {/* Process */}
        <Suspense fallback={<ApproachSkeleton />}>
          <Approach />
        </Suspense>

        {/* Proof */}
        <Testimonials />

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
