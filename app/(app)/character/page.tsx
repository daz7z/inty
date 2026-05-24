"use client";

import Link from "next/link";
import { useGameStore } from "@/store/useGameStore";
import { mockBadges, mockInventory } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { CharacterCard } from "@/components/game/character-card";
import { StreakWidget } from "@/components/game/streak-widget";
import { BadgeGrid } from "@/components/game/badge-grid";
import { InventoryPanel } from "@/components/game/inventory-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressTimeline } from "@/components/game/progress-timeline";
import { Badge } from "@/components/ui/badge";
import { rankFromLevel, levelFromXP } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function CharacterPage() {
  const character = useGameStore((s) => s.character);
  const xpLog = useGameStore((s) => s.xpLog);
  const { level } = levelFromXP(character.xp);
  const { rank, tier } = rankFromLevel(level);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Character</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">{character.name}</h1>
          <p className="text-muted-foreground">
            {character.class} · Rank {rank} · Tier {tier}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/skills"><Button variant="outline">Skill tree</Button></Link>
          <Link href="/portfolio"><Button variant="rune">View portfolio</Button></Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
        <div className="space-y-4">
          <CharacterCard character={character} />
          <StreakWidget days={character.streak} />
          <Card className="p-5">
            <h3 className="font-display font-semibold mb-3">Class abilities</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                <span>Pattern Recognition</span>
                <Badge variant="rune">Lv 3</Badge>
              </li>
              <li className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                <span>Refactor Sense</span>
                <Badge variant="rune">Lv 2</Badge>
              </li>
              <li className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                <span>Test-First Cast</span>
                <Badge variant="muted">Locked</Badge>
              </li>
            </ul>
          </Card>
        </div>

        <Card className="p-6">
          <Tabs defaultValue="badges">
            <TabsList>
              <TabsTrigger value="badges">Badges</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>
            <TabsContent value="badges" className="mt-6">
              <BadgeGrid badges={mockBadges} />
            </TabsContent>
            <TabsContent value="inventory" className="mt-6">
              <InventoryPanel items={mockInventory} equippedIds={Object.values(character.equipped).filter(Boolean) as string[]} />
            </TabsContent>
            <TabsContent value="timeline" className="mt-6">
              <ProgressTimeline log={xpLog} />
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
