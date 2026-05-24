"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Compass, Flame, Sparkles, Swords, TrendingUp } from "lucide-react";
import { useGameStore, useCourseProgress } from "@/store/useGameStore";
import { mockCourses, mockBadges } from "@/db/mock";
import { CharacterCard } from "@/components/game/character-card";
import { StreakWidget } from "@/components/game/streak-widget";
import { QuestCard } from "@/components/game/quest-card";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BadgeGrid } from "@/components/game/badge-grid";
import { ProgressTimeline } from "@/components/game/progress-timeline";

export default function DashboardPage() {
  const character = useGameStore((s) => s.character);
  const xpLog = useGameStore((s) => s.xpLog);
  const activeCourse = mockCourses[0];
  const progress = useCourseProgress(activeCourse.id);

  const totalLessons = activeCourse.modules.reduce((n, m) => n + m.lessons.length, 0);
  const lessonPct = Math.round((progress.completedLessons.length / totalLessons) * 100);

  const dailyQuests = activeCourse.modules[1].quests.slice(0, 3).map((q) => ({
    ...q,
    href: `/courses/${activeCourse.slug}/quest/${q.id}`,
  }));

  return (
    <div className="space-y-8">
      {/* header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Daybreak</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">
            Welcome back, {character.name.split(" ")[0]}.
          </h1>
          <p className="text-muted-foreground">
            Your path glimmers. Three quests are waiting before sunset.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/courses">
            <Button variant="outline"><Compass className="h-4 w-4" /> Browse paths</Button>
          </Link>
          <Link href={`/courses/${activeCourse.slug}/map`}>
            <Button variant="rune">Resume <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      </div>

      <div className="grid xl:grid-cols-[1.2fr_1fr] gap-6">
        {/* hero */}
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="absolute -top-32 -right-20 h-72 w-72 rounded-full bg-rune-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl pointer-events-none" />
          <div className="relative p-6 md:p-8">
            <Badge variant="rune"><Sparkles className="h-3 w-3" /> Active path</Badge>
            <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold">{activeCourse.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{activeCourse.subtitle}</p>

            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              <Stat label="Modules" value={`${activeCourse.modules.length}`} />
              <Stat label="Lessons" value={`${progress.completedLessons.length}/${totalLessons}`} />
              <Stat label="Quests cleared" value={`${progress.completedQuests.length}`} accent="text-rune-300" />
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider text-muted-foreground font-mono">
                <span>Course mastery</span>
                <span>{lessonPct}%</span>
              </div>
              <Progress value={lessonPct} />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={`/courses/${activeCourse.slug}/lesson/${activeCourse.modules[1].lessons[1].id}`}>
                <Button variant="rune" size="lg">Continue lesson <ArrowRight className="h-4 w-4" /></Button>
              </Link>
              <Link href={`/courses/${activeCourse.slug}/boss`}>
                <Button variant="outline" size="lg"><Swords className="h-4 w-4" /> Preview boss</Button>
              </Link>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <CharacterCard character={character} />
          <StreakWidget days={character.streak} />
        </div>
      </div>

      {/* quests */}
      <section>
        <SectionHead
          eyebrow="Quests of the day"
          title="Three trials. Roughly an hour. Solid XP."
          right={
            <Link href={`/courses/${activeCourse.slug}/map`} className="text-sm text-rune-300 hover:text-rune-200 inline-flex items-center gap-1">
              All quests <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dailyQuests.map((q) => (
            <QuestCard key={q.id} quest={q} href={q.href} />
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Card className="p-6">
          <SectionHead
            eyebrow="Recent runes"
            title="XP earned"
            right={
              <Badge variant="muted"><TrendingUp className="h-3 w-3" /> +{xpLog.slice(0, 6).reduce((s, x) => s + x.amount, 0)} this week</Badge>
            }
          />
          <ProgressTimeline log={xpLog.slice(0, 6)} />
        </Card>

        <div className="space-y-4">
          <Card className="p-6">
            <SectionHead
              eyebrow="Trophy hall"
              title="Latest badges"
              right={
                <Link href="/portfolio" className="text-xs text-rune-300 hover:text-rune-200">View all</Link>
              }
            />
            <BadgeGrid badges={mockBadges.slice(0, 6)} />
          </Card>

          <Card className="p-6">
            <SectionHead eyebrow="Calendar" title="What's queued" />
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-rune-300" />
                  <div>
                    <p className="font-medium">Mentor review</p>
                    <p className="text-xs text-muted-foreground">Tomorrow · 09:00</p>
                  </div>
                </div>
                <Badge variant="rune">+200 XP</Badge>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-gold-rune" />
                  <div>
                    <p className="font-medium">Streak shield decay</p>
                    <p className="text-xs text-muted-foreground">Tonight · 23:59</p>
                  </div>
                </div>
                <Badge variant="gold">Defend</Badge>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">{eyebrow}</p>
        <h3 className="mt-1 font-display text-xl font-semibold">{title}</h3>
      </div>
      {right}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <p className={"font-display text-xl font-semibold " + (accent ?? "")}>{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mt-0.5">{label}</p>
    </div>
  );
}
