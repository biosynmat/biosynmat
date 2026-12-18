import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CollaborationMap } from "@/components/research/collaboration-map";
import { ThemeArt } from "@/components/research/theme-art";
import { PageHero } from "@/components/fx/page-hero";
import { Container, SectionHeading } from "@/components/fx/container";
import { Reveal } from "@/components/fx/reveal";
import { researchSchemes } from "@/lib/site-data";
import { fundingItems } from "@/lib/funding";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research at BioSynMat Lab on synthetic protocells, cell-to-cell communication, and colloidosome-inspired compartment systems.",
  keywords: [
    "protocells research",
    "colloidosome research",
    "SRM research",
    "research group SRM",
    "BioSynMat Lab",
  ],
  alternates: {
    canonical: "/research",
  },
};

const schemeFigures: Record<string, string[]> = {
  "scheme-1": ["/research/slide1.jpg", "/research/slide3.jpg"],
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Engineering protocells as"
        accent="minimal models of life."
        description="Our research program investigates how synthetic protocells can model natural cellular behavior and scale toward higher-order tissue-like systems."
      >
        <nav aria-label="Research themes" className="flex max-w-xl flex-wrap gap-2">
          {researchSchemes.map((scheme, index) => (
            <a
              key={scheme.id}
              href={`#${scheme.id}`}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur transition hover:border-teal-300/60 hover:text-white"
            >
              <span className="mr-2 tabular-nums text-glow">0{index + 1}</span>
              {scheme.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="bg-paper">
        {researchSchemes.map((scheme, index) => {
          const figures = schemeFigures[scheme.id] ?? (scheme.image ? [scheme.image] : []);
          const flip = index % 2 === 1;
          return (
            <section
              key={scheme.id}
              id={scheme.id}
              className="scroll-mt-24 border-b border-slate-900/10 py-20 sm:py-28"
            >
              <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                <div className={flip ? "lg:order-2" : undefined}>
                  <div className="lg:sticky lg:top-32">
                    <Reveal>
                      <p className="font-display text-8xl leading-none text-teal-700/25 sm:text-9xl">0{index + 1}</p>
                      <h2 className="font-display -mt-6 text-4xl leading-[1.05] text-ink sm:text-6xl">{scheme.title}</h2>
                      <p className="mt-6 text-lg leading-relaxed text-slate-600">{scheme.summary}</p>
                    </Reveal>
                  </div>
                </div>
                <div className={flip ? "space-y-6 lg:order-1" : "space-y-6"}>
                  <Reveal delay={0.1}>
                    <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(6,18,26,0.6)] ring-1 ring-black/5">
                      <ThemeArt schemeId={scheme.id} className="block aspect-[400/260]" />
                    </div>
                  </Reveal>
                  {figures.map((src, figIndex) => (
                    <Reveal key={src} delay={0.15 + figIndex * 0.05}>
                      <figure className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3">
                        <Image
                          src={src}
                          alt={`${scheme.title} scheme ${figIndex + 1}`}
                          width={1280}
                          height={720}
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="h-auto w-full rounded-xl object-contain"
                        />
                        <figcaption className="px-2 pb-1 pt-3 text-xs uppercase tracking-[0.16em] text-slate-500">
                          Scheme {index + 1}
                          {figures.length > 1 ? String.fromCharCode(97 + figIndex) : ""}
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <section className="bg-white py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Global network"
            title="Research"
            accent="collaborations."
            description="Hover over a highlighted country to explore where our collaborators are."
            className="mb-10"
          />
          <Reveal>
            <CollaborationMap />
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper pb-24 sm:pb-28">
        <Container>
          <Reveal>
            <Link
              href="/research/funding"
              className="group grain relative isolate flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12"
            >
              <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-teal-500/30 blur-[90px] transition duration-700 group-hover:scale-125" />
              <div>
                <p className="eyebrow text-glow">Research funding</p>
                <p className="font-display mt-4 text-4xl sm:text-5xl">
                  Backed by {fundingItems.length} major <em className="text-gradient">grants & fellowships.</em>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition group-hover:bg-teal-200">
                View funding
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
