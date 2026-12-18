"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A membrane-like cursor: a crisp dot plus a lagging, breathing ring that swells
 * over interactive elements and shows a label from `data-cursor="View"`.
 * Only on fine pointers and when motion is allowed.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const isAdmin = usePathname().startsWith("/admin");

  useEffect(() => {
    if (isAdmin) {
      setEnabled(false);
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    let frame = 0;
    let visible = false;

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        ring.x = target.x;
        ring.y = target.y;
        dotRef.current?.style.setProperty("opacity", "1");
        ringRef.current?.style.setProperty("opacity", "1");
      }
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor], input, textarea, select, label",
      );
      setHovering(Boolean(el));
      setLabel(el?.dataset.cursor ?? "");
    };
    const onLeave = () => {
      visible = false;
      dotRef.current?.style.setProperty("opacity", "0");
      ringRef.current?.style.setProperty("opacity", "0");
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const speed = Math.min(Math.hypot(dx, dy) / 60, 0.45);
      const angle = Math.atan2(dy, dx);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${1 + speed}, ${1 - speed * 0.6})`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isAdmin]);

  if (!enabled) return null;

  const size = label ? 88 : hovering ? 64 : 36;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] opacity-0 mix-blend-difference transition-opacity duration-300"
      >
        <div
          className="flex items-center justify-center rounded-full border border-white transition-[width,height,background-color] duration-300 ease-out"
          style={{
            width: pressed ? size * 0.8 : size,
            height: pressed ? size * 0.8 : size,
            backgroundColor: hovering ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
            borderStyle: hovering ? "solid" : "dashed",
          }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[201] flex items-center justify-center opacity-0 transition-opacity duration-300"
      >
        <span
          className={`block rounded-full bg-teal-300 transition-all duration-300 ${hovering ? "h-0 w-0" : "h-2 w-2"}`}
        />
        {label ? (
          <span className="absolute whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink">
            {label}
          </span>
        ) : null}
      </div>
    </>
  );
}
