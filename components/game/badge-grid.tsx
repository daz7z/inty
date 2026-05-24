"use client";

import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";
import type { Badge as BadgeT, Rarity } from "@/types";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const rarityRing: Record<Rarity, string> = {
  common: "ring-white/10 bg-white/[0.03]",
  rare: "ring-sky-400/30 bg-sky-400/5",
  epic: "ring-violet-glow/40 bg-violet-glow/5 shadow-glow-violet",
  legendary: "ring-gold-rune/50 bg-gold-rune/5 shadow-glow-gold",
  mythic: "ring-rune-300/50 bg-rune-500/10 shadow-glow-rune",
};

const rarityIcon: Record<Rarity, string> = {
  common: "text-muted-foreground",
  rare: "text-sky-300",
  epic: "text-violet-glow",
  legendary: "text-gold-rune",
  mythic: "text-rune-300",
};

interface BadgeGridProps {
  badges: BadgeT[];
  className?: string;
}

export function BadgeGrid({ badges, className }: BadgeGridProps) {
  return (
    <TooltipProvider delayDuration={120}>
      <div className={cn("grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3", className)}>
        {badges.map((b) => {
          const Icon =
            (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
              b.icon
            ] ?? LucideIcons.Award;
          const earned = !!b.earnedAt;
          return (
            <Tooltip key={b.id}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "group relative aspect-square rounded-xl ring-1 grid place-items-center transition-all",
                    rarityRing[b.rarity],
                    !earned && "opacity-30 grayscale",
                  )}
                >
                  <Icon className={cn("h-6 w-6", rarityIcon[b.rarity])} />
                  <span className="absolute inset-x-1 bottom-1 truncate text-[9px] text-center uppercase tracking-wider text-muted-foreground">
                    {b.rarity}
                  </span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium text-sm">{b.name}</p>
                <p className="text-xs text-muted-foreground max-w-[14rem]">{b.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
