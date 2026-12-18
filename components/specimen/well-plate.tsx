"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type Well = { text: string; category: string; color: string; year: string | null };

const ROWS = ["A", "B", "C", "D"];
const COLS = 6;

/** Achievements loaded into a 24-well assay plate: each lit well is one result. */
export function WellPlate({ wells, legend }: { wells: Well[]; legend: { label: string; color: string; count: number }[] }) {
  const [selected, setSelected] = useState(0);
  const current = wells[selected];
  const name = (i: number) => `${ROWS[Math.floor(i / COLS)]}${(i % COLS) + 1}`;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
      <div>
        <div className="rounded-[1.4rem] bg-void p-4 shadow-[0_50px_100px_-40px_rgba(5,6,7,0.7)] ring-1 ring-black/10 sm:p-7">
          <div className="hud mb-3 grid grid-cols-[1.5rem_repeat(6,1fr)] text-center text-white/40">
            <span />
            {Array.from({ length: COLS }, (_, c) => (
              <span key={c}>{c + 1}</span>
            ))}
          </div>
          {ROWS.map((row, r) => (
            <div key={row} className="grid grid-cols-[1.5rem_repeat(6,1fr)] items-center gap-2 py-1 sm:gap-3">
              <span className="hud text-white/40">{row}</span>
              {Array.from({ length: COLS }, (_, c) => {
                const i = r * COLS + c;
                const well = wells[i];
                const active = i === selected;
                return (
                  <button
                    key={c}
                    type="button"
                    disabled={!well}
                    onMouseEnter={() => well && setSelected(i)}
                    onFocus={() => well && setSelected(i)}
                    onClick={() => well && setSelected(i)}
                    aria-label={well ? `Well ${name(i)}: ${well.category}` : `Well ${name(i)}: empty`}
                    aria-pressed={active}
                    data-cursor={well ? "Read" : undefined}
                    className={cn(
                      "relative aspect-square rounded-full transition duration-500",
                      well ? "cursor-pointer" : "cursor-default",
                      active ? "scale-110" : "",
                    )}
                    style={{
                      background: well
                        ? `radial-gradient(circle at 40% 35%, #ffffffcc 0 6%, ${well.color} 14%, ${well.color}55 60%, ${well.color}11 72%)`
                        : "radial-gradient(circle, #15191c 60%, #1d2226 72%)",
                      boxShadow: well ? `0 0 ${active ? 34 : 16}px ${well.color}${active ? "cc" : "66"}, inset 0 0 0 1px rgba(255,255,255,0.15)` : "inset 0 0 0 1px rgba(255,255,255,0.06)",
                    }}
                  >
                    {active ? <span className="absolute -inset-1.5 rounded-full border border-white/80" /> : null}
                  </button>
                );
              })}
            </div>
          ))}
          <p className="hud mt-4 flex justify-between text-white/40">
            <span>Assay plate · 24 wells</span>
            <span>{wells.length} positive</span>
          </p>
        </div>
        <ul className="hud mt-6 flex flex-wrap gap-x-6 gap-y-2 text-void/65">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }} />
              {item.label} · {item.count}
            </li>
          ))}
        </ul>
      </div>

      <div className="min-h-[18rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={selected}
              initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(10px)", y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="hud flex items-center gap-2 text-void/55">
                <span className="h-2 w-2 rounded-full" style={{ background: current.color }} />
                Well {name(selected)} · {current.category}
                {current.year ? ` · ${current.year}` : ""}
              </p>
              <p className="display mt-6 text-3xl leading-[1.1] sm:text-[2.6rem]">{current.text}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
