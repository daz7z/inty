"use client";

import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";
import type { InventoryItem, Rarity } from "@/types";
import { Badge } from "@/components/ui/badge";

const rarityClass: Record<Rarity, string> = {
  common: "border-white/10 bg-white/[0.02]",
  rare: "border-sky-400/30 bg-sky-400/5",
  epic: "border-violet-glow/40 bg-violet-glow/5",
  legendary: "border-gold-rune/40 bg-gold-rune/5 shadow-glow-gold",
  mythic: "border-rune-300/50 bg-rune-500/10 shadow-glow-rune",
};

interface InventoryPanelProps {
  items: InventoryItem[];
  equippedIds?: string[];
  className?: string;
}

export function InventoryPanel({ items, equippedIds = [], className }: InventoryPanelProps) {
  return (
    <div className={cn("grid sm:grid-cols-2 gap-3", className)}>
      {items.map((it) => {
        const Icon =
          (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
            it.icon
          ] ?? LucideIcons.Package;
        const equipped = equippedIds.includes(it.id);
        return (
          <div
            key={it.id}
            className={cn(
              "relative flex gap-3 rounded-xl border p-3 transition-all hover:translate-y-[-1px]",
              rarityClass[it.rarity],
            )}
          >
            <div className="grid place-items-center h-14 w-14 rounded-lg bg-white/[0.04] border border-white/5 shrink-0">
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-medium truncate">{it.name}</p>
                {equipped && <Badge variant="rune">Equipped</Badge>}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                {it.description}
              </p>
              <div className="mt-2 flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                <span>{it.type}</span>
                <span>·</span>
                <span className="text-rune-300">{it.rarity}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
