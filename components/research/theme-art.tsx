import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Animated illustrations for each BioSynMat research theme.
 * Pure SVG + CSS/SMIL so they stay crisp, light and server-rendered.
 * Colours: teal membranes, mint cargo, orange chemical signals.
 */

const TEAL = "#5eead4";
const TEAL_DEEP = "#14b8a6";
const MINT = "#a7f3d0";
const SIGNAL = "#fb923c";
const SIGNAL_SOFT = "#fdba74";

type ArtProps = { className?: string };

function Frame({ id, children, className, label }: { id: string; children: ReactNode; className?: string; label: string }) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={label}
      className={cn("theme-art h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#0d2a33" />
          <stop offset="100%" stopColor="#06121a" />
        </radialGradient>
        <radialGradient id={`${id}-lumen`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.28" />
          <stop offset="100%" stopColor={TEAL_DEEP} stopOpacity="0.04" />
        </radialGradient>
        <radialGradient id={`${id}-signal`}>
          <stop offset="0%" stopColor={SIGNAL_SOFT} stopOpacity="1" />
          <stop offset="100%" stopColor={SIGNAL} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.35" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#94a3b8" strokeOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill={`url(#${id}-bg)`} />
      <rect width="400" height="260" fill={`url(#${id}-grid)`} />
      {children}
    </svg>
  );
}

/** Points on a circle. */
function ring(cx: number, cy: number, r: number, n: number, offset = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + offset;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, a };
  });
}

/** Deterministic pseudo-random so server and client agree. */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function assembleStyle(i: number, spread: number, delayStep = 0.05): CSSProperties {
  return {
    ["--dx" as string]: `${(seeded(i) - 0.5) * spread}px`,
    ["--dy" as string]: `${(seeded(i + 99) - 0.5) * spread}px`,
    ["--rot" as string]: `${(seeded(i + 7) - 0.5) * 180}deg`,
    animationDelay: `${i * delayStep}s`,
  };
}

/* ---------------- 1. Programmable protocell architectures ---------------- */

