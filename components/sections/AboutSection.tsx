import {
  BookOpen,
  Eye,
  FileText,
  Lightbulb,
  Palette,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

const iconMap: Record<string, LucideIcon> = {
  "file-text": FileText,
  sparkles: Sparkles,
  eye: Eye,
  lightbulb: Lightbulb,
  "book-open": BookOpen,
  search: Search,
  palette: Palette,
};

export function AboutSection() {
  return (
    <section id="about" className="grain-light border-t border-royal/10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="A little more about me" />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-3xl leading-snug text-royal md:text-4xl text-balance">
              {site.profileSummary}
            </p>
            <p className="mt-6 text-base leading-relaxed text-obsidian/80">
              English literature and theatre taught me to find the story; brand strategy teaches me to
              make people feel it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {site.skills.map((s) => {
                const Icon = iconMap[s.icon] ?? Sparkles;
                return (
                  <StaggerItem key={s.label}>
                    <div className="flex h-full flex-col items-start gap-3 rounded-sm border border-royal/15 bg-surface p-4 transition hover:border-mauve">
                      <Icon className="h-5 w-5 text-mauve" aria-hidden />
                      <span className="text-sm font-semibold text-royal">{s.label}</span>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
            <ul className="mt-8 flex flex-wrap gap-2">
              {site.themes.slice(0, 5).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-royal/20 px-3 py-1 text-xs font-medium text-royal"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}