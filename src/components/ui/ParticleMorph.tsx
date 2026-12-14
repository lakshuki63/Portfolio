"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { storyStages } from "@/data/story";
import { getMusicLevel } from "@/lib/music";
import { buildShape, FLOWER_RADIUS } from "@/lib/particleShapes";

/**
 * One particle cloud that morphs between formations as the story section
 * scrolls (technique inspired by ennisz.com; shapes and story are our own).
 *
 * Each particle stores its xyz in every formation (aP0..aP4). The vertex
 * shader blends between the current pair with a per-particle delay, an arc
 * through space mid-flight and a soft idle drift.
 *
 * The loop also drives the DOM overlays (captions, stage dots) via refs, so
 * scrolling never re-renders React.
 */

const N = storyStages.length;

const vertex = /* glsl */ `
  attribute vec3 aP0;
  attribute vec3 aP1;
  attribute vec3 aP2;
  attribute vec3 aP3;
  attribute vec3 aP4;
  attribute vec4 aRand; // x: delay, y: colour pick, z: size, w: phase
  attribute float aTint0; // flower: 0 = white petal edge … 1 = deep red centre

  uniform float uFrom;
  uniform float uTo;
  uniform float uT;
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  uniform float uScatter;
  uniform float uRed;
  uniform float uBlue;
  uniform vec3 uText;
  uniform vec3 uAccent;
  uniform vec3 uAccent2;
  // flower (stage 0) placement, computed from the free space beside the text
  uniform vec3 uOff0;
  uniform float uScale0;
  uniform float uSpin0;
  uniform vec2 uTilt0;
  uniform float uW0; // how much of the current frame is the flower (0..1)
  uniform float uBeat; // music loudness 0..1 (Für Elise player)

  varying vec3 vCol;
  varying float vAlpha;

  vec3 flowerAt() {
    vec3 p = aP0;
    float c = cos(uSpin0), s = sin(uSpin0);
    p.xy = mat2(c, s, -s, c) * p.xy;            // slow turn
    float cx = cos(uTilt0.y), sx = sin(uTilt0.y);
    p.yz = mat2(cx, sx, -sx, cx) * p.yz;          // tilt with the pointer
    float cy = cos(uTilt0.x), sy = sin(uTilt0.x);
    p.xz = mat2(cy, -sy, sy, cy) * p.xz;
    // breathe with the music: inner petals lift more than outer ones
    float lift = uBeat * (0.035 + 0.05 * clamp(p.z, 0.0, 1.2));
    return p * uScale0 * (1.0 + lift) + uOff0;
  }

  vec3 shapeAt(float i) {
    if (i < 0.5) return flowerAt();
    if (i < 1.5) return aP1;
    if (i < 2.5) return aP2;
    if (i < 3.5) return aP3;
    return aP4;
  }

  void main() {
    // staggered start: each particle leaves a little earlier or later
    float t = clamp((uT - aRand.x * 0.45) / 0.55, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);

    vec3 a = shapeAt(uFrom);
    vec3 b = shapeAt(uTo);
    vec3 p = mix(a, b, t);

    // swing out through space mid-flight
    float arc = sin(t * 3.14159265);
    float ph = aRand.w * 6.2831853;
    vec3 dir = normalize(vec3(cos(ph), sin(ph * 1.7), sin(ph * 0.9)));
    p += dir * arc * uScatter * (0.5 + aRand.z);

    // idle breathing
    p += 0.035 * vec3(
      sin(uTime * 0.9 + aRand.w * 40.0),
      cos(uTime * 0.8 + aRand.w * 31.0),
      sin(uTime * 0.7 + aRand.w * 23.0)
    );

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float s = uSize * (0.55 + aRand.z * 0.9) * (1.0 + arc * 0.5);
    s *= mix(1.0, 1.3, uW0); // the flower is large; slightly bigger dots keep it full
    s *= 1.0 + uBeat * 0.35 * uW0;
    gl_PointSize = max(s * uPR * (10.0 / -mv.z), 1.5);

    float red = step(aRand.y, uRed);
    float blue = step(1.0 - uBlue, aRand.y) * (1.0 - red);
    vCol = mix(mix(uText, uAccent, red), uAccent2, blue);
    vec3 petal = mix(uText, uAccent * 0.85, smoothstep(0.15, 0.9, aTint0));
    vCol = mix(vCol, petal, uW0);
    vAlpha = 0.9 - arc * 0.3;
    vAlpha *= mix(1.0, mix(1.0, 0.7, aTint0), uW0); // petal insides a touch darker
  }
`;

