"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * The instrument frame around every public page: corner brackets, a focus rail
 * that tracks scroll depth, and live stage coordinates under the cursor.
 */
export function Hud() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const coordRef = useRef<HTMLSpanElement | null>(null);
  const zRef = useRef<HTMLSpanElement | null>(null);
  const knobRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (isAdmin) return;
    let frame = 0;
    let queued = false;
    const onMove = (e: PointerEvent) => {
      if (coordRef.current) {
        const x = (e.clientX * 0.42).toFixed(1).padStart(6, "0");
        const y = ((e.clientY + window.scrollY) * 0.42).toFixed(1).padStart(6, "0");
        coordRef.current.textContent = `X ${x} · Y ${y} µm`;
      }
    };
    let max = 1;
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    const update = () => {
      queued = false;
      const p = Math.min(1, window.scrollY / max);
      if (zRef.current) zRef.current.textContent = `Z ${(window.scrollY * 0.1).toFixed(1)} µm`;
      if (knobRef.current) knobRef.current.style.transform = `translateY(${p * 100}%)`;
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      frame = requestAnimationFrame(update);
    };
    measure();
    update();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  const corner = "fixed z-40 h-4 w-4 border-white mix-blend-difference";
  return (
    <div aria-hidden="true" className="pointer-events-none hidden text-white md:block">
      <span className={`${corner} left-3 top-3 border-l border-t`} />
      <span className={`${corner} right-3 top-3 border-r border-t`} />
      <span className={`${corner} bottom-3 left-3 border-b border-l`} />
      <span className={`${corner} bottom-3 right-3 border-b border-r`} />

      {/* focus rail */}
      <div className="fixed bottom-[22vh] left-5 top-[22vh] z-40 w-3 mix-blend-difference">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/30" />
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className="absolute left-0 h-px bg-white/50" style={{ top: `${i * 5}%`, width: i % 5 === 0 ? 12 : 6 }} />
        ))}
        <span ref={knobRef} className="absolute inset-x-0 top-0 block h-full">
          <span className="absolute -left-0.5 top-0 block h-1 w-4 -translate-y-1/2 bg-white" />
        </span>
      </div>

      <div className="hud fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 gap-6 text-white/80 mix-blend-difference">
        <span ref={coordRef}>X 0000.0 · Y 0000.0 µm</span>
        <span ref={zRef}>Z 0.0 µm</span>
      </div>
    </div>
  );
}
