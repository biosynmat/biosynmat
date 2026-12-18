"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Segment = { text: string; className?: string };

type ScrollFillProps = {
  /** Each segment renders as its own block (a line or an indented column). */
  segments: Segment[];
  className?: string;
  /** Colour the words start from and end at. */
  from?: string;
  to?: string;
  as?: "h2" | "p" | "div";
  children?: ReactNode;
  offset?: [string, string];
};

function Word({ word, range, progress, from, to }: { word: string; range: [number, number]; progress: MotionValue<number>; from: string; to: string }) {
  const color = useTransform(progress, range, [from, to]);
  return (
    <motion.span style={{ color }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/** Text that fills word by word from a pale tone to full ink as it scrolls through the viewport. */
export function ScrollFill({
  segments,
  className,
  from = "#d6d6d3",
  to = "#0a0a0a",
  as = "div",
  children,
  offset = ["start 85%", "end 45%"],
}: ScrollFillProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as never });
  const total = segments.reduce((sum, segment) => sum + segment.text.split(" ").length, 0);
  const Tag = as;
  let index = 0;

  return (
    <div ref={ref} className="relative">
      <Tag className={className} aria-label={segments.map((segment) => segment.text).join(" ")}>
        {segments.map((segment, s) => (
          <span key={s} aria-hidden="true" className={cn("block", segment.className)}>
            {segment.text.split(" ").map((word, w) => {
              const i = index++;
              if (reduce) return <span key={w} style={{ color: to }}>{word} </span>;
              const start = i / total;
              const end = Math.min(1, start + 1.6 / total);
              return <Word key={w} word={word} range={[start, end]} progress={scrollYProgress} from={from} to={to} />;
            })}
          </span>
        ))}
      </Tag>
      {children}
    </div>
  );
}
