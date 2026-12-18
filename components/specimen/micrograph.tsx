"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { drawGlow } from "@/components/specimen/glow";
import { isScrolling } from "@/lib/scroll-activity";
import { isLiteDevice } from "@/lib/device";

import type { MicrographVariant } from "@/lib/specimens";
export type { MicrographVariant };

const GFP = [124, 255, 178] as const;
const RFP = [255, 79, 139] as const;
const DAPI = [123, 140, 255] as const;
const AMBER = [255, 184, 107] as const;
type RGB = readonly [number, number, number];

const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

/** Deterministic pseudo-random, so every visit grows the same specimen. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: RGB, a: number) {
  drawGlow(ctx, x, y, r, c, a);
}

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: RGB, a: number, w: number) {
  if (r <= 0 || a <= 0.003) return;
  ctx.strokeStyle = rgba(c, a);
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: RGB, a: number) {
  if (r <= 0 || a <= 0.003) return;
  ctx.fillStyle = rgba(c, a);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

type Pointer = { x: number; y: number; active: boolean };

type Scene = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: Pointer) => void;

/** A sheet of protocells packed into a prototissue; calcium-like waves roll across it. */
const tissue: Scene = (ctx, w, h, t, p) => {
  const S = Math.min(w, h);
  const r = Math.max(14, S * 0.07);
  const dx = r * 2.05;
  const dy = dx * 0.866;
  const srcX = p.active ? p.x : w * (0.5 + 0.35 * Math.cos(t * 0.15));
  const srcY = p.active ? p.y : h * (0.5 + 0.3 * Math.sin(t * 0.21));
  let row = 0;
  for (let y = -r; y < h + r; y += dy, row++) {
    const off = row % 2 ? dx / 2 : 0;
    let col = 0;
    for (let x = -r + off; x < w + r; x += dx, col++) {
      const id = row * 131 + col;
      const jx = x + Math.sin(t * 0.6 + id) * r * 0.05;
      const jy = y + Math.cos(t * 0.5 + id * 1.3) * r * 0.05;
      const d = Math.hypot(jx - srcX, jy - srcY);
      const wave = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 - d / (r * 1.6)), 10);
      const near = p.active ? Math.max(0, 1 - d / (r * 3.5)) : 0;
      const b = 0.25 + wave * 0.6 + near * 0.6;
      glow(ctx, jx, jy, r * 1.05, GFP, 0.05 + b * 0.12);
      ring(ctx, jx, jy, r * 0.92, GFP, 0.25 + b * 0.6, 1.4);
      const n = 2 + Math.floor(rand(id) * 3);
      for (let k = 0; k < n; k++) {
        const a = rand(id + k * 7) * Math.PI * 2 + t * 0.3 * (rand(id + k) - 0.5);
        const rr = r * 0.45 * rand(id + k * 3);
        dot(ctx, jx + Math.cos(a) * rr, jy + Math.sin(a) * rr, r * (0.08 + rand(id + k * 5) * 0.08), RFP, 0.45 + b * 0.5);
      }
      if (wave > 0.6) dot(ctx, jx, jy, r * 0.1, AMBER, wave * 0.8);
    }
  }
};

