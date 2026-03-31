import Link from "next/link";

import { AdBanner } from "@/components/ad-banner";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { getAllBlogPosts } from "@/lib/blog-posts";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "QR Code Blog",
  description:
    "Read QuickQR guides on WiFi QR codes, the best free QR code generator online, and how to scan QR codes from images.",
  path: "/blog",
  keywords: [
    "qr code blog",
    "how to create qr code for wifi",
    "best free qr code generator online",
    "scan qr code online from image",
  ],
});

const posts = getAllBlogPosts();

const blogListJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "QuickQR Blog",
  url: `${SITE_URL}/blog`,
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.publishedAt,
    description: post.description,
  })),
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <header className="space-y-3">
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">QuickQR Blog</h1>
            <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Practical QR guides designed to rank for high-intent search terms and help readers create or scan codes faster.
            </p>
          </header>
        </Reveal>

        <Reveal>
          <AdBanner
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_INDEX}
            label="Blog Index Ad"
          />
        </Reveal>

        <section aria-label="Blog articles" className="grid gap-4">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={0.05 * index}>
              <article>
                <Card>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{post.readingTime}</p>
                  <h2 className="mt-3 text-xl font-semibold text-white">{post.seoTitle}</h2>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex text-sm font-medium text-quickqr-primary transition-colors duration-300 ease-in-out hover:text-quickqr-primary-soft"
                  >
                    Read article
                  </Link>
                </Card>
              </article>
            </Reveal>
          ))}
        </section>
      </div>
    </>
  );
}
