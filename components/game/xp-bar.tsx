"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { levelFromXP, rankFromLevel } from "@/lib/utils";

interface XPBarProps {
  xp: number;
  compact?: boolean;
  className?: string;
}

export function XPBar({ xp, compact = false, className }: XPBarProps) {
  const { level, intoLevel, need, pct } = levelFromXP(xp);
  const { rank, tier } = rankFromLevel(level);

  return (
    <div className={cn("w-full", className)}>
      {!compact && (
        <div className="mb-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-rune-300" />
            <span className="font-mono uppercase tracking-wider text-muted-foreground">
              {rank} · {tier}
            </span>
          </div>
          <span className="font-mono tabular-nums text-muted-foreground">
            {intoLevel.toLocaleString()} / {need.toLocaleString()} XP
          </span>
        </div>
      )}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/5 border border-white/5">
        <motion.div
          className="absolute inset-y-0 left-0 bg-rune-gradient"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div
          className="absolute inset-y-0 left-0 w-full opacity-40"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
        />
      </div>
      {!compact && (
        <div className="mt-1.5 flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>Level {level}</span>
          <span>Next: Level {level + 1}</span>
        </div>
      )}
    </div>
  );
}