/** One colloidosome: particles find their place on a membrane around fusing coacervate droplets. */
const architecture: Scene = (ctx, w, h, t, p) => {
  const S = Math.min(w, h);
  const cx = w / 2;
  const cy = h / 2;
  const R = S * 0.3;
  const N = 72;
  const cycle = (t % 14) / 14;
  const assemble = cycle < 0.45 ? 1 - Math.pow(1 - cycle / 0.45, 3) : cycle < 0.85 ? 1 : 1 - (cycle - 0.85) / 0.15 * 0.35;
  glow(ctx, cx, cy, R * 1.6, DAPI, 0.08 * assemble);
  // coacervate droplets inside
  for (let i = 0; i < 6; i++) {
    const a = t * (0.2 + i * 0.05) + i * 1.7;
    const rr = R * 0.35 * (0.4 + 0.6 * Math.sin(t * 0.3 + i));
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a * 1.3) * rr;
    glow(ctx, x, y, R * (0.28 + rand(i) * 0.12), GFP, 0.35);
    dot(ctx, x, y, R * (0.08 + rand(i + 3) * 0.06), GFP, 0.8);
  }
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + t * 0.05;
    const tx = cx + Math.cos(a) * R;
    const ty = cy + Math.sin(a) * R;
    const sx = cx + (rand(i) - 0.5) * w * 1.1;
    const sy = cy + (rand(i + 50) - 0.5) * h * 1.1;
    let x = sx + (tx - sx) * assemble + Math.sin(t + i) * 2;
    let y = sy + (ty - sy) * assemble + Math.cos(t * 1.1 + i) * 2;
    if (p.active) {
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < R * 0.6) {
        const push = (1 - d / (R * 0.6)) * R * 0.25;
        x += ((x - p.x) / (d || 1)) * push;
        y += ((y - p.y) / (d || 1)) * push;
      }
    }
    const br = R * 0.055;
    glow(ctx, x, y, br * 3, DAPI, 0.35);
    dot(ctx, x, y, br, DAPI, 0.95);
    dot(ctx, x - br * 0.3, y - br * 0.3, br * 0.35, [220, 228, 255], 0.7);
  }
  // loose particles drifting in
  for (let i = 0; i < 26; i++) {
    const x = (rand(i + 200) * w + t * (8 + rand(i) * 14)) % w;
    const y = (rand(i + 300) * h + Math.sin(t * 0.4 + i) * 20 + h) % h;
    dot(ctx, x, y, S * 0.008, DAPI, 0.5);
  }
};

/** A sender protocell pulses chemical signals; receivers light up when they arrive. */
const communication: Scene = (ctx, w, h, t, p) => {
  const S = Math.min(w, h);
  const cells = [
    { x: w * 0.27, y: h * 0.5, r: S * 0.17, c: GFP },
    { x: w * 0.74, y: h * 0.28, r: S * 0.12, c: DAPI },
    { x: w * 0.72, y: h * 0.74, r: S * 0.13, c: DAPI },
  ];
  if (p.active) {
    cells[0].x += (p.x - cells[0].x) * 0.15;
    cells[0].y += (p.y - cells[0].y) * 0.15;
  }
  const period = 0.35;
  const flash = [0, 0, 0];
  for (let k = 0; k < 24; k++) {
    const born = Math.floor(t / period) * period - k * period;
    const age = t - born;
    const life = 2.6;
    if (age < 0 || age > life) continue;
    const target = 1 + (Math.floor(born / period) % 2);
    const s = cells[0];
    const e = cells[target];
    const u = age / life;
    const mx = (s.x + e.x) / 2 + Math.sin(born * 3.1) * S * 0.12;
    const my = (s.y + e.y) / 2 + Math.cos(born * 2.3) * S * 0.12;
    const x = (1 - u) * (1 - u) * s.x + 2 * (1 - u) * u * mx + u * u * e.x;
    const y = (1 - u) * (1 - u) * s.y + 2 * (1 - u) * u * my + u * u * e.y;
    glow(ctx, x, y, S * 0.03, RFP, 0.5);
    dot(ctx, x, y, S * 0.007, RFP, 1);
    if (u > 0.85) flash[target] = Math.max(flash[target], (u - 0.85) / 0.15);
  }
  cells.forEach((c, i) => {
    const b = i === 0 ? 0.6 + 0.4 * Math.sin(t * 6) ** 2 : 0.35 + flash[i] * 0.65;
    glow(ctx, c.x, c.y, c.r * 1.7, c.c, 0.12 + b * 0.2);
    ring(ctx, c.x, c.y, c.r, c.c, 0.5 + b * 0.5, 2);
    ring(ctx, c.x, c.y, c.r * 0.86, c.c, 0.15 + b * 0.2, 1);
    for (let k = 0; k < 7; k++) {
      const a = rand(i * 10 + k) * Math.PI * 2 + t * 0.4;
      const rr = c.r * 0.55 * rand(i * 20 + k);
      dot(ctx, c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr, c.r * 0.07, i === 0 ? RFP : c.c, 0.6 + b * 0.4);
    }
  });
};

