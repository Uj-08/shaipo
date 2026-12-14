import type { CaseStudy, TimelineEntry } from "@/content/types";
import { videoIsPortrait } from "@/lib/videoOrientation";
import { AudioFeature } from "@/components/media/AudioFeature";
import { DeckCarousel } from "@/components/media/DeckCarousel";
import { ImageGallery } from "@/components/media/ImageGallery";
import { MediaCarousel } from "@/components/media/MediaCarousel";
import { VideoFeature } from "@/components/media/VideoFeature";
import { YoutubeEmbed } from "@/components/media/YoutubeEmbed";
import { IntrinsicPhoto } from "@/components/ui/IntrinsicPhoto";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

function isSvg(src: string) {
  return src.endsWith(".svg");
}

function RolePhoto({ entry }: { entry: TimelineEntry }) {
  if (!entry.image) return null;
  if (entry.image.placeholder || isSvg(entry.image.src)) {
    return (
      <PlaceholderFrame
        src={entry.image.src}
        alt={entry.image.alt}
        label={entry.image.placeholder ? "Replace asset" : undefined}
        aspect="portrait"
      />
    );
  }
  return <IntrinsicPhoto src={entry.image.src} alt={entry.image.alt} />;
}

function Films({
  films,
  orientation = "landscape",
}: {
  films: { src: string; poster?: string; title: string; placeholder?: boolean }[];
  orientation?: "portrait" | "landscape";
}) {
  return (
    <div className="flex flex-col gap-8">
      {films.map((film) => (
        <VideoFeature
          key={film.src}
          src={film.src}
          poster={film.poster}
          title={film.title}
          placeholder={film.placeholder}
          orientation={orientation}
        />
      ))}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-royal/15 px-5 py-4">
      <p className="text-xs uppercase tracking-widest text-mauve">{label}</p>
      <p className="mt-1 font-display text-3xl text-royal">{value}</p>
    </div>
  );
}

export function CaseStudyEssay({
  project,
  entries,
}: {
  project: CaseStudy;
  entries: TimelineEntry[];
}) {
  const verified = project.metrics?.filter((metric) => metric.verified) ?? [];
  const metricVideos = project.media?.videos?.filter((video) => video.placement === "metrics") ?? [];
  const films = project.media?.videos?.filter((video) => video.placement !== "metrics") ?? [];
  const portraitFilms = films.filter((film) => videoIsPortrait(film.src));
  const wideFilms = films.filter((film) => !videoIsPortrait(film.src));
  const slides = project.media?.slides ?? [];
  const gallery = project.media?.gallery ?? [];
  const audio = project.media?.audio ?? [];
  const youtube = project.media?.youtube ?? [];
  const audioBesideFilm = portraitFilms.length > 0 && audio.length > 0;
  const paired = metricVideos.length > 0;
  const stackedMedia = project.slug === "creative-cultural-leadership";

  return (
    <div className="flex flex-col gap-8">
      {entries.map((entry) => {
        const carousel = (entry.slides?.length ?? 0) > 0;
        const hasMedia = carousel || Boolean(entry.image) || Boolean(entry.youtube);
        return (
        <section
          id={carousel || entries.length > 1 ? entry.id : entry === entries[0] ? "experience" : undefined}
          key={entry.id}
          className="scroll-mt-28"
        >
          <div className={stackedMedia ? "flex flex-col gap-6" : "grid items-start gap-6 md:grid-cols-12"}>
            <div className={hasMedia && !stackedMedia ? "md:col-span-7" : stackedMedia ? undefined : "md:col-span-12"}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mauve">{entry.period}</p>
              <h2 className="mt-1 font-display text-3xl text-royal">{entry.org}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-obsidian/60">{entry.title}</p>
              {entry.highlight && (
                <p className="mt-4 max-w-prose text-base leading-relaxed text-obsidian/85">{entry.highlight}</p>
              )}
              {entry.bullets.length > 0 && (
                <ul className="mt-3 max-w-prose space-y-2 text-base leading-relaxed text-obsidian/80">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
            {hasMedia && (
              <div className={stackedMedia ? "w-full min-w-0 max-w-full" : "min-w-0 md:col-span-5"}>
                {carousel && entry.slides ? (
                  <MediaCarousel slides={entry.slides} label={entry.org} />
                ) : entry.youtube ? (
                  <YoutubeEmbed
                    id={entry.youtube.id}
                    title={entry.youtube.title}
                    label={`${entry.org} video`}
                  />
                ) : (
                  <RolePhoto entry={entry} />
                )}
              </div>
            )}
          </div>
        </section>
        );
      })}

      {project.copywriting && project.copywriting.slides.length > 0 && (
        <section id="copywriting" className="scroll-mt-28">
          <h2 className="font-display text-3xl text-royal">Copywriting</h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-obsidian/85">
            {project.copywriting.intro}
          </p>
          <div className="mt-8">
            <MediaCarousel slides={project.copywriting.slides} label="Copywriting" />
          </div>
        </section>
      )}

      {!paired && verified.length > 0 && (
        <section id="results" className="scroll-mt-28">
          <div className={verified.length === 1 ? "max-w-xs" : "grid gap-4 sm:grid-cols-3"}>
            {verified.map((metric) => (
              <Metric key={metric.label} label={metric.label} value={metric.value} />
            ))}
          </div>
        </section>
      )}

      {paired && (
        <div className="flex flex-col gap-4">
          {verified.length > 0 && (
            <div className={verified.length === 1 ? "max-w-xs" : "grid gap-4 sm:grid-cols-3"}>
              {verified.map((metric) => (
                <Metric key={metric.label} label={metric.label} value={metric.value} />
              ))}
            </div>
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

      {wideFilms.length > 0 && (
        <section id="film" className="scroll-mt-28">
          <Films films={wideFilms} />
        </section>
      )}

      {portraitFilms.length > 0 && (
        <section id={wideFilms.length === 0 ? "film" : undefined} className="scroll-mt-28">
          {audioBesideFilm ? (
            <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
              <div className="shrink-0">
                <Films films={portraitFilms} orientation="portrait" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-8" id={youtube.length === 0 ? "radio-ad" : undefined}>
                {audio.map((clip) => (
                  <AudioFeature key={clip.src} src={clip.src} title={clip.title} tall />
                ))}
              </div>
            </div>
          ) : (
            <Films films={portraitFilms} orientation="portrait" />
          )}
        </section>
      )}

      {slides.length > 0 && (
        <section id="deck" className="scroll-mt-28">
          <DeckCarousel slides={slides} />
        </section>
      )}

      {gallery.length > 0 && (
        <section id="gallery" className="scroll-mt-28">
          <ImageGallery items={gallery} />
        </section>
      )}

      {((!audioBesideFilm && audio.length > 0) || youtube.length > 0) && (
        <section
          id={audio.length > 0 && youtube.length > 0 ? "campaign" : audio.length > 0 ? "radio-ad" : "video-ad"}
          className="scroll-mt-28 flex flex-col gap-8"
        >
          {!audioBesideFilm &&
            audio.map((clip) => <AudioFeature key={clip.src} src={clip.src} title={clip.title} />)}
          {youtube.map((video) => (
            <YoutubeEmbed key={video.id} id={video.id} title={video.title} label="The House of Turiya video ad" />
          ))}
        </section>
      )}
    </div>
  );
}
