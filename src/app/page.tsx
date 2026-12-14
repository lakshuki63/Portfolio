"use client";

import dynamic from "next/dynamic";
import About from "@/components/sections/About";
import ArtGallery from "@/components/sections/ArtGallery";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import MoreProjects from "@/components/sections/MoreProjects";
import ParticleStory from "@/components/sections/ParticleStory";
import RecruiterView from "@/components/sections/RecruiterView";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import { useCalmMode, useRecruiter } from "@/lib/recruiter";

const UniverseBackground = dynamic(() => import("@/components/ui/UniverseBackground"), { ssr: false });

export default function Home() {
  const { recruiter } = useRecruiter();
  const calm = useCalmMode();

  if (recruiter) {
    return (
      <>
        <RecruiterView />
        <Footer />
      </>
    );
  }

  return (
    <>
      {!calm && <UniverseBackground />}
      <main>
        {calm ? <Hero /> : <ParticleStory />}
        <About />
        <Work />
        <MoreProjects />
        <Skills />
        <ArtGallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
