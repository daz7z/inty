"use client";

import { Activity, Brain, Eye, Heart, Sword, Zap } from "lucide-react";
import { cn, levelFromXP, rankFromLevel } from "@/lib/utils";
import type { Character } from "@/types";
import { Card } from "@/components/ui/card";
import { LevelBadge } from "@/components/game/level-badge";
import { XPBar } from "@/components/game/xp-bar";
import { Badge } from "@/components/ui/badge";

interface CharacterCardProps {
  character: Character;
  className?: string;
}

const statIcons: Record<keyof Character["stats"], { icon: React.ComponentType<{ className?: string }>; color: string }> = {
  intellect: { icon: Brain, color: "text-violet-glow" },
  creativity: { icon: Zap, color: "text-rune-300" },
  precision: { icon: Sword, color: "text-emerald-rune" },
  endurance: { icon: Heart, color: "text-gold-rune" },
  charisma: { icon: Eye, color: "text-sky-400" },
};

export function CharacterCard({ character, className }: CharacterCardProps) {
  const { level } = levelFromXP(character.xp);
  const { rank, tier } = rankFromLevel(level);

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-rune-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-violet-glow/15 blur-3xl pointer-events-none" />

      <div className="relative p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl ring-1 ring-rune-400/30 shadow-glow-rune">
              <div className="absolute inset-0 bg-gradient-to-br from-rune-500/30 via-violet-glow/20 to-emerald-rune/20" />
              <div className="absolute inset-0 grid place-items-center font-display text-2xl font-bold rune-text">
                {character.name.slice(0, 2).toUpperCase()}
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2">
              <LevelBadge level={level} size="sm" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display text-xl font-semibold tracking-tight truncate">
                {character.name}
              </h3>
              <Badge variant="rune">{character.class}</Badge>
            </div>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground font-mono">
              {rank} · Tier {tier}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 text-gold-rune">
                <Activity className="h-3.5 w-3.5" />
                <span className="font-mono">{character.streak}d streak</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <XPBar xp={character.xp} />
        </div>

        <div className="mt-6 grid grid-cols-5 gap-2">
          {(Object.keys(character.stats) as Array<keyof Character["stats"]>).map((k) => {
            const { icon: Icon, color } = statIcons[k];
            return (
              <div
                key={k}
                className="flex flex-col items-center rounded-lg border border-white/5 bg-white/[0.02] p-2"
              >
                <Icon className={cn("h-4 w-4 mb-1", color)} />
                <span className="font-mono tabular-nums text-sm font-semibold">
                  {character.stats[k]}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  {k.slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
