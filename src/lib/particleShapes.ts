/**
 * Target formations for the scroll-story particle cloud.
 * Every generator fills `count` xyz triples (world units; camera at z = 10,
 * fov 50, so the visible area is roughly 16 × 9 units on a 16:9 screen).
 */
import type { StoryShape } from "@/data/story";

type Opts = { count: number; small: boolean };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const gauss = () => {
  // Box–Muller, unit variance
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

/**
 * Dahlia: rings of pointed petals, outer ones flat and wide, inner ones
 * shorter and cupped toward the camera. Dots crowd the petal edges (bright,
 * white) and thin out inside (red), like the reference illustration.
 * Built at the origin with outer radius ≈ FLOWER_RADIUS; ParticleMorph
 * scales and places it in the free space beside the hero text.
 * Also returns a per-dot tint (0 = white edge … 1 = deep red centre).
 */
export const FLOWER_RADIUS = 2.6;

function flower({ count }: Opts) {
  const pos = new Float32Array(count * 3);
  const tint = new Float32Array(count);
  // outer → inner rings. Petals are narrow enough to leave dark gaps.
  const rings = [
    { n: 14, r0: 0.5, len: 2.1, w: 0.27, tilt: 0.1, off: 0 },
    { n: 14, r0: 0.42, len: 1.72, w: 0.26, tilt: 0.35, off: 0.5 },
    { n: 12, r0: 0.34, len: 1.34, w: 0.24, tilt: 0.62, off: 0.25 },
    { n: 10, r0: 0.26, len: 1.0, w: 0.21, tilt: 0.9, off: 0.75 },
    { n: 8, r0: 0.17, len: 0.68, w: 0.17, tilt: 1.15, off: 0.4 },
    { n: 6, r0: 0.09, len: 0.42, w: 0.13, tilt: 1.35, off: 0.1 },
  ].map((r) => ({ ...r, reach: r.len * Math.cos(r.tilt) }));
  // Each petal is hidden under the next ring up to that ring's tips:
  // only sample the part that shows.
  const sMin = rings.map((r, i) => {
    const inner = rings[i + 1];
    if (!inner) return 0;
    const covered = (inner.r0 + inner.reach) * 0.92;
    return Math.min(0.85, Math.max(0, (covered - r.r0) / r.reach));
  });
  const weights = rings.map((r, i) => r.n * r.len * r.w * (1 - sMin[i]));
  const total = weights.reduce((a, b) => a + b, 0);

  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number, tn: number;
    if (Math.random() < 0.03) {
      // tight centre bud
      const a = rand(0, Math.PI * 2);
      const r = Math.abs(gauss()) * 0.1;
      x = Math.cos(a) * r;
      y = Math.sin(a) * r;
      z = 1.05 + gauss() * 0.04;
      tn = 1;
    } else {
      let pick = Math.random() * total;
      let ri = 0;
      while (pick > weights[ri] && ri < rings.length - 1) pick -= weights[ri++];
      const R = rings[ri];
      const k = Math.floor(Math.random() * R.n);
      const s = sMin[ri] + (1 - sMin[ri]) * Math.pow(Math.random(), 0.8);
      // slight sickle curve gives the petals some life
      const th = ((k + R.off) / R.n) * Math.PI * 2 + 0.07 * s;
      const width = R.w * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.68)), 0.8);

      let v: number; // across the petal: -1 … 1
      const roll = Math.random();
      const edge = roll < 0.6;
      if (edge) v = (Math.random() < 0.5 ? -1 : 1) * (1 - Math.abs(gauss()) * 0.035);
      else if (roll < 0.66) v = gauss() * 0.03; // midrib
      else v = (Math.random() < 0.5 ? -1 : 1) * Math.sqrt(Math.random()); // fill, leaning to the edges

      const along = R.r0 + s * R.reach;
      const across = v * width;
      x = Math.cos(th) * along - Math.sin(th) * across;
      y = Math.sin(th) * along + Math.cos(th) * across;
      z = s * R.len * Math.sin(R.tilt) + (1 - Math.abs(v)) * width * 0.3 + (5 - ri) * 0.05;
      tn = edge ? 0.04 + (1 - s) * 0.35 : Math.min(1, 0.55 + (1 - s) * 0.4 + ri * 0.03);
    }
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    tint[i] = tn;
  }
  return { pos, tint };
}

/** Full-screen starfield with depth (a nod to ICARUS-X). */
function stars({ count, small }: Opts) {
  const out = new Float32Array(count * 3);
  const w = small ? 6 : 12;
  for (let i = 0; i < count; i++) {
    out[i * 3] = rand(-w, w);
    out[i * 3 + 1] = rand(-7, 7);
    out[i * 3 + 2] = rand(-10, 4);
  }
  return out;
}

