import Image from "next/image";
import type { TimelineEntry } from "@/content/types";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";

export function JourneyCard({
  entry,
  variant,
}: {
  entry: TimelineEntry;
  variant: "work" | "education";
}) {
  return (
    <article
      className={`grid gap-6 overflow-hidden rounded-sm border md:grid-cols-12 ${
        variant === "work"
          ? "border-royal/15 bg-[color-mix(in_srgb,var(--color-cosmic)_4%,var(--color-surface))]"
          : "border-royal/10 bg-surface grain-light"
      }`}
    >
      {entry.image && variant === "education" && (
        <div className="flex items-center justify-center bg-surface px-6 py-8 md:col-span-4 md:px-8">
          <div className="relative h-28 w-full max-w-56">
            <Image
              src={entry.image.src}
              alt={entry.image.alt}
              fill
              sizes="224px"
              unoptimized={entry.image.src.endsWith(".svg")}
              className="object-contain"
            />
          </div>
        </div>
      )}
      {entry.image && variant === "work" && (
        <div className="md:col-span-4">
          <ScrollParallax yRange={[24, -16]}>
            <ImageReveal
              src={entry.image.src}
              alt={entry.image.alt}
              aspectClass="aspect-[4/3] md:aspect-square md:h-full min-h-[200px]"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </ScrollParallax>
        </div>
      )}
      <div
        className={`flex flex-col justify-center p-6 md:p-8 ${entry.image ? "md:col-span-8" : "md:col-span-12"}`}
      >
        {variant === "work" ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mauve">
              {entry.period}
            </p>
            <h3 className="mt-2 font-display text-2xl text-royal md:text-3xl">{entry.org}</h3>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-obsidian/60">
              {entry.title}
            </p>
            {entry.highlight && (
              <p className="mt-4 text-base leading-relaxed text-obsidian/85">{entry.highlight}</p>
            )}
            {entry.bullets.length > 0 && (
              <ul className="mt-5 space-y-2 border-l border-gold/70 pl-4 text-sm leading-relaxed text-obsidian/75">
                {entry.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <p className="font-display text-2xl text-mauve md:text-3xl">{entry.period}</p>
            <h3 className="mt-2 font-display text-2xl text-royal md:text-3xl">{entry.org}</h3>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-obsidian/60">
              {entry.title}
            </p>
            {entry.highlight && (
              <p className="mt-4 text-base leading-relaxed text-obsidian/85">{entry.highlight}</p>
            )}
            {entry.bullets.length > 0 && (
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-semibold text-royal hover:text-mauve">
                  More detail
                </summary>
                <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-obsidian/75">
                  {entry.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </article>
  );
}