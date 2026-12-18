"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The cursor is a targeting reticle; over anything clickable it opens and names the action. */
export function Reticle() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });

  useEffect(() => {
    if (isAdmin) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-reticle");
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement | null)?.closest?.("a, button, [role='button'], [data-cursor]") as HTMLElement | null;
      setActive(Boolean(el));
      setLabel(el?.dataset.cursor ?? null);
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-reticle");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isAdmin, x, y]);

  if (!enabled || isAdmin) return null;

  const size = label ? 84 : active ? 52 : 30;
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference" style={{ x: sx, y: sy }}>
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{ width: size, height: size, rotate: active ? 45 : 0, scale: down ? 0.85 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <span className="absolute inset-0 rounded-full border border-white" />
        <span className="absolute left-1/2 top-0 h-1.5 w-px -translate-x-1/2 bg-white" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-px -translate-x-1/2 bg-white" />
        <span className="absolute left-0 top-1/2 h-px w-1.5 -translate-y-1/2 bg-white" />
        <span className="absolute right-0 top-1/2 h-px w-1.5 -translate-y-1/2 bg-white" />
      </motion.div>
      {!label ? <span className="absolute left-0 top-0 block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" /> : null}
      {label ? (
        <span className="hud absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-white">{label}</span>
      ) : null}
    </motion.div>
  );
}
