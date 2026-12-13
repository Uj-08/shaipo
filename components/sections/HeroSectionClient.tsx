"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatStrip } from "@/components/ui/StatStrip";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { HeroHeadshotCarousel } from "@/components/hero/HeroHeadshotCarousel";
import { ChevronDown, Download } from "lucide-react";

function subscribeMinLg(onChange: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getMinLgSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function useMinLg() {
  return useSyncExternalStore(subscribeMinLg, getMinLgSnapshot, () => false);
}

function HeroCarouselColumn({ className = "" }: { className?: string }) {
  const isLg = useMinLg();
  const carousel = (
    <HeroHeadshotCarousel
      headshots={site.heroHeadshots}
      className="lg:flex lg:h-full lg:min-h-0 lg:flex-col"
    />
  );

  return (
    <div className={className}>
      <div className="relative lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:rounded-sm lg:p-1">
        <div
          className="pointer-events-none absolute -inset-4 hidden rounded-sm bg-[radial-gradient(ellipse_at_center,rgba(251,236,20,0.08)_0%,transparent_70%)] lg:block"
          aria-hidden
        />
        {isLg ? (
          <ScrollParallax
            className="h-full min-h-0 [&>*]:h-full [&>*]:min-h-0"
            yRange={[40, -20]}
          >
            {carousel}
          </ScrollParallax>
        ) : (
          carousel
        )}
      </div>
    </div>
  );
}

function HeroBodyBlock({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-5 sm:space-y-6 lg:space-y-6 ${className}`}>
      <p className="max-w-2xl text-xs uppercase tracking-[0.12em] text-surface/70 sm:text-sm sm:tracking-[0.15em]">
        {site.credentialsLine}
      </p>
      <p className="max-w-xl font-display text-lg italic text-surface/95 sm:text-xl md:text-2xl">
        {site.tagline}
      </p>
      <p className="max-w-lg text-sm leading-relaxed text-surface/75 sm:text-base">
        {site.supportingLine}
      </p>
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:gap-4 lg:pt-0">
        <ButtonLink href="/#work" variant="gold" className="w-full justify-center sm:w-auto">
          Selected work
        </ButtonLink>
        <ButtonLink
          href={site.resumePath}
          variant="ghost"
          download
          className="w-full justify-center sm:w-auto"
        >
          <Download className="h-4 w-4" aria-hidden />
          Résumé
        </ButtonLink>
      </div>
      <div className="pt-2 lg:pt-4">
        <StatStrip stats={[...site.stats]} dark compact />
      </div>
    </div>
  );
}

export function HeroSectionClient() {
  return (
    <section
      id="opening"
      className="gradient-cosmic relative px-5 pb-20 pt-28 md:px-8 lg:pb-32 lg:pt-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          <Stagger className="order-1 lg:col-span-6 lg:row-start-1">
            <StaggerItem>
              <p className="font-accent text-xl text-gold sm:text-2xl lg:text-3xl">{site.hello}</p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-3 font-display text-4xl leading-[0.95] text-surface sm:mt-4 sm:text-5xl lg:mt-4 lg:text-6xl xl:text-7xl">
                {site.name}
              </h1>
            </StaggerItem>
          </Stagger>

          <HeroCarouselColumn className="order-2 mx-auto w-full sm:max-w-[25.6rem] md:max-w-[28.8rem] lg:order-none lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:h-full lg:min-h-0 lg:w-full lg:max-w-none lg:self-stretch" />

          <HeroBodyBlock className="order-3 lg:col-span-6 lg:row-start-2" />
        </div>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-surface/70 hover:text-gold sm:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="animate-bounce motion-reduce:animate-none" aria-hidden />
      </a>
    </section>
  );
}