/** A protocell docked against a living cell, trading molecules across the gap. */
const biohybrid: Scene = (ctx, w, h, t, p) => {
  const S = Math.min(w, h);
  const nx = w * 0.62;
  const ny = h * 0.52;
  const NR = S * 0.3;
  // natural cell: wobbly membrane
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const rr = NR * (1 + 0.06 * Math.sin(a * 3 + t * 0.8) + 0.04 * Math.sin(a * 7 - t * 1.1));
    const x = nx + Math.cos(a) * rr;
    const y = ny + Math.sin(a) * rr * 0.9;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.fillStyle = rgba(RFP, 0.06);
  ctx.fill();
  ctx.strokeStyle = rgba(RFP, 0.75);
  ctx.lineWidth = 2;
  ctx.stroke();
  glow(ctx, nx + NR * 0.15, ny - NR * 0.1, NR * 0.55, DAPI, 0.45);
  dot(ctx, nx + NR * 0.15, ny - NR * 0.1, NR * 0.22, DAPI, 0.75);
  for (let i = 0; i < 18; i++) {
    const a = rand(i) * Math.PI * 2 + t * 0.15;
    const rr = NR * (0.35 + rand(i + 9) * 0.5);
    dot(ctx, nx + Math.cos(a) * rr, ny + Math.sin(a) * rr * 0.85, S * (0.006 + rand(i + 4) * 0.01), AMBER, 0.7);
  }
  // protocell
  let px = nx - NR - S * 0.13;
  let py = ny + Math.sin(t * 0.7) * S * 0.03;
  if (p.active) {
    px += (p.x - px) * 0.2;
    py += (p.y - py) * 0.2;
  }
  const PR = S * 0.12;
  glow(ctx, px, py, PR * 1.8, GFP, 0.25);
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2 - t * 0.2;
    dot(ctx, px + Math.cos(a) * PR, py + Math.sin(a) * PR, PR * 0.07, GFP, 0.9);
  }
  dot(ctx, px, py, PR * 0.35, GFP, 0.35);
  // exchange across the gap
  for (let k = 0; k < 14; k++) {
    const u = ((t * 0.35 + k / 14) % 1);
    const forward = k % 2 === 0;
    const sx = forward ? px + PR : nx - NR;
    const ex = forward ? nx - NR * 0.6 : px;
    const x = sx + (ex - sx) * u;
    const y = py + (ny - py) * (forward ? u : 1 - u) + Math.sin(u * Math.PI * 2 + k) * S * 0.04;
    const c = forward ? GFP : RFP;
    glow(ctx, x, y, S * 0.025, c, 0.45 * Math.sin(u * Math.PI));
    dot(ctx, x, y, S * 0.006, c, Math.sin(u * Math.PI));
  }
};

