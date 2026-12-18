import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { PageHero } from "@/components/fx/page-hero";
import { Reveal } from "@/components/fx/reveal";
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

function yearsOf(title: string) {
  const match = title.match(/\((\d{4})(?:-(\d{4}))?\)/);
  if (!match) return null;
  return match[2] ? `${match[1]}–${match[2]}` : match[1];
}

export default function ResearchFundingPage() {
  return (
    <>
      <PageHero
        eyebrow="Funding"
        title="The grants that"
        accent="fuel the science."
        description="Explore the major grants and fellowships that currently support research in the BioSynMat Lab."
      >
        <Link
          href="/research"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Research
        </Link>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="px-5 sm:px-8 lg:px-[6vw]">
          {fundingItems.map((item, index) => {
            const years = yearsOf(item.title);
            const title = item.title.replace(/\s*\(\d{4}(?:-\d{4})?\)\s*$/, "");
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="group grid gap-6 border-t border-ink/15 py-12 lg:grid-cols-[12rem_1fr_auto] lg:items-start lg:gap-12 lg:py-16">
                  <p className="font-display text-4xl text-teal-700 lg:text-5xl">{years ?? `0${index + 1}`}</p>
                  <div className="max-w-2xl">
                    <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{item.details}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      {item.duration}
                    </span>
                  </div>
                  <p className="font-display text-5xl leading-none transition-transform duration-700 group-hover:-translate-y-2 sm:text-6xl lg:text-right lg:text-7xl">
                    <span className="text-gradient-dark">{item.amount.replace(/ research grant$/, "")}</span>
                  </p>
                </article>
              </Reveal>
            );
          })}
          <div className="border-t border-ink/15" />
        </div>
      </section>
    </>
  );
}
