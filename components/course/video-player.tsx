"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Pause,
  Play,
  Subtitles,
  Volume2,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { cn, formatDuration } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface VideoPlayerProps {
  title: string;
  durationMin: number;
  poster?: string;
  className?: string;
  onComplete?: () => void;
}

export function VideoPlayer({ title, durationMin, poster, className, onComplete }: VideoPlayerProps) {
  const total = durationMin * 60;
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (playing) {
      ref.current = setInterval(() => {
        setT((prev) => {
          const next = Math.min(prev + 1, total);
          if (next >= total) {
            setPlaying(false);
            onComplete?.();
          }
          return next;
        });
      }, 50); // 1 sim-second per 50ms => fast-forward for demo
    } else if (ref.current) {
      clearInterval(ref.current);
    }
    return () => {
      if (ref.current) clearInterval(ref.current);
    };
  }, [playing, total, onComplete]);

  const pct = (t / total) * 100;

  function fmt(s: number) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-2xl glass-strong",
        className,
      )}
    >
      <div
        className="absolute inset-0"
        style={
          poster
            ? { backgroundImage: `url(${poster})`, backgroundSize: "cover" }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-gradient-to-br from-midnight-900 via-graphite to-midnight-800" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <motion.div
          className="absolute inset-0 grid place-items-center"
          animate={{ scale: playing ? 1.02 : 1 }}
          transition={{ duration: 8, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <div className="text-center">
            <div className="mx-auto h-20 w-20 rounded-full bg-rune-500/20 backdrop-blur-xl ring-1 ring-rune-300/30 grid place-items-center shadow-glow-rune">
              {playing ? (
                <Pause className="h-7 w-7 text-rune-300" />
              ) : (
                <Play className="h-7 w-7 text-rune-300 translate-x-0.5" />
              )}
            </div>
            <p className="mt-4 font-display text-xl font-semibold">{title}</p>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono mt-1">
              {formatDuration(durationMin)} · Lyric is narrating
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="mb-3">
          <Slider
            value={[pct]}
            min={0}
            max={100}
            step={0.1}
            onValueChange={(v) => setT((v[0] / 100) * total)}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setT(Math.max(0, t - 10))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="rune"
              size="icon"
              className="h-10 w-10"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setT(Math.min(total, t + 10))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <span className="ml-2 font-mono text-xs tabular-nums text-muted-foreground">
              {fmt(t)} / {fmt(total)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Volume2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Subtitles className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
