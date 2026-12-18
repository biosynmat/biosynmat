"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ children, progress, range, className }: { children: string; progress: MotionValue<number>; range: [number, number]; className?: string }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);
  return (
    <motion.span style={{ opacity, filter: blur }} className="inline-block">
      <span className={className}>{children}</span>&nbsp;
    </motion.span>
  );
}

/** A paragraph that lights up word by word as you scroll through it. */
export function Manifesto({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className="font-display text-4xl leading-[1.15] text-ink sm:text-6xl lg:text-7xl">
      {words.map((word, i) => {
        const clean = word.replace(/[^A-Za-z]/g, "").toLowerCase();
        const isHot = highlight.includes(clean);
        const content = word;
        if (reduce) {
          return (
            <span key={i} className={isHot ? "text-gradient-dark italic" : undefined}>
              {content}{" "}
            </span>
          );
        }
        const start = i / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, start + 1 / words.length]}
            className={isHot ? "text-gradient-dark italic pr-[0.08em]" : undefined}
          >
            {content}
          </Word>
        );
      })}
    </p>
  );
}
