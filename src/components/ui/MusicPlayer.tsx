"use client";

import { Pause, Play } from "lucide-react";
import { music } from "@/data/music";
import { useMusic } from "@/lib/music";

/** "Now playing" pill (squidwardcodes-style), bottom-right. */
export default function MusicPlayer() {
  const { playing, progress, toggle } = useMusic();

  return (
    <div className="fixed bottom-4 right-4 z-50 min-[720px]:bottom-8 min-[720px]:right-8">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause ${music.title}` : `Play ${music.title} by ${music.composer}`}
        className="glass group flex items-center gap-3 overflow-hidden !rounded-full py-2 pl-2 pr-4 transition-colors hover:border-accent/60"
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            playing ? "bg-accent text-bg" : "bg-bg text-muted group-hover:text-text"
          }`}
        >
          {playing ? <Pause size={13} /> : <Play size={13} className="translate-x-[1px]" />}
        </span>

        {/* equaliser bars */}
        <span aria-hidden className="flex h-3.5 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-[2px] rounded-full bg-accent"
              style={{
                height: playing ? undefined : "30%",
                animation: playing ? `eq 1.${2 + i}s ease-in-out ${i * 0.15}s infinite` : "none",
              }}
            />
          ))}
        </span>

        <span className="hidden text-left leading-tight sm:block">
          <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
            {playing ? "Now playing" : "Play my favourite"}
          </span>
          <span className="block text-[12px] text-text">
            {music.title} <span className="text-faint">· Beethoven</span>
          </span>
        </span>

        {/* progress */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-border">
          <span className="block h-full bg-accent transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
        </span>
      </button>
    </div>
  );
}
