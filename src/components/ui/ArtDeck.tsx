"use client";

import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Artwork } from "@/data/art";
import { useCalmMode } from "@/lib/recruiter";

type Props = {
  artworks: Artwork[];
  onOpen: (index: number) => void;
};

/** A small fixed tilt per card, so the stack looks hand-dealt (same on every visit). */
const tiltOf = (i: number) => (((i * 37) % 11) - 5) * 1.3;

/**
 * The paintings as a deck of cards. Stacked, the top card is in front with
 * the rest peeking out behind it. Hovering (or tabbing into) the deck fans the
 * cards out in an arc; the card under the pointer lifts. Click a card to open
 * it full screen. The arrows (or a swipe on the top card) deal the next card.
 */
export default function ArtDeck({ artworks, onOpen }: Props) {
  const calm = useCalmMode();
  const n = artworks.length;
  const [order, setOrder] = useState(() => artworks.map((_, i) => i)); // order[0] is on top
  const [fanned, setFanned] = useState(false);
  const [lifted, setLifted] = useState(-1);
  const [dealt, setDealt] = useState<{ id: number; dir: 1 | -1 } | null>(null);
  const dragged = useRef(false); // a swipe shouldn't also count as a click

  const next = () => {
    setDealt({ id: order[0], dir: 1 });
    setOrder((o) => [...o.slice(1), o[0]]);
  };
  const prev = () => {
    setDealt({ id: order[n - 1], dir: -1 });
    setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]);
  };

  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 170, damping: 22, mass: 0.9 };

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative h-[330px] w-full max-w-[760px] md:h-[400px]"
        onPointerEnter={(e) => e.pointerType === "mouse" && setFanned(true)}
        onPointerLeave={() => {
          setFanned(false);
          setLifted(-1);
        }}
        onFocus={() => setFanned(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setFanned(false);
            setLifted(-1);
          }
        }}
      >
        {artworks.map((art, id) => {
          const depth = order.indexOf(id); // 0 = top of the deck
          const isTop = depth === 0;
          const label = [art.title, art.medium, art.year].filter(Boolean).join(", ");

          // stacked: cards behind peek out a little, each with its own tilt
          const shown = Math.min(depth, 4);
          const stack = {
            x: shown * 10,
            y: shown * -4,
            rotate: isTop ? tiltOf(id) * 0.35 : tiltOf(id) + shown * 2.5,
            scale: 1 - shown * 0.025,
            opacity: depth > 5 ? 0 : 1,
          };
          // fanned: an arc around a point far below the deck, top card in the middle
          const slot = (depth + Math.floor(n / 2)) % n; // put the top card at the centre
          const t = slot / (n - 1) - 0.5;
          const fan = {
            x: t * 40,
            y: lifted === id ? -36 : Math.abs(t) * 30,
            rotate: t * 64,
            scale: lifted === id ? 1.08 : 1,
            opacity: 1,
          };
          const target = fanned ? fan : stack;

          // the card just dealt swings out to the side before tucking in behind (or coming back on top)
          const isDealt = !calm && !fanned && dealt?.id === id;
          const animate = isDealt
            ? {
                x: [0, dealt!.dir * 250, target.x],
                y: [0, -30, target.y],
                rotate: [0, dealt!.dir * 16, target.rotate],
                scale: [1, 1, target.scale],
                opacity: [1, 1, target.opacity],
              }
            : target;

          const z = fanned ? (lifted === id ? 100 : slot + 10) : n - depth + 10;

          return (
            <motion.button
              key={art.src}
              type="button"
              aria-label={`Open ${label}`}
              onClick={() => {
                if (dragged.current) {
                  dragged.current = false;
                  return;
                }
                onOpen(id);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLifted(id)}
              onFocus={() => setLifted(id)}
              drag={isTop && !fanned && !calm ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragStart={() => {
                dragged.current = true;
              }}
              onDragEnd={(_: unknown, info: PanInfo) => {
                if (info.offset.x < -70) next();
                else if (info.offset.x > 70) prev();
              }}
              initial={false}
              animate={animate}
              transition={isDealt ? { duration: 0.75, times: [0, 0.45, 1], ease: [0.16, 1, 0.3, 1] } : spring}
              onAnimationComplete={() => isDealt && setDealt(null)}
              style={{ zIndex: z, transformOrigin: "50% 150%" }}
              className="absolute left-1/2 top-6 -ml-[95px] flex h-[270px] w-[190px] cursor-pointer touch-pan-y flex-col overflow-hidden rounded-[18px] border-2 border-text/85 bg-surface text-left shadow-[0_24px_50px_-18px_rgba(0,0,0,0.85)] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:-ml-[105px] md:h-[300px] md:w-[210px]"
            >
              <span className="relative block h-[64%] w-full overflow-hidden bg-bg">
                <Image
                  src={art.src}
                  alt=""
                  fill
                  sizes="220px"
                  placeholder="blur"
                  blurDataURL={art.blur}
                  draggable={false}
                  className="object-cover"
                />
                <span className="glass absolute left-2.5 top-2.5 !rounded-full px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-text/85">
                  {String(id + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="relative block flex-1 border-t border-text/10 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--accent)_14%,var(--surface))_0%,var(--surface)_55%)] px-4 py-3.5">
                <span className="block font-display text-[16px] font-semibold leading-tight text-text md:text-[17px]">
                  {art.title}
                </span>
                <span className="mt-1.5 block font-mono text-[10px] leading-snug text-faint">
                  {[art.medium, art.year].filter(Boolean).join(" · ")}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* deal controls */}
      <div className="mt-2 flex items-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous painting"
          className="glass inline-flex h-10 w-10 items-center justify-center !rounded-full text-muted transition-colors hover:text-text"
        >
          <ChevronLeft size={17} />
        </button>
        <p className="min-w-[9ch] text-center font-mono text-[11px] tracking-[0.2em] text-faint" aria-live="polite">
          <span className="text-text">{String(order[0] + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={next}
          aria-label="Next painting"
          className="glass inline-flex h-10 w-10 items-center justify-center !rounded-full text-muted transition-colors hover:text-text"
        >
          <ChevronRight size={17} />
        </button>
      </div>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
        <span className="[@media(hover:none)]:hidden">hover to fan the deck · click a card to view it</span>
        <span className="hidden [@media(hover:none)]:inline">swipe to deal · tap a card to view it</span>
      </p>
    </div>
  );
}
