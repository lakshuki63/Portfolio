export default function TechTags({ tech, small = false }: { tech: string[]; small?: boolean }) {
  if (!tech.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <li
          key={t}
          className={`rounded-full border border-border bg-bg/60 font-mono text-accent-2 ${
            small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
