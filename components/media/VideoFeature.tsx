"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

declare module "react" {
  interface VideoHTMLAttributes<T> {
    loading?: "eager" | "lazy";
  }
}
import Image from "next/image";
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

type Props = {
  src?: string;
  poster?: string;
  title: string;
  placeholder?: boolean;
};

type Frame = { width: number; height: number };

function readFrame(video: HTMLVideoElement): Frame | null {
  if (video.videoWidth > 0 && video.videoHeight > 0) {
    return { width: video.videoWidth, height: video.videoHeight };
  }
  return null;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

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
              [Video placeholder] Add the file in{" "}
              <code className="text-gold">content/projects.ts</code> →{" "}
              <code className="text-gold">media.videos</code>
            </p>
          </div>
        </div>
        <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
          {title}
        </figcaption>
      </figure>
    );
  }

  return <SitePlayer src={src} poster={poster} title={title} />;
}

function SitePlayer({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const frameRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const seekId = useId();
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [frame, setFrame] = useState<Frame>({ width: 16, height: 9 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration)) setDuration(video.duration);
    const next = readFrame(video);
    if (next) setFrame(next);
  }, []);

  useEffect(() => {
    const seek = seekRef.current;
    if (!seek) return;
    const max = duration > 0 ? duration : 1;
    const value = duration > 0 ? currentTime : 0;
    seek.style.setProperty("--attr-min", "0");
    seek.style.setProperty("--attr-max", String(max));
    seek.style.setProperty("--control-value", String(value));
  }, [currentTime, duration]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  function toggleFullscreen() {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement === frame) {
      void document.exitFullscreen();
    } else {
      void frame.requestFullscreen();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    const onSeek = target instanceof HTMLInputElement && target.type === "range";
    const onButton = target.closest("button");

    if (event.key === " " || event.key === "Spacebar") {
      if (onButton || onSeek) return;
      event.preventDefault();
      toggle();
      return;
    }
    if (event.key === "m" || event.key === "M") {
      event.preventDefault();
      toggleMute();
      return;
    }
    if (event.key === "f" || event.key === "F") {
      event.preventDefault();
      toggleFullscreen();
      return;
    }
    if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && !onSeek) {
      event.preventDefault();
      const video = videoRef.current;
      if (!video) return;
      const delta = event.key === "ArrowRight" ? 5 : -5;
      video.currentTime = Math.min(Math.max(video.currentTime + delta, 0), video.duration || 0);
    }
  }

  const showBar = !playing || hover;
  const portrait = frame.height > frame.width;
  const playerStyle = {
    "--player-ratio": String(frame.width / frame.height),
    ...(portrait && !fullscreen
      ? {
          width: "min(100%, calc(min(28rem, 50dvh) * var(--player-ratio)))",
          marginInline: "auto",
        }
      : null),
  } as CSSProperties;
  const controlBtn =
    "inline-flex min-h-6 min-w-6 shrink-0 items-center justify-center text-surface hover:text-gold [@media(pointer:coarse)]:min-h-11 [@media(pointer:coarse)]:min-w-11";

  return (
    <figure
      ref={frameRef}
      className="player-frame group overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15"
      data-orientation={portrait ? "portrait" : "landscape"}
      style={playerStyle}
      tabIndex={0}
      aria-label={title}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="player-stage relative" onClick={toggle}>
        <video
          ref={videoRef}
          className="w-full bg-obsidian object-contain"
          style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
          preload="metadata"
          poster={poster}
          playsInline
          loading="lazy"
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            setDuration(video.duration);
            const next = readFrame(video);
            if (next) setFrame(next);
          }}
        >
          <source src={src} />
        </video>

        {!started && (
          <button
            type="button"
            className="absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-cosmic shadow-[0_0_24px_rgba(251,236,20,0.45)]"
            aria-label={`Play ${title}`}
            onClick={(event) => {
              event.stopPropagation();
              toggle();
            }}
          >
            <Play className="size-7" aria-hidden />
          </button>
        )}

        <div
          className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-cosmic/90 px-3 py-1 transition-opacity ${
            showBar
              ? "opacity-100"
              : "pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className={controlBtn}
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            aria-pressed={playing}
            onClick={toggle}
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <label htmlFor={seekId} className="sr-only">
            Seek {title}
          </label>
          <input
            ref={seekRef}
            id={seekId}
            className="player-seek"
            type="range"
            min={0}
            max={duration > 0 ? duration : 0}
            step={0.1}
            value={duration > 0 ? Math.min(currentTime, duration) : 0}
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            onChange={(event) => {
              const next = Number(event.target.value);
              const video = videoRef.current;
              if (video) video.currentTime = next;
              setCurrentTime(next);
            }}
          />
          <span className="shrink-0 text-xs tabular-nums text-surface/80" aria-hidden>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <button
            type="button"
            className={controlBtn}
            aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
            aria-pressed={muted}
            onClick={toggleMute}
          >
            {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          </button>
          <button
            type="button"
            className={controlBtn}
            aria-label={fullscreen ? `Exit full screen ${title}` : `Full screen ${title}`}
            onClick={toggleFullscreen}
          >
            {fullscreen ? (
              <Minimize2 className="size-4" aria-hidden />
            ) : (
              <Maximize2 className="size-4" aria-hidden />
            )}
          </button>
        </div>
      </div>
      <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
        {title}
      </figcaption>
    </figure>
  );
}
