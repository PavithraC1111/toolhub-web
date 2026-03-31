import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdBanner } from "@/components/ad-banner";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog-posts";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested QuickQR article does not exist.",
      path: "/blog",
    });
  }

  return {
    ...createPageMetadata({
      title: post.seoTitle,
      description: post.description,
      path: `/blog/${post.slug}`,
      keywords: post.keywords,
    }),
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      siteName: "QuickQR",
      publishedTime: post.publishedAt,
      authors: ["QuickQR"],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    keywords: post.keywords.join(", "),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: {
      "@type": "Organization",
      name: "QuickQR",
    },
    publisher: {
      "@type": "Organization",
      name: "QuickQR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <article>
          <Reveal>
            <header className="space-y-4 rounded-[2rem] border border-white/10 bg-quickqr-card/95 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{post.readingTime}</p>
              <h1 className="text-3xl font-semibold text-white sm:text-4xl">{post.title}</h1>
              <p className="text-sm leading-7 text-zinc-400 sm:text-base">{post.description}</p>
            </header>
          </Reveal>

          <section className="prose mt-8 max-w-none text-zinc-300 prose-headings:text-white prose-p:text-zinc-300 prose-a:text-quickqr-primary">
            {post.sections.map((section, index) => (
              <Reveal key={section.heading} delay={0.05 * index}>
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-white">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-base leading-8 text-zinc-300">
                      {paragraph}
                    </p>
                  ))}

                  {index === 0 ? (
                    <p className="mt-4 text-base leading-8 text-zinc-300">
                      If you want to test the advice right away, open the{" "}
                      <Link
                        href="/qr-generator"
                        className="font-medium text-quickqr-primary hover:text-quickqr-primary-soft"
                      >
                        QuickQR generator
                      </Link>{" "}
                      and create a live QR code before you finalize signage or campaign artwork.
                    </p>
                  ) : null}

                  {section.subsections?.map((subsection) => (
                    <div key={subsection.heading} className="mt-6">
                      <h3 className="text-xl font-semibold text-white">{subsection.heading}</h3>
                      {subsection.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-base leading-8 text-zinc-300">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ))}

                  {index === 0 || index === 2 ? (
                    <div className="mt-8">
                      <AdBanner
                        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_INLINE}
                        label="In-article Ad"
                      />
                    </div>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </section>

          <Reveal>
            <section className="mt-6 space-y-4">
              <h2 className="text-2xl font-semibold text-white">Related Guides and Tools</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {post.internalLinks.map((link) => (
                  <Card key={link.href} className="flex h-full flex-col gap-3">
                    <h3 className="text-lg font-semibold text-white">{link.label}</h3>
                    <p className="text-sm leading-7 text-zinc-400">{link.description}</p>
                    <Link
                      href={link.href}
                      className="mt-auto inline-flex text-sm font-medium text-quickqr-primary hover:text-quickqr-primary-soft"
                    >
                      Explore resource
                    </Link>
                  </Card>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <Card className="mt-6 flex flex-col gap-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-white">{post.ctaTitle}</h2>
                <p className="text-sm leading-7 text-zinc-400">{post.ctaDescription}</p>
              </div>
              <ButtonLink href={post.ctaHref}>Go to QR Generator</ButtonLink>
            </Card>
          </Reveal>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Card className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">QuickQR Tools</p>
              <h2 className="text-2xl font-semibold text-white">Turn readers into users</h2>
              <p className="text-sm leading-7 text-zinc-400">
                Build a QR code, scan one from an image, or download the QuickQR app flow from the main site.
              </p>
              <div className="flex flex-col gap-3">
                <ButtonLink href="/qr-generator">Open QR Generator</ButtonLink>
                <ButtonLink href="/scan-qr" variant="outline">
                  Scan QR Online
                </ButtonLink>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.05}>
            <AdBanner
              slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR}
              label="Sidebar Ad"
            />
          </Reveal>
        </aside>
      </div>
    </>
  );
}