/** Feed-forward network: dense node clusters + dotted connections. */
function network({ count, small }: Opts) {
  const layers = small ? [3, 5, 5, 2] : [4, 6, 6, 3];
  const spanX = small ? 3.6 : 9.5;
  const gapY = small ? 0.95 : 1.15;
  const nodes: [number, number, number][][] = layers.map((n, li) => {
    const x = -spanX / 2 + (spanX * li) / (layers.length - 1);
    return Array.from({ length: n }, (_, j) => [x, (j - (n - 1) / 2) * gapY, (li - 1.5) * 0.4] as [number, number, number]);
  });
  const edges: [number[], number[]][] = [];
  for (let l = 0; l < nodes.length - 1; l++)
    for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push([a, b]);
  const flat = nodes.flat();

  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    if (Math.random() < 0.38) {
      const n = flat[Math.floor(Math.random() * flat.length)];
      const r = small ? 0.1 : 0.14;
      x = n[0] + gauss() * r;
      y = n[1] + gauss() * r;
      z = n[2] + gauss() * r;
    } else {
      const [a, b] = edges[Math.floor(Math.random() * edges.length)];
      const t = Math.random();
      x = a[0] + (b[0] - a[0]) * t + gauss() * 0.015;
      y = a[1] + (b[1] - a[1]) * t + gauss() * 0.015;
      z = a[2] + (b[2] - a[2]) * t;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Globe of dots with two tilted orbit rings. */
function globe({ count, small }: Opts) {
  const R = small ? 1.6 : 2.5;
  const out = new Float32Array(count * 3);
  const rings = [
    { r: R * 1.35, tiltX: 1.25, tiltZ: 0.35 },
    { r: R * 1.65, tiltX: 1.05, tiltZ: -0.5 },
  ];
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    if (Math.random() < 0.66) {
      const u = rand(-1, 1);
      const th = rand(0, Math.PI * 2);
      const s = Math.sqrt(1 - u * u);
      const rr = R * (1 + gauss() * 0.01);
      x = rr * s * Math.cos(th);
      y = rr * u;
      z = rr * s * Math.sin(th);
    } else {
      const ring = rings[Math.random() < 0.55 ? 0 : 1];
      const th = rand(0, Math.PI * 2);
      const rr = ring.r + gauss() * 0.03;
      // circle in XZ, then tilt around X and Z
      let px = rr * Math.cos(th);
      let py = 0;
      let pz = rr * Math.sin(th);
      const cx = Math.cos(ring.tiltX), sx = Math.sin(ring.tiltX);
      [py, pz] = [py * cx - pz * sx, py * sx + pz * cx];
      const cz = Math.cos(ring.tiltZ), sz = Math.sin(ring.tiltZ);
      [px, py] = [px * cz - py * sz, px * sz + py * cz];
      x = px;
      y = py;
      z = pz;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** A single dry-brush stroke with bristle streaks and a little splatter. */
function brush({ count, small }: Opts) {
  const len = small ? 4.6 : 11;
  const amp = small ? 0.5 : 0.9;
  const thick = small ? 0.6 : 1.1;
  const BR = 30;
  const out = new Float32Array(count * 3);
  // deterministic per-bristle gaps → dry-brush texture
  const gap = (b: number, seg: number) => {
    const s = Math.sin(b * 127.1 + seg * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const cx = -len / 2 + len * u;
    const cy = amp * Math.sin(u * 3.4 - 1.3) - 0.2;
    const w = thick * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08)), 0.55) * (1 - 0.35 * u) + 0.05;
    let x = cx;
    let y: number;
    const b = Math.floor(Math.random() * BR);
    const splatter = Math.random() < 0.06 || gap(b, Math.floor(u * 26)) < 0.12;
    if (splatter) {
      x = cx + gauss() * 0.5;
      y = cy + gauss() * (w + 0.4);
    } else {
      y = cy + ((b + 0.5) / BR - 0.5) * 2 * w + gauss() * 0.012;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = gauss() * 0.08;
  }
  return out;
}

type Built = { pos: Float32Array; tint?: Float32Array };
const wrap = (f: (o: Opts) => Float32Array) => (o: Opts): Built => ({ pos: f(o) });

const generators: Record<StoryShape, (o: Opts) => Built> = {
  flower,
  stars: wrap(stars),
  network: wrap(network),
  globe: wrap(globe),
  brush: wrap(brush),
};

export function buildShape(shape: StoryShape, opts: Opts): Built {
  return generators[shape](opts);
}
