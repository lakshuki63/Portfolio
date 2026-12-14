"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { artStatement, artworks } from "@/data/art";
import { profile } from "@/data/profile";
import { useCalmMode } from "@/lib/recruiter";
import ArtDeck from "../ui/ArtDeck";
import Reveal from "../ui/Reveal";

// The viewer's code loads only when a painting is first opened.
const ArtLightbox = dynamic(() => import("../ui/ArtLightbox"), { ssr: false });

/**
 * Act two: the paintings as a fanning card deck (see ArtDeck);
 * clicking a card opens the full-screen viewer.
 */
export default function ArtGallery() {
  const calm = useCalmMode();
  const [open, setOpen] = useState(-1);
  const [viewerReady, setViewerReady] = useState(false);
  // the viewer focuses itself on open, which makes the browser jump the page; remember where we were
  const returnTo = useRef(0);
  const openArt = (i: number) => {
    returnTo.current = window.scrollY;
    setViewerReady(true);
    setOpen(i);
  };

  return (
    <section
      id="art"
      className="relative scroll-mt-20 overflow-hidden py-28 md:py-40"
    >
      {/* transition: "Beyond code…" */}
      <div className="page-x">
        <div className="glass w-fit max-w-full px-6 py-6 md:px-10 md:py-9">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <span className="text-accent">04</span> / Art ·{" "}
              {profile.artistName}
            </p>
          </Reveal>
          <div className="mt-6 overflow-hidden pb-[0.14em]">
            <motion.h2
              className="pb-[0.04em] font-display text-[clamp(3rem,10vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.035em]"
              initial={calm ? false : { y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Beyond{" "}
              <span className="font-serif font-normal italic text-accent">
                code
              </span>
              …
            </motion.h2>
          </div>
          <Reveal
            delay={0.1}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted"
          >
            <p>{artStatement}</p>
          </Reveal>
        </div>
      </div>

      <div className="page-x mt-10 md:mt-12">
        <ArtDeck artworks={artworks} onOpen={openArt} />

        <Reveal className="mt-10 flex justify-center">
          <a
            href={profile.socials.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass group inline-flex items-center gap-2 !rounded-full px-6 py-3 text-sm transition-colors hover:border-accent"
          >
            See more on Instagram
            <span className="font-mono text-accent">
              {profile.socials.instagram.handle}
            </span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>

      {/* mounted on first open, then kept so its close animation can finish */}
      {viewerReady && (
        <ArtLightbox artworks={artworks} index={open} onClose={() => setOpen(-1)} calm={calm} returnTo={returnTo} />
      )}
    </section>
  );
}
