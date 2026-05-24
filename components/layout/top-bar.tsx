"use client";

import Link from "next/link";
import { Bell, Flame, Menu, Moon, Search, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useGameStore } from "@/store/useGameStore";
import { Logo } from "@/components/layout/logo";

export function TopBar() {
  const character = useGameStore((s) => s.character);
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-graphite-deep/70 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 lg:px-6 h-14">
        <div className="lg:hidden">
          <Link href="/dashboard" aria-label="Inty home">
            <Logo size={24} />
          </Link>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>

        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search realms, quests, or items…" />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-gold-rune/30 bg-gold-rune/5 text-gold-rune">
            <Flame className="h-3.5 w-3.5" />
            <span className="font-mono tabular-nums">{character.streak}d</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-rune-400/30 bg-rune-500/5 text-rune-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono tabular-nums">{character.xp.toLocaleString()} XP</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <Link href="/character">
            <Avatar>
              <AvatarImage src={character ? `https://api.dicebear.com/9.x/glass/svg?seed=${character.name}` : undefined} alt={character.name} />
              <AvatarFallback>{character.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}
