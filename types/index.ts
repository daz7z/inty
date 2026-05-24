export type Difficulty = "Initiate" | "Adept" | "Master" | "Archon";

export type LessonKind = "video" | "reading" | "interactive";
export type QuestKind = "quiz" | "practical" | "puzzle";
export type Rarity = "common" | "rare" | "epic" | "legendary" | "mythic";

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface CharacterStats {
  intellect: number;
  creativity: number;
  precision: number;
  endurance: number;
  charisma: number;
}

export interface Character {
  id: string;
  userId: string;
  name: string;
  class: "Codeweaver" | "Pixelmancer" | "Logicaster" | "Storysmith" | "Synthwright";
  level: number;
  xp: number;
  streak: number;
  stats: CharacterStats;
  equipped: { weapon?: string; cloak?: string; sigil?: string };
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  kind: LessonKind;
  durationMin: number;
  xpReward: number;
  videoUrl?: string;
  resources?: { label: string; href: string }[];
}

export interface Quest {
  id: string;
  lessonId: string;
  title: string;
  kind: QuestKind;
  prompt: string;
  xpReward: number;
  estimatedMin: number;
  rewards?: { badgeId?: string; itemId?: string };
}

export interface Module {
  id: string;
  courseId: string;
  index: number;
  title: string;
  summary: string;
  lessons: Lesson[];
  quests: Quest[];
}

export interface BossBattle {
  id: string;
  courseId: string;
  title: string;
  brief: string;
  objective: string;
  xpReward: number;
  estimatedHours: number;
  rewards: { badgeId: string; itemId?: string; title?: string };
  acceptanceCriteria: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: Difficulty;
  durationHours: number;
  xpReward: number;
  tag: string;
  hue: string; // tailwind class fragment
  modules: Module[];
  boss: BossBattle;
  mentor: { name: string; persona: string };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  icon: string; // lucide icon name
  earnedAt?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  type: "weapon" | "cloak" | "sigil" | "consumable";
  rarity: Rarity;
  description: string;
  bonus?: Partial<CharacterStats>;
  icon: string;
}

export interface SkillNode {
  id: string;
  branch: "logic" | "craft" | "vision" | "voice";
  title: string;
  description: string;
  cost: number;
  unlocked: boolean;
  requires?: string[];
  position: { x: number; y: number };
}

export interface UserProgress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  completedQuests: string[];
  bossDefeated: boolean;
  startedAt: string;
}

export interface XPLog {
  id: string;
  userId: string;
  amount: number;
  reason: string;
  at: string;
}

export interface Submission {
  id: string;
  userId: string;
  questId?: string;
  bossId?: string;
  artifactUrl?: string;
  notes: string;
  status: "pending" | "reviewed" | "approved";
  aiScore?: number;
  aiFeedback?: string;
  submittedAt: string;
}
