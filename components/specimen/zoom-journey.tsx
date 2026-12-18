"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import { drawGlow } from "@/components/specimen/glow";
import { isLiteDevice } from "@/lib/device";

const RC = 40; // protocell radius, world units (µm-ish)
const BEADS = 110;
const BEAD_R = ((2 * Math.PI * RC) / BEADS) * 0.42;
const THETA0 = -0.42;
const ZMAX = 1400;

type RGB = readonly [number, number, number];
const GFP: RGB = [124, 255, 178];
const RFP: RGB = [255, 79, 139];
const DAPI: RGB = [123, 140, 255];
const AMBER: RGB = [255, 184, 107];
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Cell = { x: number; y: number; id: number };

function buildTissue(): Cell[] {
  const cells: Cell[] = [];
  const dx = RC * 2.06;
  const dy = dx * 0.866;
  let id = 0;
  for (let row = -16; row <= 16; row++) {
    for (let col = -20; col <= 20; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0);
      const y = row * dy;
      cells.push({ x: x + (rand(id) - 0.5) * 4, y: y + (rand(id + 9) - 0.5) * 4, id: id++ });
    }
  }
  // the specimen we dive into sits exactly at the origin
  const target = cells.reduce((best, c) => (Math.hypot(c.x, c.y) < Math.hypot(best.x, best.y) ? c : best));
  target.x = 0;
  target.y = 0;
  target.id = -1;
  return cells;
}

const stages = [
  { from: 0.1, to: 0.3, mag: "×40", title: "A prototissue", body: "Thousands of synthetic cells, packed together and passing signals like living tissue." },
  { from: 0.32, to: 0.52, mag: "×400", title: "One protocell", body: "A compartment we design from scratch: its size, its cargo, its chemistry." },
  { from: 0.54, to: 0.74, mag: "×4,000", title: "Its membrane", body: "A shell of colloidal particles that decides what gets in, what gets out, and when." },
  { from: 0.76, to: 0.97, mag: "×40,000", title: "Molecules", body: "Self-assembly writes the rules. Get them right and matter starts to behave like life." },
];

/*
 * The intro title and the stage captions are faded by the same rAF loop that draws the canvas,
 * from the same smoothed progress. (Scroll-linked CSS via motion values can be offloaded to
 * the browser's own scroll timeline, which iOS Safari evaluated differently and left captions
 * stacked on top of the intro.)
 */
