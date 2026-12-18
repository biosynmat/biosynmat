"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Cell = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: number;
  phase: number;
  cargo: { a: number; d: number; s: number }[];
  glow: number;
};

type Signal = {
  from: number;
  to: number;
  t: number;
  speed: number;
};

type ProtocellFieldProps = {
  className?: string;
  /** Rough number of protocells per 100k px² of canvas area. */
  density?: number;
  /** Interactive cursor + click-to-spawn. */
  interactive?: boolean;
};

const HUES = [168, 174, 186, 196, 28];

/**
 * A living field of synthetic protocells. Each cell is a double-membrane
 * vesicle carrying cargo; neighbours exchange signal pulses (inter-protocellular
 * communication), the cursor gently attracts them, and clicking spawns a new one.
 */
export function ProtocellField({
  className,
  density = 1.1,
  interactive = true,
}: ProtocellFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let cells: Cell[] = [];
    let signals: Signal[] = [];
    let frame = 0;
    let running = true;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const makeCell = (x?: number, y?: number, r?: number): Cell => {
      const radius = r ?? rand(14, 46) * (width < 640 ? 0.75 : 1);
      const cargoCount = Math.round(rand(3, 8));
      return {
        x: x ?? rand(radius, width - radius),
        y: y ?? rand(radius, height - radius),
        vx: rand(-0.18, 0.18),
        vy: rand(-0.18, 0.18),
        r: radius,
        hue: HUES[Math.floor(Math.random() * HUES.length)] ?? 174,
        phase: rand(0, Math.PI * 2),
        cargo: Array.from({ length: cargoCount }, () => ({
          a: rand(0, Math.PI * 2),
          d: rand(0.1, 0.62),
          s: rand(-0.008, 0.008),
        })),
        glow: 0,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.max(8, Math.min(46, Math.round(((width * height) / 100000) * density)));
      if (cells.length === 0) {
        cells = Array.from({ length: target }, () => makeCell());
      } else {
        cells = cells.slice(0, target);
        while (cells.length < target) cells.push(makeCell());
        cells.forEach((c) => {
          c.x = Math.min(Math.max(c.r, c.x), width - c.r);
          c.y = Math.min(Math.max(c.r, c.y), height - c.r);
        });
      }
      signals = [];
    };

    const drawCell = (c: Cell, time: number) => {
      const wobble = Math.sin(time * 0.0012 + c.phase) * 0.04;
      const r = c.r * (1 + wobble);
      const isWarm = c.hue < 60;
      const sat = isWarm ? 92 : 70;

      // halo
      const halo = ctx.createRadialGradient(c.x, c.y, r * 0.2, c.x, c.y, r * (1.9 + c.glow));
      halo.addColorStop(0, `hsla(${c.hue}, ${sat}%, 60%, ${0.1 + c.glow * 0.25})`);
      halo.addColorStop(1, `hsla(${c.hue}, ${sat}%, 60%, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * (1.9 + c.glow), 0, Math.PI * 2);
      ctx.fill();

      // lumen
      const lumen = ctx.createRadialGradient(c.x - r * 0.3, c.y - r * 0.35, r * 0.1, c.x, c.y, r);
      lumen.addColorStop(0, `hsla(${c.hue}, ${sat}%, 78%, 0.22)`);
      lumen.addColorStop(1, `hsla(${c.hue}, ${sat}%, 40%, 0.06)`);
      ctx.fillStyle = lumen;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
      ctx.fill();

      // outer membrane (particle-stabilised, colloidosome-like dotted shell)
      const beads = Math.max(14, Math.round(r * 0.9));
      ctx.fillStyle = `hsla(${c.hue}, ${sat}%, 72%, ${0.55 + c.glow * 0.4})`;
      for (let i = 0; i < beads; i++) {
        const a = (i / beads) * Math.PI * 2 + time * 0.00008 * (c.phase > Math.PI ? 1 : -1);
        ctx.beginPath();
        ctx.arc(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, Math.max(0.9, r * 0.045), 0, Math.PI * 2);
        ctx.fill();
      }

      // inner membrane
      ctx.strokeStyle = `hsla(${c.hue}, ${sat}%, 75%, ${0.28 + c.glow * 0.4})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 0.8, 0, Math.PI * 2);
      ctx.stroke();

      // cargo
      for (const k of c.cargo) {
        k.a += reduceMotion ? 0 : k.s;
        const cx = c.x + Math.cos(k.a) * r * k.d;
        const cy = c.y + Math.sin(k.a) * r * k.d;
        ctx.fillStyle = `hsla(${c.hue + 20}, 90%, 82%, ${0.65 + c.glow * 0.35})`;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(1.1, r * 0.06), 0, Math.PI * 2);
        ctx.fill();
      }

      c.glow = Math.max(0, c.glow - 0.012);
    };

    const step = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      // physics
      for (let i = 0; i < cells.length; i++) {
        const a = cells[i]!;
        if (pointer.active && interactive) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 260) {
            const pull = (1 - dist / 260) * 0.012;
            a.vx += (dx / dist) * pull;
            a.vy += (dy / dist) * pull;
          }
        }
        for (let j = i + 1; j < cells.length; j++) {
          const b = cells[j]!;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const min = (a.r + b.r) * 1.08;
          if (dist < min) {
            const push = ((min - dist) / min) * 0.05;
            const nx = dx / dist;
            const ny = dy / dist;
            a.vx -= nx * push;
            a.vy -= ny * push;
            b.vx += nx * push;
            b.vy += ny * push;
          }
        }
      }

      for (const c of cells) {
        c.vx += (Math.random() - 0.5) * 0.012;
        c.vy += (Math.random() - 0.5) * 0.012;
        c.vx *= 0.985;
        c.vy *= 0.985;
        const speed = Math.hypot(c.vx, c.vy);
        if (speed > 0.9) {
          c.vx = (c.vx / speed) * 0.9;
          c.vy = (c.vy / speed) * 0.9;
        }
        c.x += c.vx;
        c.y += c.vy;
        if (c.x < c.r) {
          c.x = c.r;
          c.vx = Math.abs(c.vx);
        } else if (c.x > width - c.r) {
          c.x = width - c.r;
          c.vx = -Math.abs(c.vx);
        }
        if (c.y < c.r) {
          c.y = c.r;
          c.vy = Math.abs(c.vy);
        } else if (c.y > height - c.r) {
          c.y = height - c.r;
          c.vy = -Math.abs(c.vy);
        }
      }

      // communication links
      const linkRange = Math.min(260, Math.max(150, width * 0.16));
      for (let i = 0; i < cells.length; i++) {
        for (let j = i + 1; j < cells.length; j++) {
          const a = cells[i]!;
          const b = cells[j]!;
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist < linkRange) {
            const alpha = (1 - dist / linkRange) * 0.22;
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.setLineDash([2, 6]);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.setLineDash([]);
            if (!reduceMotion && signals.length < 14 && Math.random() < 0.0016) {
              signals.push({ from: i, to: j, t: 0, speed: rand(0.006, 0.014) });
            }
          }
        }
      }

      // signals travelling between protocells
      signals = signals.filter((s) => {
        const a = cells[s.from];
        const b = cells[s.to];
        if (!a || !b) return false;
        s.t += s.speed;
        if (s.t >= 1) {
          b.glow = 1;
          return false;
        }
        const x = a.x + (b.x - a.x) * s.t;
        const y = a.y + (b.y - a.y) * s.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
        g.addColorStop(0, "rgba(253, 186, 116, 0.95)");
        g.addColorStop(1, "rgba(251, 146, 60, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      for (const c of cells) drawCell(c, time);

      if (!reduceMotion && visible) {
        frame = requestAnimationFrame(step);
      }
    };

    const start = () => {
      cancelAnimationFrame(frame);
      running = true;
      frame = requestAnimationFrame(step);
    };

    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) start();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      const nowVisible = Boolean(entry?.isIntersecting);
      if (nowVisible && !visible && !reduceMotion) {
        visible = true;
        start();
      } else {
        visible = nowVisible;
      }
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!reduceMotion) {
        start();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const host = canvas.parentElement ?? canvas;
    const onMove = (event: PointerEvent) => {
      const p = toLocal(event);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onClick = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select")) return;
      const p = toLocal(event);
      if (p.y < 0 || p.y > height) return;
      const cell = makeCell(p.x, p.y, rand(18, 34));
      cell.glow = 1;
      cells.push(cell);
      if (cells.length > 60) cells.shift();
      // newborn protocell immediately "talks" to its closest neighbours
      const idx = cells.length - 1;
      cells
        .map((c, i) => ({ i, d: Math.hypot(c.x - p.x, c.y - p.y) }))
        .filter((n) => n.i !== idx)
        .sort((m, n) => m.d - n.d)
        .slice(0, 3)
        .forEach((n) => signals.push({ from: idx, to: n.i, t: 0, speed: 0.02 }));
      if (reduceMotion) start();
    };

    if (interactive) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onClick);
    }

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (interactive) {
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerleave", onLeave);
        host.removeEventListener("pointerdown", onClick);
      }
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
