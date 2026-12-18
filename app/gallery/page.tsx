import type { Metadata } from "next";
import { GalleryFeedLoader } from "@/components/public/gallery-feed-loader";
import { Container } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";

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
      <SpecimenHeader
        href="/gallery"
        title="Life in"
        accent="the lab."
        description="Latest images from BioSynMat lab activities, research snapshots, and academic events."
        variant="field"
      />
      <section className="graticule bg-bone py-24 text-void sm:py-32">
        <Container>
          <GalleryFeedLoader />
        </Container>
      </section>
    </>
  );
}
