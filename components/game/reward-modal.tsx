"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useGameStore } from "@/store/useGameStore";
import { Button } from "@/components/ui/button";

export function RewardModal() {
  const reward = useGameStore((s) => s.reward);
  const setReward = useGameStore((s) => s.setReward);

  return (
    <AnimatePresence>
      {reward?.open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setReward({ ...reward, open: false })}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.92, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl glass-strong p-8 shadow-glow-rune"
          >
            <button
              type="button"
              onClick={() => setReward({ ...reward, open: false })}
              className="absolute right-3 top-3 rounded-md p-1.5 hover:bg-white/5"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-rune-500/30 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-violet-glow/30 blur-3xl" />
            </motion.div>

            <div className="relative text-center">
              <motion.div
                className="mx-auto grid place-items-center h-20 w-20 rounded-3xl bg-gradient-to-br from-rune-400 to-violet-glow shadow-glow-rune"
                initial={{ rotate: -10, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
              >
                <Sparkles className="h-10 w-10 text-graphite" />
              </motion.div>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">
                Reward
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold">{reward.title}</h2>
              {reward.description && (
                <p className="mt-2 text-sm text-muted-foreground">{reward.description}</p>
              )}
              {reward.xp !== undefined && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-rune-400/30 bg-rune-500/10 px-3 py-1 text-rune-300">
                  <Sparkles className="h-3.5 w-3.5" /> +{reward.xp} XP
                </p>
              )}
              <Button
                className="mt-6 w-full"
                variant="rune"
                onClick={() => setReward({ ...reward, open: false })}
              >
                Continue
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
