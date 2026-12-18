"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isLiteDevice } from "@/lib/device";

/**
 * Animated SVG (SMIL) repaints the whole drawing on every tick, even off screen.
 * This pauses it while it is out of view, and on phones also while the page scrolls.
 */
export function SvgAutoPause({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const svg = ref.current?.querySelector("svg");
    if (!svg) return;
    const lite = isLiteDevice();
    let inView = false;
    let scrolling = false;
    let timer = 0;
    const apply = () => {
      if (inView && !scrolling) svg.unpauseAnimations();
      else svg.pauseAnimations();
    };
    apply();
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      apply();
    });
    io.observe(svg);
    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        apply();
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrolling = false;
        apply();
      }, 180);
    };
    if (lite) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
