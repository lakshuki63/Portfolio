"use client";

import { useRecruiter } from "@/lib/recruiter";

export default function RecruiterToggle({ compact = false }: { compact?: boolean }) {
  const { recruiter, toggleRecruiter } = useRecruiter();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={recruiter}
      onClick={toggleRecruiter}
      className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-text"
    >
      <span
        className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-colors ${
          recruiter ? "border-accent bg-accent/20" : "border-border bg-surface"
        }`}
      >
        <span
          className={`absolute h-2.5 w-2.5 rounded-full transition-all duration-500 ease-spring ${
            recruiter ? "left-[14px] bg-accent" : "left-[2px] bg-faint"
          }`}
        />
      </span>
      {compact ? "Recruiter" : <>Recruiter mode: {recruiter ? "on" : "off"}</>}
    </button>
  );
}
