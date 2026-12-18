"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A small eyepiece that trails the cursor and shows a preview image while a row is hovered. */
export function FollowLens({ src, label }: { src: string | null; label?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  if (!fine) return null;

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60]" style={{ x: sx, y: sy }}>
      <AnimatePresence>
        {src ? (
          <motion.div
            key={src}
            className="absolute left-8 top-[-7.5rem] h-60 w-60 overflow-hidden rounded-full bg-void shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/30"
            initial={{ scale: 0.3, opacity: 0, filter: "blur(12px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            exit={{ scale: 0.3, opacity: 0, filter: "blur(12px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={src} alt="" fill sizes="240px" className="object-cover" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full mix-blend-difference">
              <line x1="50" y1="42" x2="50" y2="58" stroke="white" strokeWidth="0.4" />
              <line x1="42" y1="50" x2="58" y2="50" stroke="white" strokeWidth="0.4" />
              <circle cx="50" cy="50" r="48.5" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="0.4" />
            </svg>
            {label ? <span className="hud absolute bottom-6 left-1/2 -translate-x-1/2 text-white mix-blend-difference">{label}</span> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
