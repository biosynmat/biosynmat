"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Step = { place: string; role: string; text: string };

function Milestone({ step, index, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const at = (index + 0.5) / total;
  const glow = useTransform(progress, [at - 0.12, at - 0.02], [0, 1]);
  const scale = useTransform(progress, [at - 0.12, at - 0.02], [0.4, 1]);
  const x = useTransform(progress, [at - 0.2, at - 0.02], [index % 2 === 0 ? -60 : 60, 0]);
  const left = index % 2 === 0;

  return (
    <div className="relative grid min-h-[38vh] items-center md:grid-cols-2">
      <motion.span
        aria-hidden="true"
        style={{ scale, opacity: glow }}
        className="absolute left-[18px] top-1/2 z-10 -ml-3 -mt-3 h-6 w-6 rounded-full bg-teal-300 shadow-[0_0_30px_rgba(94,234,212,0.9)] md:left-1/2"
      />
      <motion.div
        style={{ opacity: glow, x }}
        className={`pl-14 md:pl-0 ${left ? "md:pr-20 md:text-right" : "md:col-start-2 md:pl-20"}`}
      >
        <p className="font-display text-7xl leading-none text-white/10 sm:text-8xl">0{index + 1}</p>
        <p className="-mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-glow">{step.role}</p>
        <h3 className="font-display mt-3 text-4xl font-normal leading-tight sm:text-5xl">{step.place}</h3>
        <p className={`mt-3 max-w-sm text-base leading-relaxed text-slate-400 ${left ? "md:ml-auto" : ""}`}>{step.text}</p>
      </motion.div>
    </div>
  );
}

/** A glowing path that draws itself down the page as you scroll, lighting each career milestone. */
export function JourneyPath({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const progress = reduce ? scrollYProgress : smooth;
  const always = useTransform(scrollYProgress, () => 1);

  // gentle S-curve down the centre
  const n = steps.length;
  const d = Array.from({ length: n }, (_, i) => {
    const y0 = (i / n) * 1000;
    const y1 = ((i + 1) / n) * 1000;
    const dir = i % 2 === 0 ? 1 : -1;
    return `C ${50 + dir * 18} ${y0 + (y1 - y0) * 0.33}, ${50 - dir * 18} ${y0 + (y1 - y0) * 0.66}, 50 ${y1}`;
  }).join(" ");

  return (
    <div ref={ref} className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 hidden h-full w-full md:block"
      >
        <path d={`M 50 0 ${d}`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={`M 50 0 ${d}`}
          fill="none"
          stroke="url(#journey-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? always : progress }}
        />
        <defs>
          <linearGradient id="journey-grad" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="60%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#fdba74" />
          </linearGradient>
        </defs>
      </svg>
      {/* mobile rail */}
      <div className="absolute bottom-0 left-[18px] top-0 w-px bg-white/10 md:hidden">
        <motion.div className="h-full w-full origin-top bg-gradient-to-b from-teal-300 to-orange-300" style={{ scaleY: progress }} />
      </div>
      {steps.map((step, index) => (
        <Milestone key={step.place} step={step} index={index} total={n} progress={reduce ? always : progress} />
      ))}
    </div>
  );
}
