/**
 * Shared "is the page scrolling right now?" flag. Decorative canvases slow down while the
 * page moves, so the browser can spend its frame budget on a smooth scroll instead.
 */
let lastScroll = -1e9;
let attached = false;

function attach() {
  if (attached || typeof window === "undefined") return;
  attached = true;
  window.addEventListener(
    "scroll",
    () => {
      lastScroll = performance.now();
    },
    { passive: true, capture: true },
  );
}

export function isScrolling(now = performance.now()) {
  attach();
  return now - lastScroll < 160;
}