export function ArchitecturesArt({ className }: ArtProps) {
  const id = "arch";
  const vesicle = ring(80, 138, 46, 22);
  const colloid = ring(320, 138, 46, 30);

  return (
    <Frame id={id} className={className} label="Animated illustration: amphiphiles, polymers and nanoparticles self-assembling into a vesicle, a coacervate and a colloidosome">
      {/* Vesicle: amphiphiles self-assemble into a bilayer */}
      <circle cx="80" cy="138" r="58" fill={`url(#${id}-halo)`} className="art-breathe" />
      <circle cx="80" cy="138" r="40" fill={`url(#${id}-lumen)`} />
      {vesicle.map((p, i) => (
        <g key={`v-${i}`} className="art-assemble" style={assembleStyle(i, 90)}>
          <g transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI})`}>
            <path d="M0 0 q-4 -3 -8 0 t-8 0" fill="none" stroke={TEAL} strokeOpacity="0.7" strokeWidth="1.4" />
            <circle cx="3" cy="0" r="3.4" fill={TEAL} />
          </g>
        </g>
      ))}

      {/* Coacervate: polymers condense into a droplet */}
      <circle cx="200" cy="138" r="58" fill={`url(#${id}-halo)`} className="art-breathe" style={{ animationDelay: "-1.5s" }} />
      <circle cx="200" cy="138" r="44" fill={SIGNAL} fillOpacity="0.08" className="art-breathe" />
      {Array.from({ length: 14 }, (_, i) => {
        const x = 200 + (seeded(i + 3) - 0.5) * 60;
        const y = 138 + (seeded(i + 41) - 0.5) * 60;
        const color = i % 3 === 0 ? SIGNAL_SOFT : TEAL;
        return (
          <g key={`c-${i}`} className="art-assemble" style={assembleStyle(i + 30, 110, 0.07)}>
            <path
              d={`M${x - 12} ${y} q3 -6 6 0 t6 0 t6 0 t6 0`}
              fill="none"
              stroke={color}
              strokeOpacity="0.85"
              strokeWidth="1.6"
              strokeLinecap="round"
              transform={`rotate(${seeded(i + 5) * 180} ${x} ${y})`}
            />
          </g>
        );
      })}

      {/* Colloidosome: nanoparticles pack into a shell */}
      <circle cx="320" cy="138" r="58" fill={`url(#${id}-halo)`} className="art-breathe" style={{ animationDelay: "-3s" }} />
      <circle cx="320" cy="138" r="42" fill={`url(#${id}-lumen)`} />
      {colloid.map((p, i) => (
        <circle
          key={`n-${i}`}
          cx={p.x}
          cy={p.y}
          r="4.2"
          fill={i % 5 === 0 ? SIGNAL_SOFT : MINT}
          className="art-assemble"
          style={assembleStyle(i + 70, 100, 0.035)}
        />
      ))}

      {["Vesicle", "Coacervate", "Colloidosome"].map((label, i) => (
        <text
          key={label}
          x={80 + i * 120}
          y="232"
          textAnchor="middle"
          fill="#cbd5e1"
          fontSize="11"
          letterSpacing="2"
          fontFamily="ui-sans-serif, system-ui"
        >
          {label.toUpperCase()}
        </text>
      ))}
      <text x="200" y="40" textAnchor="middle" fill={TEAL} fillOpacity="0.8" fontSize="10" letterSpacing="3" fontFamily="ui-sans-serif, system-ui">
        SELF-ASSEMBLY
      </text>
    </Frame>
  );
}

/* ---------------- 2. Inter-protocellular communication ---------------- */

export function CommunicationArt({ className }: ArtProps) {
  const id = "comm";
  const cells = [
    { x: 82, y: 130, r: 52, role: "sender" },
    { x: 318, y: 92, r: 42, role: "receiver" },
    { x: 300, y: 196, r: 34, role: "receiver" },
  ] as const;
  const paths = [
    { d: "M128 112 C 190 60, 240 70, 278 88", dur: 2.6, begin: 0 },
    { d: "M130 146 C 190 200, 230 205, 268 198", dur: 3.1, begin: 0.9 },
    { d: "M128 124 C 200 100, 240 110, 278 96", dur: 2.9, begin: 1.7 },
  ];

  return (
    <Frame id={id} className={className} label="Animated illustration: a sender protocell releasing chemical signals that travel to and activate receiver protocells">
      {paths.map((p, i) => (
        <path key={`trail-${i}`} d={p.d} fill="none" stroke={TEAL} strokeOpacity="0.25" strokeDasharray="3 6" className="art-dash" />
      ))}

      {cells.map((c, i) => (
        <g key={`cell-${i}`}>
          <circle cx={c.x} cy={c.y} r={c.r * 1.45} fill={`url(#${id}-halo)`}>
            {c.role === "receiver" ? (
              <animate attributeName="opacity" values="0.3;1;0.3" dur={i === 1 ? "2.6s" : "3.1s"} begin={i === 1 ? "0s" : "0.9s"} repeatCount="indefinite" />
            ) : null}
          </circle>
          <circle cx={c.x} cy={c.y} r={c.r} fill={`url(#${id}-lumen)`} stroke={TEAL} strokeOpacity="0.85" strokeWidth="2" />
          <circle cx={c.x} cy={c.y} r={c.r - 6} fill="none" stroke={TEAL} strokeOpacity="0.35" strokeDasharray="2 4" />
          {/* membrane pores */}
          {ring(c.x, c.y, c.r, 8, i).map((p, k) => (
            <rect key={k} x={p.x - 2} y={p.y - 2} width="4" height="4" rx="1" fill={MINT} transform={`rotate(${(p.a * 180) / Math.PI} ${p.x} ${p.y})`} />
          ))}
          {/* cargo */}
          {Array.from({ length: c.role === "sender" ? 9 : 5 }, (_, k) => {
            const a = seeded(k + i * 10) * Math.PI * 2;
            const d = seeded(k + i * 10 + 3) * (c.r - 14);
            return (
              <circle
                key={k}
                cx={c.x + Math.cos(a) * d}
                cy={c.y + Math.sin(a) * d}
                r={c.role === "sender" ? 3.4 : 2.6}
                fill={c.role === "sender" ? SIGNAL_SOFT : MINT}
                className="art-jiggle"
                style={{ animationDelay: `${-k * 0.4}s` }}
              />
            );
          })}
        </g>
      ))}

      {/* travelling signal molecules */}
      {paths.map((p, i) => (
        <g key={`sig-${i}`}>
          {[0, 0.35, 0.7].map((lag) => (
            <g key={lag}>
              <circle r="9" fill={`url(#${id}-signal)`} />
              <circle r="2.6" fill={SIGNAL_SOFT} />
              <animateMotion dur={`${p.dur}s`} begin={`${p.begin + lag}s`} repeatCount="indefinite" path={p.d} />
            </g>
          ))}
        </g>
      ))}

      <text x="82" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="10" letterSpacing="2" fontFamily="ui-sans-serif, system-ui">
        SENDER
      </text>
      <text x="318" y="36" textAnchor="middle" fill="#cbd5e1" fontSize="10" letterSpacing="2" fontFamily="ui-sans-serif, system-ui">
        RECEIVERS
      </text>
    </Frame>
  );
}

/* ---------------- 3. Protocells to prototissues ---------------- */

export function PrototissueArt({ className }: ArtProps) {
  const id = "tissue";
  const cells: { x: number; y: number; r: number; d: number }[] = [];
  const cx = 200;
  const cy = 130;
  const r = 19;
  for (let row = -3; row <= 3; row++) {
    for (let col = -5; col <= 5; col++) {
      const x = cx + col * r * 2 + (row % 2 === 0 ? 0 : r);
      const y = cy + row * r * 1.74;
      const dist = Math.hypot((x - cx) / 1.4, y - cy);
      if (dist < 108) cells.push({ x, y, r: r - 1.5, d: dist });
    }
  }

  return (
    <Frame id={id} className={className} label="Animated illustration: protocells packing into a prototissue, with a collective signal wave spreading from the centre">
      <circle cx={cx} cy={cy} r="130" fill={`url(#${id}-halo)`} className="art-breathe" />
      {/* junctions */}
      {cells.map((a, i) =>
        cells.slice(i + 1).map((b, j) =>
          Math.hypot(a.x - b.x, a.y - b.y) < r * 2.2 ? (
            <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={TEAL} strokeOpacity="0.18" strokeWidth="1" />
          ) : null,
        ),
      )}
      {cells.map((c, i) => (
        <g key={i} className="art-wave" style={{ animationDelay: `${(c.d / 108) * 1.6}s` }}>
          <circle cx={c.x} cy={c.y} r={c.r} fill={`url(#${id}-lumen)`} stroke={TEAL} strokeOpacity="0.8" strokeWidth="1.4" />
          <circle cx={c.x} cy={c.y} r={c.r * 0.32} className="art-wave-core" fill={SIGNAL_SOFT} />
        </g>
      ))}
      <text x="200" y="246" textAnchor="middle" fill="#cbd5e1" fontSize="10" letterSpacing="3" fontFamily="ui-sans-serif, system-ui">
        COLLECTIVE BEHAVIOUR
      </text>
    </Frame>
  );
}

/* ---------------- 4. Synthetic / natural cell synergy ---------------- */

export function BiohybridArt({ className }: ArtProps) {
  const id = "hybrid";
  const blobA =
    "M300 70 C 340 66, 362 96, 356 128 C 352 160, 368 182, 338 198 C 312 212, 280 200, 262 186 C 240 170, 236 140, 246 112 C 256 86, 270 72, 300 70 Z";
  const blobB =
    "M302 66 C 346 74, 358 100, 362 132 C 364 162, 352 190, 330 202 C 304 214, 276 206, 256 182 C 238 160, 242 134, 250 108 C 260 84, 276 62, 302 66 Z";
  const top = "M132 84 C 180 34, 230 34, 262 80";
  const bottom = "M262 180 C 220 228, 170 228, 132 178";

  return (
    <Frame id={id} className={className} label="Animated illustration: a synthetic protocell and a living cell exchanging molecular signals in both directions">
      {/* arcs */}
      <path d={top} fill="none" stroke={TEAL} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 6" className="art-dash" />
      <path d={bottom} fill="none" stroke={SIGNAL} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 6" className="art-dash" />
      <path d="M254 70 l10 11 -14 3" fill="none" stroke={TEAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M140 190 l-9 -12 14 -2" fill="none" stroke={SIGNAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* protocell with enzymes */}
      <circle cx="96" cy="132" r="70" fill={`url(#${id}-halo)`} className="art-breathe" />
      <circle cx="96" cy="132" r="50" fill={`url(#${id}-lumen)`} stroke={TEAL} strokeWidth="2.2" />
      <g className="art-spin-slow">
        {ring(96, 132, 28, 6).map((p, i) => (
          <path
            key={i}
            d="M0 0 L7 -4 A8 8 0 1 0 7 4 Z"
            fill={MINT}
            transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI + 180})`}
          />
        ))}
        <path d="M0 0 L7 -4 A8 8 0 1 0 7 4 Z" fill={MINT} transform="translate(96 132)" />
      </g>

      {/* living cell, gently morphing */}
      <circle cx="304" cy="136" r="76" fill={`url(#${id}-halo)`} className="art-breathe" style={{ animationDelay: "-2s" }} />
      <path d={blobA} fill={SIGNAL} fillOpacity="0.08" stroke={SIGNAL_SOFT} strokeWidth="2">
        <animate attributeName="d" values={`${blobA};${blobB};${blobA}`} dur="6s" repeatCount="indefinite" />
      </path>
      <circle cx="304" cy="136" r="20" fill={SIGNAL} fillOpacity="0.55" />
      <circle cx="304" cy="136" r="20" fill="none" stroke={SIGNAL_SOFT} strokeOpacity="0.8" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = seeded(i + 50) * Math.PI * 2;
        const d = 30 + seeded(i + 60) * 22;
        return (
          <circle
            key={i}
            cx={304 + Math.cos(a) * d}
            cy={136 + Math.sin(a) * d}
            r="3"
            fill="none"
            stroke={SIGNAL_SOFT}
            strokeOpacity="0.8"
            className="art-jiggle"
            style={{ animationDelay: `${-i * 0.3}s` }}
          />
        );
      })}

      {/* molecules flowing both ways */}
      {[0, 0.8, 1.6].map((lag) => (
        <g key={`t-${lag}`}>
          <circle r="3" fill={MINT} />
          <animateMotion dur="2.4s" begin={`${lag}s`} repeatCount="indefinite" path={top} />
        </g>
      ))}
      {[0.4, 1.2, 2].map((lag) => (
        <g key={`b-${lag}`}>
          <circle r="8" fill={`url(#${id}-signal)`} />
          <circle r="2.6" fill={SIGNAL_SOFT} />
          <animateMotion dur="2.4s" begin={`${lag}s`} repeatCount="indefinite" path={bottom} />
        </g>
      ))}

      <text x="96" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="10" letterSpacing="2" fontFamily="ui-sans-serif, system-ui">
        PROTOCELL
      </text>
      <text x="304" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="10" letterSpacing="2" fontFamily="ui-sans-serif, system-ui">
        NATURAL CELL
      </text>
    </Frame>
  );
}

const artByScheme: Record<string, (props: ArtProps) => ReactNode> = {
  "scheme-0": ArchitecturesArt,
  "scheme-1": CommunicationArt,
  "scheme-2": PrototissueArt,
  "scheme-3": BiohybridArt,
};

export function ThemeArt({ schemeId, className }: { schemeId: string; className?: string }) {
  const Art = artByScheme[schemeId];
  return Art ? <Art className={className} /> : null;
}
