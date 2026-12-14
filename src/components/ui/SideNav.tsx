"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { navItems, openCommandPalette } from "@/lib/nav";
import { scrollToId } from "@/lib/scroll";
import RecruiterToggle from "./RecruiterToggle";

/**
 * ennisz-style navigation: fixed vertical list on the left (≥ 720px) with an
 * active dot; a slim top bar on small screens.
 */
export default function SideNav() {
  const [active, setActive] = useState<string>("top");
  const [isMac, setIsMac] = useState(false);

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
      {/* Desktop: vertical left rail */}
      <header className="glass fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-7 !rounded-2xl px-5 py-6 min-[720px]:flex">
        <a
          href="#top"
          onClick={go("top")}
          className="font-display text-lg font-semibold tracking-tight"
          aria-label={`${profile.name}, back to top`}
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Sections" className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex items-center gap-2 py-1 text-[13px] transition-colors duration-300 ${
                  isActive ? "text-text" : "text-faint hover:text-muted"
                }`}
              >
                <span className="relative flex h-1.5 w-1.5 items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute h-1.5 w-1.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex w-fit items-center gap-2 font-mono text-[11px] text-faint transition-colors hover:text-text"
          >
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5">{kbd}</kbd>
            menu
          </button>
          <RecruiterToggle compact />
        </div>
      </header>

      {/* Mobile: top bar */}
      <header className="glass fixed inset-x-3 top-3 z-50 flex items-center justify-between !rounded-2xl px-4 py-2.5 min-[720px]:hidden">
        <a href="#top" onClick={go("top")} className="font-display text-base font-semibold">
          {profile.initials}
          <span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-4">
          <RecruiterToggle compact />
          <button
            type="button"
            onClick={openCommandPalette}
            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            menu
          </button>
        </div>
      </header>
    </>
  );
}
