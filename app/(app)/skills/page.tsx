"use client";

import { useState } from "react";
import { Brain, Eye, Hammer, Mic, Sparkles } from "lucide-react";
import { mockSkillTree } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SkillTreeNode } from "@/components/game/skill-tree-node";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const branches = [
  { key: "logic", label: "Logic", icon: Brain, accent: "text-violet-glow" },
  { key: "craft", label: "Craft", icon: Hammer, accent: "text-rune-300" },
  { key: "vision", label: "Vision", icon: Eye, accent: "text-fuchsia-400" },
  { key: "voice", label: "Voice", icon: Mic, accent: "text-gold-rune" },
] as const;

export default function SkillTreePage() {
  const [selected, setSelected] = useState<string | null>(mockSkillTree[0].id);
  const node = mockSkillTree.find((n) => n.id === selected) ?? null;
  const points = 4;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Skill Tree</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Four branches. One archetype.</h1>
          <p className="text-muted-foreground">Spend points where you want to specialize — or stay broad.</p>
        </div>
        <Badge variant="rune"><Sparkles className="h-3 w-3" /> {points} skill points available</Badge>
      </div>

      <div className="grid xl:grid-cols-[1fr_320px] gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <Tabs defaultValue="logic" className="relative p-6">
            <TabsList className="mb-6">
              {branches.map((b) => {
                const Icon = b.icon;
                return (
                  <TabsTrigger key={b.key} value={b.key}>
                    <Icon className={"h-3.5 w-3.5 mr-1.5 " + b.accent} /> {b.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            {branches.map((b) => (
              <TabsContent key={b.key} value={b.key}>
                <div className="relative flex flex-col items-center gap-8 py-6">
                  {/* path lines */}
                  <svg className="absolute inset-0 pointer-events-none" preserveAspectRatio="none">
                    <line x1="50%" y1="20" x2="50%" y2="100%" stroke="rgba(180,255,0,0.15)" strokeDasharray="4 6" />
                  </svg>
                  {mockSkillTree
                    .filter((n) => n.branch === b.key)
                    .map((n) => (
                      <SkillTreeNode key={n.id} node={n} onSelect={setSelected} />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Card>

        <Card className="p-6 h-fit">
          <h3 className="font-display text-lg font-semibold">Inspect node</h3>
          {!node && <p className="mt-2 text-sm text-muted-foreground">Select a node from the tree.</p>}
          {node && (
            <div className="mt-4 space-y-4">
              <div>
                <Badge variant={node.unlocked ? "emerald" : "muted"}>
                  {node.unlocked ? "Unlocked" : "Locked"}
                </Badge>
                <h4 className="mt-2 font-display text-xl font-semibold">{node.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{node.description}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm">
                <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Branch</p>
                <p className="mt-1 capitalize">{node.branch}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm">
                <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Cost</p>
                <p className="mt-1">{node.cost} skill points</p>
              </div>
              {node.requires && (
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm">
                  <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Requires</p>
                  <p className="mt-1">{node.requires.length} prior node(s)</p>
                </div>
              )}
              <Button variant="rune" className="w-full" disabled={node.unlocked || node.cost > points}>
                {node.unlocked ? "Already active" : node.cost > points ? "Not enough points" : "Unlock"}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
