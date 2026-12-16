import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import SectionLabel from "@/components/SectionLabel";
import BlogImage from "@/components/BlogImage";
import siteConfig from "@/config/site";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Hyderabad Real Estate Blog",
  description:
    "Practical Hyderabad real estate guides covering land verification, approved projects, growth corridors and investment due diligence.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: "Hyderabad Real Estate Blog",
    description:
      "Practical guides for informed land and real estate decisions across Hyderabad.",
    url: `${siteConfig.url}/blog`,
    type: "website",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts();

  return (
    <>
      <PageBreadcrumbs items={[{ name: "Blog", url: "/blog" }]} />

      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="ambient-orb -right-48 -top-48 h-[600px] w-[600px] bg-primary/[0.05]" />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SectionLabel>Arjun Realty Journal</SectionLabel>
            <h1 className="mt-6 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Hyderabad Real Estate <span className="text-gradient">Blog</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/45 sm:text-lg">
              Clear, practical guidance for researching Hyderabad&apos;s growth corridors,
              verifying land and understanding projects before you invest.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          {posts.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 text-center">
              <Newspaper className="mx-auto h-8 w-8 text-primary/60" />
              <h2 className="mt-4 text-lg font-bold text-white">No blog posts yet</h2>
              <p className="mt-2 text-sm text-white/40">New guidance will appear here soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="glass-card flex h-full flex-col overflow-hidden rounded-2xl">
                    {post.image && (
                      <BlogImage
                        src={post.image}
                        alt={post.title}
                        className="aspect-video w-full object-cover"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="mb-5 inline-flex w-fit rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        {post.project}
                      </span>
                      <div className="mb-3 flex items-center gap-2 text-[11px] text-white/35">
                        <CalendarDays className="h-3.5 w-3.5 text-primary/60" />
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </div>
                      <h2 className="text-xl font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-primary">
                        {post.title}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/40">
                        {post.description}
                      </p>
                      <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-primary">
                        Read article
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Arjun Realty Hyderabad Real Estate Blog",
            url: `${siteConfig.url}/blog`,
            description: "Practical Hyderabad real estate guidance.",
            publisher: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              url: `${siteConfig.url}/blog/${post.slug}`,
            })),
          }),
        }}
      />
    </>
  );
}
