import Image from "next/image";

type Props = {
  src?: string;
  poster?: string;
  title: string;
  placeholder?: boolean;
};

export function VideoFeature({ src, poster, title, placeholder }: Props) {
  if (placeholder || !src) {
    return (
      <figure className="overflow-hidden rounded-sm ring-1 ring-royal/15">
        <div className="relative aspect-video bg-cosmic">
          {poster && (
            <Image src={poster} alt="" fill className="object-cover opacity-60" sizes="100vw" />
          )}
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
            <p className="text-sm text-surface/90">
              [Video placeholder] Add your Turiya advertising film at{" "}
              <code className="text-gold">content/projects.ts</code> → <code className="text-gold">media.video.src</code>
            </p>
          </div>
        </div>
        <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
          {title}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-sm ring-1 ring-royal/15">
      <video
        className="aspect-video w-full bg-obsidian"
        controls
        preload="metadata"
        poster={poster}
        playsInline
      >
        <source src={src} />
        <track kind="captions" />
      </video>
      <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
        {title}
      </figcaption>
    </figure>
  );
}