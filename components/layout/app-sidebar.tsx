"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Backpack,
  Compass,
  Crown,
  GalleryHorizontalEnd,
  LayoutDashboard,
  Map,
  Scroll,
  Settings,
  Sparkles,
  Swords,
  Trophy,
  UserCircle,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/logo";
import { XPBar } from "@/components/game/xp-bar";
import { useGameStore } from "@/store/useGameStore";
import { LevelBadge } from "@/components/game/level-badge";
import { levelFromXP } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Catalog", icon: Compass },
  { href: "/character", label: "Character", icon: UserCircle },
  { href: "/skills", label: "Skill Tree", icon: Sparkles },
  { href: "/portfolio", label: "Portfolio", icon: GalleryHorizontalEnd },
  { href: "/admin", label: "Course Editor", icon: Wrench },
  { href: "/settings", label: "Settings", icon: Settings },
];

const quickNav = [
  { href: "/courses/frontend-hero/map", label: "Frontend Hero", icon: Map },
  { href: "/courses/ai-agent-engineer/map", label: "AI Agent Eng.", icon: Swords },
  { href: "/courses/full-stack-builder/boss", label: "Boss: Leviathan", icon: Crown },
];

export function AppSidebar() {
  const pathname = usePathname();
  const character = useGameStore((s) => s.character);
  const { level } = levelFromXP(character.xp);

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-6 border-r border-white/5 bg-graphite-deep/60 backdrop-blur-xl">
      <div className="px-5 pt-6">
        <Link href="/dashboard" aria-label="Inty home">
          <Logo />
        </Link>
      </div>

      <div className="px-3">
        <div className="flex items-center gap-3 rounded-xl glass px-3 py-2.5">
          <LevelBadge level={level} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{character.name}</p>
            <p className="truncate text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
              {character.class}
            </p>
          </div>
        </div>
        <div className="mt-3 px-1">
          <XPBar xp={character.xp} compact />
        </div>
      </div>

      <nav className="flex-1 px-3 overflow-y-auto">
        <p className="px-2 pb-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
          Realm
        </p>
        <ul className="space-y-1">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            const Icon = n.icon;
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-rune-500/10 text-rune-300 border border-rune-400/30 shadow-glow-rune"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground border border-transparent",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{n.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 px-2 pb-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
          Active paths
        </p>
        <ul className="space-y-1">
          {quickNav.map((n) => {
            const Icon = n.icon;
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-muted-foreground hover:bg-white/5 hover:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="truncate">{n.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="m-3 rounded-xl glass p-3">
        <div className="flex items-center gap-2 text-xs">
          <Trophy className="h-3.5 w-3.5 text-gold-rune" />
          <span className="font-mono uppercase tracking-wider text-muted-foreground">
            Daily quest
          </span>
        </div>
        <p className="mt-2 text-sm font-medium leading-tight">
          Finish one lesson before midnight.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Reward: <span className="text-rune-300">+80 XP</span>
        </p>
        <Link
          href="/courses/frontend-hero/map"
          className="mt-3 inline-flex items-center gap-1 text-xs text-rune-300 hover:text-rune-200"
        >
          <Scroll className="h-3 w-3" /> Continue path
        </Link>
      </div>
    </aside>
  );
}
