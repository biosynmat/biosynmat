import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CollaborationMap, collaborationCountryCount } from "@/components/research/collaboration-map";
import { Micrograph } from "@/components/specimen/micrograph";
import { schemeVariant } from "@/lib/specimens";
import { Container, Eyepiece, Focus, Tag } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";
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

const questions = [
  "Can we program a compartment from the bottom up?",
  "How do synthetic cells talk to each other?",
  "When do many protocells become a tissue?",
  "Can synthetic and living cells work as one?",
];

const scales = ["10 µm", "25 µm", "100 µm", "40 µm"];

export default function ResearchPage() {
  return (
    <>
      <SpecimenHeader
        href="/research"
        title="Engineering protocells as"
        accent="minimal models of life."
        description="Our research program investigates how synthetic protocells can model natural cellular behavior and scale toward higher-order tissue-like systems."
        variant="communication"
      >
        <nav aria-label="Research themes" className="flex flex-col border-t border-white/15">
          {researchSchemes.map((scheme, index) => (
            <a
              key={scheme.id}
              href={`#${scheme.id}`}
              className="group flex items-center justify-between gap-6 border-b border-white/15 py-3 text-white/75 transition hover:text-bone"
            >
              <span className="flex items-baseline gap-4">
                <span className="hud text-gfp">Fig. 0{index + 1}</span>
                <span className="text-lg">{scheme.title}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 rotate-90 transition group-hover:rotate-[135deg]" />
            </a>
          ))}
        </nav>
      </SpecimenHeader>

      {researchSchemes.map((scheme, index) => {
        const figures = schemeFigures[scheme.id] ?? (scheme.image ? [scheme.image] : []);
        const bright = index % 2 === 1;
        return (
          <section
            key={scheme.id}
            id={scheme.id}
            className={
              bright
                ? "graticule relative scroll-mt-10 bg-bone py-28 text-void sm:py-40"
                : "grain relative scroll-mt-10 overflow-hidden bg-void py-28 text-bone sm:py-40"
            }
          >
            <Container className="grid items-start gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
              <div className={bright ? "lg:order-2 lg:sticky lg:top-24" : "lg:sticky lg:top-24"}>
                <Focus>
                  <Eyepiece
                    tone={bright ? "dark" : "light"}
                    className="mx-auto w-full max-w-[36rem]"
                    label={`Fig. 0${index + 1} · Live specimen`}
                    scale={scales[index]}
                  >
                    <Micrograph variant={schemeVariant[scheme.id] ?? "field"} />
                  </Eyepiece>
                </Focus>
              </div>
              <div className={bright ? "lg:order-1" : undefined}>
                <Tag color={bright ? "#d0175f" : "#7cffb2"} className={bright ? "text-void/60" : "text-white/60"}>
                  Question 0{index + 1}
                </Tag>
                <Focus>
                  <p className={`display mt-8 text-3xl italic sm:text-4xl ${bright ? "text-void/55" : "text-white/55"}`}>
                    {questions[index]}
                  </p>
                  <h2 className="display mt-6 text-6xl sm:text-7xl lg:text-[5.6rem]">{scheme.title}</h2>
                  <p className={`mt-8 max-w-xl text-lg leading-relaxed ${bright ? "text-void/70" : "text-white/65"}`}>{scheme.summary}</p>
                </Focus>
                <div className="mt-14 space-y-8">
                  {figures.map((src, figIndex) => (
                    <Focus key={src} as="figure" delay={figIndex * 0.08}>
                      <div className="overflow-hidden rounded-md bg-white p-3 ring-1 ring-black/5">
                        <Image
                          src={src}
                          alt={`${scheme.title} scheme ${figIndex + 1}`}
                          width={1280}
                          height={720}
                          sizes="(min-width: 1024px) 45vw, 100vw"
                          className="h-auto w-full object-contain"
                        />
                      </div>
                      <figcaption className={`hud mt-3 flex justify-between ${bright ? "text-void/55" : "text-white/55"}`}>
                        <span>
                          Scheme {index + 1}
                          {figures.length > 1 ? String.fromCharCode(97 + figIndex) : ""}
                        </span>
                        <span>{scheme.title}</span>
                      </figcaption>
                    </Focus>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <section className="grain relative overflow-hidden bg-void py-28 text-bone sm:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <Tag className="text-white/60">Global network</Tag>
              <h2 className="display mt-8 text-6xl sm:text-8xl">
                Signals across <em className="stain-gfp glow-gfp">{collaborationCountryCount} countries.</em>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/60 lg:justify-self-end">
              Like our protocells, we work by exchanging signals. Hover over a highlighted country to see where our
              collaborators are.
            </p>
          </div>
          <Focus className="mt-14">
            <CollaborationMap />
          </Focus>
        </Container>
      </section>

      <section className="bg-bone py-20 text-void sm:py-28">
        <Container>
          <Link
            href="/research/funding"
            data-cursor="Open ledger"
            className="group flex flex-col gap-8 border-y border-void/20 py-12 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <Tag color="#d0175f" className="text-void/60">
                Funding
              </Tag>
              <p className="display mt-6 text-5xl sm:text-7xl">
                Backed by {fundingItems.length} major <em>grants &amp; fellowships.</em>
              </p>
            </div>
            <span className="inline-flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-void text-bone transition duration-500 group-hover:rotate-45 group-hover:bg-[#d0175f]">
              <ArrowUpRight className="h-8 w-8" />
            </span>
          </Link>
        </Container>
      </section>
    </>
  );
}
