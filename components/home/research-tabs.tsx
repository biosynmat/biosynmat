"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ThemeArt } from "@/components/research/theme-art";
import { cn } from "@/lib/utils";

type Scheme = { id: string; title: string; summary: string };

const shortLabels: Record<string, string> = {
  "scheme-0": "Architectures",
  "scheme-1": "Communication",
  "scheme-2": "Prototissues",
  "scheme-3": "Biohybrids",
};

const leads: Record<string, string> = {
  "scheme-0": "We program the compartment. You see life emerge.",
  "scheme-1": "Cells that talk. Signals we can tune.",
  "scheme-2": "From single protocells to living tissue.",
  "scheme-3": "Where synthetic meets living.",
};

/** A tabbed media card: animated theme art on the left, the idea in plain words on a soft wash on the right. */
export function ResearchTabs({ schemes }: { schemes: Scheme[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const reduce = useReducedMotion();
  const scheme = schemes[active];

  useEffect(() => {
    if (paused || !inView || reduce) return;
    const id = window.setTimeout(() => setActive((value) => (value + 1) % schemes.length), 6000);
    return () => window.clearTimeout(id);
  }, [active, paused, inView, reduce, schemes.length]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid overflow-hidden rounded-md bg-haze lg:grid-cols-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-auto lg:min-h-[34rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={scheme.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <ThemeArt schemeId={scheme.id} />
          </motion.div>
        </AnimatePresence>
        <div role="tablist" aria-label="Research themes" className="absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-4 sm:top-4">
          {schemes.map((item, index) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={index === active}
              onClick={() => setActive(index)}
              className={cn(
                "font-mono-ui relative overflow-hidden rounded-[3px] px-2.5 py-1.5 text-[0.62rem] uppercase tracking-[0.08em] transition-colors",
                index === active ? "bg-white text-ink" : "bg-white/15 text-white/70 backdrop-blur hover:bg-white/25 hover:text-white",
              )}
            >
              {shortLabels[item.id] ?? item.title}
              {index === active && !paused && !reduce ? (
                <motion.span
                  key={`bar-${active}`}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-teal-400"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6, ease: "linear" }}
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="accent-wash relative flex flex-col justify-between gap-10 p-6 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scheme.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
          >
            <p className="font-mono-ui text-[0.68rem] uppercase tracking-[0.08em] text-ink/50">
              0{active + 1} / 0{schemes.length} · {scheme.title}
            </p>
            <h3 className="font-head mt-5 max-w-md text-3xl text-ink sm:text-[2.6rem]">{leads[scheme.id] ?? scheme.title}</h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">{scheme.summary}</p>
          </motion.div>
        </AnimatePresence>
        <Link
          href="/research"
          className="font-mono-ui group inline-flex w-fit items-center gap-2 rounded-[4px] bg-ink px-4 py-3 text-[0.7rem] uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-ink"
        >
          Explore the research
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
