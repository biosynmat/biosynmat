import type { Metadata } from "next";
import { PageHero } from "@/components/fx/page-hero";
import { Container } from "@/components/fx/container";
import { NewsFeed } from "@/components/public/news-feed";

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest updates, announcements, and research news from BioSynMat Lab at SRM.",
  keywords: ["BioSynMat news", "SRM research updates", "Ananya Mishra lab news"],
  alternates: {
    canonical: "/news",
  },
};

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News" title="Latest from" accent="the lab." description="Latest updates from BioSynMat." />
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <NewsFeed />
        </Container>
      </section>
    </>
  );
}
