"use client";

import Image from "next/image";
import { useCallback, useId, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Slide = { src: string; alt: string };

const DRIFT = {
  duration: 0.45,
  ease: [0.32, 0.72, 0, 1] as const,
};

const slideDrift: Variants = {
  initial: (dir: number) => ({ x: `${dir * 8}%`, opacity: 0 }),
  animate: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: `${dir * -8}%`, opacity: 0 }),
};

function resolveDirection(from: number, to: number, count: number): 1 | -1 {
  if (from === to || count <= 1) return 1;
  const forward = (to - from + count) % count;
  const backward = (from - to + count) % count;
  return forward <= backward ? 1 : -1;
}

export function DeckCarousel({ slides }: { slides: readonly Slide[] }) {
  const reduced = useReducedMotion();
  const carouselId = useId();
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = useCallback(
    (target: number) => {
      if (count === 0) return;
      const normalized = ((target % count) + count) % count;
      setIndex((from) => {
        if (from !== normalized) setDirection(resolveDirection(from, normalized, count));
        return normalized;
      });
    },
    [count],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  };

  const slide = slides[index];
  if (!slide) return null;
  const showControls = count > 1;

  const frame = (
    <Image
      src={slide.src}
      alt={slide.alt}
      fill
      className="object-contain"
      sizes="(max-width: 1024px) 100vw, 70vw"
    />
  );

  return (
    <figure className="mt-12">
      <div
        className="w-full outline-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Brand deck"
        tabIndex={showControls ? 0 : undefined}
        onKeyDown={onKeyDown}
      >
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Page {index + 1} of {count}
        </p>
        <div
          id={`${carouselId}-panel`}
          className="relative aspect-video overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15"
        >
          {reduced ? (
            frame
          ) : (
            <AnimatePresence mode="sync" initial={false} custom={direction}>
              <motion.div
                key={slide.src}
                custom={direction}
                variants={slideDrift}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={DRIFT}
                className="absolute inset-0"
              >
                {frame}
              </motion.div>
            </AnimatePresence>
          )}
          {showControls && (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="absolute top-1/2 left-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
                aria-label="Previous page"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="absolute top-1/2 right-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
                aria-label="Next page"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </>
          )}
        </div>
        {showControls && (
          <div className="mt-4 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Brand deck pages">
            {slides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                id={`${carouselId}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${carouselId}-panel`}
                aria-label={`Page ${i + 1} of ${count}`}
                onClick={() => goTo(i)}
                className={cn(
                  "size-2 rounded-full",
                  i === index ? "bg-gold" : "bg-royal/30",
                )}
              />
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-xs uppercase tracking-widest text-mauve">
        Brand deck · {index + 1} / {count}
      </figcaption>
    </figure>
  );
}
