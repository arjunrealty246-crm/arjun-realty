import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import BlogImage from "@/components/BlogImage";
import siteConfig from "@/config/site";
import { getAllBlogPosts, getBlogPost } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  const url = `${siteConfig.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      images: [`${siteConfig.url}/og-image.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`${siteConfig.url}/og-image.png`],
    },
  };
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <>
      <PageBreadcrumbs
        items={[
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
        showNav
      />

      <article className="pb-20 pt-28 lg:pb-28 lg:pt-36">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <header className="mb-12 border-b border-white/[0.07] pb-10">
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
              {post.project}
            </span>
            <h1 className="mt-5 text-[clamp(2.15rem,5vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/45 sm:text-lg">
              {post.description}
            </p>
            <div className="mt-7 flex items-center gap-2 text-xs text-white/35">
              <CalendarDays className="h-4 w-4 text-primary/60" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>
          </header>

          {post.image && (
            <BlogImage
              src={post.image}
              alt={post.title}
              className="my-8 aspect-video w-full rounded-2xl border border-white/10 object-cover shadow-xl"
            />
          )}

          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            mainEntityOfPage: url,
            url,
            author: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
            publisher: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
          }),
        }}
      />
    </>
  );
}
