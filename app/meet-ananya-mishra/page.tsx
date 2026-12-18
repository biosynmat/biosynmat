import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { PublicationsFeed } from "@/components/public/publications-feed";
import { Container, Eyepiece, Focus, Tag } from "@/components/specimen/primitives";
import { Lineage } from "@/components/specimen/lineage";
import { WellPlate } from "@/components/specimen/well-plate";
import { piDetails } from "@/lib/site-data";
import { normalizeExternalUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Meet Ananya Mishra",
  description:
    "Profile of Dr. Ananya Mishra at BioSynMat Lab, SRM Institute of Science and Technology, with research highlights and publications.",
  keywords: [
    "Ananya Mishra",
    "Ananya Mishra SRM",
    "Ananya Mishra SRM professor",
    "Ananya Mishra Google Scholar",
    "BioSynMat",
    "BioSynMat Lab",
  ],
  alternates: {
    canonical: "/meet-ananya-mishra",
  },
};

const journey = [
  {
    place: "Hindu College, University of Delhi",
    role: "BSc (Hons.) Chemistry",
    text: "Where the chemistry began.",
  },
  {
    place: "JNCASR, Bangalore",
    role: "Integrated PhD (MS + PhD)",
    text: "Supramolecular chemistry and bioinspired self-assembly with Prof. Subi J. George.",
  },
  {
    place: "Stephen Mann FRS group, UK",
    role: "Marie Skłodowska-Curie Fellow",
    text: "Programmable protocells and prototissues, advancing the understanding of artificial cellular systems.",
  },
  {
    place: "SRMIST, Chennai",
    role: "Assistant Professor (Research), since May 2025",
    text: "INSPIRE Faculty Fellow, founding the BioSynMat Lab.",
  },
];

const groups = [
  {
    title: "Fellowships & grants",
    color: "#7cffb2",
    match: (item: string) => /fellowship|grant/i.test(item) && !/invited/i.test(item),
  },
  { title: "Invited talks", color: "#7b8cff", match: (item: string) => /invited speaker/i.test(item) },
  { title: "Awards & prizes", color: "#ff4f8b", match: () => true },
];

function yearOf(item: string) {
  const match = item.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : null;
}

