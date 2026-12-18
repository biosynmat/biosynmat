import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SvgAutoPause } from "@/components/specimen/svg-autopause";

/*
 * The lab's scheme diagrams, redrawn as glowing, animated schematics.
 * Pure SVG + SMIL: server-rendered, crisp at any size and cheap to animate.
 */

const GFP = "#7cffb2";
const RFP = "#ff4f8b";
const DAPI = "#7b8cff";
const AMBER = "#ffb86b";
const BONE = "#ecebe6";

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const r2 = i % 6 === 0 ? 100 : 98.3;
  return { x1: 100 + Math.cos(a) * 96.5, y1: 100 + Math.sin(a) * 96.5, x2: 100 + Math.cos(a) * r2, y2: 100 + Math.sin(a) * r2 };
});

/** A round field of view, like an eyepiece, with the diagram centred inside it. */
function Frame({ children, label, id, box }: { children: ReactNode; label: string; caption?: string; id: string; box: [number, number, number, number] }) {
  // Square view centred on the drawing, sized so the drawing fills the round field.
  const [bx, by, bw, bh] = box;
  const side = Math.hypot(bw, bh) * 1.06;
  const vx = bx + bw / 2 - side / 2;
  const vy = by + bh / 2 - side / 2;
  return (
    <figure className="mx-auto w-full max-w-[30rem]">
      <div className="relative aspect-square">
        <SvgAutoPause className="absolute inset-0 overflow-hidden rounded-full bg-void">
          {/* static grid and vignette live outside the animated SVG so its ticks repaint less */}
          <div aria-hidden="true" className="graticule-dark absolute inset-0 opacity-60" />
          <svg viewBox={`${vx} ${vy} ${side} ${side}`} role="img" aria-label={label} className="relative block h-full w-full">
            <defs>
              <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke={BONE} strokeOpacity="0.05" />
              </pattern>
              <radialGradient id={`${id}-vig`}>
                <stop offset="0.78" stopColor="#050607" stopOpacity="0" />
                <stop offset="1" stopColor="#050607" stopOpacity="0.6" />
              </radialGradient>
              <marker id={`${id}-head`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={BONE} />
              </marker>
            </defs>
            {children}
          </svg>
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(circle, rgba(5,6,7,0) 70%, rgba(5,6,7,0.6) 100%)" }} />
        </SvgAutoPause>
        <svg viewBox="0 0 200 200" aria-hidden="true" className="pointer-events-none absolute -inset-[4%] h-[108%] w-[108%]">
          <circle cx="100" cy="100" r="96.5" fill="none" stroke="currentColor" strokeWidth="0.35" />
          {TICKS.map((t, i) => (
            <line key={i} {...t} stroke="currentColor" strokeWidth="0.35" />
          ))}
        </svg>
      </div>
      <figcaption className="hud mx-auto mt-10 max-w-xs text-center">{label}</figcaption>
    </figure>
  );
}

/** A glowing membrane: wide faint stroke under a thin bright one. */
function Membrane({ cx, cy, r, color, width = 2 }: { cx: number; cy: number; r: number; color: string; width?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity="0.06" stroke={color} strokeOpacity="0.18" strokeWidth={width * 5} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={width} />
    </g>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={BONE} fillOpacity="0.75" fontSize="11" letterSpacing="1.5" fontFamily="var(--font-jetbrains), monospace">
      {children}
    </text>
  );
}

/** A flow arrow whose dashes stream in the direction of travel. */
function Flow({ d, id, color = BONE, dur = "1.2s" }: { d: string; id: string; color?: string; dur?: string }) {
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeOpacity="0.25" strokeWidth="1.5" markerEnd={`url(#${id}-head)`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 10">
        <animate attributeName="stroke-dashoffset" from="28" to="0" dur={dur} repeatCount="indefinite" />
      </path>
    </g>
  );
}

/** A molecule riding along a path. */
function Courier({ path, color, dur, begin = "0s", r = 3.5 }: { path: string; color: string; dur: string; begin?: string; r?: number }) {
  return (
    <g>
      <circle r={r * 3} fill={color} opacity="0.2">
        <animateMotion path={path} dur={dur} begin={begin} repeatCount="indefinite" />
      </circle>
      <circle r={r} fill={color}>
        <animateMotion path={path} dur={dur} begin={begin} repeatCount="indefinite" />
      </circle>
    </g>
  );
}

/** Enzyme-like cargo (a "bite" shape), drifting slightly. */
function Cargo({ x, y, color, rot = 0, i = 0 }: { x: number; y: number; color: string; rot?: number; i?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 0 L6 -3.5 A7 7 0 1 0 6 3.5 Z" fill={color}>
        <animateTransform attributeName="transform" type="rotate" values="0;14;0;-10;0" dur={`${3 + (i % 3)}s`} repeatCount="indefinite" />
      </path>
    </g>
  );
}

/* ---------------- Scheme 1 · Programmable protocell architectures ---------------- */
function Architectures() {
  const blocks = [
    [70, 120], [100, 95], [125, 135], [85, 160], [140, 105], [60, 185], [115, 180], [150, 160], [95, 210], [135, 205],
  ];
  const beads = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2;
    return [320 + Math.cos(a) * 58, 150 + Math.sin(a) * 58];
  });
  return (
    <Frame id="s1" box={[44, 74, 586, 196]} label="Building blocks · Protocell · Supramolecular self-assembled system" caption="Scheme 1">
      {blocks.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill={DAPI} opacity="0.9">
            <animate attributeName="cy" values={`${y};${y - 5};${y + 3};${y}`} dur={`${2.5 + (i % 4) * 0.4}s`} repeatCount="indefinite" />
          </circle>
          {i % 3 === 0 ? <rect x={x + 8} y={y - 2} width="12" height="4" rx="2" fill={GFP} opacity="0.8" /> : null}
        </g>
      ))}
      <Label x={105} y={262}>BUILDING BLOCKS</Label>

      <Flow d="M180 150 H238" id="s1" />

      <circle cx="320" cy="150" r="58" fill={DAPI} fillOpacity="0.05" />
      <g>
        {beads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5.2" fill={DAPI}>
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" begin={`${(i / 30) * 3}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <animateTransform attributeName="transform" type="rotate" from="0 320 150" to="360 320 150" dur="40s" repeatCount="indefinite" />
      </g>
      {[[305, 140, 12], [335, 160, 9], [318, 172, 7]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r * 2} fill={GFP} opacity="0.15" />
          <circle cx={x} cy={y} r={r} fill={GFP} opacity="0.85">
            <animate attributeName="r" values={`${r};${r * 1.2};${r}`} dur={`${3 + i}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <Label x={320} y={262}>PROTOCELL</Label>

      <Flow d="M398 150 H456" id="s1" />

      {Array.from({ length: 7 }, (_, s) => {
        const y0 = 92 + s * 19;
        const d = `M470 ${y0} C500 ${y0 - 14}, 530 ${y0 + 14}, 560 ${y0} S 610 ${y0 - 10}, 620 ${y0}`;
        return (
          <g key={s}>
            <path d={d} fill="none" stroke={s % 2 ? DAPI : GFP} strokeOpacity="0.2" strokeWidth="7" />
            <path d={d} fill="none" stroke={s % 2 ? DAPI : GFP} strokeWidth="2" strokeDasharray="10 4">
              <animate attributeName="stroke-dashoffset" from="0" to="-28" dur={`${2 + (s % 3) * 0.5}s`} repeatCount="indefinite" />
            </path>
          </g>
        );
      })}
      <Label x={545} y={252}>SUPRAMOLECULAR</Label>
      <Label x={545} y={267}>SELF-ASSEMBLED SYSTEM</Label>
    </Frame>
  );
}

/* ---------------- Scheme 2a · Cross communication ---------------- */
function CrossCommunication() {
  const top = "M235 110 C 280 40, 360 40, 405 110";
  const bottom = "M405 190 C 360 260, 280 260, 235 190";
  return (
    <Frame id="s2a" box={[-10, -10, 551, 263]} label="Cross communication · Protocell A ⇄ Protocell B" caption="Scheme 2a">
      <Membrane cx={170} cy={150} r={70} color={GFP} />
      <Membrane cx={470} cy={150} r={70} color={DAPI} />
      {[[150, 130], [185, 125], [165, 165], [195, 170], [140, 175]].map(([x, y], i) => (
        <Cargo key={i} x={x} y={y} color={RFP} rot={i * 50} i={i} />
      ))}
      {[[450, 130], [490, 135], [460, 170], [495, 172], [445, 160]].map(([x, y], i) => (
        <Cargo key={i} x={x} y={y} color={AMBER} rot={i * 70 + 20} i={i} />
      ))}
      <Flow d={top} id="s2a" color={RFP} />
      <Flow d={bottom} id="s2a" color={AMBER} />
      <Courier path={top} color={RFP} dur="2.4s" />
      <Courier path={top} color={RFP} dur="2.4s" begin="1.2s" />
      <Courier path={bottom} color={AMBER} dur="2.4s" begin="0.6s" />
      <Courier path={bottom} color={AMBER} dur="2.4s" begin="1.8s" />
      <Label x={170} y={250}>PROTOCELL A</Label>
      <Label x={470} y={250}>PROTOCELL B</Label>
    </Frame>
  );
}

/* ---------------- Scheme 2b · Inter-protocellular communication cascade ---------------- */
function Cascade() {
  const chain = "M60 70 L150 90 C 250 110, 340 70, 420 120 C 480 160, 420 220, 300 225 L 180 230";
  return (
    <Frame id="s2b" box={[29, 38, 456, 245]} label="Inter-protocellular communication · Input → A → B → C → Output" caption="Scheme 2b">
      <rect x="40" y="58" width="18" height="18" fill="none" stroke={BONE} strokeWidth="1.5" />
      <Label x={49} y={48}>INPUT</Label>
      <Membrane cx={190} cy={95} r={42} color={GFP} />
      <Membrane cx={440} cy={120} r={42} color={DAPI} />
      <Membrane cx={290} cy={225} r={42} color={RFP} />
      <Flow d="M62 70 L142 88" id="s2b" />
      <Flow d="M234 96 C 300 80, 350 90, 394 112" id="s2b" />
      <Flow d="M430 164 C 410 210, 370 228, 336 228" id="s2b" />
      <Flow d="M246 232 L 140 240" id="s2b" />
      <path d="M118 252 L130 230 L142 252 Z" fill="none" stroke={BONE} strokeWidth="1.5" transform="translate(-30 -12)" />
      <Label x={100} y={268}>OUTPUT</Label>
      <Courier path={chain} color={AMBER} dur="4s" r={4} />
      {[
        [190, 95, GFP, "0s"],
        [440, 120, DAPI, "1.4s"],
        [290, 225, RFP, "2.6s"],
      ].map(([x, y, c, b], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="16" fill={c as string} opacity="0.15">
          <animate attributeName="opacity" values="0.1;0.9;0.1;0.1" keyTimes="0;0.1;0.35;1" dur="4s" begin={b as string} repeatCount="indefinite" />
          <animate attributeName="r" values="12;30;12;12" keyTimes="0;0.1;0.35;1" dur="4s" begin={b as string} repeatCount="indefinite" />
        </circle>
      ))}
      <Label x={190} y={152}>PROTOCELL A</Label>
      <Label x={440} y={180}>PROTOCELL B</Label>
      <Label x={360} y={280}>PROTOCELL C</Label>
    </Frame>
  );
}

/* ---------------- Scheme 3 · Interconnected protocells ---------------- */
function Receptors({ cx, cy, r, color, docked = false }: { cx: number; cy: number; r: number; color: string; docked?: boolean }) {
  return (
    <g>
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} ${cx} ${cy})`}>
          <line x1={cx} y1={cy - r} x2={cx} y2={cy - r - 6} stroke={color} strokeWidth="2" />
          <path d={`M${cx - 5} ${cy - r - 10} h10 v4 h-10z`} fill={docked && a % 180 === 0 ? AMBER : color} />
        </g>
      ))}
    </g>
  );
}

