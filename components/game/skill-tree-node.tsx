"use client";

import { motion } from "framer-motion";
import { Hexagon, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SkillNode } from "@/types";

interface SkillTreeNodeProps {
  node: SkillNode;
  branchColor?: string;
  onSelect?: (id: string) => void;
}

export function SkillTreeNode({ node, branchColor = "rune", onSelect }: SkillTreeNodeProps) {
  const palette: Record<string, string> = {
    rune: "from-rune-400 to-emerald-rune",
    logic: "from-violet-glow to-sky-400",
    craft: "from-rune-400 to-emerald-rune",
    vision: "from-fuchsia-400 to-violet-glow",
    voice: "from-gold-rune to-orange-400",
  };

  const gradient = palette[node.branch] ?? palette[branchColor] ?? palette.rune;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect?.(node.id)}
      className="group relative grid place-items-center"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
    >
      <div
        className={cn(
          "relative grid place-items-center h-16 w-16 transition-all",
          node.unlocked ? "" : "opacity-50",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 rounded-[20%] rotate-45",
            node.unlocked
              ? `bg-gradient-to-br ${gradient} shadow-glow-rune`
              : "bg-white/5 border border-white/10",
          )}
        />
        <div className="relative">
          {node.unlocked ? (
            <Hexagon className="h-6 w-6 text-graphite" />
          ) : (
            <Lock className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </div>
      <div className="mt-2 text-center max-w-[8rem]">
        <p className="text-xs font-medium leading-tight">{node.title}</p>
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5 font-mono">
          {node.unlocked ? "Active" : `${node.cost} pts`}
        </p>
      </div>
    </motion.button>
  );
}
