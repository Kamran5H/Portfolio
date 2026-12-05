import { Metadata } from "next";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog | Muhammad Kamran Ashraf",
  description: "Technical notes on computational chemistry, DFT workflows, scientific software, and personal reflections.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Muhammad Kamran Ashraf — Blog",
            url: `${SITE.siteUrl}/blog`,
            author: {
              "@type": "Person",
              name: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`,
              url: SITE.siteUrl,
            },
            blogPosts: [],
          }),
        }}
      />
    </>
  );
}