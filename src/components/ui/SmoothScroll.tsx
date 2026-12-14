"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useCalmMode } from "@/lib/recruiter";
import { setLenis } from "@/lib/scroll";

export default function SmoothScroll() {
  const calm = useCalmMode();

  useEffect(() => {
    if (calm) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [calm]);

  return null;
}
