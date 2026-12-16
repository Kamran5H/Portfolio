import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter_Tight,
  JetBrains_Mono,
  Gulzar,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const urdu = Gulzar({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-urdu",
  display: "swap",
});

const siteTitle = `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last} | ${SITE.tagline}`;
const siteDescription = `${SITE.intro} Based in ${SITE.location}.`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`, url: SITE.socials.find(s => s.label === "GitHub")?.href || "https://github.com/Kamran5H" }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    siteName: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last} Portfolio`,
    images: [
      {
        url: "/og-image.png?v=20261216",
        width: 1200,
        height: 630,
        alt: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png?v=20261216"],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ed",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: `${SITE.name.first} ${SITE.name.middle} ${SITE.name.last}`,
  url: process.env.NEXT_PUBLIC_SITE_URL || SITE.siteUrl,
  jobTitle: SITE.tagline,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Quaid-i-Azam University",
    location: "Islamabad, Pakistan",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "University of the Punjab",
    },
  ],
  sameAs: SITE.socials.map((social) => social.href),
};

const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#191f1d':'#f6f4ed');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable} ${urdu.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <GoogleAnalytics />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
