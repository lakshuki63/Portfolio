"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { openCommandPalette } from "@/lib/nav";
import { useCalmMode } from "@/lib/recruiter";
import { scrollToId } from "@/lib/scroll";
import TypingText from "../ui/TypingText";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitName({ word, delay, calm }: { word: string; delay: number; calm: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={calm ? false : { y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, delay: delay + i * 0.045, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Name, typing line, bio and CTAs. Used by ParticleStory and by the calm Hero. */
export function HeroContent() {
  const calm = useCalmMode();
  return (
    <div className="page-x relative z-10 pt-24 pb-28 [@media(max-height:760px)]:pt-16 [@media(max-height:760px)]:pb-8">
      <motion.p
        className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-faint"
        initial={calm ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {profile.status}
      </motion.p>

      <h1
        className="mt-6 [@media(max-height:760px)]:mt-4 font-display text-[clamp(min(3.2rem,15vw),min(11vw,17svh),9.5rem)] font-semibold leading-[0.9] tracking-[-0.035em]"
        aria-label={profile.name}
      >
        <span aria-hidden className="block">
          <SplitName word={profile.firstName} delay={0.15} calm={calm} />
        </span>
        <span aria-hidden className="block">
          <SplitName word={profile.lastName} delay={0.4} calm={calm} />
          <motion.span
            className="inline-block text-accent"
            initial={calm ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", delay: 0.95, stiffness: 300, damping: 14 }}
          >
            .
          </motion.span>
        </span>
      </h1>

      <motion.div
        initial={calm ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease }}
        className="mt-8 max-w-xl [@media(max-height:760px)]:mt-4"
      >
        <p className="min-h-[1.6em] font-mono text-sm text-muted md:text-base">
          <span className="text-accent">$ </span>
          <TypingText lines={profile.rotatingLines} />
        </p>
        <p className="mt-6 [@media(max-height:760px)]:mt-4 text-[15px] leading-relaxed text-muted">{profile.shortBio}</p>

        <div className="mt-10 [@media(max-height:760px)]:mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("work");
            }}
            className="rounded-full bg-text px-5 py-2.5 text-sm font-medium text-bg transition-transform duration-500 ease-spring hover:scale-[1.04]"
          >
            See my work
          </a>
          <a
            href="#art"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("art");
            }}
            className="rounded-full border border-border px-5 py-2.5 text-sm text-text transition-colors hover:border-accent"
          >
            …and my art
          </a>
          <button
            type="button"
            onClick={openCommandPalette}
            className="ml-1 hidden font-mono text-[11px] text-faint transition-colors hover:text-text sm:inline"
          >
            or press <kbd className="rounded border border-border bg-surface px-1.5 py-0.5">Ctrl K</kbd>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/** Static hero for reduced-motion users and recruiter mode (no particles). */
export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(230,57,70,0.14),transparent_55%)]" />
      <HeroContent />
    </section>
  );
}
