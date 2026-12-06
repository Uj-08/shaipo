"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type HeroHeadshot = { readonly src: string; readonly alt: string };

const AUTO_MS = 5000;

type Props = {
  headshots: readonly HeroHeadshot[];
  className?: string;
};

export function HeroHeadshotCarousel({ headshots, className }: Props) {
  const reduced = useReducedMotion();
  const carouselId = useId();
  const count = headshots.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex((next + count) % count);
    },
    [count],
  );

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, reduced, count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const showControls = count > 1 && !reduced;
  const slide = headshots[index];
  if (!slide) return null;

  return (
    <div
      className={cn("w-full outline-none", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Headshot gallery"
      tabIndex={showControls ? 0 : undefined}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {index + 1} of {count}
      </p>

      <div
        id={`${carouselId}-panel`}
        className={cn(
          "relative aspect-[3/4] w-full max-h-[min(85vh,720px)] overflow-hidden rounded-sm",
          "shadow-[12px_12px_0_0_rgba(251,236,20,0.25)] ring-1 ring-gold/30",
        )}
      >
        {reduced ? (
          <Image
            src={headshots[0].src}
            alt={headshots[0].alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 90vw, 40vw"
            priority
          />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.src}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>
        )}

        {showControls && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-surface/20 bg-cosmic/60 text-surface backdrop-blur-sm transition hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label="Previous headshot"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-surface/20 bg-cosmic/60 text-surface backdrop-blur-sm transition hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label="Next headshot"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {showControls && (
        <div
          className="mt-4 flex justify-center gap-2"
          role="tablist"
          aria-label="Choose headshot"
        >
          {headshots.map((h, i) => (
            <button
              key={h.src}
              type="button"
              role="tab"
              id={`${carouselId}-tab-${i}`}
              aria-selected={i === index}
              aria-controls={`${carouselId}-panel`}
              aria-label={`Headshot ${i + 1} of ${count}`}
              onClick={() => goTo(i)}
              className={cn(
                "size-2.5 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                i === index ? "bg-gold" : "bg-surface/40 hover:bg-surface/60",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}