function Interconnected() {
  const loose = [
    [70, 110, 0],
    [140, 70, 25],
    [130, 170, -20],
    [60, 230, 40],
  ];
  const grid = [
    [300, 85], [366, 85],
    [300, 151], [366, 151],
    [300, 217], [366, 217],
  ];
  return (
    <Frame id="s3" box={[15, 25, 618, 263]} label="Interconnected protocells · Individual protocells → prototissue" caption="Scheme 3">
      {loose.map(([x, y, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
          <animateTransform attributeName="transform" type="translate" values="0 0; 4 -3; -3 4; 0 0" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" additive="sum" />
          <Membrane cx={x} cy={y} r={24} color={GFP} />
          <Receptors cx={x} cy={y} r={24} color={GFP} />
        </g>
      ))}
      <Label x={100} y={285}>INDIVIDUAL PROTOCELLS</Label>

      <Flow d="M190 150 H250" id="s3" />

      {grid.map(([x, y], i) => (
        <g key={i}>
          <Membrane cx={x} cy={y} r={28} color={i % 3 === 0 ? DAPI : GFP} />
          <circle cx={x} cy={y} r="10" fill={RFP} opacity="0.5">
            <animate attributeName="opacity" values="0.15;0.9;0.15" dur="3s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      {/* junctions */}
      {[
        [333, 85], [333, 151], [333, 217], [300, 118], [366, 118], [300, 184], [366, 184],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill={AMBER}>
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <Label x={333} y={285}>PROTOTISSUE</Label>

      {/* magnifier on one junction */}
      <circle cx="366" cy="118" r="16" fill="none" stroke={BONE} strokeOpacity="0.6" />
      <line x1="380" y1="110" x2="482" y2="62" stroke={BONE} strokeOpacity="0.35" />
      <line x1="380" y1="128" x2="482" y2="236" stroke={BONE} strokeOpacity="0.35" />
      <circle cx="545" cy="150" r="88" fill="#0d1012" stroke={BONE} strokeOpacity="0.6" />
      <path d="M465 100 Q545 125 625 100" fill="none" stroke={GFP} strokeWidth="3" />
      <path d="M465 200 Q545 175 625 200" fill="none" stroke={GFP} strokeWidth="3" />
      <line x1="545" y1="113" x2="545" y2="130" stroke={GFP} strokeWidth="3" />
      <line x1="545" y1="170" x2="545" y2="187" stroke={GFP} strokeWidth="3" />
      <path d="M520 128 h50 v26 h-10 v-14 h-30 v14 h-10z" fill={DAPI} />
      <rect x="532" y="146" width="26" height="24" fill={AMBER}>
        <animate attributeName="y" values="160;146;146;160" keyTimes="0;0.3;0.8;1" dur="3s" repeatCount="indefinite" />
      </rect>
      <Label x={545} y={262}>LOCK-AND-KEY LINK</Label>
    </Frame>
  );
}

/* ---------------- Scheme 4 · Bio-hybrid constructs ---------------- */
function Biohybrid() {
  const natural = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r = 78 + Math.sin(a * 7) * 6 + Math.sin(a * 3) * 4;
    return `${i === 0 ? "M" : "L"}${(470 + Math.cos(a) * r).toFixed(1)} ${(150 + Math.sin(a) * r * 0.92).toFixed(1)}`;
  }).join(" ") + " Z";
  const top = "M245 100 C 300 40, 360 40, 400 85";
  const bottom = "M395 215 C 350 265, 290 260, 245 205";
  return (
    <Frame id="s4" box={[-10, -10, 575, 272]} label="Bio-hybrid constructs · Protocell ⇄ Natural cell" caption="Scheme 4">
      <Membrane cx={170} cy={150} r={70} color={GFP} />
      {[[150, 120], [185, 118], [140, 155], [175, 150], [205, 160], [160, 185], [190, 188]].map(([x, y], i) => (
        <Cargo key={i} x={x} y={y} color={GFP} rot={i * 45} i={i} />
      ))}
      <path d={natural} fill={RFP} fillOpacity="0.06" stroke={RFP} strokeOpacity="0.18" strokeWidth="10" />
      <path d={natural} fill="none" stroke={RFP} strokeWidth="2">
        <animateTransform attributeName="transform" type="rotate" from="0 470 150" to="360 470 150" dur="60s" repeatCount="indefinite" />
      </path>
      <circle cx="475" cy="150" r="26" fill={DAPI} opacity="0.25" />
      <circle cx="475" cy="150" r="18" fill={DAPI} opacity="0.9" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.3;
        const r = 40 + (i % 3) * 9;
        return (
          <circle key={i} cx={470 + Math.cos(a) * r} cy={150 + Math.sin(a) * r * 0.85} r="3.5" fill="none" stroke={AMBER} strokeWidth="1.5">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + (i % 4) * 0.5}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
      <Flow d={top} id="s4" color={GFP} />
      <Flow d={bottom} id="s4" color={RFP} />
      <Courier path={top} color={GFP} dur="2.6s" />
      <Courier path={top} color={GFP} dur="2.6s" begin="1.3s" />
      <Courier path={bottom} color={RFP} dur="2.6s" begin="0.65s" />
      <Courier path={bottom} color={RFP} dur="2.6s" begin="1.95s" />
      <Label x={170} y={250}>PROTOCELL</Label>
      <Label x={470} y={258}>NATURAL CELL</Label>
    </Frame>
  );
}

const schematics: Record<string, () => ReactNode[]> = {
  "scheme-0": () => [<Architectures key="a" />],
  "scheme-1": () => [<CrossCommunication key="a" />, <Cascade key="b" />],
  "scheme-2": () => [<Interconnected key="a" />],
  "scheme-3": () => [<Biohybrid key="a" />],
};

/** The scheme diagrams for one research theme. */
export function Schematics({ schemeId, className }: { schemeId: string; className?: string }) {
  const render = schematics[schemeId];
  if (!render) return null;
  const frames = render();
  return <div className={cn("grid gap-16", className)}>{frames}</div>;
}
