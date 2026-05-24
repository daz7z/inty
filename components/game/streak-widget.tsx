"use client";

import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakWidgetProps {
  days: number;
  className?: string;
}

export function StreakWidget({ days, className }: StreakWidgetProps) {
  const last7 = Array.from({ length: 7 }, (_, i) => i < days % 7 || days >= 7);
  return (
    <div
      className={cn(
        "glass rounded-2xl p-4 flex items-center gap-4",
        className,
      )}
    >
      <div className="relative grid place-items-center h-12 w-12 rounded-xl bg-gold-rune/15 ring-1 ring-gold-rune/30">
        <Flame className="h-5 w-5 text-gold-rune" />
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2">
          <p className="font-display text-2xl font-semibold tabular-nums">{days}</p>
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono">
            day streak
          </p>
        </div>
        <div className="mt-2 flex gap-1">
          {last7.map((on, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all",
                on ? "bg-gold-rune shadow-glow-gold" : "bg-white/5",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
