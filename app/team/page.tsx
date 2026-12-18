import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { TeamMembersGrid } from "@/components/public/team-members-grid";
import { Container, Eyepiece, Focus, Tag } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";
import { piDetails } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the BioSynMat team and principal investigator Dr. Ananya Mishra at SRM Institute of Science and Technology.",
  keywords: [
    "Ananya Mishra",
    "Ananya Mishra SRM",
    "BioSynMat team",
    "research group SRM",
  ],
  alternates: {
    canonical: "/team",
  },
};

export default function TeamPage() {
  return (
    <>
      <SpecimenHeader
        href="/team"
        title="The people behind"
        accent="the protocells."
        description="Chemists and materials scientists working together to build life-like matter at SRMIST."
        variant="tissue"
      />

      {/* Group photo as a full-width plate */}
      <section className="bg-void pb-28 text-bone">
        <Container>
          <Focus as="figure">
            <div className="group relative overflow-hidden rounded-md ring-1 ring-white/10">
              <Image
                src="/team/group.jpeg"
                alt="BioSynMat lab group photo"
                width={2400}
                height={1661}
                sizes="(min-width: 1536px) 90rem, 100vw"
                className="h-auto w-full object-cover transition duration-[1.6s] group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <div className="hud pointer-events-none absolute inset-x-5 top-5 flex justify-between text-white/80 sm:inset-x-8 sm:top-8">
                <span>Plate 01 · Whole culture</span>
                <span>Bright field · ×1</span>
              </div>
              <figcaption className="absolute bottom-6 left-5 sm:bottom-10 sm:left-8">
                <p className="display text-5xl sm:text-8xl">
                  Team <em className="stain-gfp glow-gfp">BioSynMat</em>
                </p>
              </figcaption>
            </div>
          </Focus>
        </Container>
      </section>

      {/* PI */}
      <section className="graticule bg-bone py-28 text-void sm:py-36">
        <Container className="grid items-center gap-16 md:grid-cols-[minmax(0,28rem)_1fr]">
          <Focus>
            <Eyepiece tone="dark" className="w-full" label="Founding cell" scale="10 cm">
              <Image src={piDetails.image} alt={`Portrait of ${piDetails.name}`} fill sizes="28rem" className="object-cover object-top" />
            </Eyepiece>
          </Focus>
          <div>
            <Tag color="#d0175f" className="text-void/60">
              Principal investigator
            </Tag>
            <h2 className="display mt-8 text-6xl sm:text-8xl">
              Dr. Ananya <em>Mishra</em>
            </h2>
            <p className="mt-6 text-lg text-void/65">{piDetails.title}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <SocialLinks
                name={piDetails.name}
                linkedin={piDetails.linkedin}
                researchgate={piDetails.researchgate}
                orcid={piDetails.orcid}
                webofscience={piDetails.webofscience}
                scopus={piDetails.scopus}
              />
              <Link
                href="/meet-ananya-mishra"
                className="group inline-flex items-center gap-2 rounded-full bg-void px-6 py-3.5 font-medium text-bone transition hover:bg-[#d0175f]"
              >
                Know more
                <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Members */}
      <section className="grain relative overflow-hidden bg-void py-28 text-bone sm:py-40">
        <div className="graticule-dark absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <Tag className="text-white/60">Researchers</Tag>
          <h2 className="display mt-8 text-6xl sm:text-8xl">
            The cells that make <em className="stain-gfp glow-gfp">the tissue.</em>
          </h2>
          <div className="mt-20">
            <TeamMembersGrid />
          </div>
        </Container>
      </section>
    </>
  );
}
