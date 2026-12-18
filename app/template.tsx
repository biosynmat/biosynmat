"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Each navigation lifts a membrane curtain off the new page. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (reduce || isAdmin) return <>{children}</>;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="route-curtain pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink"
        initial={{ clipPath: "ellipse(150% 150% at 50% 100%)" }}
        animate={{ clipPath: "ellipse(150% 0% at 50% 0%)" }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
      >
        <motion.span
          className="font-display text-5xl italic text-glow sm:text-7xl"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.4, ease: "easeIn" }}
        >
          BioSynMat
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
