"use client";

import { useEffect, useState } from "react";

/**
 * Phones and tablets get a lighter version of the animated visuals: fewer pixels,
 * fewer frames and no scroll-linked parallax, so scrolling stays smooth.
 */
export function isLiteDevice() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
}

export function useLiteDevice() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const update = () => setLite(isLiteDevice());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return lite;
}
