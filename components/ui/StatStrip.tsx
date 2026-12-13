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
        "grid",
        compact ? "grid-cols-4 gap-2 sm:gap-3" : "grid-cols-2 gap-4 md:grid-cols-4 md:gap-6",
      )}
    >
      {stats.map((s) => (
        <StaggerItem key={s.label} className="h-full min-w-0">
          <div
            className={cn(
              "flex h-full min-w-0 flex-col rounded-sm border",
              compact ? "p-3 lg:p-4" : "p-5 md:p-6",
              dark
                ? "border-gold/25 bg-white/5"
                : "border-royal/15 bg-surface grain-light",
            )}
          >
            <p
              className={cn(
                "font-display",
                compact ? "text-2xl sm:text-3xl lg:text-4xl" : "text-4xl md:text-5xl",
                dark ? "text-gold" : "text-royal",
              )}
            >
              {s.value}
            </p>
            <p
              className={cn(
                "mt-2 text-pretty font-semibold",
                compact ? "break-words text-xs sm:text-sm" : "text-sm",
                dark ? "text-surface" : "text-obsidian",
              )}
            >
              {s.label}
            </p>
            {s.detail && (
              <p
                className={cn(
                  "mt-1 text-pretty text-xs",
                  compact && "break-words",
                  dark ? "text-surface/60" : "text-obsidian/55",
                )}
              >
                {s.detail}
              </p>
            )}
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}