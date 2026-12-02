"use client";

import Image from "next/image";
import {
  BookOpen,
  Eye,
  FileText,
  Lightbulb,
  Palette,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { motion, useReducedMotion } from "framer-motion";
import { staggerItem } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  "file-text": FileText,
  sparkles: Sparkles,
  eye: Eye,
  lightbulb: Lightbulb,
  "book-open": BookOpen,
  search: Search,
  palette: Palette,
};

const literatureLine =
  "English literature and theatre taught me to find the story; brand strategy teaches me to make people feel it.";

/** Shared 0–100 space; stage aspect must match `VIEWBOX.w / VIEWBOX.h`. */
const VIEWBOX = { w: 100, h: 52 };
const FOCUS = { x: 50, y: 29 };
const ARC_R = 39;

function arcPoints(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const deg = 150 - t * 118;
    const rad = (deg * Math.PI) / 180;
    return {
      x: FOCUS.x + ARC_R * Math.cos(rad),
      y: FOCUS.y + ARC_R * Math.sin(rad),
    };
  });
}

const orbitSkills = arcPoints(site.skills.length);

function PortraitOrb({ reduced, sizeClass }: { reduced: boolean; sizeClass: string }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="relative"
    >
      <span className="pointer-events-none absolute -inset-5 rounded-full border border-gold/20" />
      <span className="pointer-events-none absolute -inset-8 rounded-full border border-gold/12" />
      <motion.span
        aria-hidden
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-11 rounded-full border border-dashed border-gold/20"
      />
      <div className="overflow-hidden rounded-full ring-2 ring-gold/55 shadow-[0_0_28px_color-mix(in_srgb,var(--color-gold)_28%,transparent)]">
        <Image
          src="/images/assets/headshots/1000461326.jpg"
          alt="Shairee Sinha"
          width={160}
          height={160}
          className={`object-cover ${sizeClass}`}
          sizes="144px"
        />
      </div>
    </motion.div>
  );
}

function OrbitSkill({
  label,
  icon,
  reduced,
  point,
  delay,
}: {
  label: string;
  icon: LucideIcon;
  reduced: boolean;
  point: { x: number; y: number };
  delay: number;
}) {
  const Icon = icon;
  return (
    <motion.div
      className="absolute z-10 -translate-x-1/2"
      style={{ left: `${point.x}%`, top: `${point.y}%` }}
      initial={reduced ? false : staggerItem.hidden}
      whileInView={reduced ? undefined : staggerItem.show}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <motion.div
        className="group -translate-y-1/2"
        whileHover={reduced ? undefined : { scale: 1.06 }}
      >
        <div className="flex size-11 items-center justify-center rounded-full border border-gold/45 bg-surface/95 shadow-sm transition group-hover:border-gold">
          <Icon className="size-5 text-mauve group-hover:text-royal" aria-hidden />
        </div>
      </motion.div>
      <span className="mx-auto mt-1.5 block w-[5.25rem] text-center text-[10px] font-semibold leading-tight text-surface">
        {label}
      </span>
    </motion.div>
  );
}

function ConstellationField({ reduced }: { reduced: boolean }) {
  return (
    <div
      className="relative mx-auto w-full max-w-4xl"
      style={{ aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}` }}
      aria-label="Skills constellation"
    >
      <svg
        viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden
      >
        {orbitSkills.map((p, i) => (
          <line
            key={site.skills[i].label}
            x1={FOCUS.x}
            y1={FOCUS.y}
            x2={p.x}
            y2={p.y}
            stroke="rgba(251, 236, 20, 0.32)"
            strokeWidth={0.4}
            strokeDasharray="1.5 2"
            vectorEffect="nonScalingStroke"
          />
        ))}
        <circle cx={FOCUS.x} cy={FOCUS.y} r={1.4} fill="rgba(251, 236, 20, 0.55)" />
      </svg>

      <div
        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${FOCUS.x}%`, top: `${FOCUS.y}%` }}
      >
        <PortraitOrb reduced={reduced} sizeClass="size-28 md:size-32" />
      </div>

      {site.skills.map((s, i) => {
        const Icon = iconMap[s.icon] ?? Sparkles;
        return (
          <OrbitSkill
            key={s.label}
            label={s.label}
            icon={Icon}
            reduced={reduced}
            point={orbitSkills[i]}
            delay={i * 0.05}
          />
        );
      })}
    </div>
  );
}

