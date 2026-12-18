import type { Metadata } from "next";
import { GroupPublicationsFeed } from "@/components/public/group-publications-feed";
import { PageHero } from "@/components/fx/page-hero";
import { Container } from "@/components/fx/container";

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
      <PageHero
        eyebrow="Publications"
        title="Our work,"
        accent="in print."
        description="Explore selected publications from the BioSynMat group and access publication links directly."
      />
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <GroupPublicationsFeed />
        </Container>
      </section>
    </>
  );
}
