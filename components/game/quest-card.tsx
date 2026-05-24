"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, FlaskConical, Puzzle, Scroll, Sword } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Quest } from "@/types";

interface QuestCardProps {
  quest: Quest;
  href?: string;
  completed?: boolean;
  className?: string;
}

const kindIcons = {
  quiz: Puzzle,
  practical: Sword,
  puzzle: FlaskConical,
};

export function QuestCard({ quest, href, completed, className }: QuestCardProps) {
  const Icon = kindIcons[quest.kind];
  const content = (
    <Card
      className={cn(
        "group relative h-full transition-all hover:-translate-y-0.5 hover:shadow-glow-rune",
        completed && "opacity-80",
        className,
      )}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "grid place-items-center h-9 w-9 rounded-lg",
                completed
                  ? "bg-emerald-rune/15 text-emerald-rune"
                  : "bg-rune-500/15 text-rune-300",
              )}
            >
              <Icon className="h-4 w-4" />
            </div>
            <Badge variant={completed ? "emerald" : "rune"}>{quest.kind}</Badge>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-muted-foreground">XP</p>
            <p className="font-display text-lg font-semibold rune-text">+{quest.xpReward}</p>
          </div>
        </div>
        <h4 className="mt-4 font-display text-base font-semibold leading-tight">
          {quest.title}
        </h4>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
          {quest.prompt}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span className="font-mono">~{quest.estimatedMin}m</span>
          </div>
          <motion.span
            className="flex items-center gap-1 text-rune-300"
            initial={false}
            whileHover={{ x: 2 }}
          >
            {completed ? "Review" : "Begin"} <ArrowRight className="h-3 w-3" />
          </motion.span>
        </div>
      </div>
      {completed && (
        <div className="absolute top-3 right-3">
          <Scroll className="h-4 w-4 text-emerald-rune" />
        </div>
      )}
    </Card>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
