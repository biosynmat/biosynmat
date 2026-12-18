import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { PageHero } from "@/components/fx/page-hero";
import { Container } from "@/components/fx/container";
import { Reveal } from "@/components/fx/reveal";
import { Spotlight } from "@/components/fx/spotlight";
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
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Research
        </Link>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <Container className="max-w-5xl">
          <ol className="relative space-y-10 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-teal-500 before:via-teal-500/40 before:to-orange-400/60 sm:before:left-[15px]">
            {fundingItems.map((item, index) => {
              const years = yearsOf(item.title);
              const title = item.title.replace(/\s*\(\d{4}(?:-\d{4})?\)\s*$/, "");
              return (
                <Reveal as="li" key={item.title} delay={index * 0.05} className="relative pl-12 sm:pl-16">
                  <span className="absolute left-0 top-8 flex h-6 w-6 items-center justify-center rounded-full bg-paper ring-2 ring-teal-500 sm:h-8 sm:w-8">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-500 sm:h-3 sm:w-3" />
                  </span>
                  <Spotlight className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 transition duration-500 hover:border-teal-300 hover:shadow-[0_30px_60px_-30px_rgba(15,118,110,0.35)] sm:p-10">
                    {years ? (
                      <p className="font-display text-2xl text-teal-700">{years}</p>
                    ) : null}
                    <h2 className="mt-2 text-xl font-semibold leading-snug text-ink sm:text-2xl">{title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{item.details}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                      <span className="font-display text-3xl text-ink sm:text-4xl">
                        <span className="text-gradient-dark">{item.amount.replace(/ research grant$/, "")}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        <Clock3 className="h-3.5 w-3.5" />
                        {item.duration}
                      </span>
                    </div>
                  </Spotlight>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>
    </>
  );
}
