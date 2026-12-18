"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const words = [
  {
    head: "BIO",
    tail: "inspired",
    text: "We take our cues from living systems, emulating the structure, dynamics and functionality of natural cells.",
  },
  {
    head: "SYN",
    tail: "thetic",
    text: "We build minimal, programmable protocells and prototissues from the bottom up as models of life.",
  },
  {
    head: "MAT",
    tail: "erials",
    text: "Our work bridges chemistry, materials science and biology to engineer matter that behaves.",
  },
];

/** Pinned scene: scroll dives through a protocell membrane into the lab's name. */
export function ZoomIntoCell() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=220%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });
        tl.to(".zic-membrane", { scale: 9, rotate: 90, ease: "power2.in", duration: 1 }, 0)
          .to(".zic-outside", { scale: 1.6, opacity: 0, ease: "power2.in", duration: 0.6 }, 0)
          .fromTo(
            ".zic-inside",
            { clipPath: "circle(9vmin at 50% 64%)" },
            { clipPath: "circle(150vmax at 50% 64%)", ease: "power2.in", duration: 1 },
            0.05,
          )
          .from(".zic-row", { yPercent: 60, opacity: 0, stagger: 0.18, duration: 0.6, ease: "power3.out" }, 0.75)
          .from(".zic-cargo", { scale: 0, opacity: 0, stagger: 0.02, duration: 0.4 }, 0.7)
          .to({}, { duration: 0.5 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".zic-inside", { clipPath: "none" });
        gsap.set(".zic-outside, .zic-membrane", { display: "none" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative h-[100svh] overflow-hidden bg-paper">
      {/* Outside the cell */}
      <div className="zic-outside absolute inset-x-0 top-[16vh] flex flex-col items-center px-6 text-center">
        <p className="eyebrow text-teal-700">What&apos;s in a name</p>
        <p className="font-display mt-5 max-w-3xl text-5xl leading-[1.02] text-ink sm:text-7xl">
          Scroll to dive <em className="text-gradient-dark">inside a protocell.</em>
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-500">↓ keep scrolling</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[64%] flex -translate-y-1/2 items-center justify-center">
        <div className="zic-membrane relative h-[18vmin] w-[18vmin] rounded-full border-[3px] border-dashed border-teal-600/70 shadow-[0_0_80px_rgba(20,184,166,0.45)]">
          <div className="absolute inset-[12%] rounded-full border border-teal-600/40" />
        </div>
      </div>

      {/* Inside the cell */}
      <div
        className="zic-inside grain absolute inset-0 bg-ink text-white"
        style={{ clipPath: "circle(9vmin at 50% 64%)" }}
      >
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/20 blur-[120px]" />
        {Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * Math.PI * 2;
          const d = 30 + ((i * 37) % 18);
          return (
            <span
              key={i}
              className="zic-cargo absolute h-2 w-2 rounded-full bg-teal-200/70 sm:h-3 sm:w-3"
              style={{
                left: `${50 + Math.cos(a) * d}%`,
                top: `${50 + Math.sin(a) * d}%`,
                backgroundColor: i % 5 === 0 ? "#fdba74" : undefined,
              }}
            />
          );
        })}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center gap-6 px-5 sm:gap-8 sm:px-8">
          {words.map((word, index) => (
            <div
              key={word.head}
              className={`zic-row flex flex-col gap-2 md:flex-row md:items-end md:gap-10 ${index === 1 ? "md:pl-[12%]" : index === 2 ? "md:pl-[24%]" : ""}`}
            >
              <p className="font-display text-[22vw] leading-[0.8] md:text-[11vw]">
                <span className="text-gradient">{word.head}</span>
                <span className="text-[0.4em] italic text-white/50">{word.tail}</span>
              </p>
              <p className="max-w-xs pb-2 text-sm leading-relaxed text-slate-300 sm:text-base">{word.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
