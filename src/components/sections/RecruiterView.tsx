"use client";

import { ArrowUpRight } from "lucide-react";
import { currentlyLearning, profile } from "@/data/profile";
import { featuredProjects, moreProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { useRecruiter } from "@/lib/recruiter";

/** Dense, skimmable, no-animation summary for recruiters. */
export default function RecruiterView() {
  const { setRecruiter } = useRecruiter();

  return (
    <main id="top" className="page-x pb-20 pt-24 min-[720px]:pt-16">
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Recruiter mode</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-muted">{profile.tagline}</p>
          <p className="mt-3 text-sm text-faint">
            {profile.education.degree}, {profile.education.instituteFull} · {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-4 py-2 font-medium text-bg">
            {profile.email}
          </a>
          <button type="button" onClick={() => setRecruiter(false)} className="rounded-full px-3 py-2 text-faint hover:text-text">
            ← full site
          </button>
        </div>
      </div>

      <div className="grid gap-12 py-10 lg:grid-cols-[1.7fr_1fr]">
        <section id="work" aria-labelledby="r-projects">
          <h2 id="r-projects" className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Key projects</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {featuredProjects.map((p) => (
              <li key={p.slug} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-semibold">
                    {p.title} <span className="text-sm font-normal text-muted">· {p.subtitle}</span>
                  </p>
                  <span className="flex gap-3 font-mono text-[11px]">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-faint hover:text-text">code</a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-accent">
                        live <ArrowUpRight size={12} />
                      </a>
                    )}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{p.description}</p>
                <p className="mt-2 font-mono text-[11px] text-accent-2">{p.tech.join(" · ")}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-faint">
            Also: {moreProjects.map((p) => p.title).join(", ")}.
          </p>
        </section>

        <aside className="space-y-10">
          <section id="skills" aria-labelledby="r-skills">
            <h2 id="r-skills" className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Skills</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {skillGroups.map((g) => (
                <div key={g.group}>
                  <dt className="text-text">{g.group}</dt>
                  <dd className="text-muted">{g.skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="about" aria-labelledby="r-learning">
            <h2 id="r-learning" className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Currently learning</h2>
            <p className="mt-3 text-sm text-muted">{currentlyLearning.join(" · ")}</p>
          </section>
          <section id="contact" aria-labelledby="r-links">
            <h2 id="r-links" className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Links</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {Object.values(profile.socials).map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                    {s.label}: {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section id="art" aria-labelledby="r-art">
            <h2 id="r-art" className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Beyond code</h2>
            <p className="mt-3 text-sm text-muted">
              Artist as <span className="text-text">{profile.artistName}</span>: digital and traditional work on{" "}
              <a href={profile.socials.instagram.href} target="_blank" rel="noopener noreferrer" className="text-accent">
                {profile.socials.instagram.handle}
              </a>
              .
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
