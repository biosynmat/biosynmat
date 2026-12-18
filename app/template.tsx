"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/** Every page change is an aperture opening onto a new specimen, racked from blur into focus. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const radius = useMotionValue(0);
  const [open, setOpen] = useState(false);
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${radius}vmax, black calc(${radius}vmax + 1px))`;

  useEffect(() => {
    if (reduce || isAdmin) return;
    radius.set(0);
    setOpen(false);
    const controls = animate(radius, 110, {
      duration: 1.1,
      ease: [0.65, 0, 0.35, 1],
      delay: 0.05,
      onComplete: () => setOpen(true),
    });
    return () => controls.stop();
  }, [pathname, radius, reduce, isAdmin]);

  if (reduce || isAdmin) return <>{children}</>;

  return (
    <>
      {open ? null : (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[95] bg-void"
          style={{ WebkitMaskImage: mask, maskImage: mask }}
        />
      )}
      <motion.div
        initial={{ filter: "blur(18px)", scale: 1.04 }}
        animate={{ filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => {
          // leave no filter/transform behind: it would break position: sticky and fixed children
          const el = document.getElementById("page-focus");
          if (el) {
            el.style.filter = "";
            el.style.transform = "";
          }
        }}
        id="page-focus"
      >
        {children}
      </motion.div>
    </>
  );
}