const fragment = /* glsl */ `
  varying vec3 vCol;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol, a * vAlpha);
  }
`;

type Props = {
  sectionRef: React.RefObject<HTMLElement | null>;
  overlayRefs: React.RefObject<(HTMLElement | null)[]>;
  dotRefs: React.RefObject<(HTMLElement | null)[]>;
};

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export default function ParticleMorph({ sectionRef, overlayRefs, dotRefs }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const css = getComputedStyle(document.documentElement);
      await Promise.resolve();
      if (disposed) return;

      const small = window.innerWidth < 720;
      const COUNT = small ? 11000 : 22000;

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      const pr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.z = 10;

      const geo = new THREE.BufferGeometry();
      storyStages.forEach((stage, i) => {
        const { pos, tint } = buildShape(stage.shape, { count: COUNT, small });
        geo.setAttribute(`aP${i}`, new THREE.BufferAttribute(pos, 3));
        if (i === 0) {
          geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
          geo.setAttribute("aTint0", new THREE.BufferAttribute(tint ?? new Float32Array(COUNT), 1));
        }
      });
      const rnd = new Float32Array(COUNT * 4);
      for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();
      geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 4));
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);

      const col = (name: string, fb: string) => new THREE.Color(css.getPropertyValue(name).trim() || fb);
      const uniforms = {
        uFrom: { value: 1 },
        uTo: { value: 0 },
        uT: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: small ? 0.075 : 0.06 },
        uPR: { value: pr * (mount.clientHeight / 900) * 40 },
        uScatter: { value: 0 },
        uRed: { value: storyStages[0].red },
        uBlue: { value: storyStages[0].blue },
        uText: { value: col("--text", "#e3e5ea") },
        uAccent: { value: col("--accent", "#e63946") },
        uAccent2: { value: col("--accent-2", "#58a6ff") },
        uOff0: { value: new THREE.Vector3(4, 0, 0) },
        uScale0: { value: 1 },
        uSpin0: { value: 0 },
        uTilt0: { value: new THREE.Vector2() },
        uW0: { value: 1 },
        uBeat: { value: 0 },
      };

      /*
        Big flower anchored to the right edge, sitting *behind* the hero text
        (the text keeps a soft dark scrim in ParticleStory so it stays readable).
        Desktop: centred a little inside the right edge, about a screen tall.
        Phones: large and pushed right/up so the petals frame the text.
      */
      const fitFlower = () => {
        const W = mount.clientWidth;
        const H = mount.clientHeight;
        let diameter: number, cx: number, cy: number;
        if (W < 720) {
          diameter = Math.max(W * 1.3, H * 0.62);
          cx = W * 0.82;
          cy = H * 0.4;
        } else {
          diameter = Math.min(H * 1.18, W * 0.72);
          cx = W - diameter * 0.38;
          cy = H * 0.5;
        }
        const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const wpp = visH / H; // world units per CSS px at z = 0
        // cupped centre sits nearer the camera, so leave ~12% for perspective
        uniforms.uScale0.value = ((diameter / 2) * wpp) / (FLOWER_RADIUS * 1.12);
        uniforms.uOff0.value.set((cx - W / 2) * wpp, -(cy - H / 2) * wpp, 0);
      };
      fitFlower();
      const mat = new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      // --- input ---
      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const onResize = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        uniforms.uPR.value = pr * (h / 900) * 40;
        fitFlower();
      };
      window.addEventListener("resize", onResize);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(mount);

      // --- loop ---
      const clock = new THREE.Clock();
      const INTRO = 2.6; // seconds: stars gather into the flower on load
      let progress = 0; // smoothed 0..N-1
      let baseY = 0;
      const tilt = { x: 0, y: 0 };
      let beat = 0;
      const globeIdx = storyStages.findIndex((s) => s.shape === "globe");
      let raf = 0;

      const tick = () => {
        raf = requestAnimationFrame(tick);
        const time = clock.getElapsedTime();

        // scroll → target progress through the section
        const sec = sectionRef.current;
        let target = 0;
        if (sec) {
          const r = sec.getBoundingClientRect();
          const total = Math.max(1, sec.offsetHeight - window.innerHeight);
          target = Math.min(1, Math.max(0, -r.top / total)) * (N - 1);
        }
        progress += (target - progress) * 0.1;

        // overlays (always, cheap)
        overlayRefs.current?.forEach((el, k) => {
          if (!el) return;
          const dist = progress - k;
          const op = k === 0 ? 1 - smooth(0.08, 0.38, dist) : 1 - smooth(0.12, 0.4, Math.abs(dist));
          el.style.opacity = String(op);
          el.style.transform = `translate3d(0, ${(-dist * 40).toFixed(1)}px, 0)`;
          el.style.pointerEvents = op > 0.5 ? "auto" : "none";
          el.style.visibility = op < 0.01 ? "hidden" : "visible";
        });
        dotRefs.current?.forEach((el, k) => {
          if (!el) return;
          const on = 1 - smooth(0.25, 0.6, Math.abs(progress - k));
          el.style.transform = `scale(${1 + on * 0.8})`;
          el.style.opacity = String(0.35 + on * 0.65);
          el.style.backgroundColor = on > 0.5 ? "var(--accent)" : "var(--faint)";
        });

        if (!visible) return;

        // which pair of formations, and how far between them (with holds)
        const i = Math.min(N - 2, Math.floor(progress));
        const f = progress - i;
        let from = i;
        let to = i + 1;
        let t = smooth(0.18, 0.82, f);

        if (time < INTRO && progress < 0.15) {
          from = 1; // stars
          to = 0; // flower
          t = 1 - Math.pow(1 - time / INTRO, 3);
        }
        uniforms.uFrom.value = from;
        uniforms.uTo.value = to;
        uniforms.uT.value = t;
        uniforms.uTime.value = time;
        // bigger swing when leaving/entering the starfield
        const wide = from === 1 || to === 1 ? 1.6 : 0.9;
        uniforms.uScatter.value = wide;

        const a = storyStages[from];
        const b = storyStages[to];
        uniforms.uRed.value = a.red + (b.red - a.red) * t;
        uniforms.uBlue.value = a.blue + (b.blue - a.blue) * t;

        // flower: its own colours, slow turn, tilt toward the pointer
        const w0 = (from === 0 ? 1 - t : 0) + (to === 0 ? t : 0);
        uniforms.uW0.value = w0;
        beat += (getMusicLevel() - beat) * 0.18;
        uniforms.uBeat.value = beat;
        uniforms.uSpin0.value = time * 0.06;
        tilt.x += (pointer.x * 0.35 - tilt.x) * 0.05;
        tilt.y += (pointer.y * 0.3 - tilt.y) * 0.05;
        uniforms.uTilt0.value.set(tilt.x, tilt.y);

        // whole-cloud sway + pointer parallax; damped while the flower shows,
        // so it can't swing into the text. The globe turns.
        const free = 1 - w0;
        const onGlobe = 1 - Math.min(1, Math.abs(progress - globeIdx));
        baseY += ((pointer.x * 0.25 + Math.sin(time * 0.25) * 0.12) * free - baseY) * 0.05;
        const spin = (time * 0.3) % (Math.PI * 2);
        points.rotation.y = baseY + spin * onGlobe;
        points.rotation.x += (pointer.y * 0.12 * free - points.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [sectionRef, overlayRefs, dotRefs]);

  return <div ref={mountRef} aria-hidden className="absolute inset-0" />;
}
