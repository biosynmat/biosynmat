import type { Metadata } from "next";
import { GroupPublicationsFeed } from "@/components/public/group-publications-feed";
import { Container } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Selected publications from BioSynMat Lab spanning protocells, synthetic communication systems, and biomimetic materials.",
  keywords: ["BioSynMat publications", "protocells research", "SRM research"],
  alternates: {
    canonical: "/publications",
  },
};

export default function PublicationsPage() {
  return (
    <>
      <SpecimenHeader
        href="/publications"
        title="Our work,"
        accent="in print."
        description="Explore selected publications from the BioSynMat group and access publication links directly."
        variant="architecture"
      />
      <section className="graticule bg-bone py-24 text-void sm:py-32">
        <Container>
          <GroupPublicationsFeed />
        </Container>
      </section>
    </>
  );
}
