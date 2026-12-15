"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { categoryLabels, moreProjects, type ProjectCategory } from "@/data/projects";
import { useCalmMode } from "@/lib/recruiter";
import Reveal from "../ui/Reveal";
import TechTags from "../ui/TechTags";

type Filter = "all" | ProjectCategory;
const filters: Filter[] = ["all", "ai-ml", "web", "research"];

export default function MoreProjects() {
  const [filter, setFilter] = useState<Filter>("all");
  const calm = useCalmMode();

  const list = useMemo(
    () => (filter === "all" ? moreProjects : moreProjects.filter((p) => p.category.includes(filter))),
    [filter],
  );

  return (
    <section aria-labelledby="more-heading" className="page-x pb-28 md:pb-40">
      <Reveal className="glass mb-4 flex flex-wrap items-end justify-between gap-6 px-6 py-5 md:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">The lab</p>
          <h3 id="more-heading" className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
            More experiments
          </h3>
        </div>
        <LayoutGroup id="filters">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-3xl border border-border bg-bg/50 p-1">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  filter === f ? "text-bg" : "text-muted hover:text-text"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-text"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{f === "all" ? "All" : categoryLabels[f]}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </Reveal>

      <motion.ul layout={!calm} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout={!calm}
              initial={calm ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={calm ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass glass-strong group flex flex-col p-5 transition-colors hover:border-faint/60"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-lg font-semibold tracking-tight">{p.title}</h4>
                  <p className="font-mono text-[11px] text-faint">
                    {p.subtitle}
                    {p.status === "team" && " · team"}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} on GitHub`}
                      className="rounded-md p-1.5 text-faint transition-colors hover:text-text"
                    >
                      <FaGithub size={15} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} live site`}
                      className="rounded-md p-1.5 text-faint transition-colors hover:text-accent"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4">
                <TechTags tech={p.tech.slice(0, 5)} small />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
