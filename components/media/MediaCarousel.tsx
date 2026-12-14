"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CampaignSlide } from "@/content/types";
import { VideoFeature } from "@/components/media/VideoFeature";
import { cn } from "@/lib/cn";

const chevron =
  "pointer-events-auto absolute top-1/2 z-30 inline-flex size-11 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

function pointerOutside(event: globalThis.PointerEvent, dialog: HTMLDialogElement) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

export function MediaCarousel({ slides, label }: { slides: CampaignSlide[]; label: string }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = slides.length;
  const frameRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("");
  const [photo, setPhoto] = useState<Extract<CampaignSlide, { type: "image" }> | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());

  const remember = useCallback((src: string) => {
    if (!src) return;
    setLoaded((current) => {
      if (current.has(src)) return current;
      const next = new Set(current);
      next.add(src);
      return next;
    });
  }, []);

  const goTo = useCallback(
    (target: number) => {
      if (count < 2) return;
      const normalized = ((target % count) + count) % count;
      setIndex((from) => {
        if (from !== normalized) setStatus(`Slide ${normalized + 1} of ${count}`);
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
    if (photo) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [photo]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setPhoto(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    const root = frameRef.current;
    if (!root) return;
    for (const img of root.querySelectorAll<HTMLImageElement>("img[data-slide]")) {
      if (img.complete && img.naturalWidth > 0 && img.dataset.slide) remember(img.dataset.slide);
    }
  });

  function onRegionKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, video, input")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  const slide = slides[index];
  if (!slide) return null;

  const stageRatio = Math.min(...slides.map((item) => item.width / item.height));
  const neighbor = (index + 1) % count;

  return (
    <figure>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onRegionKeyDown}
        className="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <p className="sr-only" role="status">
          {status}
        </p>
        <div className="campaign-stage">
        <div
          ref={frameRef}
          className="campaign-frame relative"
          style={{ "--stage-ratio": String(stageRatio) } as CSSProperties}
        >
          {slides.map((item, i) => {
            if (item.type !== "image") return null;
            const active = i === index;
            if (!active && i !== neighbor && !loaded.has(item.src)) return null;
            return (
              <div
                key={item.src}
                className="campaign-slide"
                data-active={active ? "true" : "false"}
                aria-hidden={active ? undefined : true}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
              >
                <button
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setPhoto(item)}
                  className="absolute inset-0 grid place-items-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    data-slide={item.src}
                    fetchPriority={active ? "high" : "low"}
                    onLoad={(event) => {
                      if (event.currentTarget.naturalWidth > 0) remember(item.src);
                    }}
                    className="campaign-photo rounded-sm bg-cosmic ring-1 ring-royal/15"
                    style={{ "--photo-ratio": String(item.width / item.height) } as CSSProperties}
                  />
                </button>
              </div>
            );
          })}
          {slide.type === "image" && !loaded.has(slide.src) && (
            <div className="media-skeleton pointer-events-none absolute inset-0 z-20" aria-hidden />
          )}
          {slide.type === "video" && (
            <div
              className="campaign-slide"
              data-active="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
            >
              <VideoFeature
                src={slide.src}
                poster={slide.poster}
                title={slide.title}
                bare
                width={slide.width}
                height={slide.height}
              />
            </div>
          )}
          {count > 1 && (
            <>
              <button type="button" className={cn(chevron, "left-3")} aria-label="Previous slide" onClick={() => goTo(index - 1)}>
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button type="button" className={cn(chevron, "right-3")} aria-label="Next slide" onClick={() => goTo(index + 1)}>
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </>
          )}
        </div>
        </div>
        {count > 1 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2" aria-label={`${label} slides`}>
            {slides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-current={i === index ? "true" : undefined}
                aria-label={`Slide ${i + 1} of ${count}, ${item.alt}`}
                onClick={() => goTo(i)}
                className="inline-flex size-6 touch-manipulation items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <span className={cn("rounded-full", i === index ? "size-2.5 bg-royal" : "size-2 bg-royal/30")} />
              </button>
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-xs uppercase tracking-widest text-mauve">
        {slide.alt} · {index + 1} / {count}
      </figcaption>
      <dialog ref={dialogRef} className="gallery-lightbox" aria-labelledby={titleId}>
        <div className="relative flex h-full min-h-0 flex-col">
          <form method="dialog" className="absolute top-3 right-3 z-10">
            <button
              type="submit"
              className="inline-flex size-11 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
              aria-label="Close"
            >
              <X className="size-5" aria-hidden />
            </button>
          </form>
          <div className="relative min-h-0 flex-1">
            {photo && <Image src={photo.src} alt="" fill className="object-contain" sizes="100vw" />}
          </div>
          <h1 id={titleId} className="px-4 py-3 text-xs font-normal uppercase tracking-widest text-mauve">
            {photo?.alt}
          </h1>
        </div>
      </dialog>
    </figure>
  );
}
