import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container, Focus, Grow, Tag } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";
import { fundingItems } from "@/lib/funding";

export const metadata: Metadata = {
  title: "Research Funding",
  description:
    "Research grants and fellowships received by BioSynMat Lab for advancing bioinspired materials and protocell research.",
  keywords: ["BioSynMat funding", "research grants", "INSPIRE Faculty Fellowship", "GYTI", "MSCA"],
  alternates: {
    canonical: "/research/funding",
  },
};

const AXIS_START = 2019;
const AXIS_END = 2031;
const colors = ["#7cffb2", "#7b8cff", "#ff4f8b", "#ffb86b"];

function spanOf(title: string, duration: string) {
  const match = title.match(/\((\d{4})(?:-(\d{4}))?\)/);
  if (!match) return null;
  const start = Number(match[1]);
  const years = Number.parseInt(duration, 10) || 1;
  const end = match[2] ? Number(match[2]) : start + years;
  return { start, end, label: match[2] ? `${match[1]}–${match[2]}` : match[1] };
}

export default function ResearchFundingPage() {
  const rows = fundingItems.map((item, index) => ({
    ...item,
    index,
    span: spanOf(item.title, item.duration),
    name: item.title.replace(/\s*\(\d{4}(?:-\d{4})?\)\s*$/, ""),
    color: colors[index % colors.length],
  }));
  const ticks = Array.from({ length: AXIS_END - AXIS_START + 1 }, (_, i) => AXIS_START + i);
  const pct = (year: number) => ((year - AXIS_START) / (AXIS_END - AXIS_START)) * 100;

  return (
    <>
      <SpecimenHeader
        href="/research/funding"
        title="The grants that"
        accent="fuel the science."
        description="Explore the major grants and fellowships that currently support research in the BioSynMat Lab."
        variant="architecture"
      >
        <Link
          href="/research"
          className="hud inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-bone transition hover:border-gfp hover:text-gfp"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to research
        </Link>
      </SpecimenHeader>

      {/* Timeline: each grant as an exposure on the time axis */}
      <section className="grain relative overflow-hidden bg-void pb-28 text-bone">
        <Container>
          <Tag className="text-white/60">Exposure timeline · {AXIS_START}–{AXIS_END - 1}</Tag>
          <div className="mt-10 overflow-x-auto pb-4">
            <div className="relative min-w-[720px]">
              <div className="hud grid text-white/40" style={{ gridTemplateColumns: `repeat(${ticks.length - 1}, 1fr)` }}>
                {ticks.slice(0, -1).map((year) => (
                  <span key={year} className="border-l border-white/10 pb-3 pl-2">
                    {year}
                  </span>
                ))}
              </div>
              <div className="space-y-3">
                {rows.map((row) =>
                  row.span ? (
                    <div key={row.title} className="relative h-14 border-y border-white/5">
                      <div
                        className="absolute inset-y-2"
                        style={{ left: `${pct(row.span.start)}%`, width: `${pct(row.span.end) - pct(row.span.start)}%` }}
                      >
                        <Grow
                          delay={row.index * 0.12}
                          className="h-full rounded-sm"
                          style={{ background: `linear-gradient(90deg, ${row.color}, ${row.color}55)`, boxShadow: `0 0 24px ${row.color}55` }}
                        />
                        <span className="hud absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap text-void">
                          {row.span.label}
                        </span>
                      </div>
                      <span
                        className="hud absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap pl-3 text-white/60 md:block"
                        style={{ left: `${pct(row.span.end)}%` }}
                      >
                        {row.name.length > 38 ? `${row.name.slice(0, 38)}…` : row.name}
                      </span>
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Ledger */}
      <section className="graticule bg-bone py-24 text-void sm:py-32">
        <Container>
          <Tag color="#d0175f" className="text-void/60">
            Ledger
          </Tag>
          <ol className="mt-10 border-t border-void/20">
            {rows.map((row) => (
              <Focus as="li" key={row.title} delay={row.index * 0.05}>
                <article className="grid gap-6 border-b border-void/20 py-12 lg:grid-cols-[9rem_1fr_auto] lg:items-start lg:gap-12">
                  <p className="hud flex items-center gap-2 text-void/60">
                    <span className="h-2 w-2 rounded-full" style={{ background: row.color }} />
                    Entry {String(row.index + 1).padStart(2, "0")}
                    <br />
                    {row.span?.label}
                  </p>
                  <div className="max-w-2xl">
                    <h2 className="display text-4xl leading-[1] sm:text-5xl">{row.name}</h2>
                    <p className="mt-4 text-base leading-relaxed text-void/65">{row.details}</p>
                    <p className="hud mt-5 text-void/55">Duration · {row.duration}</p>
                  </div>
                  <p className="font-mono text-3xl tracking-[-0.03em] sm:text-4xl lg:text-right">
                    {row.amount.replace(/ research grant$/, "")}
                  </p>
                </article>
              </Focus>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