export default function MeetPiPage() {
  const links = [
    { label: "LinkedIn", href: normalizeExternalUrl(piDetails.linkedin) },
    { label: "ResearchGate", href: normalizeExternalUrl(piDetails.researchgate) },
    { label: "ORCID", href: normalizeExternalUrl(piDetails.orcid) },
    { label: "Web of Science", href: normalizeExternalUrl(piDetails.webofscience) },
    { label: "Scopus", href: normalizeExternalUrl(piDetails.scopus) },
  ].filter((link) => Boolean(link.href));

  const used = new Set<string>();
  const wells = groups.flatMap((group) =>
    piDetails.achievements
      .filter((item) => !used.has(item) && group.match(item))
      .map((item) => {
        used.add(item);
        return { text: item, category: group.title, color: group.color, year: yearOf(item) };
      }),
  );
  const legend = groups.map((group) => ({
    label: group.title,
    color: group.color,
    count: wells.filter((well) => well.category === group.title).length,
  }));

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="grain relative overflow-hidden bg-void pb-24 pt-32 text-bone sm:pt-40">
        <div className="graticule-dark absolute inset-0" aria-hidden="true" />
        <div aria-hidden="true" className="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-rfp/20 blur-[140px]" />
        <Container className="relative grid items-center gap-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Focus>
              <Tag color="#ff4f8b" className="text-white/70">
                Specimen BSM-02 · Principal investigator
              </Tag>
            </Focus>
            <Focus delay={0.1}>
              <h1 className="display mt-8 text-[18vw] sm:text-[12vw] lg:text-[8.6vw]">
                Dr. Ananya
                <br />
                <em className="stain-rfp glow-rfp">Mishra</em>
              </h1>
            </Focus>
            <Focus delay={0.2}>
              <p className="mt-8 text-xl text-white/80">
                {piDetails.title.replace("Assistant Professor", "Assistant Professor (Research)")}
              </p>
              <p className="mt-1 text-white/50">{piDetails.office}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${piDetails.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-3 font-medium text-void transition hover:bg-rfp"
                >
                  <Mail className="h-4 w-4" />
                  {piDetails.email}
                </a>
                <a
                  href="mailto:ananyaq27@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-medium transition hover:border-bone"
                >
                  <Mail className="h-4 w-4" />
                  ananyaq27@gmail.com
                </a>
              </div>
              <ul className="hud mt-8 flex flex-wrap gap-x-6 gap-y-3 text-white/70">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-rfp">
                      {link.label} <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </Focus>
          </div>
          <Focus delay={0.2}>
            <Eyepiece className="mx-auto w-full max-w-[32rem]" label="Portrait · ×1 · Bright field" scale="10 cm">
              <Image
                src={piDetails.image}
                alt={`Portrait of ${piDetails.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 90vw"
                className="object-cover object-top"
              />
            </Eyepiece>
          </Focus>
        </Container>
      </section>

      {/* ---------- Bio ---------- */}
      <section className="graticule bg-bone py-28 text-void sm:py-40">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Tag color="#d0175f" className="text-void/60">
              Biography
            </Tag>
            <h2 className="display mt-8 text-6xl sm:text-8xl">
              A chemist building <em className="text-[#d0175f]">synthetic life.</em>
            </h2>
          </div>
          <div className="space-y-7">
            {piDetails.bio.map((paragraph, index) => (
              <Focus key={paragraph} delay={index * 0.08}>
                <p className={index === 0 ? "display text-3xl leading-[1.15] sm:text-4xl" : "text-lg leading-relaxed text-void/70"}>{paragraph}</p>
              </Focus>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Lineage ---------- */}
      <section className="grain relative overflow-hidden bg-void py-28 text-bone sm:py-40">
        <div className="graticule-dark absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <Tag className="text-white/60">Lineage</Tag>
            <h2 className="display mt-8 text-6xl sm:text-8xl">
              Four generations, <em className="stain-gfp glow-gfp">one cell line.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-white/60">
              A career traced like a cell lineage: at every division, one path carries the story forward.
            </p>
          </div>
          <div className="mt-24">
            <Lineage steps={journey} />
          </div>
        </Container>
      </section>

      {/* ---------- Achievements ---------- */}
      <section className="graticule bg-bone py-28 text-void sm:py-40">
        <Container>
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <Tag color="#d0175f" className="text-void/60">
                Recognition
              </Tag>
              <h2 className="display mt-8 text-6xl sm:text-8xl">
                Honours, <em>assayed.</em>
              </h2>
            </div>
            <p className="max-w-md text-lg text-void/65 lg:justify-self-end">
              Every lit well is a result: a fellowship, an invited talk or an award. Hover over or tap a well to read it.
            </p>
          </div>
          <WellPlate wells={wells} legend={legend} />
          <details className="mt-16 border-t border-void/15 pt-6">
            <summary className="hud cursor-pointer text-void/60">Read all {wells.length} as a list</summary>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
              {wells.map((well) => (
                <li key={well.text} className="flex gap-4 border-b border-void/10 py-4 text-sm leading-relaxed text-void/75">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: well.color }} />
                  {well.text}
                </li>
              ))}
            </ul>
          </details>
        </Container>
      </section>

      {/* ---------- Publications ---------- */}
      <section id="publications" className="grain relative scroll-mt-10 overflow-hidden bg-void py-28 text-bone sm:py-40">
        <Container className="relative">
          <Tag className="text-white/60">Publications</Tag>
          <h2 className="display mt-8 text-6xl sm:text-8xl">
            Selected <em className="stain-gfp glow-gfp">publications.</em>
          </h2>
          <p className="mt-6 max-w-lg text-white/60">
            Explore selected publications by Dr. Ananya Mishra and access publication links directly.
          </p>
          <div className="mt-14">
            <PublicationsFeed tone="dark" />
          </div>
        </Container>
      </section>
    </>
  );
}
