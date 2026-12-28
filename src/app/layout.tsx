import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/profile";
import { Providers } from "@/components/ui/Providers";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Ranjith Krishnamoorthi — Software Engineer in the Making",
    template: "%s · Ranjith Krishnamoorthi",
  },
  description:
    "Interactive 3D engineering portfolio of Ranjith Krishnamoorthi — B.Tech Artificial Intelligence and Data Science undergraduate (2028) focused on Java, DSA, backend engineering, and distributed systems.",
  keywords: [
    "Ranjith Krishnamoorthi",
    "Software Development Engineer",
    "Distributed Systems",
    "MeshFlow",
    "CropFlow",
    "Java",
    "Data Structures and Algorithms",
    "Backend Engineering",
    "Coimbatore",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Ranjith Krishnamoorthi — The Engineering Experience",
    description:
      "Building intelligent systems. Solving complex problems. Engineering what comes next.",
    siteName: "Ranjith Krishnamoorthi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ranjith Krishnamoorthi — Software Engineer in the Making",
    description:
      "Interactive 3D engineering portfolio showcasing MeshFlow, CropFlow, and core computer science foundations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    email: `mailto:${siteConfig.email}`,
    jobTitle: siteConfig.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    sameAs: [siteConfig.github, siteConfig.linkedin],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#050507] text-[#f4f4f5]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#f4f4f5] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#050507]"
        >
          Skip to main content
        </a>
        <Providers>
          <ScrollProgress />
          <CustomCursor />
          <div
            aria-hidden="true"
            className="noise-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.028]"
          />
          {children}
        </Providers>
      </body>
    </html>
  );
}
