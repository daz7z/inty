"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { XPLog } from "@/types";

interface ProgressTimelineProps {
  log: XPLog[];
  className?: string;
}

export function ProgressTimeline({ log, className }: ProgressTimelineProps) {
  return (
    <ol className={cn("relative space-y-4 border-l border-white/10 pl-5", className)}>
      {log.map((entry) => (
        <li key={entry.id} className="relative">
          <span className="absolute -left-[27px] top-1 grid place-items-center h-4 w-4 rounded-full bg-rune-500/20 ring-2 ring-background">
            <span className="h-1.5 w-1.5 rounded-full bg-rune-300" />
          </span>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground font-mono">
            <span>{new Date(entry.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-3">
            <p className="text-sm">{entry.reason}</p>
            <span className="inline-flex items-center gap-1 text-rune-300 font-mono tabular-nums">
              <Sparkles className="h-3 w-3" /> +{entry.amount}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
