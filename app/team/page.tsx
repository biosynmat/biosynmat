import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { TeamMembersGrid } from "@/components/public/team-members-grid";
import { PageHero } from "@/components/fx/page-hero";
import { Container, SectionHeading } from "@/components/fx/container";
import { Reveal } from "@/components/fx/reveal";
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
      <PageHero
        eyebrow="Team"
        title="The people behind"
        accent="the protocells."
        description="Chemists and materials scientists working together to build life-like matter at SRMIST."
      />

      {/* PI */}
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-16">
              <div className="relative aspect-square overflow-hidden rounded-full ring-8 ring-white shadow-[0_40px_80px_-30px_rgba(6,18,26,0.5)]">
                <Image
                  src={piDetails.image}
                  alt={`Portrait of ${piDetails.name}`}
                  fill
                  sizes="26rem"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="eyebrow text-teal-700">Principal Investigator</p>
                <h2 className="font-display mt-4 text-6xl leading-[0.95] text-ink sm:text-8xl">{piDetails.name}</h2>
                <p className="mt-4 text-lg text-slate-600">{piDetails.title}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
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
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                  >
                    Know more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Group photo */}
      <section className="bg-paper pb-20 sm:pb-24">
        <Container>
          <Reveal>
            <figure className="group relative overflow-hidden rounded-[2rem]">
              <Image
                src="/team/group.jpeg"
                alt="BioSynMat lab group photo"
                width={2400}
                height={1661}
                sizes="(min-width: 1280px) 80rem, 100vw"
                className="h-auto w-full object-cover transition duration-[1.5s] group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
                <p className="eyebrow text-glow">Meet the team</p>
                <p className="font-display mt-2 text-4xl text-white sm:text-6xl">
                  Team <em className="text-gradient">BioSynMat</em>
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Members */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Researchers" title="Our" accent="researchers." className="mb-12" />
          <TeamMembersGrid />
        </Container>
      </section>
    </>
  );
}
