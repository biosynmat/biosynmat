"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

/** A picture that floats beside the cursor while a list row is hovered. */
export function HoverImage({ src, alt }: { src: string | null; alt: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 25, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 25, mass: 0.5 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX + 24);
      y.set(event.clientY - 110);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
      style={{ x: sx, y: sy }}
    >
      <AnimatePresence>
        {src ? (
          <motion.div
            key={src}
            className="relative h-[220px] w-[320px] overflow-hidden rounded-[1.5rem] bg-ink shadow-[0_40px_80px_-20px_rgba(6,18,26,0.6)]"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={src} alt={alt} fill sizes="320px" className="object-cover" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
