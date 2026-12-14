"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { storyStages } from "@/data/story";
import { scrollToId } from "@/lib/scroll";
import { HeroContent } from "./Hero";

const ParticleMorph = dynamic(() => import("../ui/ParticleMorph"), { ssr: false });

/**
 * Hero + scroll story. The section is several screens tall; its inner stage
 * is sticky, so the page scrolls normally while the particle cloud morphs
 * through the formations in data/story.ts.
 */
export default function ParticleStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLElement | null)[]>([]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative"
      style={{ height: `${100 + (storyStages.length - 1) * 100}svh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,rgba(230,57,70,0.10),transparent_60%)]" />

        <ParticleMorph sectionRef={sectionRef} overlayRefs={overlayRefs} dotRefs={dotRefs} />

        {/* stage 0: the hero text */}
        <div
          ref={(el) => {
            overlayRefs.current[0] = el;
          }}
          className="absolute inset-0 flex items-center will-change-transform"
        >
          {/* scrim: the flower sits behind the text, this keeps the text readable */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,13,0.35),rgba(10,10,13,0.7)_45%,rgba(10,10,13,0.35))] min-[720px]:bg-[linear-gradient(90deg,rgba(10,10,13,0.92)_0%,rgba(10,10,13,0.78)_30%,rgba(10,10,13,0.35)_52%,transparent_68%)]"
          />
          <HeroContent />
        </div>

        {/* stages 1..n: one centred line each (ennisz rhythm) */}
        {storyStages.slice(1).map((s, i) => (
          <div
            key={s.shape}
            ref={(el) => {
              overlayRefs.current[i + 1] = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 will-change-transform"
          >
            <div className="max-w-2xl rounded-2xl px-6 py-4 text-center [background:radial-gradient(closest-side,rgba(10,10,13,0.75),transparent)] data-[note=true]:px-10 data-[note=true]:py-8 data-[note=true]:[background:radial-gradient(closest-side,rgba(10,10,13,0.85)_55%,transparent)]" data-note={Boolean(s.note)}>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{s.label}</p>
              <p className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight text-text md:text-4xl">
                {s.line}
              </p>
              {s.note && <StoryNote text={s.note} />}
            </div>
          </div>
        ))}

        {/* stage indicator */}
        <ol aria-hidden className="absolute right-6 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-3 md:right-10">
          {storyStages.map((s, i) => (
            <li
              key={s.shape}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className="h-1.5 w-1.5 rounded-full bg-faint transition-colors"
            />
          ))}
        </ol>

      </div>
    </section>
  );
}

/** The smaller second line; "TarTal" links to the project in the Work section. */
function StoryNote({ text }: { text: string }) {
  const [before, after] = text.split("TarTal");
  return (
    <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-[17px]">
      {before}
      {after !== undefined && (
        <>
          <button
            type="button"
            onClick={() => scrollToId("work")}
            className="pointer-events-auto font-medium text-text underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            TarTal
          </button>
          {after}
        </>
      )}
    </p>
  );
}
