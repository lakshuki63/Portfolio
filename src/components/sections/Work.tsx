"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { featuredProjects, type Project } from "@/data/projects";
import { useCalmMode } from "@/lib/recruiter";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechTags from "../ui/TechTags";

/**
 * ennisz-style numbered work list. Each row opens a squidwardcodes-style
 * "build timeline" panel: what → how → pipeline → stack → links.
 */
export default function Work() {
  const [open, setOpen] = useState<string | null>(featuredProjects[0]?.slug ?? null);

  return (
    <section id="work" className="page-x scroll-mt-20 py-28 md:py-40">
      <SectionHeading index="02" label="Selected work" title="Things I've built.">
        Seven projects where AI meets real software. Open one to see how it works.
      </SectionHeading>

      <ul className="glass glass-strong divide-y divide-border px-5 md:px-8">
        {featuredProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 0.05}>
            <ProjectRow
              project={p}
              index={i + 1}
              open={open === p.slug}
              onToggle={() => setOpen(open === p.slug ? null : p.slug)}
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function ProjectRow({
  project: p,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const calm = useCalmMode();
  const panelId = `panel-${p.slug}`;

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-6 text-left md:grid-cols-[3rem_minmax(0,1fr)_14rem_auto] md:gap-x-4 md:py-8"
      >
        <span className="font-mono text-xs text-faint">{String(index).padStart(2, "0")}</span>
        <span>
          <span className="block font-display text-[min(1.5rem,6.4vw)] font-semibold [overflow-wrap:anywhere] tracking-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
            {p.title}
            {p.status === "in-progress" && (
              <span className="ml-3 align-middle font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-accent">
                ● building
              </span>
            )}
          </span>
          <span className="mt-1 block text-sm text-muted md:text-[15px]">{p.subtitle}</span>
        </span>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-faint md:block">
          {p.label}
        </span>
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 ease-spring ${
            open ? "rotate-45 border-accent text-accent" : "border-border text-faint group-hover:border-text group-hover:text-text"
          }`}
        >
          <Plus size={15} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={calm ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={calm ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-[minmax(0,1fr)] gap-10 pb-10 md:ml-[4rem] md:grid-cols-[1.2fr_1fr] md:gap-14 md:pb-14">
              <div>
                <p className="font-display text-xl leading-snug text-text md:text-2xl">{p.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                {p.how && <p className="mt-4 leading-relaxed text-muted">{p.how}</p>}

                <div className="mt-8 flex flex-wrap gap-3">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-text"
                    >
                      <FaGithub aria-hidden /> Code
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-transform duration-500 ease-spring hover:scale-[1.04]"
                    >
                      Live <ArrowUpRight size={15} />
                    </a>
                  )}
                  {p.extraLinks?.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-2 text-sm text-muted transition-colors hover:text-text"
                    >
                      {l.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-bg/55 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  <span className="text-accent">$</span> build_timeline --{p.slug}
                </p>

                {p.pipeline ? (
                  <ol className="relative mt-5 space-y-4 border-l border-border pl-5">
                    {p.pipeline.map((step) => (
                      <li key={step.name} className="relative">
                        <span className="absolute -left-[1.6rem] top-1.5 h-2 w-2 rounded-full border border-accent bg-bg" />
                        <p className="font-mono text-xs text-text">{step.name}</p>
                        <p className="text-[13px] text-muted">{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                ) : p.highlights ? (
                  <ul className="relative mt-5 space-y-3 border-l border-border pl-5">
                    {p.highlights.map((h) => (
                      <li key={h} className="relative text-[13px] text-muted">
                        <span className="absolute -left-[1.6rem] top-1.5 h-2 w-2 rounded-full border border-accent bg-bg" />
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-6 border-t border-border pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">Stack</p>
                  <TechTags tech={p.tech} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
