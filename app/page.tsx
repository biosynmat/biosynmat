import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomePublicationsPreview } from "@/components/public/home-publications-preview";
import { NewsFeed } from "@/components/public/news-feed";
import { Container, SectionHeading } from "@/components/fx/container";
import { Parallax } from "@/components/fx/parallax";
import { Reveal } from "@/components/fx/reveal";
import Image from "next/image";
import { CinemaHero } from "@/components/home/cinema-hero";
import { ZoomIntoCell } from "@/components/home/zoom-into-cell";
import { ResearchTabs } from "@/components/home/research-tabs";
import { VelocityMarquee } from "@/components/home/velocity-marquee";
import { GooDroplets } from "@/components/home/goo-droplets";
import { ScrollFill } from "@/components/fx/scroll-fill";
import { CountUp } from "@/components/fx/count-up";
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

const manifesto =
  "Our work bridges chemistry, materials science and biology to understand and engineer protocells as minimal models of life: compartments that talk, organise and act together.";

const giantLine = "text-[15vw] sm:text-[9.5vw] lg:text-[7.2vw] leading-[0.88]";

export default function HomePage() {
  const bring = [
    {
      value: fundingItems.length,
      title: "Grants & fellowships",
      body: "From an INSPIRE Faculty Fellowship to a Marie Skłodowska-Curie award, competitive funding backs the science.",
    },
    {
      value: collaborationCountryCount,
      title: "Countries in our network",
      body: "Collaborators across continents bring instruments, ideas and students into every project.",
    },
    {
      value: piDetails.achievements.length,
      suffix: "+",
      title: "Honours, awards & talks",
      body: "A decade of recognition for bioinspired self-assembly and programmable protocells.",
    },
    {
      value: 2025,
      plain: true,
      title: "Lab founded at SRMIST",
      body: "A young group in Kattankulathur, Chennai, with room for curious people to shape it.",
    },
  ];

  return (
    <>
      <CinemaHero />

      {/* Statement: giant staggered lines that fill as you scroll */}
      <section className="relative overflow-hidden bg-paper pb-24 pt-28 sm:pb-36 sm:pt-40">
        <Container>
          <ScrollFill
            as="h2"
            className="font-display"
            segments={[
              { text: "Nature is the blueprint.", className: giantLine },
              { text: "Chemistry is the tool.", className: `${giantLine} lg:pl-[20%]` },
              { text: "Protocells are the result.", className: `${giantLine} lg:pl-[12%]` },
            ]}
          >
            <Parallax
              speed={-0.35}
              className="pointer-events-none absolute right-[2%] top-[-6%] hidden h-48 w-48 sm:block lg:right-[4%] lg:h-64 lg:w-64"
            >
              <div className="h-full w-full rounded-full bg-ink/95 p-2 shadow-[0_40px_80px_-30px_rgba(10,10,10,0.6)]">
                <GooDroplets className="h-full w-full" />
              </div>
            </Parallax>
          </ScrollFill>

          <div className="mt-28 grid gap-10 sm:mt-40 lg:grid-cols-[1fr_1fr]">
            <p className="eyebrow text-ink/60">Our mission</p>
            <div>
              <ScrollFill
                as="p"
                from="#b9b9b5"
                className="font-head text-3xl sm:text-4xl lg:text-[2.75rem]"
                segments={[{ text: manifesto }]}
              />
              <Link
                href="/meet-ananya-mishra"
                className="font-mono-ui group mt-10 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.08em] text-ink"
              >
                <span className="border-b border-ink pb-0.5">Meet the principal investigator</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Research: tabbed media card */}
      <section className="bg-paper pb-28 sm:pb-40">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ink/60">Research</p>
              <h2 className="font-head mt-4 max-w-2xl text-4xl text-ink sm:text-5xl">
                Four questions <span className="text-[#a3a3a3]">about synthetic life.</span>
              </h2>
            </div>
          </div>
          <Reveal>
            <ResearchTabs schemes={researchSchemes} />
          </Reveal>
        </Container>
      </section>

      <ZoomIntoCell />

      {/* What we bring: numbered cards */}
      <section className="bg-paper py-28 sm:py-40">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow text-ink/60">What we bring</p>
            <ScrollFill
              as="h2"
              from="#b9b9b5"
              className="font-head mt-5 text-4xl sm:text-5xl"
              offset={["start 90%", "end 60%"]}
              segments={[{ text: "A young lab, already in orbit." }]}
            />
            <Link
              href="/research/funding"
              className="font-mono-ui group mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.08em] text-ink"
            >
              <span className="border-b border-ink pb-0.5">See our funding</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {bring.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="group flex min-h-[19rem] flex-col justify-between rounded-md bg-haze p-6 transition-colors duration-500 hover:bg-ink hover:text-white sm:p-8">
                  <div>
                    <p className="font-mono-ui text-[0.68rem] text-ink/45 transition-colors group-hover:text-white/50">0{index + 1}</p>
                    <p className="font-display mt-6 text-7xl sm:text-8xl">
                      {item.plain ? item.value : <CountUp to={item.value} suffix={item.suffix} />}
                    </p>
                    <h3 className="font-head mt-3 text-xl">{item.title}</h3>
                  </div>
                  <p className="max-w-xs text-sm leading-relaxed text-ink/60 transition-colors group-hover:text-white/65">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PI banner + join CTA */}
      <section className="bg-paper pb-28 sm:pb-40">
        <Container className="space-y-4">
          <Reveal>
            <Link
              href="/meet-ananya-mishra"
              className="group relative isolate grid min-h-[26rem] overflow-hidden rounded-md bg-[#05090c] text-white md:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="relative z-10 flex flex-col justify-center gap-5 p-8 sm:p-12">
                <p className="eyebrow text-white/60">Principal investigator</p>
                <h2 className="font-head text-4xl sm:text-5xl">
                  {piDetails.name}. <span className="text-white/45">From supramolecular chemistry to programmable protocells.</span>
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">{piDetails.bio[0]}</p>
                <span className="font-mono-ui mt-2 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.08em]">
                  <span className="border-b border-white pb-0.5">Read her story</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="relative min-h-[22rem]">
                <Image
                  src={piDetails.image}
                  alt={piDetails.name}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top grayscale transition duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#05090c] via-[#05090c]/30 to-transparent max-md:bg-gradient-to-t" />
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <Link
              href="/opportunities"
              className="accent-wash group flex flex-col gap-6 rounded-md p-8 sm:flex-row sm:items-end sm:justify-between sm:p-12"
            >
              <div>
                <h2 className="font-head text-3xl text-ink sm:text-4xl">Build life-like matter with us.</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
                  We are looking for PhD students, postdocs and interns who are curious about protocells, prototissues and
                  biohybrid systems.
                </p>
              </div>
              <span className="font-mono-ui inline-flex w-fit shrink-0 items-center gap-2 rounded-[4px] bg-ink px-4 py-3 text-[0.7rem] uppercase tracking-[0.08em] text-white transition group-hover:bg-white group-hover:text-ink">
                See open positions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>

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
                className="font-mono-ui group inline-flex items-center gap-2 rounded-[4px] bg-ink px-4 py-3 text-[0.7rem] uppercase tracking-[0.08em] text-white transition hover:bg-teal-300 hover:text-ink"
              >
                View all publications
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
        </Container>
        <div className="mt-14">
          <HomePublicationsPreview limitCount={6} />
        </div>
      </section>

      {/* News */}
      <section className="bg-paper pt-24 sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="Latest news"
            title="What's happening"
            accent="in the lab."
            action={
              <Link
                href="/news"
                className="font-mono-ui group inline-flex items-center gap-2 rounded-[4px] bg-ink px-4 py-3 text-[0.7rem] uppercase tracking-[0.08em] text-white transition hover:bg-teal-300 hover:text-ink"
              >
                View all news
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="mt-14">
            <NewsFeed limitCount={3} />
          </div>
        </Container>

        {/* Closing line that runs into the footer */}
        <div className="mt-28 overflow-hidden pb-2 text-ink/[0.07] sm:mt-40">
          <VelocityMarquee
            items={["Designed by nature", "Built in the lab"]}
            baseVelocity={1.5}
            className="font-display text-[22vw] leading-[0.8] sm:text-[15vw]"
          />
        </div>
      </section>
    </>
  );
}
