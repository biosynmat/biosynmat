import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MousePointerClick } from "lucide-react";
import { HomePublicationsPreview } from "@/components/public/home-publications-preview";
import { HomeVisitorCount } from "@/components/public/home-visitor-count";
import { NewsFeed } from "@/components/public/news-feed";
import { ProtocellField } from "@/components/fx/protocell-field";
import { Reveal, SplitWords } from "@/components/fx/reveal";
import { CountUp } from "@/components/fx/count-up";
import { Marquee } from "@/components/fx/marquee";
import { Spotlight } from "@/components/fx/spotlight";
import { Container, SectionHeading } from "@/components/fx/container";
import { piDetails, researchSchemes } from "@/lib/site-data";
import { fundingItems } from "@/lib/funding";
import { ThemeArt } from "@/components/research/theme-art";
import { collaborationCountryCount } from "@/components/research/collaboration-map";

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

const acronym = [
  {
    letters: "BIO",
    rest: "inspired",
    text: "We take our cues from living systems, emulating the structure, dynamics and functionality of natural cells.",
  },
  {
    letters: "SYN",
    rest: "thetic",
    text: "We build minimal, programmable protocells and prototissues from the bottom up as models of life.",
  },
  {
    letters: "MAT",
    rest: "erials",
    text: "Our work bridges chemistry, materials science and biology to engineer matter that behaves.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
        <div className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div className="animate-blob absolute -left-40 top-0 -z-10 h-[620px] w-[620px] rounded-full bg-teal-500/25 blur-[130px]" />
        <div className="animate-blob absolute -right-40 bottom-0 -z-10 h-[520px] w-[520px] rounded-full bg-orange-400/15 blur-[130px] [animation-delay:-8s]" />
        <ProtocellField className="-z-10" />

        <Container className="pb-24 pt-36 sm:pt-40">
          <p className="eyebrow text-glow">Dr. Ananya Mishra&apos;s BioSynMat Lab · SRMIST</p>
          <h1 className="font-display mt-6 max-w-5xl text-[13vw] leading-[0.95] sm:text-8xl lg:text-[8.5rem]">
            <SplitWords text="Materials that" />
            <br />
            <SplitWords text="behave like" delay={0.12} />{" "}
            <SplitWords text="life." wordClassName="text-gradient italic" delay={0.25} />
          </h1>
          <Reveal delay={0.4}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Our research is dedicated to creating <strong className="font-semibold text-white">BIO</strong>inspired{" "}
              <strong className="font-semibold text-white">SYN</strong>thetic{" "}
              <strong className="font-semibold text-white">MAT</strong>erials that emulate the structure, dynamics and
              functionality of living systems, engineering protocells as minimal models of life.
            </p>
          </Reveal>
          <Reveal delay={0.55} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/research"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-300 px-7 py-4 text-sm font-semibold text-ink transition hover:shadow-[0_0_40px_rgba(94,234,212,0.6)]"
            >
              Explore our research
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/meet-ananya-mishra"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              Meet the PI
            </Link>
          </Reveal>
          <Reveal delay={0.7} className="mt-12 flex flex-wrap items-center gap-4">
            <HomeVisitorCount />
            <span className="hidden items-center gap-2 text-xs text-white/50 sm:inline-flex">
              <MousePointerClick className="h-4 w-4" />
              Move your cursor to steer the protocells. Click to make a new one.
            </span>
          </Reveal>
        </Container>

        <a
          href="#about"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/50 sm:flex"
        >
          Scroll
          <span className="relative h-10 w-6 rounded-full border border-white/30">
            <span className="animate-scroll-cue absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-white/70" />
          </span>
        </a>
      </section>

      {/* ---------- Keyword ticker ---------- */}
      <div className="border-y border-teal-900/10 bg-teal-300 py-5 text-ink">
        <Marquee items={keywords} className="font-display text-3xl italic sm:text-4xl" duration={50} />
      </div>

      {/* ---------- BIO · SYN · MAT ---------- */}
      <section id="about" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="What's in a name"
            title="Three words."
            accent="One mission."
            description="BioSynMat stands for bioinspired synthetic materials: we design chemical systems that compartmentalise, communicate and organise the way living cells do."
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-slate-900/10 bg-slate-900/10 md:grid-cols-3">
            {acronym.map((item, index) => (
              <Reveal key={item.letters} delay={index * 0.1} className="bg-paper">
                <Spotlight className="group h-full p-8 transition-colors duration-500 hover:bg-white sm:p-10">
                  <p className="font-display text-[6.5rem] leading-none text-ink transition-transform duration-700 group-hover:-translate-y-1 sm:text-[8rem]">
                    <span className="text-gradient-dark">{item.letters}</span>
                    <span className="text-4xl italic text-slate-400 sm:text-5xl">{item.rest}</span>
                  </p>
                  <p className="mt-6 max-w-xs text-base leading-relaxed text-slate-600">{item.text}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Research focus ---------- */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Research focus"
            title="From single protocells"
            accent="to prototissues."
            action={
              <Link
                href="/research"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                All research themes
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {researchSchemes.map((scheme, index) => (
              <Reveal key={scheme.id} delay={(index % 2) * 0.1}>
                <Link
                  href={`/research#${scheme.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-paper transition duration-500 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_30px_60px_-30px_rgba(15,118,110,0.45)]"
                >
                  <div className="relative aspect-[400/260] overflow-hidden bg-ink">
                    <ThemeArt
                      schemeId={scheme.id}
                      className="transition duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="font-display absolute left-5 top-3 text-5xl text-white/80">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl font-semibold text-ink">{scheme.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{scheme.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
                      Read more
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Numbers ---------- */}
      <section className="grain relative isolate overflow-hidden bg-ink py-24 text-white sm:py-28">
        <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/15 blur-[140px]" />
        <Container>
          <p className="eyebrow text-glow">By the numbers</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: fundingItems.length, suffix: "", label: "Major grants & fellowships" },
              { value: collaborationCountryCount, suffix: "", label: "Countries in our research network" },
              { value: piDetails.achievements.length, suffix: "+", label: "Honours, awards & invited talks" },
              { value: 2025, suffix: "", label: "Lab launched at SRMIST", plain: true },
            ].map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08} className="border-t border-white/15 pt-6">
                <p className="font-display text-7xl leading-none sm:text-8xl">
                  {stat.plain ? (
                    <span className="text-gradient">{stat.value}</span>
                  ) : (
                    <CountUp to={stat.value} suffix={stat.suffix} className="text-gradient" />
                  )}
                </p>
                <p className="mt-4 text-sm uppercase tracking-[0.16em] text-slate-400">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- PI ---------- */}
      <section className="overflow-hidden bg-paper py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full border border-dashed border-teal-700/30 motion-safe:animate-[spin_60s_linear_infinite]" />
            <div className="absolute -inset-12 rounded-full border border-teal-700/10" />
            <div className="relative aspect-square overflow-hidden rounded-full border-8 border-white shadow-[0_40px_80px_-30px_rgba(6,18,26,0.45)]">
              <Image
                src={piDetails.image}
                alt={`Portrait of ${piDetails.name}`}
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover object-top"
              />
            </div>
            <span className="absolute bottom-6 right-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg">
              INSPIRE Faculty Fellow
            </span>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Principal investigator" title={piDetails.name} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">{piDetails.bio[0]}</p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Trained in supramolecular chemistry at JNCASR and in protocell engineering as a Marie
                Skłodowska-Curie Fellow with Stephen Mann FRS, she now leads BioSynMat&apos;s work on programmable,
                communicating synthetic cells.
              </p>
              <Link
                href="/meet-ananya-mishra"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Read her story
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Publications ---------- */}
      <section className="bg-white py-24 sm:py-32">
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

      {/* ---------- News ---------- */}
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

      <a href="#top" className="sr-only">
        <ArrowDown className="h-4 w-4" /> Back to top
      </a>
    </>
  );
}
