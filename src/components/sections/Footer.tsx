"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToId } from "@/lib/scroll";

export default function Footer() {
  return (
    <footer className="page-x pb-8">
      <div className="glass flex flex-col gap-4 px-6 py-5 text-[12px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed &amp; built with
          care, and a little paint.
        </p>
        <div className="flex items-center gap-6 font-mono">
          <a
            href={profile.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            source
          </a>
          <button
            type="button"
            onClick={() => scrollToId("top")}
            className="inline-flex items-center gap-1 transition-colors hover:text-text"
          >
            back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
