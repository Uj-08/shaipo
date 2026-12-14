"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { IntrinsicPhoto } from "@/components/ui/IntrinsicPhoto";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { cn } from "@/lib/cn";

type Item = { src: string; alt: string; placeholder?: boolean };

const DRIFT = {
  duration: 0.45,
  ease: [0.32, 0.72, 0, 1] as const,
};

const slideDrift: Variants = {
  initial: (dir: number) => ({ x: `${dir * 8}%`, opacity: 0 }),
  animate: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: `${dir * -8}%`, opacity: 0 }),
};

const chevron =
  "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40";

function resolveDirection(from: number, to: number, count: number): 1 | -1 {
  if (from === to || count <= 1) return 1;
  const forward = (to - from + count) % count;
  const backward = (from - to + count) % count;
  return forward <= backward ? 1 : -1;
}

function pointerOutside(event: globalThis.PointerEvent, dialog: HTMLDialogElement) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

function isPlaceholder(item: Item) {
  return item.placeholder || item.src.endsWith(".svg");
}

export function ImageGallery({ items }: { items: Item[] }) {
  const reduced = useReducedMotion();
  const carouselId = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [open, setOpen] = useState(false);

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", "any");
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const onDown = (event: globalThis.PointerEvent) => {
      pressedOutside = pointerOutside(event, dialog);
    };
    const onUp = (event: globalThis.PointerEvent) => {
      if (pressedOutside && pointerOutside(event, dialog)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  if (count === 0) return null;

  const item = items[index];
  if (!item) return null;

  function onDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (count < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  function onCarouselKeyDown(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  const dialog = (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-labelledby={titleId}
      onKeyDown={onDialogKeyDown}
    >
      <div className="relative flex h-full min-h-0 flex-col">
        <form method="dialog" className="absolute top-3 right-3 z-10">
          <button
            type="submit"
            autoFocus
            className="inline-flex size-11 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
            aria-label="Close"
          >
            <X className="size-5" aria-hidden />
          </button>
        </form>
        {count > 1 && (
          <>
            <button type="button" onClick={() => goTo(index - 1)} className={cn(chevron, "left-3")} aria-label="Previous photo">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} className={cn(chevron, "right-3")} aria-label="Next photo">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
        <div className="relative min-h-0 flex-1">
          <Image src={item.src} alt="" fill className="object-contain" sizes="100vw" />
        </div>
        <h1 id={titleId} className="px-4 py-3 text-xs font-normal uppercase tracking-widest text-mauve">
          {count > 1 ? `${item.alt} · ${index + 1} / ${count}` : item.alt}
        </h1>
      </div>
    </dialog>
  );

  if (count === 1) {
    return (
      <div>
        {isPlaceholder(item) ? (
          <PlaceholderFrame
            src={item.src}
            alt={item.alt}
            label={item.placeholder ? "Replace asset" : undefined}
            aspect="wide"
            onOpen={() => setOpen(true)}
          />
        ) : (
          <button type="button" onClick={() => setOpen(true)} className="block w-full cursor-zoom-in text-left">
            <IntrinsicPhoto src={item.src} alt={item.alt} />
          </button>
        )}
        {dialog}
      </div>
    );
  }

  const frame = (
    <button type="button" onClick={() => setOpen(true)} className="absolute inset-0 cursor-zoom-in">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-contain"
        sizes="(max-width: 1024px) 100vw, 70vw"
      />
    </button>
  );

  return (
    <figure>
      <div
        className="w-full outline-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Gallery"
        tabIndex={0}
        onKeyDown={onCarouselKeyDown}
      >
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Photo {index + 1} of {count}, {item.alt}
        </p>
        <div
          id={`${carouselId}-panel`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}`}
          className="relative aspect-video overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15"
        >
          {reduced ? (
            frame
          ) : (
            <AnimatePresence mode="sync" initial={false} custom={direction}>
              <motion.div
                key={item.src}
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
          <button type="button" onClick={() => goTo(index - 1)} className={cn(chevron, "left-3")} aria-label="Previous photo">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => goTo(index + 1)} className={cn(chevron, "right-3")} aria-label="Next photo">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery photos">
          {items.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              role="tab"
              id={`${carouselId}-tab-${i}`}
              aria-selected={i === index}
              aria-controls={`${carouselId}-panel`}
              aria-label={`Photo ${i + 1} of ${count}`}
              onClick={() => goTo(i)}
              className="inline-flex size-6 items-center justify-center"
            >
              <span className={cn("rounded-full", i === index ? "size-2.5 bg-royal" : "size-2 bg-royal/30")} />
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs uppercase tracking-widest text-mauve">
        {item.alt} · {index + 1} / {count}
      </figcaption>
      {dialog}
    </figure>
  );
}
