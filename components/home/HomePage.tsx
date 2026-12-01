"use client";

import { useState } from "react";
import { OpeningLoader } from "@/components/layout/OpeningLoader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkIndexSection } from "@/components/sections/WorkIndexSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { BeyondSection } from "@/components/sections/BeyondSection";
import { JournalTeaserSection } from "@/components/sections/JournalTeaserSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function HomePage() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <OpeningLoader onDone={() => setReady(true)} />
      <main
        id="main"
        className={`transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        aria-hidden={!ready}
      >
        <HeroSection />
        <AboutSection />
        <WorkIndexSection />
        <JourneySection />
        <BeyondSection />
        <JournalTeaserSection />
        <ContactSection />
      </main>
    </>
  );
}