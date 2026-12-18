/**
 * Pre-rendered glow sprites. Creating a radial gradient per particle per frame is
 * the single most expensive thing a canvas can do; stamping a cached bitmap is cheap.
 */
type RGB = readonly [number, number, number];

const cache = new Map<string, HTMLCanvasElement>();

function sprite(c: RGB) {
  const key = c.join(",");
  let s = cache.get(key);
  if (!s) {
    s = document.createElement("canvas");
    s.width = s.height = 64;
    const g = s.getContext("2d")!;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, `rgba(${key},1)`);
    grad.addColorStop(0.4, `rgba(${key},0.3)`);
    grad.addColorStop(1, `rgba(${key},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    cache.set(key, s);
  }
  return s;
}

export function drawGlow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: RGB, a: number) {
  if (r < 0.5 || a < 0.004) return;
  ctx.globalAlpha = Math.min(1, a);
  ctx.drawImage(sprite(c), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
