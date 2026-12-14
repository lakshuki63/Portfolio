import Reveal from "./Reveal";

/** Small mono index + calm editorial heading (ennisz rhythm). */
export default function SectionHeading({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-8 md:mb-10">
      <div className="glass w-fit max-w-full px-6 py-6 md:px-10 md:py-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
          <span className="text-accent">{index}</span> / {label}
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          {title}
        </h2>
        {children && <div className="mt-5 max-w-xl text-muted">{children}</div>}
      </div>
    </Reveal>
  );
}
