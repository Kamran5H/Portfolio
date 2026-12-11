import Link from "next/link";
import { BlogPost } from "@/lib/blog";

interface BlogListProps {
  posts: BlogPost[];
  headingLevel?: 1 | 2;
}

export default function BlogList({ posts, headingLevel = 2 }: BlogListProps) {
  const HeadingTag = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="blog" className="section-shell section-space">
      <header className="section-heading">
        <div>
          <p className="eyebrow">Blog</p>
          <HeadingTag className="display">Technical notes &amp; reflections</HeadingTag>
        </div>
        <p>
          Computational chemistry workflows, scientific software, and the occasional personal note.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="blog-empty">
          <p>No posts yet.</p>
        </div>
      ) : (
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
      )}
    </section>
  );
}