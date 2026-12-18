import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomePublicationsPreview } from "@/components/public/home-publications-preview";
import { HomeVisitorCount } from "@/components/public/home-visitor-count";
import { NewsFeed } from "@/components/public/news-feed";
import { collaborationCountryCount } from "@/components/research/collaboration-map";
import { Counter } from "@/components/specimen/counter";
import { Micrograph } from "@/components/specimen/micrograph";
import { Container, Eyepiece, Focus, FocusLines, Tag } from "@/components/specimen/primitives";
import { ResearchSpecimens } from "@/components/specimen/research-specimens";
import { ZoomJourney } from "@/components/specimen/zoom-journey";
import { fundingItems } from "@/lib/funding";
import { piDetails, researchSchemes } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dr.Ananya Mishra's BioSynMat Lab",
  description:
    "BioSynMat Lab at SRM explores synthetic biomaterials, protocells, and colloidosome-inspired systems for next-generation bioinspired research.",
  keywords: ["BioSynMat", "BioSynMat Lab", "SRM research", "protocells research", "colloidosome research"],
  alternates: {
    canonical: "/",
  },
};

const lineage = [
  { year: "UG", place: "Hindu College, University of Delhi" },
  { year: "PhD", place: "JNCASR, Bangalore" },
  { year: "MSCA", place: "Stephen Mann FRS group, UK" },
  { year: "2025", place: "SRMIST, Chennai" },
];

