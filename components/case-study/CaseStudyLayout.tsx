import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { getTimelineEntriesForProject } from "@/content/timeline";
import { IntrinsicPhoto } from "@/components/ui/IntrinsicPhoto";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { CaseStudyEssay } from "@/components/case-study/CaseStudyEssay";
import { ArrowLeft } from "lucide-react";

type NavItem = { id: string; title: string };

function caseStudyNav(project: CaseStudy): NavItem[] {
  const items: NavItem[] = [];
  const entries = getTimelineEntriesForProject(project.relatedTimelineIds ?? []);
  const slid = entries.filter((entry) => (entry.slides?.length ?? 0) > 0);
  if (slid.length > 1) {
    for (const entry of slid) items.push({ id: entry.id, title: entry.org });
  } else if (entries.length > 1) {
    for (const entry of entries) items.push({ id: entry.id, title: entry.org });
  } else if (entries.length > 0) {
    items.push({ id: "experience", title: "My role and responsibilities" });
  }
  if ((project.copywriting?.slides.length ?? 0) > 0) {
    items.push({ id: "copywriting", title: "Copywriting" });
  }
  const verified = project.metrics?.filter((metric) => metric.verified) ?? [];
  const metricVideos = project.media?.videos?.filter((video) => video.placement === "metrics") ?? [];
  if (metricVideos.length === 0 && verified.length > 0) {
    items.push({
      id: "results",
      title: verified.length === 1 ? verified[0].label : "Results",
    });
  }
  const films = project.media?.videos?.filter((video) => video.placement !== "metrics") ?? [];
  if (films.length === 1) items.push({ id: "film", title: films[0].title });
  else if (films.length > 1) items.push({ id: "film", title: "Film" });
  if ((project.media?.slides?.length ?? 0) > 0) items.push({ id: "deck", title: "Brand deck" });
  if ((project.media?.gallery?.length ?? 0) > 0) items.push({ id: "gallery", title: "Gallery" });
  const audio = project.media?.audio ?? [];
  const youtube = project.media?.youtube ?? [];
  if (audio.length > 0 && youtube.length > 0) {
    items.push({ id: "campaign", title: "Campaign" });
  } else if (audio.length === 1) {
    items.push({ id: "radio-ad", title: audio[0].title });
  } else if (audio.length > 1) {
    items.push({ id: "radio-ad", title: "Radio ads" });
  } else if (youtube.length === 1) {
    items.push({ id: "video-ad", title: youtube[0].title });
  } else if (youtube.length > 1) {
    items.push({ id: "video-ad", title: "Video ads" });
  }
  return items;
}

function SectionLinks({ items, className }: { items: NavItem[]; className: string }) {
  return items.map((item) => (
    <a key={item.id} href={`#${item.id}`} className={className}>
      {item.title}
    </a>
  ));
}

export function CaseStudyLayout({ project }: { project: CaseStudy }) {
  const entries = getTimelineEntriesForProject(project.relatedTimelineIds ?? []);
  const navItems = caseStudyNav(project);
  const linkClass =
    "block text-xs font-semibold uppercase tracking-wide text-mauve hover:text-royal";
  const photoCover = !project.cover.placeholder && !project.cover.src.endsWith(".svg");
  const cover = project.cover.placeholder || project.cover.src.endsWith(".svg") ? (
    <div className="w-full overflow-hidden rounded-sm ring-1 ring-gold/40">
      <PlaceholderFrame
        src={project.cover.src}
        alt={project.cover.alt}
        aspect="wide"
        label={project.cover.placeholder ? "Cover — replace asset" : undefined}
      />
    </div>
  ) : (
    <IntrinsicPhoto
      src={project.cover.src}
      alt={project.cover.alt}
      className="h-auto max-h-[min(32rem,50dvh)] w-auto max-w-full rounded-sm ring-1 ring-gold/40"
    />
  );

  return (
    <article className="min-h-screen bg-surface">
      <div className="gradient-cosmic px-5 pb-16 pt-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-surface/80 hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Selected work
          </Link>
          <div className={photoCover ? "mt-8 grid items-center gap-8 md:grid-cols-12" : "mt-8"}>
            <div className={photoCover ? "md:col-span-7" : undefined}>
              <p className="font-display text-6xl text-gold md:text-8xl">{project.index}</p>
              <h1 className="mt-4 font-display text-4xl text-surface md:text-6xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-lg text-surface/75">{project.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <span key={category} className="text-xs uppercase tracking-wider text-mauve">
                    {category}
                  </span>
                ))}
              </div>
            </div>
            {photoCover && <div className="justify-self-center md:col-span-5 md:justify-self-end">{cover}</div>}
          </div>
          {!photoCover && <div className="mt-10 flex justify-center">{cover}</div>}
          {navItems.length > 0 && (
            <nav
              className="mt-8 flex gap-4 overflow-x-auto md:hidden"
              aria-label="Case study sections"
            >
              <SectionLinks
                items={navItems}
                className="shrink-0 text-xs font-semibold uppercase tracking-wide text-surface/80 hover:text-gold"
              />
            </nav>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:grid-cols-12 md:px-8">
        {navItems.length > 0 && (
          <aside className="hidden md:col-span-3 md:block">
            <nav className="sticky top-28 space-y-2" aria-label="Case study sections">
              <SectionLinks items={navItems} className={linkClass} />
            </nav>
          </aside>
        )}
        <div className={navItems.length > 0 ? "md:col-span-9" : "md:col-span-12"}>
          <CaseStudyEssay project={project} entries={entries} />
        </div>
      </div>
    </article>
  );
}
