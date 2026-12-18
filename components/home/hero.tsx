"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, MousePointerClick } from "lucide-react";
import { ProtocellField } from "@/components/fx/protocell-field";
import { Magnetic } from "@/components/fx/magnetic";
import { HomeVisitorCount } from "@/components/public/home-visitor-count";
import { GooDroplets } from "@/components/home/goo-droplets";

function Letters({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span aria-label={text}>
      {Array.from(text).map((char, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className={`hero-letter inline-block ${className ?? ""}`}
            initial={reduce ? false : { y: "115%", rotate: 8 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.1, delay: delay + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function HomeHero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const gooScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const gooY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
      <ProtocellField density={0.55} className="-z-10 opacity-70" />

      <motion.div
        className="absolute -right-[22vw] top-[9vh] -z-10 h-[72vw] w-[72vw] opacity-90 sm:h-[90vmin] sm:w-[90vmin] sm:top-[6vh] sm:-right-[14vw] lg:-right-[6vw] lg:top-[2vh] lg:h-[82vmin] lg:w-[82vmin]"
        style={reduce ? undefined : { scale: gooScale, y: gooY }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <GooDroplets className="h-full w-full" />
      </motion.div>

      <motion.div
        className="mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:px-12"
        style={reduce ? undefined : { y: titleY, opacity: titleOpacity }}
      >
        <motion.p
          className="eyebrow text-glow"
          initial={reduce ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Dr. Ananya Mishra&apos;s BioSynMat Lab · SRMIST
        </motion.p>
        <h1 className="font-display mt-6 text-[15.5vw] leading-[0.86] tracking-[-0.03em] lg:text-[11.5vw]">
          <Letters text="Matter that" />
          <br />
          <Letters text="behaves like " delay={0.35} />
          <Letters text="life." className="text-gradient italic" delay={0.8} />
        </h1>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
          >
            We create <strong className="font-semibold text-white">BIO</strong>inspired{" "}
            <strong className="font-semibold text-white">SYN</strong>thetic{" "}
            <strong className="font-semibold text-white">MAT</strong>erials that emulate the structure, dynamics and
            functionality of living systems, engineering protocells as minimal models of life.
          </motion.p>
          <motion.div
            className="flex flex-col gap-6 lg:items-end"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25 }}
          >
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  href="/research"
                  data-cursor="Dive in"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-8 py-4 text-sm font-semibold text-ink transition hover:shadow-[0_0_50px_rgba(94,234,212,0.7)]"
                >
                  Explore our research
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/meet-ananya-mishra"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-white/60 hover:bg-white/5"
                >
                  Meet the PI
                </Link>
              </Magnetic>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <HomeVisitorCount />
              <span className="hidden items-center gap-2 text-xs text-white/50 sm:inline-flex">
                <MousePointerClick className="h-4 w-4" />
                Click anywhere to make a protocell
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
