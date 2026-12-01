"use client";

import { Stagger, StaggerItem } from "@/components/ui/Stagger";

type Stat = { value: string; label: string; detail?: string };

export function StatStrip({ stats, dark }: { stats: Stat[]; dark?: boolean }) {
  return (
    <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {stats.map((s) => (
        <StaggerItem key={s.label}>
          <div
            className={`rounded-sm border p-5 md:p-6 ${
              dark
                ? "border-gold/25 bg-white/5"
                : "border-royal/15 bg-surface grain-light"
            }`}
          >
            <p
              className={`font-display text-4xl md:text-5xl ${
                dark ? "text-gold" : "text-royal"
              }`}
            >
              {s.value}
            </p>
            <p className={`mt-2 text-sm font-semibold ${dark ? "text-surface" : "text-obsidian"}`}>
              {s.label}
            </p>
            {s.detail && (
              <p className={`mt-1 text-xs ${dark ? "text-surface/60" : "text-obsidian/55"}`}>
                {s.detail}
              </p>
            )}
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}