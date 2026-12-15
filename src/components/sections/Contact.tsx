"use client";

import { Check, Copy } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { portrait } from "@/data/portrait";
import { profile } from "@/data/profile";
import { useCalmMode } from "@/lib/recruiter";
import MagneticButton from "../ui/MagneticButton";
import Reveal from "../ui/Reveal";

const PortraitCloud = dynamic(() => import("../ui/PortraitCloud"), { ssr: false });

export default function Contact() {
  const calm = useCalmMode();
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
      <div className="glass grid grid-cols-[minmax(0,1fr)] gap-10 overflow-hidden px-6 py-8 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-6">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <span className="text-accent">05</span> / Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-[clamp(min(2.8rem,11vw),9vw,7.5rem)] lg:text-[clamp(4rem,6.4vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.035em]">
              Let&apos;s build
              <br />
              something <span className="text-accent">together.</span>
            </h2>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between lg:flex-col lg:items-start"
          >
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`mailto:${profile.email}`}
                className="inline-flex max-w-full break-all rounded-full bg-text px-4 py-3 text-[13px] font-medium text-bg sm:px-6 sm:text-[15px]"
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

        <figure className="-mx-6 md:-mx-12 lg:mx-0 lg:-my-8">
          <PortraitCloud
            src={portrait.points}
            label={portrait.alt}
            still={calm}
            className="h-[min(110vw,480px)] w-full md:h-[560px] lg:h-[620px]"
          />
          <figcaption className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            {portrait.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
