/**
 * Geometry for the "travelling through the universe" background.
 * Everything lives in a repeating tunnel of length L along -z; the shader
 * wraps z, so flying forward never runs out of space.
 *
 * Per dot:
 *   position  centre (x, y, z) of the thing the dot belongs to
 *   aLocal    offset from that centre (flowers/blossoms spin around it)
 *   aColor    rgb
 *   aMeta     x: trail index (stars draw a short dotted streak)
 *             y: dot size, z: spin speed, w: phase
 */
import { buildShape, FLOWER_RADIUS } from "./particleShapes";

export const TUNNEL_L = 60;

const hex = (h: string): [number, number, number] => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const gauss = () => {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

type Palette = { text: string; accent: string; accent2: string };

export function buildUniverse(small: boolean, pal: Palette) {
  const L = TUNNEL_L;
  const P = {
    white: hex(pal.text),
    red: hex(pal.accent),
    blue: hex(pal.accent2),
    mint: hex("#3ddc97"),
    amber: hex("#f5a524"),
    pink: hex("#ff6b9a"),
    leaf: hex("#2fbf71"),
    leafDark: hex("#1f8f55"),
  };
  const k = small ? 0.5 : 1; // density

  const pos: number[] = [];
  const loc: number[] = [];
  const col: number[] = [];
  const meta: number[] = [];
  const push = (
    c: [number, number, number],
    l: [number, number, number],
    rgb: [number, number, number],
    trail: number,
    size: number,
    spin = 0,
    phase = Math.random() * 6.283,
  ) => {
    pos.push(...c);
    loc.push(...l);
    col.push(...rgb);
    meta.push(trail, size, spin, phase);
  };

  // 1. stars with short dotted trails
  const starCols = [P.white, P.white, P.white, P.blue, P.red, P.mint, P.amber, P.pink];
  for (let i = 0; i < 2600 * k; i++) {
    let x = rand(-15, 15);
    let y = rand(-9, 9);
    if (Math.abs(x) < 1.2 && Math.abs(y) < 0.9) {
      x *= 4;
      y *= 4;
    }
    const z = rand(-L, 0);
    const c = pick(starCols);
    const size = rand(0.6, 1.5);
    for (let t = 0; t < 4; t++) push([x, y, z], [0, 0, 0], c, t, size * (1 - t * 0.15));
  }

  // 2. flowers, small and big, scattered around the flight path
  const flowerShape = buildShape("flower", { count: 1400, small: false });
  const fp = flowerShape.pos;
  const ft = flowerShape.tint!;
  const flowerPals: [[number, number, number], [number, number, number]][] = [
    [P.white, P.red],
    [P.pink, P.red],
    [P.white, P.pink],
    [P.amber, P.red],
    [P.white, P.blue],
  ];
  const FL = Math.round(16 * (small ? 0.6 : 1));
  for (let f = 0; f < FL; f++) {
    const big = Math.random() < 0.3;
    const radius = big ? rand(2.2, 3.4) : rand(0.8, 1.6);
    const a = rand(0, Math.PI * 2);
    const dist = rand(small ? 2.5 : 4.5, small ? 6 : 11);
    const c: [number, number, number] = [Math.cos(a) * dist * 1.3, Math.sin(a) * dist * 0.8, rand(-L, 0)];
    const [edge, inner] = pick(flowerPals);
    const n = Math.round((big ? 1600 : 650) * k);
    const s = radius / FLOWER_RADIUS;
    const spin = rand(0.08, 0.25) * (Math.random() < 0.5 ? -1 : 1);
    const tiltX = rand(-0.5, 0.5);
    for (let i = 0; i < n; i++) {
      const j = Math.floor(Math.random() * (fp.length / 3));
      const t = ft[j];
      const lx = fp[j * 3] * s;
      const ly = fp[j * 3 + 1] * s * Math.cos(tiltX);
      const lz = fp[j * 3 + 2] * s;
      const rgb: [number, number, number] = [
        edge[0] + (inner[0] - edge[0]) * t,
        edge[1] + (inner[1] - edge[1]) * t,
        edge[2] + (inner[2] - edge[2]) * t,
      ];
      push(c, [lx, ly, lz], rgb, 0, (big ? 1.15 : 0.9) * rand(0.7, 1.2), spin, 0);
    }
  }

  // 3. creepers: vines twisting around the flight path, with leaves + blossoms
  const VINES = small ? 3 : 6;
  for (let v = 0; v < VINES; v++) {
    const th0 = (v / VINES) * Math.PI * 2 + rand(-0.3, 0.3);
    const R = small ? rand(4, 5.5) : rand(6.6, 8.2);
    const ph1 = rand(0, 6.283);
    const ph2 = rand(0, 6.283);
    // periodic in z so the wrap is seamless
    const at = (z: number) => {
      const th = th0 + 0.45 * Math.sin((2 * Math.PI * 2 * z) / L + ph1);
      const r = R + 0.7 * Math.sin((2 * Math.PI * 3 * z) / L + ph2);
      return [Math.cos(th) * r * 1.25, Math.sin(th) * r * 0.85] as const;
    };
    // stem
    for (let i = 0; i < 1100 * k; i++) {
      const z = rand(-L, 0);
      const [x, y] = at(z);
      push([x + gauss() * 0.04, y + gauss() * 0.04, z], [0, 0, 0], Math.random() < 0.7 ? P.leaf : P.leafDark, 0, rand(0.6, 1.0));
    }
    // leaves and the occasional blossom
    const LEAVES = 30;
    for (let i = 0; i < LEAVES; i++) {
      const z = -(i / LEAVES) * L + rand(-0.6, 0.6);
      const [x, y] = at(z);
      const out = Math.atan2(y, x) + (i % 2 ? 0.9 : -0.9) + rand(-0.3, 0.3);
      const blossom = Math.random() < 0.18;
      if (blossom) {
        // five-petal blossom
        const bc = pick([P.pink, P.white, P.amber]);
        const r0 = rand(0.25, 0.4);
        for (let d = 0; d < 70 * k; d++) {
          const petal = Math.floor(Math.random() * 5);
          const a = (petal / 5) * Math.PI * 2;
          const s = Math.random();
          const w = Math.sin(Math.PI * s) * 0.45 * (Math.random() < 0.6 ? (Math.random() < 0.5 ? -1 : 1) : rand(-1, 1));
          const lx = Math.cos(a) * s * r0 - Math.sin(a) * w * r0;
          const ly = Math.sin(a) * s * r0 + Math.cos(a) * w * r0;
          push([x, y, z], [lx, ly, 0], s < 0.2 ? P.amber : bc, 0, rand(0.6, 1.0), 0.3, 0);
        }
      } else {
        const len = rand(0.45, 0.85);
        for (let d = 0; d < 55 * k; d++) {
          const s = Math.random();
          const w = Math.sin(Math.PI * Math.pow(s, 0.8)) * 0.32 * len;
          const edge = Math.random() < 0.65;
          const across = edge ? (Math.random() < 0.5 ? -w : w) : (Math.random() < 0.3 ? 0 : rand(-w, w));
          const lx = Math.cos(out) * s * len - Math.sin(out) * across;
          const ly = Math.sin(out) * s * len + Math.cos(out) * across;
          push([x, y, z], [lx, ly, rand(-0.03, 0.03)], edge ? P.leaf : P.leafDark, 0, rand(0.6, 0.95), 0, 0);
        }
      }
    }
  }

  return {
    count: pos.length / 3,
    position: new Float32Array(pos),
    local: new Float32Array(loc),
    color: new Float32Array(col),
    meta: new Float32Array(meta),
  };
}
