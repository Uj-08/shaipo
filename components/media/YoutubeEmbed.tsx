type Props = { id: string; title: string };

export function YoutubeEmbed({ id, title }: Props) {
  return (
    <figure className="mt-12 overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15">
      <div className="relative aspect-video">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title="The House of Turiya video ad"
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
        {title}
      </figcaption>
    </figure>
  );
}
