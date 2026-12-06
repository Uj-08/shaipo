"use client";

import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { cn } from "@/lib/cn";

type Stat = { value: string; label: string; detail?: string };

export function StatStrip({
  stats,
  dark,
  compact,
}: {
  stats: Stat[];
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <Stagger
      className={cn(
        "grid grid-cols-2 md:grid-cols-4",
        compact ? "gap-3 lg:gap-6" : "gap-4 md:gap-6",
      )}
    >
      {stats.map((s) => (
        <StaggerItem key={s.label}>
          <div
            className={cn(
              "rounded-sm border",
              compact ? "p-4 lg:p-6" : "p-5 md:p-6",
              dark
                ? "border-gold/25 bg-white/5"
                : "border-royal/15 bg-surface grain-light",
            )}
          >
            <p
              className={cn(
                "font-display",
                compact ? "text-3xl lg:text-4xl xl:text-5xl" : "text-4xl md:text-5xl",
                dark ? "text-gold" : "text-royal",
              )}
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