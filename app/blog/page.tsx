import { Metadata } from "next";
import { getBlogPosts } from "@/lib/blog";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Blog | Muhammad Kamran Ashraf",
  description: "Technical notes on computational chemistry, DFT workflows, scientific software, and personal reflections.",
};

export default function BlogIndex() {
  const posts = getBlogPosts();
  return <BlogList posts={posts} headingLevel={1} />;
}