/** Drifting protocells, for backgrounds. */
const field: Scene = (ctx, w, h, t, p) => {
  const S = Math.min(w, h);
  const n = Math.round(Math.min(46, (w * h) / 26000));
  for (let i = 0; i < n; i++) {
    const r = S * (0.02 + rand(i) * 0.05) + 6;
    const sp = 6 + rand(i + 1) * 12;
    let x = ((rand(i + 2) * (w + 2 * r) + t * sp * (rand(i + 3) - 0.3)) % (w + 2 * r) + (w + 2 * r)) % (w + 2 * r) - r;
    let y = ((rand(i + 4) * (h + 2 * r) + Math.sin(t * 0.2 + i) * 30 - t * sp * 0.4) % (h + 2 * r) + (h + 2 * r)) % (h + 2 * r) - r;
    let b = 0.3 + 0.2 * Math.sin(t * 0.8 + i);
    if (p.active) {
      const d = Math.hypot(x - p.x, y - p.y);
      const k = Math.max(0, 1 - d / (S * 0.35));
      b += k * 0.7;
      x += ((p.x - x) / (d || 1)) * k * 6;
      y += ((p.y - y) / (d || 1)) * k * 6;
    }
    const c = i % 5 === 0 ? RFP : i % 3 === 0 ? DAPI : GFP;
    glow(ctx, x, y, r * 1.6, c, 0.06 + b * 0.12);
    ring(ctx, x, y, r, c, 0.25 + b * 0.5, 1.2);
    for (let k = 0; k < 3; k++) {
      const a = rand(i * 9 + k) * Math.PI * 2 + t * 0.3;
      dot(ctx, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.12, c === GFP ? RFP : GFP, 0.4 + b * 0.4);
    }
  }
};

const scenes: Record<MicrographVariant, Scene> = { tissue, architecture, communication, biohybrid, field };

export { schemeVariant } from "@/lib/specimens";

type MicrographProps = {
  variant: MicrographVariant;
  className?: string;
  /** Speed multiplier for the specimen's motion. */
  speed?: number;
  /** Paint a dark background (otherwise transparent, for layering). */
  background?: boolean;
  label?: string;
  /** Animate the specimen. Off by default: a single still frame is drawn. */
  animated?: boolean;
};

/** The moment each scene is frozen at when it is shown as a still (membranes assembled, signals mid-flight). */
const STILL_T = 8.5;

/**
 * A live fluorescence micrograph: additive glowing stains on a dark field.
 * The cursor acts as an excitation laser; specimens respond to it.
 */
export function Micrograph({ variant, className, speed = 1, background = true, label, animated = false }: MicrographProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Still images by default, which keeps scrolling smooth. Pass `animated` to bring the motion back.
    const reduce = !animated || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Soft, glowing scenes don't need full resolution: big canvases render at fewer pixels.
    let dpr = 1;
    let needsDraw = true;
    const lite = isLiteDevice();
    const pointer: Pointer = { x: 0, y: 0, active: false };
    let w = 0;
    let h = 0;
    let visible = true;
    let frame = 0;
    const start = performance.now() - rand(variant.length) * 20000;
    const scene = scenes[variant];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = lite ? 0.7 : Math.min(window.devicePixelRatio || 1, 1) * (w * h > 360_000 ? 0.75 : w * h > 160_000 ? 0.9 : 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      needsDraw = true;
      if (visible) draw(performance.now());
    };

    const draw = (now: number) => {
      const t = reduce ? STILL_T : ((now - start) / 1000) * speed;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      if (background) {
        ctx.fillStyle = "#050607";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      ctx.globalCompositeOperation = "lighter";
      scene(ctx, w, h, t, pointer);
      ctx.globalCompositeOperation = "source-over";
    };

    let lastDraw = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      // A canvas that has never been drawn (or was just resized, which clears it) is drawn at once,
      // so a specimen never shows up empty. After that: ~30 fps on desktop and ~20 fps on phones,
      // slowing to ~8 fps on desktop and holding still on phones while the page scrolls.
      if (!needsDraw) {
        const scrolling = isScrolling(now);
        if (lite && scrolling) return;
        if (now - lastDraw < (scrolling ? 125 : lite ? 50 : 32)) return;
      }
      needsDraw = false;
      lastDraw = now;
      draw(now);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.x > 0 && pointer.y > 0 && pointer.x < rect.width && pointer.y < rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // start a little before it scrolls into view, so it is already alive when it appears
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    if (reduce) draw(performance.now());
    else frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [variant, speed, background, animated]);

  return <canvas ref={ref} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("block h-full w-full", className)} />;
}
