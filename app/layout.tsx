import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Lora, Geist, Anton, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SitePreloader } from "@/components/public/site-preloader";
import { QueryProvider } from "@/components/providers/query-provider";
import { SiteMain } from "@/components/site-main";
import { CustomCursor } from "@/components/fx/custom-cursor";
import { SmoothScroll } from "@/components/fx/smooth-scroll";
import "./globals.css";
import { cn } from "@/lib/utils";
import { getSiteUrl } from "@/lib/site-url";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const headingFont = Lora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const bodyFont = Geist({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Anton({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-ui",
});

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
    <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} antialiased`}
      >
        <script
          // Skip the intro curtain on repeat page loads within a session, before first paint.
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("biosynmat-intro-seen")==="1")document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <QueryProvider>
          <SitePreloader />
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <SiteMain>{children}</SiteMain>
            <SiteFooter />
          </div>
        </QueryProvider>
        <SmoothScroll />
        <CustomCursor />
        <Analytics />
      </body>
    </html>
  );
}
