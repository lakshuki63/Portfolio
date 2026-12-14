import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Smooth-scroll to a section id (falls back to native scroll). */
export function scrollToId(id: string) {
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(id === "top" ? 0 : el, { offset: 0, duration: 1.4 });
  } else {
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else el.scrollIntoView({ behavior: "smooth" });
  }
}

/** The live Lenis instance, e.g. to pause smooth scroll under a modal. */
export function getLenis() {
  return lenis;
}
