import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiLinux,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiTensorflow,
} from "react-icons/si";
import { profile } from "@/data/profile";
import { coreStack } from "@/data/skills";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const icons: Record<(typeof coreStack)[number], IconType> = {
  Python: SiPython,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  React: SiReact,
  "Next.js": SiNextdotjs,
  FastAPI: SiFastapi,
  Docker: SiDocker,
  PostgreSQL: SiPostgresql,
  "C++": SiCplusplus,
  Linux: SiLinux,
};

const facts = [
  { k: "Studying", v: profile.education.short },
  { k: "At", v: profile.education.institute },
  { k: "Based in", v: "Nagpur, India" },
  { k: "Status", v: "Open to internships" },
  { k: "Also", v: `Artist · ${profile.socials.instagram.handle}` },
];

export default function About() {
  return (
    <section id="about" className="page-x scroll-mt-20 py-28 md:py-40">
      <SectionHeading
        index="01"
        label="About"
        title={
          <>
            Code by day,
            <br />
            <span className="text-muted">canvas by night.</span>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-5">
        <Reveal className="glass glass-strong p-6 md:p-9">
          <div className="space-y-6 text-[17px] leading-relaxed text-muted">
            {profile.longBio.map((p, i) => (
              <p key={i} className={i === 0 ? "text-text" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass glass-strong px-6 py-3 md:px-8">
          <dl className="divide-y divide-border">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{f.k}</dt>
                <dd className="text-right text-sm text-text">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="glass mt-4 p-6 md:mt-5 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Daily drivers</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {coreStack.map((name) => {
            const Icon = icons[name];
            return (
              <li
                key={name}
                className="group flex items-center gap-2 rounded-lg border border-border bg-bg/50 px-3 py-2 text-[13px] text-muted transition-colors hover:border-accent/60 hover:text-text"
              >
                <Icon aria-hidden className="text-[15px] text-faint transition-colors group-hover:text-accent" />
                {name}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
