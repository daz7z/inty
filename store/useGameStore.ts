"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockCharacter, mockProgress, mockXPLog } from "@/db/mock";
import type { Character, UserProgress, XPLog } from "@/types";
import { levelFromXP } from "@/lib/utils";

interface RewardToast {
  id: string;
  title: string;
  description?: string;
  xp?: number;
  rarity?: "common" | "rare" | "epic" | "legendary" | "mythic";
  open: boolean;
}

interface GameState {
  character: Character;
  progress: UserProgress[];
  xpLog: XPLog[];
  reward: RewardToast | null;
  awardXP: (amount: number, reason: string) => void;
  completeLesson: (courseId: string, lessonId: string, xp: number) => void;
  completeQuest: (courseId: string, questId: string, xp: number) => void;
  defeatBoss: (courseId: string, xp: number) => void;
  setReward: (r: RewardToast | null) => void;
}

function ensureProgress(list: UserProgress[], courseId: string): UserProgress[] {
  if (list.find((p) => p.courseId === courseId)) return list;
  return [
    ...list,
    {
      userId: mockCharacter.userId,
      courseId,
      completedLessons: [],
      completedQuests: [],
      bossDefeated: false,
      startedAt: new Date().toISOString(),
    },
  ];
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      character: mockCharacter,
      progress: [mockProgress as UserProgress],
      xpLog: mockXPLog,
      reward: null,
      awardXP: (amount, reason) => {
        const next = get().character.xp + amount;
        const before = levelFromXP(get().character.xp).level;
        const after = levelFromXP(next).level;
        set((s) => ({
          character: { ...s.character, xp: next, level: after },
          xpLog: [
            { id: Math.random().toString(36).slice(2), userId: s.character.userId, amount, reason, at: new Date().toISOString() },
            ...s.xpLog,
          ].slice(0, 100),
        }));
        if (after > before) {
          set({
            reward: {
              id: Math.random().toString(36).slice(2),
              title: `Level ${after} reached`,
              description: "Your rune burns a little brighter.",
              rarity: "epic",
              open: true,
            },
          });
        }
      },
      completeLesson: (courseId, lessonId, xp) => {
        set((s) => {
          const progress = ensureProgress(s.progress, courseId).map((p) =>
            p.courseId === courseId
              ? {
                  ...p,
                  completedLessons: p.completedLessons.includes(lessonId)
                    ? p.completedLessons
                    : [...p.completedLessons, lessonId],
                }
              : p,
          );
          return { progress };
        });
        get().awardXP(xp, "Lesson completed");
      },
      completeQuest: (courseId, questId, xp) => {
        set((s) => {
          const progress = ensureProgress(s.progress, courseId).map((p) =>
            p.courseId === courseId
              ? {
                  ...p,
                  completedQuests: p.completedQuests.includes(questId)
                    ? p.completedQuests
                    : [...p.completedQuests, questId],
                }
              : p,
          );
          return { progress };
        });
        get().awardXP(xp, "Quest cleared");
      },
      defeatBoss: (courseId, xp) => {
        set((s) => ({
          progress: ensureProgress(s.progress, courseId).map((p) =>
            p.courseId === courseId ? { ...p, bossDefeated: true } : p,
          ),
        }));
        get().awardXP(xp, "Boss defeated");
        set({
          reward: {
            id: Math.random().toString(36).slice(2),
            title: "Boss Defeated",
            description: "A new sigil settles into your inventory.",
            xp,
            rarity: "legendary",
            open: true,
          },
        });
      },
      setReward: (r) => set({ reward: r }),
    }),
    { name: "inty-game-store" },
  ),
);

export function useCourseProgress(courseId: string) {
  const progress = useGameStore((s) => s.progress);
  return (
    progress.find((p) => p.courseId === courseId) ?? {
      userId: mockCharacter.userId,
      courseId,
      completedLessons: [],
      completedQuests: [],
      bossDefeated: false,
      startedAt: new Date().toISOString(),
    }
  );
}
