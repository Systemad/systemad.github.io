/**
 * Material 3 Expressive Shape Library helpers.
 * Generates smooth parametric SVG paths in a 0..100 viewBox.
 */

export type M3ShapeName = 'cookie9' | 'clover4' | 'sunny' | 'softBurst' | 'flower5' | 'cookie6' | 'squircle';

function polarPath(points: number, radiusFn: (theta: number) => number): string {
  const cx = 50;
  const cy = 50;
  const coords: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const theta = (i / points) * Math.PI * 2 - Math.PI / 2;
    const r = radiusFn(theta);
    coords.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
  }
  return (
    coords
      .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
      .join(' ') + ' Z'
  );
}

export const M3_SHAPES: Record<M3ShapeName, string> = {
  cookie9: polarPath(96, (t) => 43 + 4.2 * Math.cos(9 * t)),
  cookie6: polarPath(96, (t) => 43 + 5.2 * Math.cos(6 * t)),
  clover4: polarPath(96, (t) => 40 + 8.5 * Math.cos(4 * t)),
  flower5: polarPath(96, (t) => 41 + 7.2 * Math.cos(5 * t)),
  sunny: polarPath(120, (t) => 42 + 6 * Math.cos(12 * t)),
  softBurst: polarPath(120, (t) => 43 + 4.8 * Math.cos(10 * t)),
  squircle: polarPath(96, (t) => {
    const c = Math.abs(Math.cos(t));
    const s = Math.abs(Math.sin(t));
    const n = 4.2;
    return 46 / Math.pow(Math.pow(c, n) + Math.pow(s, n), 1 / n);
  }),
};
