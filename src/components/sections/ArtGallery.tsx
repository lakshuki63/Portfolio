"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { artStatement, artworks } from "@/data/art";
import { profile } from "@/data/profile";
import { useCalmMode } from "@/lib/recruiter";
import Reveal from "../ui/Reveal";

/**
 * Act two. Masonry via CSS columns. Phase 5 adds the real images,
 * hover tilt and the lightbox; until then tiles are tinted placeholders.
 */
export default function ArtGallery() {
  const calm = useCalmMode();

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

      <div className="page-x mt-16">
        <ul className="columns-2 gap-3 md:columns-3 [&>li]:mb-3">
          {artworks.map((a, i) => (
            <Reveal
              as="li"
              key={a.title + i}
              delay={(i % 3) * 0.08}
              className="break-inside-avoid"
            >
              <figure className="group relative overflow-hidden rounded-xl border border-border bg-surface">
                {a.src ? (
                  <Image
                    src={a.src}
                    alt={`${a.title}, ${a.medium}`}
                    width={a.width}
                    height={a.height}
                    sizes="(min-width: 768px) 30vw, 50vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${a.title} (artwork coming soon)`}
                    style={{
                      aspectRatio: `${a.width} / ${a.height}`,
                      background: `radial-gradient(circle at 30% 30%, ${a.tint}33, transparent 60%), radial-gradient(circle at 80% 90%, ${a.tint}22, transparent 50%)`,
                    }}
                    className="flex w-full items-end p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      artwork soon
                    </span>
                  </div>
                )}
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-bg/90 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-sm font-medium">{a.title}</p>
                  <p className="font-mono text-[10px] text-faint">{a.medium}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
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
    </section>
  );
}
