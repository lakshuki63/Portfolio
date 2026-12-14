/** Infinite CSS marquee. Pauses on hover; static under reduced motion. */
export default function Marquee({
  items,
  reverse = false,
  speed = 40,
}: {
  items: string[];
  reverse?: boolean;
  speed?: number;
}) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {items.map((s) => (
        <li
          key={s}
          className="whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-text"
        >
          {s}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
