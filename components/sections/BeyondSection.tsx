import { beyondHighlights } from "@/content/timeline";
import { sections } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { ImageReveal } from "@/components/ui/ImageReveal";

const beyondMeta = sections.find((s) => s.id === "beyond");

export function BeyondSection() {
  return (
    <section
      id="beyond"
      className="border-y border-royal/10 bg-[color-mix(in_srgb,var(--color-royal)_6%,var(--color-surface))] px-5 py-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={beyondMeta?.label ?? "Beyond the classroom"} intro={beyondMeta?.intro} />
        <Stagger className="mt-14 grid gap-8 md:grid-cols-2">
          {beyondHighlights.map((item) => (
            <StaggerItem key={item.title}>
              <article className="grid h-full overflow-hidden rounded-sm border border-royal/15 bg-surface md:grid-cols-5">
                {item.image && (
                  <div className="md:col-span-2 md:h-full">
                    <ImageReveal
                      src={item.image}
                      alt={item.alt}
                      aspectClass="aspect-[16/10] w-full md:aspect-auto md:h-full md:min-h-52"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                )}
                <div className={`p-8 ${item.image ? "md:col-span-3" : "md:col-span-5"}`}>
                  <h3 className="font-display text-2xl text-royal">{item.title}</h3>
                  {item.location && (
                    <p className="mt-1 text-xs uppercase tracking-widest text-mauve">{item.location}</p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-obsidian/80">{item.narrative}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}