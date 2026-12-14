"use client";

import { motion } from "framer-motion";
import { useCalmMode } from "@/lib/recruiter";

type Props = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "h2";
};

/** Fade + rise into view once. Instant for reduced-motion users. */
export default function Reveal({ children, delay = 0, y = 24, className, as = "div" }: Props) {
  const calm = useCalmMode();
  const M = motion[as];
  if (calm) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}
