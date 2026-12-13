import { getTimelineEntriesForProject } from "@/content/timeline";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { JourneyCard } from "@/components/work/JourneyCard";

type Props = {
  timelineIds: string[];
};

export function WorkExperienceList({ timelineIds }: Props) {
  const entries = getTimelineEntriesForProject(timelineIds);

  if (entries.length === 0) return null;

  return (
    <section id="experience" className="mb-14 scroll-mt-28 border-t border-royal/10 pt-14">
      <Stagger className="space-y-6">
        {entries.map((entry) => (
          <StaggerItem key={entry.id}>
            <JourneyCard entry={entry} variant="work" />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}