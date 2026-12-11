import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts } from '@/lib/blog'
import { markdownToHtml } from '@/lib/markdown'
import { formatDate } from '@/lib/utils'
import { Metadata } from 'next'
import { openGraphImages, twitterImages } from "@/lib/social"
import Script from 'next/script'
import Link from 'next/link'
import RelatedContent from '@/components/ui/related-content'
import { isProtectedRoute } from '@/components/lib/route-guards'
import { BlogPostTracking } from './blog-post-tracking'
import { createBreadcrumbListSchema } from '@/lib/schemas'
import { MarketingSection } from '@/components/marketing/MarketingSection'
import { PageHero } from '@/components/marketing/PageHero'
import { CtaBand } from '@/components/marketing/CtaBand'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
      robots: { index: false, follow: false },
    }
  }

  return {
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords,
    alternates: { canonical: `https://www.patterngrowth.com/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: post.seo.title,
      description: post.seo.description,
      url: `https://www.patterngrowth.com/blog/${post.slug}`,
      siteName: 'Pattern Growth',
      images: openGraphImages,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      images: twitterImages,
      title: post.seo.title,
      description: post.seo.description,
    },
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const content = await markdownToHtml(post.content)

  const breadcrumbSchema = createBreadcrumbListSchema([
    { label: 'Home', href: '/', position: 1 },
    { label: 'Blog', href: '/blog', position: 2 },
    { label: post.title, position: 3 }
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "jobTitle": post.author.title,
      "url": `https://www.patterngrowth.com/about`,
      "image": post.author.image ? `https://www.patterngrowth.com${post.author.image}` : undefined,
      "worksFor": {
        "@type": "Organization",
        "name": "Pattern Growth",
        "url": "https://www.patterngrowth.com"
      }
    },
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "publisher": {
      "@type": "Organization",
      "name": "Pattern Growth",
      "url": "https://www.patterngrowth.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.patterngrowth.com/patterngrowth-logo.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.patterngrowth.com/blog/${post.slug}`,
    },
    "url": `https://www.patterngrowth.com/blog/${post.slug}`,
    "articleSection": "Growth Strategy",
    "keywords": post.seo.keywords?.join(", ") || "",
    "timeRequired": `PT${post.readingTime}M`,
    "isPartOf": {
      "@type": "Blog",
      "name": "Pattern Growth Blog",
      "url": "https://www.patterngrowth.com/blog"
    },
    "about": [
      {
        "@type": "Thing",
        "name": "Growth Strategy",
        "description": "Strategic frameworks for scaling companies"
      },
      {
        "@type": "Thing",
        "name": "Marketing Operations",
        "description": "Marketing systems and infrastructure development"
      }
    ]
  }

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <BlogPostTracking 
        postTitle={post.title}
        postAuthor={post.author.name}
        postSlug={post.slug}
      />

      <PageHero
        top={
          <Link
            href="/blog"
            className="text-primary hover:text-primary/80 transition-colors text-sm font-medium"
          >
            ← Back to insights
          </Link>
        }
        eyebrow={`${formatDate(post.publishedAt)} · ${post.readingTime} min read`}
        title={post.title}
        subhead={post.description}
        width="narrow"
      >
        <div className="flex items-center gap-4 pt-2">
          {post.author.image ? (
            <img
              src={post.author.image}
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <span className="text-accent-foreground font-medium">
                {post.author.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <p className="font-medium text-foreground">
              {post.author.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {post.author.title}
            </p>
          </div>
        </div>
      </PageHero>

      <MarketingSection variant="base" className="py-14 sm:py-20 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80 prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-code:text-foreground prose-code:bg-muted prose-pre:bg-muted"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          {/* Related Content (always allowed on blog) */}
          <RelatedContent
            currentPage={`/blog/${slug}`}
            className="mt-12 mb-8"
            variant="cards"
            maxLinks={3}
          />
        </div>
      </MarketingSection>

      <CtaBand
        title="Ready to diagnose your growth gaps?"
        body="Schedule a 15-minute fit call. We'll discuss your situation and be direct about whether our approach makes sense for you. No pitch, just clarity."
        note={null}
        buttonText="Schedule Your Call"
        location="content"
      />
    </>
  )
}
