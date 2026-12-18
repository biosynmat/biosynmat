"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import type React from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

/** Content that racks into focus as it enters the field of view. */
export function Focus({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "section" | "p" | "figure";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, filter: "blur(14px)", scale: 1.03 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

function FocusLine({ progress, index, total, children, className }: { progress: MotionValue<number>; index: number; total: number; children: ReactNode; className?: string }) {
  const start = index / (total + 1);
  const end = (index + 1.4) / (total + 1);
  const blur = useTransform(progress, [start, end], ["blur(16px)", "blur(0px)"]);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const x = useTransform(progress, [start, end], [index % 2 ? 40 : -40, 0]);
  return (
    <motion.span style={{ filter: blur, opacity, x }} className={cn("block", className)}>
      {children}
    </motion.span>
  );
}

/** Lines that come into focus one after another as you scroll, like turning the fine-focus knob. */
export function FocusLines({ lines, className }: { lines: { content: ReactNode; className?: string }[]; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  return (
    <div ref={ref} className={className}>
      {lines.map((line, index) =>
        reduce ? (
          <span key={index} className={cn("block", line.className)}>
            {line.content}
          </span>
        ) : (
          <FocusLine key={index} index={index} total={lines.length} progress={scrollYProgress} className={line.className}>
            {line.content}
          </FocusLine>
        ),
      )}
    </div>
  );
}

/** Circular field of view with an eyepiece reticle drawn over its contents. */
export function Eyepiece({
  children,
  className,
  label,
  scale,
  tone = "light",
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  scale?: string;
  tone?: "light" | "dark";
}) {
  const stroke = tone === "light" ? "rgba(236,235,230,0.55)" : "rgba(5,6,7,0.55)";
  return (
    <div className={cn("relative aspect-square", className)}>
      <div className="absolute inset-0 overflow-hidden rounded-full bg-void">{children}</div>
      <svg viewBox="0 0 200 200" aria-hidden="true" className="pointer-events-none absolute -inset-[4%] h-[108%] w-[108%]">
        <circle cx="100" cy="100" r="96.5" fill="none" stroke={stroke} strokeWidth="0.35" />
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          const long = i % 6 === 0;
          const r1 = 96.5;
          const r2 = long ? 100 : 98.3;
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * r1}
              y1={100 + Math.sin(a) * r1}
              x2={100 + Math.cos(a) * r2}
              y2={100 + Math.sin(a) * r2}
              stroke={stroke}
              strokeWidth="0.35"
            />
          );
        })}
      </svg>
      <svg viewBox="0 0 200 200" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full mix-blend-difference">
        <line x1="100" y1="88" x2="100" y2="112" stroke="white" strokeOpacity="0.5" strokeWidth="0.4" />
        <line x1="88" y1="100" x2="112" y2="100" stroke="white" strokeOpacity="0.5" strokeWidth="0.4" />
      </svg>
      {label || scale ? (
        <div className={cn("hud absolute -bottom-9 left-0 right-0 flex justify-between", tone === "light" ? "text-white/60" : "text-void/60")}>
          <span>{label}</span>
          {scale ? (
            <span className="flex items-center gap-2">
              <span className={cn("block h-px w-10", tone === "light" ? "bg-white/60" : "bg-void/60")} />
              {scale}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** Small mono label with a stain-coloured dot. */
export function Tag({ children, className, color = "#7cffb2" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <p className={cn("hud inline-flex items-center gap-2", className)}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
      {children}
    </p>
  );
}

/** A bar that grows from its left edge when it scrolls into view. */
export function Grow({ className, style, delay = 0 }: { className?: string; style?: React.CSSProperties; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={cn("block origin-left", className)}
      style={style}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
