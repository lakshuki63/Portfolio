"use client";

import { useEffect, useState } from "react";
import { useCalmMode } from "@/lib/recruiter";

/** Types each line, pauses, deletes, moves on (squidwardcodes hero). */
export default function TypingText({ lines }: { lines: string[] }) {
  const calm = useCalmMode();
  const [lineIdx, setLineIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (calm) return;
    const full = lines[lineIdx];
    let delay = deleting ? 28 : 55;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const id = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setLineIdx((i) => (i + 1) % lines.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [text, deleting, lineIdx, lines, calm]);

  if (calm) return <span>{lines[0]}</span>;

  return (
    <span aria-label={lines.join(". ")}>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="ml-0.5 inline-block animate-[blink_0.8s_step-end_infinite] text-accent">
        ▍
      </span>
    </span>
  );
}
