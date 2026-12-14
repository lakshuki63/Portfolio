"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * A photo turned into a 3D point cloud (baked offline by
 * scripts/bake-portrait.py). Dots gather into the face the first time it
 * scrolls into view, the head turns a little toward the pointer, and dots
 * near the pointer scatter. With `still` it draws one settled frame and
 * never animates (reduced motion / recruiter mode).
 */

const vertex = /* glsl */ `
  attribute vec3 aStart;
  attribute vec4 aRand; // x: delay, y: colour pick, z: size, w: phase
  attribute float aShade;

  uniform float uGather;
  uniform float uTime;
  uniform float uSize;
  uniform float uAccentShare;
  uniform vec3 uMouse;   // pointer on the portrait plane (object space)
  uniform float uPush;
  uniform vec3 uText;
  uniform vec3 uAccent;

  varying vec3 vCol;
  varying float vAlpha;

  void main() {
    float t = clamp((uGather - aRand.x * 0.4) / 0.6, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 3.0);
    vec3 p = mix(aStart, position, t);

    // drift
    p += 0.006 * vec3(
      sin(uTime * 0.9 + aRand.w * 40.0),
      cos(uTime * 0.8 + aRand.w * 31.0),
      sin(uTime * 0.7 + aRand.w * 23.0)
    );

    // scatter away from the pointer
    vec2 d = p.xy - uMouse.xy;
    float r = length(d);
    float f = uPush * smoothstep(0.32, 0.0, r);
    p.xy += normalize(d + 1e-4) * f * 0.12;
    p.z += f * 0.25 * (aRand.z - 0.3);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(uSize * (0.6 + aRand.z * 0.8) * (6.0 / -mv.z), 1.0);

    float acc = step(aRand.y, uAccentShare);
    vCol = mix(uText, uAccent, acc);
    vAlpha = (0.35 + 0.65 * aShade) * mix(0.25, 1.0, t);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vCol;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.1, d);
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol, a * vAlpha);
  }
`;

type Props = {
  src: string;
  label: string;
  still?: boolean;
  className?: string;
};

export default function PortraitCloud({ src, label, still = false, className }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const res = await fetch(src);
      if (!res.ok || disposed) return;
      const raw = new Int16Array(await res.arrayBuffer());
      if (disposed) return;

      const small = window.innerWidth < 720;
      const COUNT = Math.min(raw.length / 4, small ? 20000 : 34000);
      const pos = new Float32Array(COUNT * 3);
      const shade = new Float32Array(COUNT);
      const start = new Float32Array(COUNT * 3);
      const rnd = new Float32Array(COUNT * 4);
      for (let i = 0; i < COUNT; i++) {
        pos[i * 3] = raw[i * 4] / 32767;
        pos[i * 3 + 1] = raw[i * 4 + 1] / 32767;
        pos[i * 3 + 2] = raw[i * 4 + 2] / 32767;
        shade[i] = raw[i * 4 + 3] / 32767;
        // start as a loose shell of dust around the head
        const a = Math.random() * Math.PI * 2;
        const b = Math.acos(Math.random() * 2 - 1);
        const r = 1.6 + Math.random() * 2.4;
        start[i * 3] = Math.sin(b) * Math.cos(a) * r;
        start[i * 3 + 1] = Math.cos(b) * r * 0.8;
        start[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r - 1;
      }
      for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
      geo.setAttribute("aShade", new THREE.BufferAttribute(shade, 1));
      geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 4));
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

      const css = getComputedStyle(document.documentElement);
      const col = (name: string, fb: string) => new THREE.Color(css.getPropertyValue(name).trim() || fb);

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
      const pr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, mount.clientWidth / mount.clientHeight, 0.1, 50);
      camera.position.z = 6;

      const uniforms = {
        uGather: { value: still ? 1 : 0 },
        uTime: { value: 0 },
        uSize: { value: 1 },
        uAccentShare: { value: 0.035 },
        uMouse: { value: new THREE.Vector3(99, 99, 0) },
        uPush: { value: 0 },
        uText: { value: col("--text", "#e3e5ea") },
        uAccent: { value: col("--accent", "#e63946") },
      };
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

      // fit: the portrait is 2 units tall (wider than tall by ~5%)
      const fit = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const visW = visH * camera.aspect;
        const s = Math.min(visH / 2.15, visW / 2.3);
        points.scale.setScalar(s);
        camera.updateProjectionMatrix();
        // dot size tracks the drawn size so density looks the same everywhere
        uniforms.uSize.value = pr * Math.max(1.4, (h * Math.min(1, s)) / 300);
      };
      fit();

      const render = () => renderer.render(scene, camera);

      if (still) {
        render();
        const onResize = () => {
          fit();
          render();
        };
        window.addEventListener("resize", onResize);
        cleanup = () => {
          window.removeEventListener("resize", onResize);
          geo.dispose();
          mat.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
        };
        return;
      }

      // --- pointer: turn the head, scatter dots under the cursor ---
      const ndc = new THREE.Vector2(9, 9);
      let inside = false;
      let lookX = 0;
      let lookY = 0;
      const onMove = (e: PointerEvent) => {
        const r = mount.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        inside = Math.abs(ndc.x) <= 1 && Math.abs(ndc.y) <= 1;
        lookX = (e.clientX / window.innerWidth) * 2 - 1;
        lookY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const onLeave = () => (inside = false);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);

      let visible = false;
      let started = -1;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.25 });
      io.observe(mount);

      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      const inv = new THREE.Matrix4();
      const clock = new THREE.Clock();
      let push = 0;
      let raf = 0;

      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const time = clock.getElapsedTime();
        if (started < 0) started = time;
        uniforms.uTime.value = time;
        uniforms.uGather.value = Math.min(1, (time - started) / 2.6);

        // gentle turn toward the pointer, plus a slow idle sway
        const ry = lookX * 0.38 + Math.sin(time * 0.35) * 0.08;
        const rx = lookY * 0.16;
        points.rotation.y += (ry - points.rotation.y) * 0.05;
        points.rotation.x += (rx - points.rotation.x) * 0.05;
        points.updateMatrixWorld();

        // pointer → object space on the portrait plane
        push += ((inside ? 1 : 0) - push) * 0.08;
        uniforms.uPush.value = push;
        if (inside) {
          ray.setFromCamera(ndc, camera);
          inv.copy(points.matrixWorld).invert();
          const local = ray.ray.clone().applyMatrix4(inv);
          if (local.intersectPlane(plane, hit)) uniforms.uMouse.value.lerp(hit, 0.3);
        }

        render();
      };
      tick();

      const onResize = () => fit();
      window.addEventListener("resize", onResize);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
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
  }, [src, still]);

  return <div ref={mountRef} role="img" aria-label={label} className={className} />;
}
