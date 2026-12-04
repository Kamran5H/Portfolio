import { Metadata } from "next";
import Blog from "@/components/Blog";

export const metadata: Metadata = {
  title: "Blog | Muhammad Kamran Ashraf",
  description: "Technical notes on computational chemistry, DFT workflows, scientific software, and personal reflections.",
};

export default function BlogIndex() {
  return <Blog />;
}