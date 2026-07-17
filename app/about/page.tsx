// app/about/page.tsx
import type { Metadata } from "next"
import Image from "next/image"
import { Users, Target, Zap } from "lucide-react"
import Breadcrumbs from "@/components/ui/breadcrumbs"
import { ErrorBoundary } from "@/components/error-boundary"
import { SectionHeader } from "@/components/marketing/SectionHeader"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { PageHero } from "@/components/marketing/PageHero"
import { Panel } from "@/components/marketing/Panel"
import { CtaBand } from "@/components/marketing/CtaBand"
import { createPersonSchema, createOrganizationSchema, createBreadcrumbListSchema } from "@/lib/schemas"

export const metadata: Metadata = {
  title: "Meet Our Senior Growth Strategists | Pattern Growth Team",
  description:
    "Meet the senior partners behind Pattern Growth. Ryan and William embed with your leadership and treat your business like their own, building a custom growth strategy your team owns.",
  keywords: ["senior growth strategists", "embedded marketing partner", "custom growth strategy", "Ryan", "William", "Pattern Growth team"],
  authors: [{ name: "Pattern Growth" }],
  creator: "Pattern Growth",
  publisher: "Pattern Growth",
  alternates: { canonical: "https://www.patterngrowth.com/about" },
  openGraph: {
    type: "website",
    url: "https://www.patterngrowth.com/about",
    title: "Meet Our Senior Growth Strategists | Pattern Growth Team",
    description:
      "Meet the senior partners behind Pattern Growth. Ryan and William embed with your leadership and treat your business like their own, building a custom growth strategy your team owns.",
    siteName: "Pattern Growth",
    images: [
      {
        url: "https://www.patterngrowth.com/team/ryan.png",
        width: 400,
        height: 400,
        alt: "Ryan, Partner at Pattern Growth",
      },
      {
        url: "https://www.patterngrowth.com/team/william.png", 
        width: 400,
        height: 400,
        alt: "William, Partner at Pattern Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team: Two Senior Growth Strategists | Pattern Growth",
    description:
      "Meet Ryan & William: two senior strategists who embed with your leadership, learn your business deeply, and build a custom growth strategy your team owns.",
    images: ["https://www.patterngrowth.com/team/ryan.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "your-google-verification-code", // Add your actual verification code
  },
}

export default function AboutPage() {
  const ryanSchema = createPersonSchema({
    name: "Ryan",
    jobTitle: "Partner",
    description: "Ryan led a full marketing transformation—brand, demand gen, sales enablement, operations—that drove 51% revenue growth and 57% more products sold in one year. Then he took on an 8-figure company across 20+ locations and rebuilt it from the ground up.",
    image: "https://www.patterngrowth.com/team/ryan.png"
  });

  const williamSchema = createPersonSchema({
    name: "William",
    jobTitle: "Growth Strategist & Partner", 
    description: "William was the first operational hire at a growing education company—built the systems that scaled it past seven figures. Then he did it again: a transportation company doing nearly $500K a year, managed entirely remotely.",
    image: "https://www.patterngrowth.com/team/william.png"
  });

  const organizationSchema = createOrganizationSchema({
    name: "Pattern Growth",
    description: "A senior-led growth strategy partner. We embed with your leadership, learn your business deeply, and build a custom marketing strategy your team owns.",
    url: "https://www.patterngrowth.com",
    sameAs: ["https://www.patterngrowth.com"]
  });

  const breadcrumbSchema = createBreadcrumbListSchema([
    { label: 'Home', href: '/', position: 1 },
    { label: 'About', position: 2 }
  ]);

  const team = [
    {
      name: "William",
      role: "Partner",
      bio: "William was the first operational hire at a growing education company—built the systems that scaled it past seven figures. Then he did it again: a transportation company doing nearly $500K a year, managed entirely remotely.",
      photo: "/team/william.png",
    },
    {
      name: "Ryan",
      role: "Partner", 
      bio: "Ryan led a full marketing transformation—brand, demand gen, sales enablement, operations—that drove 51% revenue growth and 57% more products sold in one year. Then he took on an 8-figure company across 20+ locations and rebuilt it from the ground up.",
      photo: "/team/ryan.png",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Strategy You Can Actually Use",
      description: "We build custom frameworks you can execute, not theoretical plans that sit in a drawer."
    },
    {
      icon: Users,
      title: "Embedded, Senior, and Trusted", 
      description: "You work directly with senior partners who learn your business until we think like you do—an extension of your leadership, not an outside vendor."
    },
    {
      icon: Zap,
      title: "Built Around You",
      description: "Every engagement is scoped to what your business actually needs, and the custom strategy, systems, and playbooks we build are yours to keep."
    }
  ]

  const teamSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pattern Growth",
    url: "https://www.patterngrowth.com",
    description: "Senior-led, embedded growth strategy partner for growth-stage companies",
    founder: team.map(member => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      image: `https://www.patterngrowth.com${member.photo}`,
      worksFor: {
        "@type": "Organization",
        name: "Pattern Growth"
      }
    })),
    employee: team.map(member => ({
      "@type": "Person", 
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      image: `https://www.patterngrowth.com${member.photo}`
    }))
  }

  return (
    <ErrorBoundary>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ryanSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(williamSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }}
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <PageHero
        top={<Breadcrumbs items={[{ label: 'About' }]} className="mb-0" />}
        eyebrow="The team"
        title="Meet the Team"
        subhead={
          <>We&rsquo;re two senior partners who embed in your business and treat it like our own. We commit our full attention to one thing: understanding your company deeply enough to build the strategy that fits your reality and earns your trust.</>
        }
      />

      {/* Team Section */}
      <MarketingSection variant="base">
        <div className="mx-auto max-w-page px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {team.map((member, index) => (
              <Panel key={member.name} tone="warm" className="text-center">
                <div className="size-32 md:size-36 mx-auto mb-6">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role} at Pattern Growth`}
                    width={144}
                    height={144}
                    className="rounded-full object-cover"
                    unoptimized
                    priority={index === 0}
                  />
                </div>

                <h2 className="text-title font-semibold text-foreground mb-1">
                  {member.name}
                </h2>
                <p className="eyebrow mb-6">
                  {member.role}
                </p>

                <p className="text-base leading-relaxed text-foreground">
                  {member.bio}
                </p>
              </Panel>
            ))}
          </div>
        </div>
      </MarketingSection>

      {/* Values Section */}
      <MarketingSection variant="warm">
        <div className="mx-auto max-w-page px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Values"
            title="Our Approach"
            subhead="What makes us different"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
            {values.map((value) => (
              <div key={value.title}>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <value.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-title font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed max-w-[38ch] mx-auto">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MarketingSection>

      {/* Story Section */}
      <MarketingSection variant="base">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Panel tone="navy" className="text-center space-y-6 md:p-16">
            <p className="eyebrow text-accent-deep-navy-foreground/70">Our story</p>
            <h2 className="text-display-2 text-accent-deep-navy-foreground">
              Why We Built Pattern Growth
            </h2>

            <div className="space-y-4 text-accent-deep-navy-foreground/90 leading-relaxed max-w-[65ch] mx-auto">
              <p className="text-base sm:text-lg">
                We built Pattern Growth for leaders who want a trusted partner—someone senior who learns the business deeply and treats it like their own.
              </p>
              <p className="text-base sm:text-lg">
                We saw too many growth-stage companies handed junior teams and pre-packaged playbooks, when what they needed was real strategic partnership and senior judgment they could rely on.
              </p>
              <p className="text-base sm:text-lg">
                The name comes from what we kept seeing: the companies that win at growth marketing aren't doing wildly different things industry to industry. They're running the same patterns—just adapted to their context. Once you see it, you can't unsee it.
              </p>
            </div>
          </Panel>
        </div>
      </MarketingSection>

      {/* CTA Section */}
      <CtaBand
        title="Ready to Get Started?"
        body="Let's talk about whether an 8-week sprint makes sense for you."
        note={null}
      />
      </div>
    </ErrorBoundary>
  )
}
