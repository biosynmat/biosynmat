import type { Metadata } from "next";
import { NewsFeed } from "@/components/public/news-feed";
import { Container } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";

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
      <SpecimenHeader
        href="/news"
        title="Latest from"
        accent="the lab."
        description="Latest updates from BioSynMat."
        variant="communication"
      />
      <section className="grain relative overflow-hidden bg-void pb-32 text-bone">
        <Container>
          <NewsFeed />
        </Container>
      </section>
    </>
  );
}
