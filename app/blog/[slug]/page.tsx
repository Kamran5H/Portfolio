import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";
import { SITE } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

function generateJsonLd(post: Awaited<ReturnType<typeof getBlogPost>>, slug: string) {
  if (!post) return null;
  const readingTime = calculateReadingTime(post.content);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE.siteUrl}/blog/${slug}`,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`,
      url: SITE.siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.siteUrl}/blog/${slug}`,
    },
    timeRequired: `PT${readingTime}M`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };

  const readingTime = calculateReadingTime(post.content);
  const postUrl = `${SITE.siteUrl}/blog/${slug}`;
  const ogImage = `${SITE.siteUrl}/og-image.png?v=20261216`;

  return {
    title: `${post.title} | Muhammad Kamran Ashraf`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [`${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`],
      tags: post.tags,
      url: postUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
    other: {
      "article:published_time": post.date,
      "article:author": `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`,
      "article:tag": post.tags.join(","),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  const processedContent = await remark().use(gfm).use(html).process(post.content);
  const contentHtml = processedContent.toString();
  const readingTime = calculateReadingTime(post.content);
  const jsonLd = generateJsonLd(post, slug);

  return (
    <article className="blog-post">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="blog-post-header">
        <nav className="blog-breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span>{post.category}</span>
        </nav>
        <Link href="/blog" className="back-to-blog">
          ← All posts
        </Link>
        <span className={`text-tag ${post.category.toLowerCase()}`}>{post.category}</span>
        <h1 className="blog-post-title">{post.title}</h1>
        <div className="blog-post-meta">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{readingTime} min read</span>
        </div>
        <ul className="tag-list">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <div
        className="blog-post-content prose"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      <footer className="blog-post-footer">
        <Link href="/blog" className="back-to-blog">
          ← All posts
        </Link>
      </footer>
    </article>
  );
}