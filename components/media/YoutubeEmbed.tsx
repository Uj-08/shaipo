"use client";

import { useState } from "react";

type Props = { id: string; title: string; label: string };

export function YoutubeEmbed({ id, title, label }: Props) {
  const [ready, setReady] = useState(false);

  return (
    <figure className="overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15">
      <div className="relative aspect-video">
        {!ready && <div className="media-skeleton absolute inset-0 z-10" aria-hidden />}
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={label}
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onLoad={() => setReady(true)}
        />
      </div>
      <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
        {title}
      </figcaption>
    </figure>
  );
}
