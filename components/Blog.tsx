"use client";

import { useState } from "react";
import Link from "next/link";
import { getBlogPosts, getCategories, type BlogPost } from "@/lib/blog";

export default function Blog() {
  const [posts] = useState<BlogPost[]>(() => {
    if (typeof window === "undefined") return [];
    return [];
  });
  const [activeCategory, setActiveCategory] = useState<"All" | "Curricular" | "Co-curricular">("All");

  const categories = ["All", "Curricular", "Co-curricular"] as const;
  const filteredPosts = posts.filter((p) => activeCategory === "All" || p.category === activeCategory);

  return (
    <section id="blog" className="section">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">Blog</h2>
          <p className="section-subtitle">
            Technical notes on computational chemistry & software, and personal reflections.
          </p>
        </header>

        <nav className="blog-categories" role="tablist" aria-label="Blog categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`category-btn ${activeCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </nav>

        <div className="blog-grid">
          {filteredPosts.length === 0 ? (
            <div className="blog-empty">
              <p>No posts yet in this category.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article key={post.slug} className="blog-card">
                <header className="blog-card-header">
                  <span className={`blog-category ${post.category.toLowerCase()}`}>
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
                  <div className="blog-tags">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="blog-tag">{tag}</span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="read-more">
                    Read more →
                  </Link>
                </footer>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}