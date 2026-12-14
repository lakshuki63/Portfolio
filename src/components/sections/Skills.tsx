import { currentlyLearning } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import Marquee from "../ui/Marquee";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Skills() {
  const half = Math.ceil(skillGroups.length / 2);
  const rowA = skillGroups.slice(0, half).flatMap((g) => g.skills);
  const rowB = skillGroups.slice(half).flatMap((g) => g.skills);

  return (
    <section id="skills" className="scroll-mt-20 py-28 md:py-40">
      <div className="page-x">
        <SectionHeading index="03" label="Toolkit" title="What I work with." />
      </div>

      <div className="space-y-3 min-[720px]:pl-40">
        <Marquee items={rowA} speed={55} />
        <Marquee items={rowB} speed={60} reverse />
      </div>

      <div className="page-x mt-10 grid gap-4 md:grid-cols-[1.6fr_1fr] md:gap-5">
        <Reveal className="glass glass-strong px-6 py-3 md:px-8">
          <dl className="grid gap-x-10 sm:grid-cols-2 [&>div:first-child]:border-t-0 sm:[&>div:nth-child(2)]:border-t-0">
            {skillGroups.map((g) => (
              <div key={g.group} className="border-t border-border py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{g.group}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{g.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass glass-strong h-full p-6 font-mono text-[13px]">
            <p className="text-faint">
              <span className="text-accent">$</span> cat currently_learning.txt
            </p>
            <ul className="mt-4 space-y-2">
              {currentlyLearning.map((s) => (
                <li key={s} className="flex gap-2 text-muted">
                  <span className="text-accent-2">→</span>
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-faint">
              <span className="text-accent">$</span> <span className="animate-[blink_1s_step-end_infinite]">▍</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
