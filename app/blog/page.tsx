// app/blog/page.tsx
import type { Metadata } from "next"
import { openGraphImages, twitterImages } from "@/lib/social"
import Link from "next/link"
import { GetStartedButton } from "@/components/ui/get-started-button"
import { getAllPosts } from "@/lib/blog"
import { formatDate } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar } from "lucide-react"
import { MarketingSection } from "@/components/marketing/MarketingSection"
import { PageHero } from "@/components/marketing/PageHero"
import { Panel } from "@/components/marketing/Panel"
import { CtaBand } from "@/components/marketing/CtaBand"

export const metadata: Metadata = {
  title: "Growth Strategy Insights | Pattern Growth Blog",
  description:
    "Growth strategy insights for scaling companies. Practical guides on marketing strategy, marketing ops, and building a foundation your team owns.",
  alternates: { canonical: "https://www.patterngrowth.com/blog" },
  openGraph: {
    type: "website",
    url: "https://www.patterngrowth.com/blog",
    title: "Growth Strategy Insights | Pattern Growth Blog",
    description:
      "Growth strategy insights for scaling companies. Practical guides on marketing strategy, marketing ops, and building a foundation your team owns.",
    siteName: "Pattern Growth",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    images: twitterImages,
    title: "Growth Strategy Insights | Pattern Growth Blog",
    description:
      "Growth strategy insights for scaling companies. Practical guides on marketing strategy, marketing ops, and building a foundation your team owns.",
  },
  robots: { index: true, follow: true },
}

export default function BlogPage() {
  const posts = getAllPosts()

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Pattern Growth Blog",
    description: "Growth strategy insights and case studies for $1-5M companies. Learn how to build marketing infrastructure, implement strategic frameworks, and scale revenue without scale debt.",
    url: "https://www.patterngrowth.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Pattern Growth",
      url: "https://www.patterngrowth.com"
    }
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "BlogPosting",
        "@id": `https://www.patterngrowth.com/blog/${post.slug}`,
        headline: post.title,
        description: post.description,
        url: `https://www.patterngrowth.com/blog/${post.slug}`,
        datePublished: post.publishedAt,
        author: {
          "@type": "Person",
          name: post.author.name
        }
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      {/* Header */}
      <PageHero
        eyebrow="The blog"
        title="Growth Strategy Insights"
        subhead="How to scale revenue and build operational capability—written for growth-stage companies."
      />

      <MarketingSection variant="base">
        <div className="mx-auto max-w-page px-6 lg:px-8">
          {/* Featured Post */}
          {posts.length > 0 && (
            <div className="mb-16">
              <h2 className="text-display-2 text-foreground mb-8">Latest Insights</h2>
              <Panel tone="warm">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary">Latest</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {formatDate(posts[0].publishedAt)}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {posts[0].readingTime} min read
                  </div>
                </div>
                <h3 className="text-title font-semibold mb-3">
                  <Link
                    href={`/blog/${posts[0].slug}`}
                    className="hover:text-primary motion-safe:transition-colors"
                  >
                    {posts[0].title}
                  </Link>
                </h3>
                <p className="text-base text-muted-foreground mb-5 max-w-[65ch]">
                  {posts[0].description}
                </p>
                <Link
                  href={`/blog/${posts[0].slug}`}
                  className="inline-flex items-center text-primary hover:underline font-medium"
                >
                  Continue reading →
                </Link>
                <div className="mt-5">
                  <GetStartedButton
                    size="sm"
                    className="w-full sm:w-auto"
                    location="content"
                  >
                    Book a 30-min call
                  </GetStartedButton>
                </div>
              </Panel>
            </div>
          )}

          {/* All Posts */}
          {posts.length > 1 && (
            <div>
              <h2 className="text-display-2 text-foreground mb-8">All Articles</h2>
              <div className="grid gap-10">
                {posts.slice(1).map((post) => (
                  <div key={post.slug} className="pt-6 border-t border-primary/20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {formatDate(post.publishedAt)}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        {post.readingTime} min read
                      </div>
                    </div>
                    <h3 className="text-title font-semibold mb-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-primary motion-safe:transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-base text-muted-foreground mb-5 max-w-[65ch]">
                      {post.description}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-primary hover:underline font-medium"
                    >
                      Continue reading →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </MarketingSection>

      {/* CTA Section */}
      <CtaBand
        title="Ready to Scale Your Growth Strategy?"
        body="Work with senior partners who embed in your business and build a custom strategy your team owns—the strategy, measurement systems, and playbooks, scoped to exactly what you need."
        note={null}
        location="content"
      />
    </>
  )
}