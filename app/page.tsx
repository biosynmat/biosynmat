import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomePublicationsPreview } from "@/components/public/home-publications-preview";
import { NewsFeed } from "@/components/public/news-feed";
import { Container, SectionHeading } from "@/components/fx/container";
import { Reveal } from "@/components/fx/reveal";
import { HomeHero } from "@/components/home/hero";
import { ZoomIntoCell } from "@/components/home/zoom-into-cell";
import { ResearchRide } from "@/components/home/research-ride";
import { Manifesto } from "@/components/home/manifesto";
import { OrbitStats } from "@/components/home/orbit-stats";
import { VelocityMarquee } from "@/components/home/velocity-marquee";
import { PiReveal } from "@/components/home/pi-reveal";
import { collaborationCountryCount } from "@/components/research/collaboration-map";
import { piDetails, researchSchemes } from "@/lib/site-data";
import { fundingItems } from "@/lib/funding";

export const metadata: Metadata = {
  title: "Dr.Ananya Mishra's BioSynMat Lab",
  description:
    "BioSynMat Lab at SRM explores synthetic biomaterials, protocells, and colloidosome-inspired systems for next-generation bioinspired research.",
  keywords: [
    "BioSynMat",
    "BioSynMat Lab",
    "SRM research",
    "protocells research",
    "colloidosome research",
  ],
  alternates: {
    canonical: "/",
  },
};

const keywords = [
  "Protocells",
  "Prototissues",
  "Colloidosomes",
  "Supramolecular self-assembly",
  "Inter-protocellular communication",
  "Biohybrid constructs",
  "Cell-free synthetic biology",
  "Biocomputing",
  "Artificial photosynthesis",
];

const manifesto =
  "Our work bridges chemistry, materials science and biology to understand and engineer protocells as minimal models of life: compartments that talk, organise and act together.";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Ticker */}
      <div className="relative z-10 -my-px -rotate-2 scale-[1.04] border-y-4 border-ink bg-teal-300 py-4 text-ink shadow-[0_30px_60px_-20px_rgba(6,18,26,0.5)]">
        <VelocityMarquee items={keywords} className="font-display text-4xl italic sm:text-6xl" />
      </div>

      <ZoomIntoCell />

      {/* Manifesto */}
      <section className="bg-paper py-28 sm:py-40">
        <Container className="max-w-6xl">
          <p className="eyebrow mb-10 text-teal-700">Our mission</p>
          <Manifesto text={manifesto} highlight={["protocells", "life", "talk", "organise", "act"]} />
        </Container>
      </section>

      <ResearchRide schemes={researchSchemes} />

      {/* Orbiting numbers */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <Container className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              dark
              eyebrow="By the numbers"
              title="A young lab,"
              accent="already in orbit."
              description="Grants, a global network of collaborators and a decade of recognition, all circling one question: how simple can life-like matter be?"
            />
            <Reveal delay={0.1}>
              <Link
                href="/research/funding"
                className="group mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-teal-300 hover:bg-teal-300 hover:text-ink"
              >
                See our funding
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <OrbitStats
            stats={[
              { value: fundingItems.length, label: "Major grants & fellowships" },
              { value: collaborationCountryCount, label: "Countries in our network" },
              { value: piDetails.achievements.length, suffix: "+", label: "Honours, awards & talks" },
              { value: 2025, label: "Lab launched at SRMIST", plain: true },
            ]}
          />
        </Container>
      </section>

      <PiReveal name={piDetails.name} image={piDetails.image} intro={piDetails.bio[0] ?? ""} />

      {/* Publications */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Publications"
            title="Dr. Mishra's"
            accent="publications."
            action={
              <Link
                href="/meet-ananya-mishra#publications"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                View all publications
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
        </Container>
        <div className="mt-14">
          <HomePublicationsPreview limitCount={3} />
        </div>
      </section>

      {/* News */}
      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Latest news"
            title="What's happening"
            accent="in the lab."
            action={
              <Link
                href="/news"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                View all news
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14">
            <NewsFeed limitCount={3} />
          </div>
        </Container>
      </section>
    </>
  );
}
