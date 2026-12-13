"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type HeroHeadshot = { readonly src: string; readonly alt: string };

const AUTO_MS = 5000;
const DRIFT_TRANSITION = {
  duration: 0.65,
  ease: [0.32, 0.72, 0, 1] as const,
};

type Props = {
  headshots: readonly HeroHeadshot[];
  className?: string;
};

function resolveDirection(from: number, to: number, count: number): 1 | -1 {
  if (from === to || count <= 1) return 1;
  const forward = (to - from + count) % count;
  const backward = (from - to + count) % count;
  return forward <= backward ? 1 : -1;
}

const slideDrift: Variants = {
  initial: (dir: number) => ({
    x: `${dir * 14}%`,
    opacity: 0,
    scale: 0.97,
  }),
  animate: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: `${dir * -14}%`,
    opacity: 0,
    scale: 0.98,
  }),
};

export function HeroHeadshotCarousel({ headshots, className }: Props) {
  const reduced = useReducedMotion();
  const carouselId = useId();
  const count = headshots.length;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (target: number) => {
      if (count === 0) return;
      const normalized = ((target % count) + count) % count;
      setIndex((from) => {
        if (from !== normalized) {
          setDirection(resolveDirection(from, normalized, count));
        }
        return normalized;
      });
    },
    [count],
  );

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => {
        const n = (i + 1) % count;
        setDirection(resolveDirection(i, n, count));
        return n;
      });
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
          "group/panel relative mx-auto h-auto w-full overflow-hidden rounded-sm aspect-[3/4]",
          /* ~80% of prior hero portrait sizing */
          "max-w-[min(100%,20.8rem)] max-h-[min(57.6dvh,calc((100dvh-10rem)*0.8))]",
          "sm:max-w-[25.6rem] sm:max-h-[min(59.2dvh,calc((100dvh-9rem)*0.8))]",
          "md:max-w-[28.8rem]",
          "lg:ml-0 lg:aspect-auto lg:h-auto lg:max-h-none lg:w-full lg:max-w-none lg:min-h-0 lg:flex-1",
          "shadow-[12px_12px_0_0_rgba(251,236,20,0.25)] ring-1 ring-gold/30",
        )}
      >
        {reduced ? (
          <Image
            src={headshots[0].src}
            alt={headshots[0].alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 92vw, 50vw"
            priority
          />
        ) : (
          <AnimatePresence mode="sync" initial={false} custom={direction}>
            <motion.div
              key={slide.src}
              custom={direction}
              variants={slideDrift}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={DRIFT_TRANSITION}
              className="absolute inset-0 z-[1]"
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
              className="absolute left-2 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-surface/20 bg-cosmic/60 text-surface opacity-40 backdrop-blur-sm transition-opacity hover:border-gold/50 hover:text-gold hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold group-hover/panel:opacity-100"
              aria-label="Previous headshot"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-surface/20 bg-cosmic/60 text-surface opacity-40 backdrop-blur-sm transition-opacity hover:border-gold/50 hover:text-gold hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold group-hover/panel:opacity-100"
              aria-label="Next headshot"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {showControls && (
        <div
          className="mt-4 flex shrink-0 justify-center gap-2"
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
                "size-2 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:size-2.5",
                i === index ? "bg-gold" : "bg-surface/40 hover:bg-surface/60",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}