"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Compass, Crown, Sparkles, Sword, Swords } from "lucide-react";
import { findCourseBySlug } from "@/db/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BossBattleCard } from "@/components/game/boss-battle-card";
import { useCourseProgress } from "@/store/useGameStore";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const course = findCourseBySlug(params.slug);
  if (!course) return notFound();
  const progress = useCourseProgress(course.id);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/courses" className="hover:text-foreground">Catalog</Link>
        <span>/</span>
        <span>{course.title}</span>
      </div>

      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-32 -right-20 h-72 w-72 rounded-full bg-rune-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl" />
        <div className="relative p-6 md:p-8">
          <div className="flex items-center gap-2">
            <Badge variant="rune">{course.tag}</Badge>
            <Badge variant="muted">{course.difficulty}</Badge>
          </div>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-semibold tracking-tight">{course.title}</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl">{course.subtitle}</p>
          <p className="mt-4 max-w-2xl text-sm">{course.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Pill icon={Clock} label={`${course.durationHours}h total`} />
            <Pill icon={BookOpen} label={`${course.modules.length} modules`} />
            <Pill icon={Sword} label={`${course.modules.reduce((n, m) => n + m.quests.length, 0)} quests`} />
            <Pill icon={Crown} label="1 boss battle" />
            <Pill icon={Sparkles} label={`+${course.xpReward.toLocaleString()} XP`} accent="text-rune-300" />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/courses/${course.slug}/map`}>
              <Button variant="rune" size="lg"><Compass className="h-4 w-4" /> Open map</Button>
            </Link>
            <Link href={`/courses/${course.slug}/boss`}>
              <Button variant="outline" size="lg"><Swords className="h-4 w-4" /> Inspect boss</Button>
            </Link>
          </div>
        </div>
      </Card>

      <section>
        <h2 className="font-display text-2xl font-semibold mb-4">Curriculum</h2>
        <div className="space-y-4">
          {course.modules.map((m, i) => (
            <Card key={m.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid place-items-center h-10 w-10 rounded-lg bg-rune-500/10 border border-rune-400/20 text-rune-300 font-mono">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{m.title}</h3>
                    <p className="text-sm text-muted-foreground">{m.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                  <span>{m.lessons.length} lessons</span>
                  <span>{m.quests.length} quests</span>
                </div>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {m.lessons.map((l) => {
                  const done = progress.completedLessons.includes(l.id);
                  return (
                    <Link
                      key={l.id}
                      href={`/courses/${course.slug}/lesson/${l.id}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5 hover:border-rune-400/30 hover:bg-rune-500/5 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm truncate">{l.title}</p>
                        <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
                          {l.kind} · {l.durationMin}m
                        </p>
                      </div>
                      <ArrowRight className={"h-3.5 w-3.5 " + (done ? "text-emerald-rune" : "text-muted-foreground")} />
                    </Link>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <BossBattleCard boss={course.boss} courseSlug={course.slug} defeated={progress.bossDefeated} />
    </div>
  );
}

function Pill({ icon: Icon, label, accent }: { icon: React.ComponentType<{ className?: string }>; label: string; accent?: string }) {
  return (
    <span className={"inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs font-mono " + (accent ?? "")}>
      <Icon className="h-3 w-3" /> {label}
    </span>
  );
}
