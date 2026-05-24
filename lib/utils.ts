import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function xpForLevel(level: number) {
  // Smoothly increasing curve
  return Math.round(100 * Math.pow(level, 1.45));
}

export function levelFromXP(xp: number) {
  let lvl = 1;
  let total = 0;
  while (total + xpForLevel(lvl) <= xp) {
    total += xpForLevel(lvl);
    lvl += 1;
  }
  const intoLevel = xp - total;
  const need = xpForLevel(lvl);
  return { level: lvl, intoLevel, need, pct: Math.min(100, (intoLevel / need) * 100) };
}

export function rankFromLevel(level: number) {
  if (level < 4) return { rank: "Initiate", tier: "I" };
  if (level < 8) return { rank: "Apprentice", tier: "II" };
  if (level < 14) return { rank: "Adept", tier: "III" };
  if (level < 22) return { rank: "Artificer", tier: "IV" };
  if (level < 32) return { rank: "Archon", tier: "V" };
  return { rank: "Ascendant", tier: "VI" };
}

export function formatDuration(min: number) {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}