const ramp = (a: number, b: number, x: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
function stageOpacity(stage: (typeof stages)[number], p: number) {
  return Math.min(ramp(stage.from, stage.from + 0.04, p), 1 - ramp(stage.to - 0.04, stage.to, p));
}

function Stage({ stage, index, refCb }: { stage: (typeof stages)[number]; index: number; refCb: (el: HTMLDivElement | null) => void }) {
  return (
    <div ref={refCb} style={{ opacity: 0, visibility: "hidden" }} className="absolute inset-x-0 bottom-0 will-change-[opacity,transform]">
      <p className="hud text-white/60">
        Stage 0{index + 1} / 04 · Objective {stage.mag}
      </p>
      <h2 className="display mt-3 text-6xl text-bone sm:text-8xl lg:text-[8.5rem]">
        <em>{stage.title}</em>
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">{stage.body}</p>
    </div>
  );
}

/** "Powers of ten" for synthetic life: scrolling turns the magnification from tissue down to molecules. */
export function ZoomJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const magRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cells = buildTissue();
    // Quality steps down automatically on slower machines (see the loop below).
    const lite = isLiteDevice();
    const dprSteps = (lite ? [0.75, 0.6, 0.5] : [Math.min(window.devicePixelRatio || 1, 1) * 0.9, 0.75, 0.62]).filter((v, i, a) => a.indexOf(v) === i && v <= a[0]);
    let dprIndex = 0;
    let dpr = dprSteps[0];
    // Pre-rendered sprites: one bitmap per protocell and one per cargo droplet, so the
    // tissue (hundreds of cells) costs one drawImage per item instead of gradients + paths.
    const cellSprite = document.createElement("canvas");
    const cellCtx = cellSprite.getContext("2d")!;
    let cellSpriteR = 0;
    const buildCell = (r: number) => {
      const pad = r * 1.15;
      const size = Math.ceil(pad * 2 * dpr);
      cellSprite.width = cellSprite.height = size;
      cellCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cellCtx.globalCompositeOperation = "lighter";
      drawGlow(cellCtx, pad, pad, r * 1.1, GFP, 0.15 * 1.4);
      cellCtx.strokeStyle = rgba(GFP, 1);
      cellCtx.lineWidth = Math.max(1, Math.min(3, r * 0.03));
      cellCtx.beginPath();
      cellCtx.arc(pad, pad, r * 0.95, 0, Math.PI * 2);
      cellCtx.stroke();
      cellSpriteR = r;
    };
    // At the opening magnification the tissue only drifts, so its rings are cached into one
    // layer and moved as a whole; only the brightening wave is drawn on top each frame.
    const tissueLayer = document.createElement("canvas");
    const layerCtx = tissueLayer.getContext("2d")!;
    const LM = 24;
    let layerKey = "";
    const BASE_B = 0.3;
    const buildLayer = () => {
      tissueLayer.width = Math.round((w + LM * 2) * dpr);
      tissueLayer.height = Math.round((h + LM * 2) * dpr);
      layerCtx.setTransform(1, 0, 0, 1, 0, 0);
      layerCtx.globalCompositeOperation = "lighter";
      const r = RC;
      if (Math.abs(r - cellSpriteR) > cellSpriteR * 0.015) buildCell(r);
      const pad = r * 1.15;
      layerCtx.globalAlpha = 0.25 + BASE_B * 0.55;
      for (const c of cells) {
        if (c.id === -1) continue;
        const x = w / 2 + c.x + LM;
        const y = h / 2 + c.y + LM;
        if (x < -pad || y < -pad || x > w + LM * 2 + pad || y > h + LM * 2 + pad) continue;
        layerCtx.drawImage(cellSprite, (x - pad) * dpr, (y - pad) * dpr, pad * 2 * dpr, pad * 2 * dpr);
      }
      layerCtx.globalAlpha = 1;
      layerKey = `${w}x${h}@${dpr}`;
    };
    const cargoSprite = document.createElement("canvas");
    {
      cargoSprite.width = cargoSprite.height = 104;
      const g = cargoSprite.getContext("2d")!;
      g.globalCompositeOperation = "lighter";
      drawGlow(g, 52, 52, 52, RFP, 0.45 / 0.9);
      g.fillStyle = rgba(RFP, 1);
      g.beginPath();
      g.arc(52, 52, 20, 0, Math.PI * 2);
      g.fill();
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1e4, y: -1e4 };
    let w = 0;
    let h = 0;
    let frame = 0;
    let p = scrollYProgress.get();
    const start = performance.now();

    let inView = true;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cellSpriteR = 0;
      layerKey = "";
    };

    const glow = (x: number, y: number, r: number, c: RGB, a: number) => drawGlow(ctx, x, y, r, c, a);
    const dot = (x: number, y: number, r: number, c: RGB, a: number) => {
      if (r < 0.3 || a < 0.004) return;
      ctx.fillStyle = rgba(c, a);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const visible = (x: number, y: number, r: number) => x > -r && y > -r && x < w + r && y < h + r;

    const draw = (now: number) => {
      const t = reduceMotion ? 4 : (now - start) / 1000;
      const target = scrollYProgress.get();
      p += (target - p) * (reduceMotion ? 1 : 0.12);
      const q = smooth(0.06, 0.97, p);
      const z = Math.exp(Math.log(ZMAX) * q);
      const pan = smooth(0.12, 0.62, p);
      const bx = Math.cos(THETA0) * RC;
      const by = Math.sin(THETA0) * RC;
      const camX = bx * pan + Math.sin(t * 0.1) * (1 - pan) * 6;
      const camY = by * pan + Math.cos(t * 0.13) * (1 - pan) * 4;
      // keep the membrane horizontal-ish on the way down: rotate the world slowly
      const rot = -THETA0 * pan - Math.PI / 2 * pan;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const sx = (x: number, y: number) => {
        const dx = x - camX;
        const dy = y - camY;
        return [w / 2 + (dx * cos - dy * sin) * z, h / 2 + (dx * sin + dy * cos) * z] as const;
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#050607";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const waveX = Math.cos(t * 0.2) * 300;
      const waveY = Math.sin(t * 0.17) * 200;
      const beadMix = smooth(2.2, 7, z);

      // ---- cells of the tissue
      const useLayer = z === 1 && rot === 0;
      if (useLayer) {
        if (layerKey !== `${w}x${h}@${dpr}`) buildLayer();
        ctx.drawImage(tissueLayer, -LM - camX, -LM - camY, w + LM * 2, h + LM * 2);
      }
      for (const c of cells) {
        const [x, y] = sx(c.x, c.y);
        const r = RC * z;
        if (!visible(x, y, r * 1.3)) continue;
        const isTarget = c.id === -1;
        const d = Math.hypot(c.x - waveX, c.y - waveY);
        const wave = Math.pow(0.5 + 0.5 * Math.sin(t * 1.8 - d / 70), 10);
        const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / Math.max(120, r * 2.5));
        const b = 0.3 + wave * 0.5 + near * 0.5 + (isTarget ? 0.25 : 0);
        if (!isTarget && r < 160) {
          if (Math.abs(r - cellSpriteR) > cellSpriteR * 0.015) buildCell(r);
          const pad = r * 1.15;
          const a = useLayer ? (b - BASE_B) * 0.55 : Math.min(1, 0.25 + b * 0.55);
          if (a > 0.015) {
            ctx.globalAlpha = Math.min(1, a);
            ctx.drawImage(cellSprite, x - pad, y - pad, pad * 2, pad * 2);
            ctx.globalAlpha = 1;
          }
        } else if (r < 320 || isTarget && r < 900) glow(x, y, r * 1.1, GFP, (0.05 + b * 0.1) * (isTarget ? 1 - beadMix * 0.6 : 1));
        const ringAlpha = (0.25 + b * 0.55) * (isTarget ? 1 - beadMix : 1);
        if (ringAlpha > 0.01 && r < 4000 && (isTarget || r >= 160)) {
          ctx.strokeStyle = rgba(GFP, ringAlpha);
          ctx.lineWidth = Math.max(1, Math.min(3, r * 0.03));
          ctx.beginPath();
          ctx.arc(x, y, r * 0.95, 0, Math.PI * 2);
          ctx.stroke();
        }
        // cargo: coacervate droplets
        const n = isTarget ? 9 : 3;
        for (let k = 0; k < n; k++) {
          const seed = (isTarget ? 999 : c.id) + k * 13;
          const a = rand(seed) * Math.PI * 2 + t * 0.15 * (rand(seed + 1) - 0.5);
          const rr = RC * 0.55 * Math.sqrt(rand(seed + 2));
          const [cx, cy] = sx(c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr);
          const cr = RC * (0.06 + rand(seed + 3) * 0.08) * z;
          if (cr > 420 || !visible(cx, cy, cr * 3)) continue;
          if (cr < 40) {
            const sr = cr * 2.6;
            ctx.globalAlpha = Math.min(1, 0.55 + b * 0.35);
            ctx.drawImage(cargoSprite, cx - sr, cy - sr, sr * 2, sr * 2);
            ctx.globalAlpha = 1;
          } else {
            glow(cx, cy, cr * 2.6, RFP, 0.25 + b * 0.2);
            dot(cx, cy, cr, RFP, 0.55 + b * 0.35);
          }
        }
        if (!isTarget && wave > 0.65 && r > 3) dot(x, y, r * 0.08, AMBER, wave * 0.7);
      }

      // ---- the target's membrane, resolved into particles
      if (beadMix > 0.01) {
        for (let i = 0; i < BEADS; i++) {
          const a = THETA0 + (i / BEADS) * Math.PI * 2;
          const wob = Math.sin(t * 0.8 + i) * 0.04;
          const wx = Math.cos(a) * (RC + wob);
          const wy = Math.sin(a) * (RC + wob);
          const [x, y] = sx(wx, wy);
          const r = BEAD_R * z;
          if (!visible(x, y, r * 3)) continue;
          const deep = i === 0 ? 1 - smooth(120, 400, z) * 0.85 : 1;
          // big beads: a tighter halo keeps the overdraw (and the lag) down
          if (r < 60) glow(x, y, r * 2.6, DAPI, 0.3 * beadMix * deep);
          else if (r < 700) glow(x, y, r * 1.6, DAPI, 0.42 * beadMix * deep);
          dot(x, y, r, DAPI, 0.85 * beadMix * (1 - smooth(260, 700, z) * (i === 0 ? 0.75 : 0)));
          if (r > 6) dot(x - r * 0.35, y - r * 0.35, r * 0.3, [225, 232, 255], 0.45 * beadMix * (i === 0 ? 1 - smooth(200, 500, z) : 1));
        }
      }

      // ---- signal molecules slipping through the gaps
      const sig = smooth(15, 60, z) * (1 - smooth(500, 1100, z) * 0.7);
      if (sig > 0.01) {
        for (let g = -3; g <= 3; g++) {
          const ga = THETA0 + ((g + 0.5) / BEADS) * Math.PI * 2;
          const nx = Math.cos(ga);
          const ny = Math.sin(ga);
          for (let k = 0; k < 4; k++) {
            const u = ((t * 0.12 + k / 4 + g * 0.37) % 1 + 1) % 1;
            const radial = RC + 4 - u * 8;
            const wx = nx * radial + Math.sin(u * 9 + k) * 0.15 * -ny;
            const wy = ny * radial + Math.sin(u * 9 + k) * 0.15 * nx;
            const [x, y] = sx(wx, wy);
            const r = 0.08 * z;
            if (!visible(x, y, r * 4)) continue;
            glow(x, y, r * 4, RFP, 0.55 * sig);
            dot(x, y, r, RFP, sig);
          }
        }
      }

      // ---- inside one particle: supramolecular fibres
      const fib = smooth(140, 420, z);
      if (fib > 0.01) {
        const [x0, y0] = sx(Math.cos(THETA0) * RC, Math.sin(THETA0) * RC);
        const R0 = BEAD_R * z;
        // No clipping mask: each strand is cut to its chord of the particle instead.
        glow(x0, y0, R0, DAPI, 0.12 * fib);
        // Strands are batched into one path per colour and culled to the screen, so the
        // deepest zoom costs a handful of strokes instead of dozens of long off-screen paths.
        const strands = 16;
        const margin = 40;
        const inside = (x: number, y: number) => x > -margin && y > -margin && x < w + margin && y < h + margin;
        const lw = Math.min(14, Math.max(1, R0 * 0.006));
        const dotR = R0 * 0.012;
        for (const col of [GFP, DAPI]) {
          ctx.beginPath();
          const dots: number[] = [];
          for (let s = 0; s < strands; s++) {
            if ((s % 3 === 0) !== (col === GFP)) continue;
            const ang = rand(s + 40) * Math.PI;
            const off = (rand(s + 80) - 0.5) * 1.7 * R0;
            const ux = Math.cos(ang);
            const uy = Math.sin(ang);
            const px = -uy;
            const py = ux;
            const amp = R0 * 0.025;
            const half = Math.sqrt(Math.max(0, R0 * R0 - (Math.abs(off) + amp) ** 2));
            if (half < 1) continue;
            for (let strand = 0; strand < 2; strand++) {
              let pen = false;
              let prevIn = false;
              let lx = 0;
              let ly = 0;
              for (let k = 0; k <= 80; k++) {
                const l = (k / 80 - 0.5) * 2 * half;
                const phase = l / (R0 * 0.06) + t * 1.5 + strand * Math.PI;
                const x = x0 + ux * l + px * (off + Math.sin(phase) * amp);
                const y = y0 + uy * l + py * (off + Math.sin(phase) * amp);
                const isIn = inside(x, y);
                if (k > 0 && (isIn || prevIn)) {
                  if (!pen) ctx.moveTo(lx, ly);
                  ctx.lineTo(x, y);
                  pen = true;
                } else pen = false;
                prevIn = isIn;
                lx = x;
                ly = y;
              }
            }
            for (let k = 0; k < 18; k++) {
              const l = ((k / 18 + t * 0.02 * (s % 2 ? 1 : -1)) % 1 - 0.5) * 2.2 * R0;
              if (Math.abs(l) > half - dotR) continue;
              const x = x0 + ux * l + px * off;
              const y = y0 + uy * l + py * off;
              if (inside(x, y)) dots.push(x, y);
            }
          }
          ctx.strokeStyle = rgba(col, 0.55 * fib);
          ctx.lineWidth = lw;
          ctx.stroke();
          ctx.beginPath();
          for (let i = 0; i < dots.length; i += 2) {
            ctx.moveTo(dots[i] + dotR, dots[i + 1]);
            ctx.arc(dots[i], dots[i + 1], dotR, 0, Math.PI * 2);
          }
          ctx.fillStyle = rgba(col, 0.9 * fib);
          ctx.fill();
        }
        // free monomers joining the stack
        ctx.beginPath();
        const mr = R0 * 0.008;
        for (let k = 0; k < 40; k++) {
          const a = rand(k + 500) * Math.PI * 2 + t * 0.1;
          const rr = R0 * Math.sqrt(rand(k + 600));
          const x = x0 + Math.cos(a) * rr;
          const y = y0 + Math.sin(a) * rr;
          if (!inside(x, y)) continue;
          ctx.moveTo(x + mr, y);
          ctx.arc(x, y, mr, 0, Math.PI * 2);
        }
        ctx.fillStyle = rgba(GFP, 0.6 * fib);
        ctx.fill();
        ctx.strokeStyle = rgba(DAPI, 0.6 * fib);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x0, y0, R0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "source-over";

      // overlays, driven from the same progress as the picture
      const intro = introRef.current;
      if (intro) {
        const o = 1 - ramp(0, 0.07, p);
        intro.style.opacity = String(o);
        intro.style.visibility = o < 0.01 ? "hidden" : "visible";
        intro.style.transform = reduceMotion || lite ? "" : `scale(${1 + 0.08 * ramp(0, 0.07, p)})`;
      }
      stages.forEach((stage, i) => {
        const el = stageRefs.current[i];
        if (!el) return;
        const o = stageOpacity(stage, p);
        el.style.opacity = String(o);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        if (!reduceMotion && !lite) {
          const y = p < stage.from + 0.05 ? 40 * (1 - ramp(stage.from, stage.from + 0.05, p)) : -30 * ramp(stage.from + 0.05, stage.to, p);
          el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      });

      const mag = Math.round(4 * z);
      if (magRef.current) magRef.current.textContent = `×${mag.toLocaleString("en")}`;
      if (barRef.current) {
        const um = 50 / z;
        barRef.current.textContent = um >= 1 ? `${um.toFixed(um < 10 ? 1 : 0)} µm` : `${Math.round(um * 1000)} nm`;
      }
    };

    let lastDraw = 0;
    let slow = 0;
    let fast = 0;
    let wasSettling = false;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!inView || document.hidden) return;
      // While the page is still, the tissue only drifts slowly: 30 fps is plenty.
      const settling = Math.abs(scrollYProgress.get() - p) > 0.0004;
      // phones: 30 fps throughout; desktop: full rate while the zoom moves, 30 fps at rest
      if ((lite || !settling) && now - lastDraw < 31) return;
      const gap = wasSettling && settling ? now - lastDraw : 0;
      wasSettling = settling;
      lastDraw = now;
      const t0 = performance.now();
      draw(now);
      const cost = performance.now() - t0;
      // Adaptive quality: the canvas is fill-rate bound on integrated GPUs, so when frames
      // arrive late while scrolling, render fewer pixels (the soft glow hides it). Step back
      // up only after a long run of on-time frames, so it never oscillates.
      const late = cost > 12 || (gap > 22 && gap < 200);
      if (late) {
        fast = 0;
        if (dprIndex < dprSteps.length - 1 && ++slow > 12) {
          slow = 0;
          dpr = dprSteps[++dprIndex];
          resize();
        }
      } else if (gap > 0) {
        slow = Math.max(0, slow - 1);
        if (gap < 18 && dprIndex > 0 && ++fast > 900) {
          fast = 0;
          dpr = dprSteps[--dprIndex];
          resize();
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [scrollYProgress]);

  return (
    <section ref={sectionRef} className="relative h-[560vh] bg-void" aria-label="Zoom from tissue to molecules">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {/* eyepiece vignette: a static CSS layer instead of a full-screen canvas fill every frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(5,6,7,0) 45%, rgba(5,6,7,0.85) 100%)" }}
        />

        {/* eyepiece reticle */}
        <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[86vmin] w-[86vmin] -translate-x-1/2 -translate-y-1/2 text-white/15" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="99" fill="none" stroke="currentColor" strokeWidth="0.3" />
          <line x1="100" y1="0" x2="100" y2="8" stroke="currentColor" strokeWidth="0.3" />
          <line x1="100" y1="192" x2="100" y2="200" stroke="currentColor" strokeWidth="0.3" />
          <line x1="0" y1="100" x2="8" y2="100" stroke="currentColor" strokeWidth="0.3" />
          <line x1="192" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.3" />
          <line x1="96" y1="100" x2="104" y2="100" stroke="currentColor" strokeWidth="0.3" />
          <line x1="100" y1="96" x2="100" y2="104" stroke="currentColor" strokeWidth="0.3" />
        </svg>

        {/* opening title */}
        <div
          ref={introRef}
          className="pointer-events-none absolute inset-0 origin-center will-change-[opacity,transform] flex flex-col justify-end px-5 pb-28 sm:px-8 lg:px-12 lg:pb-24"
        >
          <p className="hud text-gfp">BioSynMat Lab · Department of Chemistry · SRMIST, Chennai</p>
          <h1 className="display mt-5 text-[19vw] text-bone sm:text-[13vw] lg:text-[10.5vw]">
            Life, built
            <br />
            from the <em className="stain-gfp glow-gfp">bottom&nbsp;up.</em>
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              We engineer protocells, prototissues and biohybrid systems: minimal, synthetic models of how life organises
              itself.
            </p>
            <p className="hud flex items-center gap-3 text-white/70">
              <span className="relative block h-9 w-5 rounded-full border border-white/40">
                <span className="absolute left-1/2 top-1.5 h-2 w-0.5 -translate-x-1/2 animate-bounce rounded-full bg-gfp" />
              </span>
              Scroll to turn the
              <br />
              magnification up
            </p>
          </div>
        </div>

        {/* stage captions */}
        <div className="pointer-events-none absolute inset-x-5 bottom-28 top-0 sm:inset-x-8 lg:inset-x-12 lg:bottom-24">
          {stages.map((stage, index) => (
            <Stage
              key={stage.title}
              stage={stage}
              index={index}
              refCb={(el) => {
                stageRefs.current[index] = el;
              }}
            />
          ))}
        </div>

        {/* instrument readout */}
        <div className="hud pointer-events-none absolute inset-x-5 bottom-6 flex items-end justify-between text-white/70 sm:inset-x-8 lg:inset-x-12">
          <span className="flex items-center gap-4">
            <span>
              Objective <span ref={magRef} className="text-bone">×4</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="block h-px w-16 bg-bone" />
              <span ref={barRef} className="text-bone">
                12 µm
              </span>
            </span>
          </span>
          <span className="hidden sm:block">Live specimen · Fluorescence · Ex 488 / 561 nm</span>
        </div>
      </div>
    </section>
  );
}
