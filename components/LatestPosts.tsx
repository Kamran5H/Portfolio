import { getBlogPosts } from "@/lib/blog";
import Link from "next/link";

export default function LatestPosts() {
  const posts = getBlogPosts().slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="section-shell section-space">
      <header className="section-heading">
        <div>
          <p className="eyebrow">Blog</p>
          <h2 className="display">Latest posts</h2>
        </div>
        <p>Recent notes on computational chemistry, scientific software, and reflections.</p>
      </header>

      <div className="blog-grid">
        {posts.map((post) => (
          <article key={post.slug} className="blog-card">
            <header className="blog-card-header">
              <span className={`text-tag ${post.category.toLowerCase()}`}>
                {post.category}
              </span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </header>
            <h3 className="blog-card-title">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <footer className="blog-card-footer">
              <ul className="tag-list">
                {post.tags.slice(0, 3).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link href={`/blog/${post.slug}`} className="text-link">
                Read more <span aria-hidden="true">→</span>
              </Link>
            </footer>
          </article>
        ))}
      </div>

      <div className="blog-view-all">
        <Link href="/blog" className="btn btn-ghost">
          View all posts <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}