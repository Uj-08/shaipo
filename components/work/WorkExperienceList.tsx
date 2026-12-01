import { getTimelineEntriesForProject } from "@/content/timeline";
import { sectionCopy } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { JourneyCard } from "@/components/work/JourneyCard";

type Props = {
  timelineIds: string[];
};

export function WorkExperienceList({ timelineIds }: Props) {
  const entries = getTimelineEntriesForProject(timelineIds);

  if (entries.length === 0) {
    return (
      <section
        id="experience"
        className="mb-14 scroll-mt-28 border-t border-royal/10 pt-14"
        aria-labelledby="experience-heading"
      >
        <SectionTitle title={sectionCopy.journey.workTitle} />
        <p
          className="mt-10 rounded-sm border border-dashed border-mauve/40 bg-surface-muted px-6 py-8 text-sm text-mauve"
        >
          [Placeholder] Link related roles via{" "}
          <code className="text-royal">relatedTimelineIds</code> in{" "}
          <code className="text-royal">content/projects.ts</code> for this project.
        </p>
      </section>
    );
  }

  return (
    <section
      id="experience"
      className="mb-14 scroll-mt-28 border-t border-royal/10 pt-14"
      aria-labelledby="experience-heading"
    >
      <SectionTitle title={sectionCopy.journey.workTitle} />
      {entries.length === 1 && (
        <p className="mt-4 text-sm font-medium text-obsidian/65">{entries[0].org}</p>
      )}
      <Stagger className="mt-10 space-y-6">
        {entries.map((entry) => (
          <StaggerItem key={entry.id}>
            <JourneyCard entry={entry} variant="work" />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}