"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Drop = {
  r: number;
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  px: number;
  py: number;
  warm?: boolean;
};

// Lissajous-orbiting droplets around a shared centre: they fuse and divide
// continuously, like coacervate droplets. Relative units (0-1) of the box.
const DROPS: Drop[] = [
  { r: 0.16, ax: 0.1, ay: 0.08, fx: 0.21, fy: 0.17, px: 0, py: 1 },
  { r: 0.11, ax: 0.22, ay: 0.16, fx: 0.13, fy: 0.19, px: 2, py: 0.5 },
  { r: 0.09, ax: 0.26, ay: 0.2, fx: 0.17, fy: 0.11, px: 4, py: 2.4, warm: true },
  { r: 0.07, ax: 0.3, ay: 0.26, fx: 0.23, fy: 0.15, px: 1, py: 3.3 },
  { r: 0.12, ax: 0.18, ay: 0.24, fx: 0.11, fy: 0.23, px: 3.1, py: 1.2 },
  { r: 0.05, ax: 0.34, ay: 0.3, fx: 0.27, fy: 0.21, px: 5.2, py: 0.2, warm: true },
  { r: 0.08, ax: 0.2, ay: 0.3, fx: 0.19, fy: 0.26, px: 0.6, py: 4.1 },
  { r: 0.045, ax: 0.36, ay: 0.12, fx: 0.31, fy: 0.29, px: 2.2, py: 5.5 },
];

/** Gooey, fusing droplets that also reach toward the cursor. */
export function GooDroplets({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const cursorRef = useRef<SVGCircleElement | null>(null);
  const cargoRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, active: false };
    const follower = { x: 0.5, y: 0.5, r: 0 };
    let frame = 0;
    let running = true;
    const start = performance.now();

    const onMove = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      pointer.x = x;
      pointer.y = y;
      pointer.active = x > -0.3 && x < 1.3 && y > -0.3 && y < 1.3;
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - start) / 1000;
      DROPS.forEach((d, i) => {
        const el = circleRefs.current[i];
        if (!el) return;
        const x = 0.5 + Math.sin(t * d.fx + d.px) * d.ax;
        const y = 0.5 + Math.cos(t * d.fy + d.py) * d.ay;
        const pulse = 1 + Math.sin(t * 1.3 + i) * 0.06;
        el.setAttribute("cx", String(x * 1000));
        el.setAttribute("cy", String(y * 1000));
        el.setAttribute("r", String(d.r * 1000 * pulse));
        const cargo = cargoRefs.current[i];
        if (cargo) {
          cargo.setAttribute("cx", String(x * 1000 + Math.cos(t * 0.9 + i) * d.r * 300));
          cargo.setAttribute("cy", String(y * 1000 + Math.sin(t * 1.1 + i) * d.r * 300));
        }
      });
      follower.x += (pointer.x - follower.x) * 0.08;
      follower.y += (pointer.y - follower.y) * 0.08;
      follower.r += ((pointer.active ? 0.075 : 0) - follower.r) * 0.08;
      if (cursorRef.current) {
        cursorRef.current.setAttribute("cx", String(follower.x * 1000));
        cursorRef.current.setAttribute("cy", String(follower.y * 1000));
        cursorRef.current.setAttribute("r", String(Math.max(0, follower.r * 1000)));
      }
      if (running && !reduce) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting);
      if (visible && !running) {
        running = true;
        frame = requestAnimationFrame(draw);
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    io.observe(svg);
    window.addEventListener("pointermove", onMove);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 1000 1000" aria-hidden="true" className={cn("overflow-visible", className)}>
      <defs>
        <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
        <linearGradient id="goo-fill" x1="0" y1="0" x2="1000" y2="1000" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="55%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <g filter="url(#goo)">
        {DROPS.map((d, i) => (
          <circle
            key={i}
            ref={(el) => {
              circleRefs.current[i] = el;
            }}
            cx={500}
            cy={500}
            r={d.r * 1000}
            fill={d.warm ? "#fb923c" : "url(#goo-fill)"}
          />
        ))}
        <circle ref={cursorRef} cx={500} cy={500} r={0} fill="url(#goo-fill)" />
      </g>
      <g style={{ mixBlendMode: "screen" }}>
        {DROPS.map((d, i) => (
          <circle
            key={`c-${i}`}
            ref={(el) => {
              cargoRefs.current[i] = el;
            }}
            cx={500}
            cy={500}
            r={Math.max(6, d.r * 70)}
            fill={d.warm ? "#ffedd5" : "#ecfeff"}
            opacity={0.8}
          />
        ))}
      </g>
    </svg>
  );
}
