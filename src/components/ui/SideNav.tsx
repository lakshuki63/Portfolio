"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { navItems, openCommandPalette } from "@/lib/nav";
import { scrollToId } from "@/lib/scroll";
import RecruiterToggle from "./RecruiterToggle";

/**
 * Slim top bar: "LH." on the left, the sections in the middle (a red dot
 * marks the current one), Ctrl K + Recruiter on the right. No box, just a
 * soft fade behind it. On desktop it appears once you scroll past the first
 * screen, so the hero stays clean; on phones it's always there, compact.
 */
export default function SideNav() {
  const [active, setActive] = useState<string>("top");
  const [isMac, setIsMac] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight * 0.4;
      let current = "top";
      for (const item of navItems) {
        if (item.id === "top") continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= mid) current = item.id;
      }
      setActive(current);
      setShown(window.scrollY > window.innerHeight * 0.6);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  const kbd = isMac ? "⌘K" : "Ctrl K";

  return (
    <>
      {/* Desktop: slim top bar */}
      <header
        inert={!shown}
        className={`fixed inset-x-0 top-0 z-50 hidden transition-[opacity,transform] duration-500 ease-out min-[1000px]:block ${
          shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        {/* soft fade so the bar reads over the background, without a box */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg/90 via-bg/55 to-transparent"
        />
        <div className="page-x relative flex h-14 items-center justify-between gap-6">
          <a
            href="#top"
            onClick={go("top")}
            className="font-display text-lg font-semibold tracking-tight"
            aria-label={`${profile.name}, back to top`}
          >
            {profile.initials}
            <span className="text-accent">.</span>
          </a>

          <nav aria-label="Sections" className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-3 py-1.5 text-[13px] transition-colors duration-300 ${
                    isActive ? "text-text" : "text-faint hover:text-muted"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-0 left-1/2 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={openCommandPalette}
              className="flex items-center gap-2 font-mono text-[11px] text-faint transition-colors hover:text-text"
            >
              <kbd className="rounded border border-border bg-surface/60 px-1.5 py-0.5">{kbd}</kbd>
              menu
            </button>
            <RecruiterToggle compact />
          </div>
        </div>
      </header>

      {/* Mobile: compact top bar */}
      <header className="fixed inset-x-0 top-0 z-50 min-[1000px]:hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-bg/90 via-bg/55 to-transparent"
        />
        <div className="relative flex h-14 items-center justify-between px-5">
          <a href="#top" onClick={go("top")} className="font-display text-base font-semibold">
            {profile.initials}
            <span className="text-accent">.</span>
          </a>
          <div className="flex items-center gap-4">
            <RecruiterToggle compact />
            <button
              type="button"
              onClick={openCommandPalette}
              className="rounded-md border border-border bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              menu
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
