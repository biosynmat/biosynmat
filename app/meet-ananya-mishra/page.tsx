import type { Metadata } from "next";
import Image from "next/image";
import { Award, GraduationCap, Mail, Mic2, Trophy } from "lucide-react";
import { PublicationsFeed } from "@/components/public/publications-feed";
import { Container, SectionHeading } from "@/components/fx/container";
import { Reveal, SplitWords } from "@/components/fx/reveal";
import { ProtocellField } from "@/components/fx/protocell-field";
import { Spotlight } from "@/components/fx/spotlight";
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
    icon: GraduationCap,
    match: (item: string) => /fellowship|grant/i.test(item) && !/invited/i.test(item),
  },
  { title: "Invited talks", icon: Mic2, match: (item: string) => /invited speaker/i.test(item) },
  { title: "Awards & prizes", icon: Trophy, match: () => true },
];

function groupAchievements(items: string[]) {
  const used = new Set<string>();
  return groups.map((group) => {
    const list = items.filter((item) => !used.has(item) && group.match(item));
    list.forEach((item) => used.add(item));
    return { ...group, list };
  });
}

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

  const achievementGroups = groupAchievements(piDetails.achievements);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="grain relative isolate overflow-hidden bg-ink text-white">
        <div className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div className="animate-blob absolute -left-32 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-teal-500/25 blur-[120px]" />
        <ProtocellField density={0.5} className="-z-10 opacity-60" interactive={false} />
        <Container className="grid items-center gap-14 pb-20 pt-36 sm:pt-44 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow text-glow">Meet the Principal Investigator</p>
            <h1 className="font-display mt-5 text-6xl leading-[0.98] sm:text-8xl">
              <SplitWords text="Dr. Ananya" />
              <br />
              <SplitWords text="Mishra" wordClassName="text-gradient italic" delay={0.1} />
            </h1>
            <Reveal delay={0.3}>
              <p className="mt-6 text-lg text-slate-300">
                {piDetails.title.replace("Assistant Professor", "Assistant Professor (Research)")}
              </p>
              <p className="mt-1 text-sm text-slate-400">{piDetails.office}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${piDetails.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-teal-200"
                >
                  <Mail className="h-4 w-4" />
                  {piDetails.email}
                </a>
                <a
                  href="mailto:ananyaq27@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50"
                >
                  <Mail className="h-4 w-4" />
                  ananyaq27@gmail.com
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80 transition hover:border-teal-300/60 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-5 rounded-[2.5rem] border border-dashed border-teal-300/30" />
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-orange-400/30 blur-[60px]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/10">
              <Image
                src={piDetails.image}
                alt={`Portrait of ${piDetails.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Bio ---------- */}
      <section className="bg-paper py-24 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Biography" title="A chemist building" accent="synthetic life." />
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-700">
            {piDetails.bio.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "font-display text-2xl leading-snug text-ink sm:text-3xl" : undefined}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ---------- Journey ---------- */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-white sm:py-28">
        <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <Container>
          <SectionHeading dark eyebrow="The journey" title="From Delhi to" accent="the protocell frontier." />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-[11px] hidden h-px bg-gradient-to-r from-teal-400 via-cyan-300 to-orange-300 md:block"
            />
            {journey.map((step, index) => (
              <Reveal as="li" key={step.place} delay={index * 0.12} className="relative">
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-teal-300/60" style={{ animationDelay: `${index * 0.4}s` }} />
                  <span className="h-3 w-3 rounded-full bg-teal-300" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-glow">{step.role}</p>
                <h3 className="font-display mt-3 text-3xl leading-tight">{step.place}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Achievements ---------- */}
      <section className="bg-white py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Recognition" title="Honours &" accent="achievements." />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {achievementGroups.map((group, groupIndex) => (
              <Reveal key={group.title} delay={groupIndex * 0.1}>
                <Spotlight className="h-full rounded-[2rem] border border-slate-200 bg-paper p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-glow">
                      <group.icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
                    <span className="ml-auto font-display text-3xl text-teal-700/40">{group.list.length}</span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {group.list.map((item) => {
                      const year = yearOf(item);
                      return (
                        <li key={item} className="flex gap-4 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-700">
                          <span className="w-10 shrink-0 font-semibold tabular-nums text-teal-700">
                            {year ?? <Award className="h-4 w-4" />}
                          </span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Publications ---------- */}
      <section id="publications" className="scroll-mt-24 bg-paper py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Publications"
            title="Selected"
            accent="publications."
            description="Explore selected publications by Dr. Ananya Mishra and access publication links directly."
            className="mb-12"
          />
          <PublicationsFeed />
        </Container>
      </section>
    </>
  );
}
