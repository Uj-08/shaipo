"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";

declare module "react" {
  interface VideoHTMLAttributes<T> {
    loading?: "eager" | "lazy";
  }
}
import Image from "next/image";
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

type Props = {
  src?: string;
  poster?: string;
  title: string;
  placeholder?: boolean;
  orientation?: "portrait" | "landscape";
  bare?: boolean;
  width?: number;
  height?: number;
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

export function VideoFeature({
  src,
  poster,
  title,
  placeholder,
  orientation = "landscape",
  bare = false,
  width,
  height,
}: Props) {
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

  return (
    <SitePlayer
      src={src}
      poster={poster}
      title={title}
      orientation={orientation}
      bare={bare}
      width={width}
      height={height}
    />
  );
}

function pointerOutside(event: globalThis.PointerEvent, dialog: HTMLDialogElement) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

function SitePlayer({
  src,
  poster,
  title,
  orientation,
  bare,
  width,
  height,
}: {
  src: string;
  poster?: string;
  title: string;
  orientation: "portrait" | "landscape";
  bare: boolean;
  width?: number;
  height?: number;
}) {
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inlineStageRef = useRef<HTMLDivElement>(null);
  const dialogStageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const seekId = useId();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const timeRef = useRef(0);
  const [frame, setFrame] = useState<Frame>(
    width && height
      ? { width, height }
      : orientation === "portrait"
        ? { width: 720, height: 1280 }
        : { width: 1280, height: 720 },
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", "any");
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const onDown = (event: globalThis.PointerEvent) => {
      pressedOutside = pointerOutside(event, dialog);
    };
    const onUp = (event: globalThis.PointerEvent) => {
      if (pressedOutside && pointerOutside(event, dialog)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const media = videoRef.current;
    if (!dialog || !media) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      if (timeRef.current > 0 && media.currentTime < 0.2) media.currentTime = timeRef.current;
      void media.play().catch(() => setPlaying(false));
    } else if (dialog.open) {
      media.pause();
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      videoRef.current?.pause();
      setOpen(false);
      playButtonRef.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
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
  }, [currentTime, duration, open]);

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

  function expand() {
    setOpen(true);
  }

  function onPreviewKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "f" || event.key === "F") {
      event.preventDefault();
      expand();
      return;
    }
    if ((event.key === " " || event.key === "Spacebar") && event.target === event.currentTarget) {
      event.preventDefault();
      toggle();
    }
  }

  function onDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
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

  const portrait = frame.height > frame.width;
  const playerStyle = {
    "--player-ratio": String(frame.width / frame.height),
  } as CSSProperties;

  function rememberTime(video: HTMLVideoElement) {
    timeRef.current = video.currentTime;
    setCurrentTime(video.currentTime);
  }

  const hideFilm = bare && !playing && currentTime === 0 && !open;
  const video = (
    <video
      ref={videoRef}
      className={`absolute inset-0 z-0 block h-full w-full ${open ? "bg-obsidian" : ""} ${hideFilm ? "opacity-0" : ""}`}
      style={{ objectFit: open || bare ? "contain" : "cover" }}
      width={frame.width}
      height={frame.height}
      preload="metadata"
      poster={poster}
      playsInline
      muted={muted}
      loading="lazy"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onTimeUpdate={(event) => rememberTime(event.currentTarget)}
      onLoadedMetadata={(event) => {
        const nextVideo = event.currentTarget;
        setDuration(nextVideo.duration);
        const next = readFrame(nextVideo);
        if (next) setFrame(next);
      }}
    >
      <source src={src} />
    </video>
  );
  const controlBtn =
    "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-surface hover:text-gold";
  const portalTarget = ready ? (open ? dialogStageRef.current : inlineStageRef.current) : null;

  return (
    <>
      <figure
        className="player-frame group overflow-clip rounded-sm bg-cosmic ring-1 ring-royal/15"
        data-orientation={portrait ? "portrait" : "landscape"}
        data-bare={bare ? "true" : undefined}
        style={playerStyle}
        tabIndex={0}
        aria-label={title}
        onKeyDown={onPreviewKeyDown}
      >
        <div ref={inlineStageRef} className="player-stage">
          {poster && !posterReady && (
            <div className="media-skeleton pointer-events-none absolute inset-0 z-[1]" aria-hidden />
          )}
          {poster && bare ? (
            <img
              src={poster}
              alt=""
              width={frame.width}
              height={frame.height}
              className="campaign-photo object-contain"
              style={{ "--photo-ratio": String(frame.width / frame.height) } as CSSProperties}
              onLoad={(event) => {
                if (event.currentTarget.naturalWidth > 0) setPosterReady(true);
              }}
            />
          ) : poster ? (
            <Image
              src={poster}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 32rem"
              onLoad={(event) => {
                if (event.currentTarget.naturalWidth > 0) setPosterReady(true);
              }}
            />
          ) : null}
          {portalTarget ? null : video}
          <button
            ref={playButtonRef}
            type="button"
            className="absolute inset-0 z-10 cursor-pointer"
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            aria-pressed={playing}
            onClick={toggle}
          >
            <span
              className={`absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-cosmic shadow-[0_0_24px_rgba(251,236,20,0.45)] ${
                playing ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" : ""
              }`}
            >
              {playing ? <Pause className="size-7" aria-hidden /> : <Play className="size-7" aria-hidden />}
            </span>
          </button>
          <button
            type="button"
            className="absolute right-3 bottom-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
            aria-label={`Full screen ${title}`}
            onClick={expand}
          >
            <Maximize2 className="size-4" aria-hidden />
          </button>
        </div>
        {bare ? null : (
          <figcaption className="bg-surface px-4 py-2 text-xs uppercase tracking-widest text-mauve">
            {title}
          </figcaption>
        )}
      </figure>
      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby={titleId}
        onKeyDown={onDialogKeyDown}
      >
        <div className="relative flex h-full min-h-0 flex-col">
          <form method="dialog" className="absolute top-3 right-3 z-10">
            <button
              type="submit"
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-full bg-cosmic/80 text-gold ring-1 ring-gold/40"
              aria-label={`Close ${title}`}
            >
              <X className="size-5" aria-hidden />
            </button>
          </form>
          <div ref={dialogStageRef} className="relative min-h-0 flex-1 bg-obsidian" />
          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-cosmic"
              aria-label={playing ? `Pause ${title}` : `Play ${title}`}
              aria-pressed={playing}
              onClick={toggle}
            >
              {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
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
                const media = videoRef.current;
                if (media) media.currentTime = next;
                timeRef.current = next;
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
          </div>
          <h1 id={titleId} className="px-4 py-3 text-xs font-normal uppercase tracking-widest text-mauve">
            {title}
          </h1>
        </div>
      </dialog>
      {portalTarget ? createPortal(video, portalTarget) : null}
    </>
  );
}
