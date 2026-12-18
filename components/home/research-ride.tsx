"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ThemeArt } from "@/components/research/theme-art";
import type { ResearchScheme } from "@/lib/site-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Desktop: a pinned, horizontal ride through the four research themes. Mobile: stacked cards. */
export function ResearchRide({ schemes }: { schemes: ResearchScheme[] }) {
  const root = useRef<HTMLElement | null>(null);
  const track = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(".rr-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".rr-panel").forEach((panel) => {
          gsap.from(panel.querySelectorAll(".rr-reveal"), {
            y: 80,
            opacity: 0,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 75%",
              end: "left 30%",
              scrub: true,
            },
          });
          gsap.fromTo(
            panel.querySelector(".rr-art"),
            { rotate: -6, scale: 0.85 },
            {
              rotate: 4,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-ink text-white lg:h-[100svh]">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div
        ref={track}
        className="relative flex flex-col gap-16 px-5 py-24 sm:px-8 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:p-0"
      >
        {/* Intro panel */}
        <div className="rr-panel flex shrink-0 flex-col justify-center lg:h-full lg:w-[55vw] lg:pl-[8vw] lg:pr-[4vw]">
          <p className="rr-reveal eyebrow text-glow">Research focus</p>
          <h2 className="rr-reveal font-display mt-6 text-6xl leading-[0.95] sm:text-8xl lg:text-[7.5vw]">
            From single protocells <em className="text-gradient">to prototissues.</em>
          </h2>
          <p className="rr-reveal mt-8 max-w-md text-lg text-slate-400">
            Four questions drive the lab. Keep scrolling to travel through them.
          </p>
          <span className="rr-reveal mt-10 hidden items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/40 lg:inline-flex">
            Scroll
            <span className="h-px w-24 bg-gradient-to-r from-teal-300 to-transparent" />
          </span>
        </div>

        {schemes.map((scheme, index) => (
          <article
            key={scheme.id}
            className="rr-panel relative grid shrink-0 items-center gap-10 lg:h-full lg:w-[85vw] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[4vw] lg:pr-[6vw]"
          >
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -top-10 right-0 select-none text-[40vw] leading-none text-white/[0.03] lg:-top-[6vh] lg:right-[6vw] lg:text-[34vw]"
            >
              0{index + 1}
            </span>
            <div className="rr-art overflow-hidden rounded-[2.5rem] shadow-[0_60px_120px_-40px_rgba(20,184,166,0.45)] ring-1 ring-white/10">
              <ThemeArt schemeId={scheme.id} className="block aspect-[400/260] w-full" />
            </div>
            <div className="relative">
              <p className="rr-reveal font-display text-2xl text-glow">0{index + 1} / 0{schemes.length}</p>
              <h3 className="rr-reveal font-display mt-4 text-5xl font-normal leading-[1] sm:text-6xl lg:text-[4.2vw]">
                {scheme.title}
              </h3>
              <p className="rr-reveal mt-6 max-w-md text-base leading-relaxed text-slate-300 lg:text-lg">{scheme.summary}</p>
              <Link
                href={`/research#${scheme.id}`}
                data-cursor="Explore"
                className="rr-reveal group mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-teal-300 hover:bg-teal-300 hover:text-ink"
              >
                Dive deeper
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        ))}
        <div aria-hidden="true" className="hidden shrink-0 lg:block lg:w-[6vw]" />
      </div>

      <div className="absolute inset-x-[8vw] bottom-10 hidden h-px bg-white/10 lg:block">
        <div className="rr-progress h-full origin-left scale-x-0 bg-gradient-to-r from-teal-300 via-cyan-300 to-orange-300" />
      </div>
    </section>
  );
}
