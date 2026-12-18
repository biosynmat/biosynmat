"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export const INTRO_SEEN_KEY = "biosynmat-intro-seen";

/**
 * Intro curtain: "Nature as the blueprint, / Science as the tool."
 * Plays once per browser session; an inline script in the root layout hides it
 * before first paint on later page loads.
 */
export function SitePreloader() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useGSAP(
    () => {
      if (animatedRef.current) return;
      animatedRef.current = true;

      let seen = false;
      try {
        seen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
        window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // storage unavailable: just play the intro
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seen || reduce) {
        setLoading(false);
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.inOut" } });

      timeline
        .from(".intro-ring", { scale: 0, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" })
        .from(".intro-line-1 > span", { yPercent: 110, duration: 0.8, stagger: 0.05, ease: "expo.out" }, "<0.1")
        .to(".panel-one", { clipPath: "circle(0% at 50% 50%)", duration: 1.1 }, "+=0.35")
        .from(".intro-line-2 > span", { yPercent: 110, duration: 0.8, stagger: 0.05, ease: "expo.out" }, "<0.35")
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          delay: 0.35,
          onComplete: () => setLoading(false),
        });

      return () => {
        timeline.kill();
      };
    },
    { scope: containerRef, dependencies: [] },
  );

  if (!loading) return null;

  const words = (text: string) =>
    text.split(" ").map((word, index) => (
      <span key={`${word}-${index}`} className="inline-block">
        {word}&nbsp;
      </span>
    ));

  return (
    <div
      ref={containerRef}
      className="site-preloader fixed inset-0 z-[100] h-screen w-screen overflow-hidden"
      aria-hidden="true"
    >
      {/* Bottom layer */}
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-paper text-ink">
        <h1 className="intro-line-2 font-display overflow-hidden px-6 text-center text-5xl leading-tight sm:text-7xl lg:text-8xl">
          {words("Science as the")}
          <span className="inline-block italic text-teal-700">tool.</span>
        </h1>
      </div>

      {/* Top layer, irises out */}
      <div
        className="panel-one absolute inset-0 z-20 flex items-center justify-center bg-ink text-white"
        style={{ clipPath: "circle(150% at 50% 50%)" }}
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[280, 420, 560].map((size) => (
            <span
              key={size}
              className="intro-ring absolute rounded-full border border-dashed border-teal-300/30"
              style={{ width: size, height: size }}
            />
          ))}
        </div>
        <h1 className="intro-line-1 font-display relative overflow-hidden px-6 text-center text-5xl leading-tight sm:text-7xl lg:text-8xl">
          {words("Nature as the")}
          <span className="text-gradient inline-block italic">blueprint,</span>
        </h1>
      </div>
    </div>
  );
}
