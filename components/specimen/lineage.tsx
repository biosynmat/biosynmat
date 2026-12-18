"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Step = { place: string; role: string; text: string };

/** A career drawn as a cell lineage: each move is a division, one daughter carries the story on. */
export function Lineage({ steps }: { steps: Step[] }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const left = index % 2 === 0;
        const last = index === steps.length - 1;
        return (
          <li key={step.place} className="relative grid grid-cols-[4rem_1fr] gap-6 pb-24 md:grid-cols-[1fr_8rem_1fr] md:gap-0">
            {/* node */}
            <div className="relative row-span-2 flex justify-center md:col-start-2 md:row-span-1">
              <motion.span
                className="relative z-10 mt-2 block h-16 w-16 rounded-full border-2 border-gfp bg-void shadow-[0_0_40px_rgba(124,255,178,0.45)]"
                initial={reduce ? false : { scale: 0.2, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-20% 0px" }}
                transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <span className="absolute inset-3 rounded-full bg-rfp/70 blur-[2px]" />
                <span className="hud absolute inset-0 flex items-center justify-center text-bone">G{index + 1}</span>
              </motion.span>
              {!last ? (
                <svg className="absolute left-1/2 top-[4.5rem] h-[calc(100%+2rem)] w-40 -translate-x-1/2 overflow-visible" viewBox="0 0 160 200" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path
                    d="M80 0 C80 70, 80 130, 80 200"
                    stroke="#7cffb2"
                    strokeWidth="2"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-25% 0px" }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                  <motion.path
                    d={left ? "M80 20 C80 60, 150 60, 150 110" : "M80 20 C80 60, 10 60, 10 110"}
                    stroke="rgba(236,235,230,0.25)"
                    strokeWidth="1.5"
                    strokeDasharray="3 5"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-25% 0px" }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                  />
                  <circle cx={left ? 150 : 10} cy="114" r="5" fill="none" stroke="rgba(236,235,230,0.3)" />
                </svg>
              ) : null}
            </div>
            {/* text */}
            <motion.div
              className={cn("md:row-start-1", left ? "md:col-start-1 md:pr-12 md:text-right" : "md:col-start-3 md:pl-12")}
              initial={reduce ? false : { opacity: 0, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 1 }}
            >
              <p className="hud text-gfp">
                Generation {index + 1} · {step.role}
              </p>
              <h3 className="display mt-3 text-4xl leading-[0.95] text-bone sm:text-6xl">{step.place}</h3>
              <p className={cn("mt-4 max-w-md text-base leading-relaxed text-white/60", left ? "md:ml-auto" : "")}>{step.text}</p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
