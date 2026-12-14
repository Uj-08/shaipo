"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

type Props = {
  src: string;
  title: string;
  tall?: boolean;
};

const BARS = [12, 28, 18, 40, 16, 34, 22, 44, 14, 30, 10, 36, 24, 42, 18, 32, 20, 38, 16, 28];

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

export function AudioFeature({ src, title, tall = false }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const seekId = useId();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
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
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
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
    if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && !onSeek) {
      event.preventDefault();
      const audio = audioRef.current;
      if (!audio) return;
      const delta = event.key === "ArrowRight" ? 5 : -5;
      audio.currentTime = Math.min(Math.max(audio.currentTime + delta, 0), audio.duration || 0);
    }
  }

  const controlBtn =
    "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-surface hover:text-gold";

  return (
    <figure
      className={`flex flex-col overflow-hidden rounded-sm bg-cosmic ring-1 ring-royal/15 ${
        tall ? "md:min-h-0 md:flex-1" : ""
      }`}
      tabIndex={0}
      aria-label={title}
      onKeyDown={onKeyDown}
    >
      <div className="px-5 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color-mix(in_srgb,white_65%,var(--color-mauve))]">
          Radio advertisement
        </p>
        <h3 className="mt-1 font-display text-2xl text-surface">{title}</h3>
      </div>
      <div className="flex min-h-24 flex-1 items-end justify-center gap-1 px-5 py-6" aria-hidden>
        {BARS.map((height, index) => (
          <span
            key={index}
            className="radio-bar w-1.5 rounded-full bg-[color-mix(in_srgb,white_70%,var(--color-mauve))]"
            data-playing={playing ? "true" : "false"}
            style={{ height, animationDelay: `${(index % 7) * 80}ms` }}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 px-3 py-3">
        <audio
          ref={audioRef}
          className="hidden"
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        >
          <source src={src} type="audio/mpeg" />
        </audio>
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
            const audio = audioRef.current;
            if (audio) audio.currentTime = next;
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
    </figure>
  );
}