export default function HomePage() {
  const readouts = [
    { value: fundingItems.length, pad: 2, label: "Grants & fellowships", note: "From INSPIRE to Marie Skłodowska-Curie" },
    { value: collaborationCountryCount, pad: 2, label: "Countries collaborating", note: "Across four continents" },
    { value: piDetails.achievements.length, pad: 2, suffix: "+", label: "Honours, awards & talks", note: "A decade of recognition" },
    { value: 2025, label: "Lab founded", note: "Department of Chemistry, SRMIST" },
  ];

  return (
    <>
      <ZoomJourney />

      {/* Bright field: the idea, racked into focus line by line */}
      <section className="graticule relative overflow-hidden bg-bone py-32 text-void sm:py-48">
        <Container>
          <Tag color="#d0175f" className="text-void/60">
            Illumination switched · Bright field
          </Tag>
          <FocusLines
            className="display mt-12 text-[13vw] sm:text-[9vw] lg:text-[7.2vw]"
            lines={[
              { content: <>Nature is our blueprint.</> },
              { content: <>Chemistry is our <em>toolkit.</em></>, className: "lg:pl-[12%]" },
              { content: <>We build <em className="text-[#d0175f]">protocells</em></>, className: "lg:pl-[4%]" },
              { content: <>that talk, organise</>, className: "lg:pl-[22%]" },
              { content: <>and act <em>together.</em></>, className: "lg:pl-[8%]" },
            ]}
          />
          <div className="mt-24 grid gap-10 border-t border-void/15 pt-10 md:grid-cols-[1fr_1.2fr]">
            <p className="hud text-void/55">Note 01 · Our mission</p>
            <Focus>
              <p className="text-xl leading-relaxed text-void/75 sm:text-2xl">
                Our work bridges chemistry, materials science and biology to understand and engineer protocells as minimal
                models of life: compartments that communicate, assemble into tissues and work alongside living cells.
              </p>
            </Focus>
          </div>
        </Container>
      </section>

      {/* Dark field: four live specimens */}
      <section className="grain relative overflow-hidden bg-void py-32 text-bone sm:py-44">
        <div className="graticule-dark absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <Tag className="text-white/60">Illumination switched · Fluorescence</Tag>
              <h2 className="display mt-8 text-6xl sm:text-8xl lg:text-[7.5rem]">
                Four <em className="stain-gfp glow-gfp">specimens,</em>
                <br />
                four questions.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/60 lg:justify-self-end">
              Each one is alive on this page. Move your cursor over them: it works like an excitation laser, and the
              specimens respond.
            </p>
          </div>
          <div className="mt-28">
            <ResearchSpecimens schemes={researchSchemes} />
          </div>
        </Container>
      </section>

      {/* Bright field: the PI */}
      <section className="graticule relative overflow-hidden bg-bone py-32 text-void sm:py-44">
        <Container className="grid items-center gap-20 lg:grid-cols-[1fr_1.1fr]">
          <Focus>
            <Eyepiece tone="dark" className="mx-auto w-full max-w-[34rem]" label="Principal investigator · ×1" scale="10 cm">
              <Image src={piDetails.image} alt={piDetails.name} fill sizes="(min-width: 1024px) 34rem, 90vw" className="object-cover object-top" />
            </Eyepiece>
          </Focus>
          <div>
            <Tag color="#d0175f" className="text-void/60">
              Principal investigator
            </Tag>
            <h2 className="display mt-8 text-6xl sm:text-8xl">
              Dr. Ananya <em>Mishra</em>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-void/70">{piDetails.bio[0]}</p>
            <ol className="mt-12 border-t border-void/15">
              {lineage.map((step, index) => (
                <li key={step.place} className="grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 border-b border-void/15 py-4">
                  <span className="hud text-void/45">Gen {index + 1}</span>
                  <span className="display text-2xl sm:text-3xl">{step.place}</span>
                  <span className="hud text-void/60">{step.year}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/meet-ananya-mishra"
              data-cursor="Read"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-void px-6 py-4 font-medium text-bone transition hover:bg-[#d0175f]"
            >
              Read her full story
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Dark field: instrument readouts */}
      <section className="grain relative overflow-hidden bg-void py-28 text-bone sm:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="display text-6xl sm:text-8xl">
              Readouts<em className="stain-gfp">.</em>
            </h2>
            <Link href="/research/funding" className="hud inline-flex items-center gap-2 text-white/70 hover:text-gfp">
              See our funding <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-16 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {readouts.map((r, index) => (
              <Focus key={r.label} delay={index * 0.08} className="flex min-h-[17rem] flex-col justify-between border-b border-r border-white/10 p-6 sm:p-8">
                <p className="hud text-white/55">
                  Ch {index + 1} · {r.label}
                </p>
                <div>
                  <Counter to={r.value} pad={r.pad} suffix={r.suffix} className="font-mono text-6xl tabular-nums tracking-[-0.04em] text-bone sm:text-7xl" />
                  <div className="mt-4 h-1 overflow-hidden bg-white/10">
                    <span className="block h-full bg-gfp shadow-[0_0_12px_#7cffb2]" style={{ width: `${40 + index * 15}%` }} />
                  </div>
                  <p className="mt-3 text-sm text-white/55">{r.note}</p>
                </div>
              </Focus>
            ))}
            <Focus delay={0.32} className="flex min-h-[17rem] flex-col justify-end border-b border-r border-white/10 p-6 sm:p-8">
              <HomeVisitorCount />
            </Focus>
          </div>
        </Container>
      </section>

      {/* Bright field: bibliography */}
      <section className="relative bg-bone py-28 text-void sm:py-40">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Tag color="#d0175f" className="text-void/60">
                References
              </Tag>
              <h2 className="display mt-8 text-6xl sm:text-8xl">
                In <em>print.</em>
              </h2>
            </div>
            <Link
              href="/meet-ananya-mishra#publications"
              className="group inline-flex items-center gap-3 rounded-full border border-void/25 px-6 py-3.5 font-medium transition hover:border-void hover:bg-void hover:text-bone"
            >
              All of Dr. Mishra&apos;s publications
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </div>
          <div className="mt-16">
            <HomePublicationsPreview limitCount={6} />
          </div>
        </Container>
      </section>

      {/* Dark field: lab notebook */}
      <section className="grain relative overflow-hidden bg-void py-28 text-bone sm:py-40">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Tag className="text-white/60">Lab notebook</Tag>
              <h2 className="display mt-8 text-6xl sm:text-8xl">
                Latest <em className="stain-gfp glow-gfp">entries.</em>
              </h2>
            </div>
            <Link
              href="/news"
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 font-medium transition hover:border-gfp hover:bg-gfp hover:text-void"
            >
              The whole notebook
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </div>
          <div className="mt-16">
            <NewsFeed limitCount={3} />
          </div>
        </Container>
      </section>

      {/* Bright field: open bench */}
      <section className="relative overflow-hidden bg-bone py-28 text-void sm:py-40">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Tag color="#d0175f" className="text-void/60">
              Open bench
            </Tag>
            <h2 className="display mt-8 text-[15vw] sm:text-[10vw] lg:text-[7rem]">
              There&apos;s an empty bench <em className="text-[#d0175f]">in our lab.</em>
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-void/70">
              We are looking for PhD students, postdocs and interns who are curious about protocells, prototissues and
              biohybrid systems.
            </p>
          </div>
          <Link href="/opportunities" data-cursor="Apply" className="group relative mx-auto block aspect-square w-full max-w-[24rem]">
            <span className="absolute inset-0 overflow-hidden rounded-full bg-void transition duration-700 group-hover:scale-105">
              <Micrograph variant="communication" />
            </span>
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-bone">
              <span className="display text-5xl">
                Join <em className="stain-gfp">us</em>
              </span>
              <span className="hud text-white/70">See open positions ↗</span>
            </span>
          </Link>
        </Container>
      </section>
    </>
  );
}
