"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  Hash,
  Music,
  Pause,
  UserRoundSearch,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { music } from "@/data/music";
import { profile } from "@/data/profile";
import { useMusic } from "@/lib/music";
import { navItems, OPEN_PALETTE_EVENT } from "@/lib/nav";
import { useRecruiter } from "@/lib/recruiter";
import { scrollToId } from "@/lib/scroll";

type Command = {
  id: string;
  group: "Navigate" | "Links" | "Actions";
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
};

/** squidwardcodes-style Ctrl/Cmd + K palette. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { recruiter, toggleRecruiter } = useRecruiter();
  const { playing, toggle: toggleMusic } = useMusic();

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const commands = useMemo<Command[]>(() => {
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    return [
      ...navItems.map((n) => ({
        id: `nav-${n.id}`,
        group: "Navigate" as const,
        label: `Go to ${n.label}`,
        icon: <Hash size={15} />,
        run: () => scrollToId(n.id),
      })),
      {
        id: "github",
        group: "Links",
        label: "Open GitHub",
        hint: profile.socials.github.handle,
        icon: <ArrowUpRight size={15} />,
        run: ext(profile.socials.github.href),
      },
      {
        id: "linkedin",
        group: "Links",
        label: "Open LinkedIn",
        hint: profile.socials.linkedin.handle,
        icon: <ArrowUpRight size={15} />,
        run: ext(profile.socials.linkedin.href),
      },
      {
        id: "instagram",
        group: "Links",
        label: "Open Instagram (art)",
        hint: profile.socials.instagram.handle,
        icon: <ArrowUpRight size={15} />,
        run: ext(profile.socials.instagram.href),
      },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email",
        hint: profile.email,
        icon: <Copy size={15} />,
        run: () => {
          navigator.clipboard.writeText(profile.email).then(() => notify("Email copied"));
        },
      },
      {
        id: "music",
        group: "Actions",
        label: playing ? "Pause music" : `Play ${music.title}`,
        hint: "Beethoven",
        icon: playing ? <Pause size={15} /> : <Music size={15} />,
        run: toggleMusic,
      },
      {
        id: "recruiter",
        group: "Actions",
        label: recruiter ? "Turn recruiter mode off" : "Turn recruiter mode on",
        hint: "compact view",
        icon: recruiter ? <Briefcase size={15} /> : <UserRoundSearch size={15} />,
        run: toggleRecruiter,
      },
    ];
  }, [recruiter, toggleRecruiter, playing, toggleMusic]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  }, []);

  const runAt = (i: number) => {
    const cmd = filtered[i];
    if (!cmd) return;
    close();
    // let the dialog unmount before scrolling
    window.setTimeout(cmd.run, 60);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(index);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onMouseDown={close}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/60"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-border px-4 py-3 font-mono text-sm">
                <span className="text-accent">$</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="type a command or search…"
                  aria-label="Search commands"
                  className="w-full bg-transparent text-text outline-none placeholder:text-faint focus-visible:outline-none"
                />
                <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-faint">esc</kbd>
              </div>
              <ul className="max-h-[50vh] overflow-y-auto py-2" role="listbox">
                {filtered.length === 0 && (
                  <li className="px-4 py-6 text-center font-mono text-xs text-faint">
                    command not found: {query}
                  </li>
                )}
                {filtered.map((c, i) => {
                  const header = c.group !== lastGroup ? c.group : null;
                  lastGroup = c.group;
                  return (
                    <li key={c.id}>
                      {header && (
                        <p className="px-4 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                          {header}
                        </p>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={i === index}
                        onMouseEnter={() => setIndex(i)}
                        onClick={() => runAt(i)}
                        className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors ${
                          i === index ? "bg-bg text-text" : "text-muted"
                        }`}
                      >
                        <span className={i === index ? "text-accent" : "text-faint"}>{c.icon}</span>
                        <span className="flex-1">{c.label}</span>
                        {c.hint && <span className="font-mono text-[11px] text-faint">{c.hint}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="flex gap-4 border-t border-border px-4 py-2 font-mono text-[10px] text-faint">
                <span>↑ ↓ navigate</span>
                <span>↵ run</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-[210] -translate-x-1/2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <span className="text-accent">✓</span> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
