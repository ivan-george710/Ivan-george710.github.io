export type ThreadPoint = { x: number; y: number; distance: number };

// One continuous Catmull–Rom spine. The returning bend is a loop, not another trail.
const desktop = [[.035, 0], [.42, .12], [.52, .27], [.78, .39], [.95, .48], [.97, .61], [.83, .57], [.9, .5], [.97, .62], [.92, .75], [.17, .91]];
const mobile = [[.035, 0], [.07, .18], [.035, .31], [.93, .44], [.965, .58], [.93, .72], [.965, .83], [.06, .95]];
const mod = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor;
const curve = (a: number, b: number, c: number, d: number, t: number) =>
  .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);

export function threadPoint(distance: number, width: number, compact: boolean): ThreadPoint {
  const points = compact ? mobile : desktop;
  const period = compact ? 1900 : 2400;
  const cycle = Math.floor(distance / period);
  const position = mod(distance, period) / period * points.length;
  const index = Math.floor(position);
  const at = (offset: number) => {
    const n = index + offset;
    const point = points[mod(n, points.length)];
    return [point[0], point[1] + cycle + Math.floor(n / points.length)];
  };
  const [a, b, c, d] = [at(-1), at(0), at(1), at(2)];
  return { x: curve(a[0], b[0], c[0], d[0], position - index) * width,
    y: curve(a[1], b[1], c[1], d[1], position - index) * period, distance };
}

/** Smooth leading edge, long fading wake, and no discontinuity at the repeating pulse seam. */
export function threadLight(distance: number, seconds: number): number {
  const flow = seconds * 48 + Math.sin(seconds * .19) * 24 + Math.sin(seconds * .071) * 44;
  const wake = mod(flow - distance, 1180) / 1180;
  const ease = (value: number) => { const t = Math.max(0, Math.min(1, value)); return t * t * (3 - 2 * t); };
  return Math.exp(-wake * 3.5) * ease(wake / .045) * ease((1 - wake) / .1);
}
