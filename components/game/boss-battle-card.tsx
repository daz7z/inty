"use client";

import Link from "next/link";
import { Crown, Hourglass, Shield, Sword } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BossBattle } from "@/types";

interface BossBattleCardProps {
  boss: BossBattle;
  courseSlug: string;
  available?: boolean;
  defeated?: boolean;
  className?: string;
}

export function BossBattleCard({
  boss,
  courseSlug,
  available = true,
  defeated = false,
  className,
}: BossBattleCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-rune-500/20 blur-3xl pointer-events-none" />

      <div className="relative p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-glow to-rune-400 text-graphite shadow-glow-violet">
              <Crown className="h-6 w-6" />
            </div>
            <div>
              <Badge variant="violet" className="mb-1">
                Boss Battle
              </Badge>
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {boss.title}
              </h3>
            </div>
          </div>
          {defeated && <Badge variant="emerald">Defeated</Badge>}
        </div>

        <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{boss.brief}</p>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono mb-1">
            Objective
          </p>
          <p className="text-sm">{boss.objective}</p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <Stat icon={Sword} label="XP" value={`+${boss.xpReward}`} accent="text-rune-300" />
          <Stat icon={Hourglass} label="Hours" value={`~${boss.estimatedHours}h`} accent="text-violet-glow" />
          <Stat icon={Shield} label="Tier" value="Boss" accent="text-gold-rune" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            Reward:{" "}
            <span className="text-gold-rune">{boss.rewards.title ?? "Legendary item"}</span>
          </p>
          <Link href={`/courses/${courseSlug}/boss`}>
            <Button variant="rune" disabled={!available}>
              {defeated ? "Replay battle" : available ? "Engage" : "Locked"}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
      <Icon className={cn("mx-auto h-4 w-4 mb-1", accent)} />
      <p className="font-display text-lg font-semibold">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
