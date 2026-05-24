"use client";

import { cn } from "@/lib/utils";

interface LevelBadgeProps {
  level: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LevelBadge({ level, size = "md", className }: LevelBadgeProps) {
  const sizes = {
    sm: "h-7 w-7 text-[10px]",
    md: "h-10 w-10 text-xs",
    lg: "h-16 w-16 text-base",
  };
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-xl font-display font-bold tracking-tighter",
        "bg-gradient-to-br from-rune-400 to-emerald-rune text-graphite",
        "shadow-glow-rune ring-1 ring-rune-300/40",
        sizes[size],
        className,
      )}
      aria-label={`Level ${level}`}
    >
      <span className="absolute inset-0 rounded-xl bg-noise opacity-20 mix-blend-overlay" />
      <span className="relative">{level}</span>
    </div>
  );
}
