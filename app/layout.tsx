import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/shell/site-header";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteMain } from "@/components/site-main";
import { Hud } from "@/components/shell/hud";
import { Reticle } from "@/components/shell/reticle";
import { SmoothScroll } from "@/components/shell/smooth-scroll";
import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const siteUrl = getSiteUrl();
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "BioSynMat",
      url: siteUrl.origin,
      description:
        "BioSynMat explores synthetic protocell systems to mimic natural cellular behavior.",
    },
    {
      "@type": "ResearchOrganization",
      name: "BioSynMat Research Group",
      url: siteUrl.origin,
      parentOrganization: {
        "@type": "CollegeOrUniversity",
        name: "SRM Institute of Science and Technology",
      },
    },
    {
      "@type": "Person",
      name: "Dr. Ananya Mishra",
      jobTitle: "Assistant Professor (Research), Department of Chemistry",
      worksFor: {
        "@type": "CollegeOrUniversity",
        name: "SRM Institute of Science and Technology",
      },
      affiliation: {
        "@type": "ResearchOrganization",
        name: "BioSynMat Research Group",
      },
      url: `${siteUrl.origin}/meet-ananya-mishra`,
      sameAs: ["https://www.researchgate.net/profile/Ananya-Mishra-48"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Dr.Ananya Mishra's BioSynMat Lab",
    template: "%s | BioSynMat",
  },
  description:
    "BioSynMat explores synthetic protocell systems to mimic natural cellular behavior.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "BioSynMat",
    "BioSynMat Lab",
    "Ananya Mishra",
    "Ananya Mishra SRM",
    "Ananya Mishra SRM professor",
    "protocells research",
    "colloidosome research",
    "SRM research",
    "research group SRM",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dr.Ananya Mishra's BioSynMat Lab",
    title: "Dr.Ananya Mishra's BioSynMat Lab",
    description:
      "BioSynMat explores synthetic protocell systems to mimic natural cellular behavior.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr.Ananya Mishra's BioSynMat Lab",
    description:
      "BioSynMat explores synthetic protocell systems to mimic natural cellular behavior.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <QueryProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <SiteMain>{children}</SiteMain>
            <SiteFooter />
          </div>
        </QueryProvider>
        <Hud />
        <Reticle />
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
