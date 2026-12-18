import type { Metadata } from "next";
import { PageHero } from "@/components/fx/page-hero";
import { Container } from "@/components/fx/container";
import { GalleryFeedLoader } from "@/components/public/gallery-feed-loader";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of BioSynMat Lab activities, events, and research snapshots at SRM.",
  keywords: ["BioSynMat gallery", "SRM lab photos", "research lab activities"],
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life in"
        accent="the lab."
        description="Latest images from BioSynMat lab activities, research snapshots, and academic events."
      />
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <GalleryFeedLoader />
        </Container>
      </section>
    </>
  );
}
