import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { getTimelineEntriesForProject } from "@/content/timeline";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { VideoFeature } from "@/components/media/VideoFeature";
import { ImageGallery } from "@/components/media/ImageGallery";
import { DeckCarousel } from "@/components/media/DeckCarousel";
import { AudioFeature } from "@/components/media/AudioFeature";
import { YoutubeEmbed } from "@/components/media/YoutubeEmbed";
import { WorkExperienceList } from "@/components/work/WorkExperienceList";
import { ArrowLeft } from "lucide-react";

type NavItem = { id: string; title: string };

function caseStudyNav(project: CaseStudy): NavItem[] {
  const items: NavItem[] = [];
  const verified = project.metrics?.filter((m) => m.verified) ?? [];
  const metricVideos = project.media?.videos?.filter((v) => v.placement === "metrics") ?? [];
  if (verified.length > 0 || metricVideos.length > 0) {
    const title =
      verified.length === 1 && metricVideos.length <= 1
        ? verified[0].label
        : metricVideos.length === 1 && verified.length === 0
          ? metricVideos[0].title
          : "Results";
    items.push({ id: "results", title });
  }
  if (getTimelineEntriesForProject(project.relatedTimelineIds ?? []).length > 0) {
    items.push({ id: "experience", title: "My role and responsibilities" });
  }
  const films = project.media?.videos?.filter((v) => v.placement !== "metrics") ?? [];
  if (films.length === 1) items.push({ id: "film", title: films[0].title });
  else if (films.length > 1) items.push({ id: "film", title: "Film" });
  if ((project.media?.slides?.length ?? 0) > 0) items.push({ id: "deck", title: "Brand deck" });
  if ((project.media?.gallery?.length ?? 0) > 0) items.push({ id: "gallery", title: "Gallery" });
  const audio = project.media?.audio ?? [];
  if (audio.length === 1) items.push({ id: "radio-ad", title: audio[0].title });
  else if (audio.length > 1) items.push({ id: "radio-ad", title: "Radio ads" });
  const youtube = project.media?.youtube ?? [];
  if (youtube.length === 1) items.push({ id: "video-ad", title: youtube[0].title });
  else if (youtube.length > 1) items.push({ id: "video-ad", title: "Video ads" });
  return items;
}

export function CaseStudyLayout({ project }: { project: CaseStudy }) {
  const experienceIds = project.relatedTimelineIds ?? [];
  const audio = project.media?.audio ?? [];
  const youtube = project.media?.youtube ?? [];
  const navItems = caseStudyNav(project);
  const verifiedMetrics = project.metrics?.filter((m) => m.verified) ?? [];
  const metricVideos = project.media?.videos?.filter((v) => v.placement === "metrics") ?? [];
  const films = project.media?.videos?.filter((v) => v.placement !== "metrics") ?? [];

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
          <p className="mt-8 font-display text-6xl text-gold md:text-8xl">{project.index}</p>
          <h1 className="mt-4 font-display text-4xl text-surface md:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-surface/75">{project.excerpt}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <span key={c} className="text-xs uppercase tracking-wider text-mauve">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:grid-cols-12 md:px-8">
        <aside className="hidden md:col-span-3 md:block">
          <nav className="sticky top-28 space-y-2" aria-label="Case study sections">
            {navItems.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block text-xs font-semibold uppercase tracking-wide text-mauve hover:text-royal"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="md:col-span-9">
          <PlaceholderFrame
            src={project.cover.src}
            alt={project.cover.alt}
            aspect="wide"
            label={project.cover.placeholder ? "Cover — replace asset" : undefined}
            className="mb-16"
          />

          {(verifiedMetrics.length > 0 || metricVideos.length > 0) && (
            <div id="results" className="mb-16 scroll-mt-28 space-y-6">
              {verifiedMetrics.length > 0 && (
                <dl className="grid gap-6 sm:grid-cols-3">
                  {verifiedMetrics.map((m) => (
                    <div key={m.label} className="border border-royal/15 p-6">
                      <dt className="text-xs uppercase tracking-widest text-mauve">{m.label}</dt>
                      <dd className="mt-2 font-display text-3xl text-royal">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {metricVideos.map((video) => (
                <VideoFeature
                  key={video.src}
                  src={video.src}
                  poster={video.poster}
                  title={video.title}
                  placeholder={video.placeholder}
                />
              ))}
            </div>
          )}

          <WorkExperienceList timelineIds={experienceIds} />

          {films.length > 0 && (
            <div id="film" className="scroll-mt-28 space-y-6">
              {films.map((video) => (
                <VideoFeature
                  key={video.src}
                  src={video.src}
                  poster={video.poster}
                  title={video.title}
                  placeholder={video.placeholder}
                />
              ))}
            </div>
          )}

          {project.media?.slides && project.media.slides.length > 0 && (
            <div id="deck" className="scroll-mt-28">
              <DeckCarousel slides={project.media.slides} />
            </div>
          )}

          {project.media?.gallery && project.media.gallery.length > 0 && (
            <div id="gallery" className="scroll-mt-28">
              <ImageGallery items={project.media.gallery} />
            </div>
          )}

          {audio.length > 0 && (
            <div id="radio-ad" className="mt-16 scroll-mt-28">
              {audio.map((clip) => (
                <AudioFeature key={clip.src} src={clip.src} title={clip.title} />
              ))}
            </div>
          )}

          {youtube.length > 0 && (
            <div id="video-ad" className="scroll-mt-28">
              {youtube.map((video) => (
                <YoutubeEmbed key={video.id} id={video.id} title={video.title} />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}