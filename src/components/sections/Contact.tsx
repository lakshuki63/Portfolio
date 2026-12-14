"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/profile";
import MagneticButton from "../ui/MagneticButton";
import Reveal from "../ui/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const socials = [
    { ...profile.socials.github, Icon: FaGithub },
    { ...profile.socials.linkedin, Icon: FaLinkedinIn },
    { ...profile.socials.instagram, Icon: FaInstagram },
  ];

  return (
    <section id="contact" className="page-x scroll-mt-20 py-28 md:py-40">
      <div className="glass px-6 py-8 md:px-12 md:py-14">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            <span className="text-accent">05</span> / Contact
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,9vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.035em]">
            Let&apos;s build
            <br />
            something <span className="text-accent">together.</span>
          </h2>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href={`mailto:${profile.email}`}
              className="inline-flex rounded-full bg-text px-6 py-3 text-[15px] font-medium text-bg"
            >
              {profile.email}
            </MagneticButton>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-text"
            >
              {copied ? (
                <Check size={17} className="text-accent" />
              ) : (
                <Copy size={17} />
              )}
            </button>
            <span role="status" className="font-mono text-[11px] text-accent">
              {copied ? "copied!" : ""}
            </span>
          </div>

          <ul className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <MagneticButton
                  href={href}
                  external
                  ariaLabel={label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-text"
                >
                  <Icon size={18} />
                </MagneticButton>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
