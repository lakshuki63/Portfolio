import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import CommandPalette from "@/components/ui/CommandPalette";
import Cursor from "@/components/ui/Cursor";
import Grain from "@/components/ui/Grain";
import MusicPlayer from "@/components/ui/MusicPlayer";
import SideNav from "@/components/ui/SideNav";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { MusicProvider } from "@/lib/music";
import { RecruiterProvider } from "@/lib/recruiter";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Lakshuki Hatwar | AI & ML Engineer & Artist",
  description:
    "Portfolio of Lakshuki Hatwar, B.Tech CSE (AI & ML) student at IIIT Nagpur. AI/ML projects, full-stack apps and original artwork.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <body> */}
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-md focus:bg-text focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <RecruiterProvider>
          <MusicProvider>
            <SmoothScroll />
            <SideNav />
            <div id="main-content">{children}</div>
            <MusicPlayer />
            <CommandPalette />
            <Cursor />
            <Grain />
          </MusicProvider>
        </RecruiterProvider>
      </body>
    </html>
  );
}
