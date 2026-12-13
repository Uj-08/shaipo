import { timeline } from "@/content/timeline";
import { sectionCopy } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { JourneyCard } from "@/components/work/JourneyCard";

export function JourneySection() {
  const education = timeline.filter((e) => e.kind === "education");

  return (
    <section id="journey" className="grain-light px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={sectionCopy.journey.learningTitle}
          intro="Education, discipline, and leadership beyond the job description."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="grain-light rounded-sm border border-royal/15 bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mauve">Class 12</p>
            <p className="mt-3 font-display text-6xl text-royal">96%</p>
            <p className="mt-4 border-t border-gold/50 pt-4 text-sm text-obsidian/65">
              The Millennium School, Noida
            </p>
          </article>
          <article className="grain-light rounded-sm border border-royal/15 bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mauve">
              Class 10 CGPA
            </p>
            <p className="mt-3 font-display text-6xl text-royal">9.6</p>
            <p className="mt-4 border-t border-gold/50 pt-4 text-sm text-obsidian/65">
              The Millennium School, Noida
            </p>
          </article>
        </div>
        <Stagger className="mt-8 space-y-6">
          {education.map((entry) => (
            <StaggerItem key={entry.id}>
              <JourneyCard entry={entry} variant="education" />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 flex flex-wrap gap-3">
          {sectionCopy.leadershipChips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-royal/25 bg-surface px-4 py-2 text-xs font-medium text-royal"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}