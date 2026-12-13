import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { CASE_STUDY_VISIBLE_NAV } from "@/content/types";
import { ContentBlocks } from "@/components/case-study/ContentBlocks";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { VideoFeature } from "@/components/media/VideoFeature";
import { ImageGallery } from "@/components/media/ImageGallery";
import { DeckCarousel } from "@/components/media/DeckCarousel";
import { WorkExperienceList } from "@/components/work/WorkExperienceList";
import { ArrowLeft } from "lucide-react";

const roleTitle = "My role and responsibilities";

export function CaseStudyLayout({ project }: { project: CaseStudy }) {
  const experienceIds = project.relatedTimelineIds ?? [];
  const navItems = CASE_STUDY_VISIBLE_NAV;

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
                key={s.key}
                href={`#${s.key}`}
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

          {((project.metrics && project.metrics.some((m) => m.verified)) ||
            project.media?.videos?.some((v) => v.placement === "metrics")) && (
            <div className="mb-16 space-y-6">
              {project.metrics && project.metrics.some((m) => m.verified) && (
                <dl className="grid gap-6 sm:grid-cols-3">
                  {project.metrics
                    .filter((m) => m.verified)
                    .map((m) => (
                      <div key={m.label} className="border border-royal/15 p-6">
                        <dt className="text-xs uppercase tracking-widest text-mauve">{m.label}</dt>
                        <dd className="mt-2 font-display text-3xl text-royal">{m.value}</dd>
                      </div>
                    ))}
                </dl>
              )}
              {project.media?.videos
                ?.filter((v) => v.placement === "metrics")
                .map((video) => (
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

          {/* <section id="role" className="mb-14 scroll-mt-28">
            <h2 className="font-display text-2xl text-royal">{roleTitle}</h2>
            <div className="mt-4">
              <ContentBlocks blocks={project.narrative.role} />
            </div>
          </section> */}

          <WorkExperienceList timelineIds={experienceIds} />

          {project.media?.videos
            ?.filter((v) => v.placement !== "metrics")
            .map((video) => (
              <VideoFeature
                key={video.src}
                src={video.src}
                poster={video.poster}
                title={video.title}
                placeholder={video.placeholder}
              />
            ))}

          {project.media?.slides && project.media.slides.length > 0 && (
            <DeckCarousel slides={project.media.slides} />
          )}

          {project.media?.gallery && <ImageGallery items={project.media.gallery} />}
        </div>
      </div>
    </article>
  );
}