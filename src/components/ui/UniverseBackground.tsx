"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getMusicLevel } from "@/lib/music";
import { buildUniverse, TUNNEL_L } from "@/lib/universeField";

/**
 * Fixed backdrop behind every section after the scroll story: you fly
 * forward through space, past stars, flowers and
 * creeper vines. Time moves you slowly; scrolling moves you faster (and
 * backwards when you scroll up). Fades in as the story section leaves.
 */

const vertex = /* glsl */ `
  attribute vec3 aLocal;
  attribute vec3 aColor;
  attribute vec4 aMeta;

  uniform float uTravel;
  uniform float uStreak;
  uniform float uTime;
  uniform float uL;
  uniform float uPR;
  uniform float uBeat;

  varying vec3 vCol;
  varying float vAlpha;

  void main() {
    float z = mod(position.z + uTravel, uL) - uL;     // wrap: -L … 0
    z -= aMeta.x * uStreak;                             // star trails point back
    float a = uTime * aMeta.z + aMeta.w;
    float c = cos(a), s = sin(a);
    vec3 l = aLocal;
    l.xy = mat2(c, s, -s, c) * l.xy;                   // flowers + blossoms turn
    l *= 1.0 + uBeat * 0.12 * step(0.001, abs(aMeta.z));
    vec3 p = vec3(position.xy, z) + l;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float fade = smoothstep(-uL, -uL * 0.7, z) * smoothstep(-0.4, -3.5, z);
    gl_PointSize = clamp(aMeta.y * uPR * (12.0 / -mv.z), 1.0, 14.0);
    vCol = aColor;
    vAlpha = fade * (1.0 - aMeta.x * 0.24);
  }
`;

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vCol;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.08, d) * vAlpha * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol, a);
  }
`;

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export default function UniverseBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const css = getComputedStyle(document.documentElement);
    const v = (n: string, fb: string) => css.getPropertyValue(n).trim() || fb;
    const small = window.innerWidth < 720;
    const data = buildUniverse(small, {
      text: v("--text", "#e3e5ea"),
      accent: v("--accent", "#e63946"),
      accent2: v("--accent-2", "#58a6ff"),
    });

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    const pr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(data.position, 3));
    geo.setAttribute("aLocal", new THREE.BufferAttribute(data.local, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(data.color, 3));
    geo.setAttribute("aMeta", new THREE.BufferAttribute(data.meta, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -TUNNEL_L / 2), 200);

    const uniforms = {
      uTravel: { value: 0 },
      uStreak: { value: 0.15 },
      uTime: { value: 0 },
      uL: { value: TUNNEL_L },
      uPR: { value: pr * (window.innerHeight / 900) * 4.2 },
      uOpacity: { value: 0 },
      uBeat: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(geo, mat));

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      uniforms.uPR.value = pr * (window.innerHeight / 900) * 4.2;
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let lastScroll = window.scrollY;
    let travel = 0;
    let vel = 0;
    let beat = 0;
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;

      // only after the scroll story has left the screen
      const story = document.getElementById("top");
      const bottom = story ? story.getBoundingClientRect().bottom : 0;
      const opacity = 1 - smooth(0, window.innerHeight * 0.7, bottom);
      mount.style.opacity = String(opacity);
      if (opacity < 0.01) {
        lastScroll = window.scrollY;
        return;
      }

      const sy = window.scrollY;
      const dScroll = sy - lastScroll;
      lastScroll = sy;
      vel += (dScroll - vel) * 0.15;

      travel += dt * 1.4 + vel * 0.02;
      uniforms.uTravel.value = travel;
      uniforms.uStreak.value = 0.12 + Math.min(Math.abs(vel) * 0.03, 1.4);
      uniforms.uTime.value = time;
      uniforms.uOpacity.value = 0.95;
      beat += (getMusicLevel() - beat) * 0.15;
      uniforms.uBeat.value = beat;

      // drift the view a little: pointer parallax + a slow roll
      camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.03;
      camera.position.y += (-pointer.y * 0.5 - camera.position.y) * 0.03;
      camera.rotation.z = Math.sin(time * 0.05) * 0.08;
      camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, -20);
      camera.rotation.z = Math.sin(time * 0.05) * 0.08;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ opacity: 0 }}
    />
  );
}