function SkillCard({
  label,
  icon,
  reduced,
}: {
  label: string;
  icon: LucideIcon;
  reduced: boolean;
}) {
  const Icon = icon;
  return (
    <div className="group flex h-full flex-col items-center gap-3 rounded-sm border border-surface/15 bg-surface/10 p-4 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-surface/15">
      <motion.div
        className="flex size-11 items-center justify-center rounded-full border border-gold/45 bg-surface/95 shadow-sm"
        whileHover={reduced ? undefined : { scale: 1.05 }}
      >
        <Icon className="size-5 text-mauve group-hover:text-royal" aria-hidden />
      </motion.div>
      <span className="text-[11px] font-semibold leading-tight text-surface sm:text-xs">{label}</span>
    </div>
  );
}

export function AboutConstellation() {
  const reduced = useReducedMotion();

  return (
    <div className="overflow-hidden border-y border-gold/25 md:border-x-0 lg:border-gold/25">
      <div className="gradient-cosmic relative px-6 pb-14 pt-16 sm:px-10 md:px-14 md:pb-16 md:pt-20 lg:px-[max(1.5rem,calc((100vw-72rem)/2+2.5rem))]">
        <Stars aria-hidden />

        <div className="relative z-10 mx-auto w-full max-w-6xl border-b border-gold/20 pb-12 md:pb-14">
          <SectionTitle title="A little more about me" dark />
        </div>

        <p className="relative z-10 mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-snug text-surface text-balance md:mt-14 md:max-w-4xl md:text-3xl">
          {site.profileSummary}
        </p>

        <div className="relative z-10 mx-auto mt-10 flex max-w-md justify-center md:mt-12 lg:hidden">
          <PortraitOrb reduced={!!reduced} sizeClass="size-32 md:size-36" />
        </div>

        <div className="relative z-10 mx-auto mt-10 hidden w-full md:mt-12 lg:block">
          <ConstellationField reduced={!!reduced} />
        </div>

        <ul className="relative z-10 mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:hidden">
          {site.skills.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <motion.li
                key={s.label}
                initial={reduced ? false : staggerItem.hidden}
                whileInView={reduced ? undefined : staggerItem.show}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ delay: i * 0.04 }}
                className="list-none"
              >
                <SkillCard label={s.label} icon={Icon} reduced={!!reduced} />
              </motion.li>
            );
          })}
        </ul>

        <p className="relative z-10 mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-surface/85 md:mt-12 md:text-[1.15rem]">
          {literatureLine}
        </p>

        <ul
          className="relative z-10 mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2 md:mt-12"
          aria-label="Core themes"
        >
          {site.themes.slice(0, 5).map((t, i) => (
            <motion.li
              key={t}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i }}
              className="list-none rounded-full border border-gold/40 bg-surface/10 px-3.5 py-1.5 text-xs font-medium text-surface backdrop-blur-sm"
            >
              {t}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stars({ ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-surface/25"
      {...props}
    >
      <circle cx="12%" cy="18%" r="1" className="fill-current" />
      <circle cx="78%" cy="12%" r="1.2" className="fill-current" />
      <circle cx="92%" cy="44%" r="0.8" className="fill-current" />
      <circle cx="6%" cy="62%" r="1" className="fill-current" />
      <circle cx="44%" cy="8%" r="0.7" className="fill-current" />
    </svg>
  );
}