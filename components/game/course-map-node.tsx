"use client";

import { motion } from "framer-motion";
import { Check, Crown, Lock, Play, Sparkles, Sword } from "lucide-react";
import { cn } from "@/lib/utils";

export type NodeState = "locked" | "available" | "active" | "complete";
export type NodeKind = "lesson" | "quest" | "module" | "boss";

interface CourseMapNodeProps {
  state: NodeState;
  kind: NodeKind;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  className?: string;
}

const kindIcon = {
  lesson: Play,
  quest: Sparkles,
  module: Sword,
  boss: Crown,
};

export function CourseMapNode({
  state,
  kind,
  title,
  subtitle,
  onClick,
  className,
}: CourseMapNodeProps) {
  const Icon = state === "complete" ? Check : state === "locked" ? Lock : kindIcon[kind];

  const stateClasses = {
    locked: "bg-white/[0.02] border-white/5 text-muted-foreground",
    available: "bg-white/[0.04] border-rune-400/30 text-foreground hover:border-rune-300/60 hover:shadow-glow-rune",
    active: "bg-rune-500/15 border-rune-300/60 text-rune-300 shadow-glow-rune animate-pulse-glow",
    complete: "bg-emerald-rune/10 border-emerald-rune/40 text-emerald-rune",
  };

  const bossClasses = kind === "boss" ? "h-20 w-20 rounded-2xl" : "h-14 w-14 rounded-2xl";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={state === "locked"}
      className={cn("group relative flex flex-col items-center gap-2", className)}
      whileHover={state !== "locked" ? { y: -2 } : {}}
      whileTap={state !== "locked" ? { scale: 0.96 } : {}}
    >
      <div
        className={cn(
          "relative grid place-items-center border transition-all",
          bossClasses,
          stateClasses[state],
        )}
      >
        <Icon className={cn(kind === "boss" ? "h-7 w-7" : "h-5 w-5")} />
        {kind === "boss" && state !== "locked" && (
          <span className="absolute -top-1.5 -right-1.5 grid place-items-center h-5 w-5 rounded-full bg-gold-rune text-graphite text-[10px] font-bold ring-2 ring-background">
            !
          </span>
        )}
      </div>
      <div className="text-center max-w-[10rem]">
        <p className="text-xs font-medium leading-tight">{title}</p>
        {subtitle && (
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5 font-mono">
            {subtitle}
          </p>
        )}
      </div>
    </motion.button>
  );
}
