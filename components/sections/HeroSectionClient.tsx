"use client";

import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatStrip } from "@/components/ui/StatStrip";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { ChevronDown, Download } from "lucide-react";

function HeroPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ScrollParallax yRange={[40, -20]}>
        <ImageReveal
          src="/images/placeholders/portrait.svg"
          alt="Editorial portrait placeholder"
          aspectClass="aspect-[3/4] w-full max-h-[min(85vh,720px)]"
          sizes="(max-width: 1024px) 90vw, 40vw"
          className="rounded-sm shadow-[12px_12px_0_0_rgba(251,236,20,0.25)] ring-1 ring-gold/30"
          priority
        />
      </ScrollParallax>
      <p className="mt-3 text-center text-[10px] uppercase tracking-widest text-surface/50 lg:text-left">
        Portrait placeholder
      </p>
    </div>
  );
}

export function HeroSectionClient() {
  return (
    <section
      id="opening"
      className="gradient-cosmic relative px-5 pb-28 pt-32 md:px-8 md:pb-32 md:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start">
          <div className="lg:col-span-7">
            <Stagger>
              <StaggerItem>
                <p className="font-accent text-2xl text-gold md:text-3xl">{site.hello}</p>
              </StaggerItem>
              <StaggerItem>
                <h1 className="mt-4 font-display text-5xl leading-[0.95] text-surface md:text-7xl lg:text-[5.5rem]">
                  {site.name}
                </h1>
              </StaggerItem>
            </Stagger>

            {/* Mobile: portrait early for visual fold */}
            <HeroPortrait className="mt-8 lg:hidden" />

            <p className="mt-6 max-w-2xl text-sm uppercase tracking-[0.15em] text-surface/70 lg:mt-6">
              {site.credentialsLine}
            </p>
            <p className="mt-8 max-w-xl font-display text-xl italic text-surface/95 md:text-2xl">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-surface/75">
              {site.supportingLine}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/#work" variant="gold">
                Selected work
              </ButtonLink>
              <ButtonLink href={site.resumePath} variant="ghost" download>
                <Download className="h-4 w-4" aria-hidden />
                Résumé
              </ButtonLink>
            </div>
            <div className="mt-12">
              <StatStrip stats={[...site.stats]} dark />
            </div>
          </div>

          <HeroPortrait className="hidden lg:col-span-5 lg:block lg:sticky lg:top-28" />
        </div>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-surface/70 hover:text-gold"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="animate-bounce motion-reduce:animate-none" aria-hidden />
      </a>
    </section>
  );
}