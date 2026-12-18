"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ProtocellField } from "@/components/fx/protocell-field";
import { GooDroplets } from "@/components/home/goo-droplets";

function useChennaiTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })
        .format(new Date())
        .toUpperCase();
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Full-bleed, cinematic opening scene: a living protocell field with quiet micro-labels at the corners. */
export function CinemaHero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const time = useChennaiTime();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-40%"]);

  return (
    <section ref={ref} className="relative h-[100svh]">
      <div className="relative h-full overflow-hidden bg-[#05090c] text-white">
        <motion.div style={{ scale }} className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_55%,rgba(20,184,166,0.16),transparent_70%)]" />
          <ProtocellField density={0.9} className="opacity-90" />
          <div className="absolute left-1/2 top-[30%] h-[62vmin] w-[62vmin] -translate-x-1/2 -translate-y-1/2 sm:left-[62%] sm:top-1/2">
            <GooDroplets className="h-full w-full" />
          </div>
        </motion.div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

        {/* micro-labels */}
        <div className="font-mono-ui pointer-events-none absolute inset-x-0 top-[22vh] flex justify-between px-4 text-[0.68rem] uppercase tracking-[0.08em] text-white/75 sm:px-6 lg:px-8">
          <span>Designed by nature</span>
          <span>Built in the lab</span>
        </div>

        <motion.div style={{ y: titleY }} className="absolute inset-x-0 bottom-24 px-4 sm:bottom-28 sm:px-6 lg:px-8">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display max-w-[13ch] text-[17vw] leading-[0.86] sm:text-[11vw] lg:text-[8.6vw]"
          >
            Matter that behaves <span className="text-white/40">like life.</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
          >
            BioSynMat builds synthetic protocells, prototissues and biohybrid systems at SRM Institute of Science and
            Technology, Chennai.
          </motion.p>
        </motion.div>

        <div className="font-mono-ui absolute inset-x-0 bottom-6 flex items-end justify-between px-4 text-[0.68rem] uppercase tracking-[0.08em] text-white/80 sm:px-6 lg:px-8">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Local time <span className="tabular-nums text-white">{time ?? "--:--:-- --"}</span> · Chennai
          </span>
          <span className="hidden items-center gap-3 text-right leading-tight sm:flex">
            <span>
              Grown in
              <br />
              Kattankulathur,
              <br />
              India 2025
            </span>
            <span className="grid grid-cols-2 gap-1" aria-hidden="true">
              <span className="h-1 w-1 rounded-full bg-white" />
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="h-1 w-1 rounded-full bg-white" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
