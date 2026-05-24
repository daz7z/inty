"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Crown, Sparkles, Sword } from "lucide-react";
import { findCourseBySlug } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CourseMapNode } from "@/components/game/course-map-node";
import { useCourseProgress } from "@/store/useGameStore";

export default function CourseMapPage() {
  const params = useParams<{ slug: string }>();
  const course = findCourseBySlug(params.slug);
  if (!course) return notFound();
  const progress = useCourseProgress(course.id);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/courses" className="hover:text-foreground">Catalog</Link>
            <span>/</span>
            <Link href={`/courses/${course.slug}`} className="hover:text-foreground">{course.title}</Link>
            <span>/</span>
            <span>Map</span>
          </div>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">{course.title} — Map</h1>
          <p className="text-muted-foreground">
            Walk the path. Every node burns until you light it.
          </p>
        </div>
        <Link href={`/courses/${course.slug}/boss`}>
          <Button variant="violet"><Crown className="h-4 w-4" /> Preview boss</Button>
        </Link>
      </div>

      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-20 right-20 h-72 w-72 rounded-full bg-rune-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-20 h-72 w-72 rounded-full bg-violet-glow/15 blur-3xl" />

        <div className="relative p-6 md:p-10 space-y-12">
          {course.modules.map((m, i) => {
            const lessonsDone = m.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const questsDone = m.quests.filter((q) => progress.completedQuests.includes(q.id)).length;
            const moduleDone = lessonsDone === m.lessons.length && questsDone === m.quests.length;
            const moduleAvailable =
              i === 0 ||
              course.modules.slice(0, i).every((prev) =>
                prev.lessons.every((l) => progress.completedLessons.includes(l.id)) &&
                prev.quests.every((q) => progress.completedQuests.includes(q.id)),
              );
            return (
              <div key={m.id} className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-rune-500/10 border border-rune-400/30 text-rune-300 font-mono">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Region</p>
                    <h2 className="font-display text-2xl font-semibold">{m.title}</h2>
                  </div>
                  <Badge variant={moduleDone ? "emerald" : moduleAvailable ? "rune" : "muted"} className="ml-auto">
                    {moduleDone ? "Cleared" : moduleAvailable ? "Live" : "Sealed"}
                  </Badge>
                </div>

                <div className="relative">
                  {/* Path background */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 5 50 Q 25 20 50 50 T 95 50"
                      stroke="rgba(180,255,0,0.25)"
                      strokeWidth="0.3"
                      strokeDasharray="0.8 0.8"
                      fill="none"
                    />
                  </svg>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 py-6"
                  >
                    {m.lessons.map((l, idx) => {
                      const done = progress.completedLessons.includes(l.id);
                      const state = done
                        ? "complete"
                        : !moduleAvailable
                        ? "locked"
                        : idx === lessonsDone
                        ? "active"
                        : idx < lessonsDone
                        ? "complete"
                        : "available";
                      return (
                        <Link key={l.id} href={`/courses/${course.slug}/lesson/${l.id}`}>
                          <CourseMapNode
                            kind="lesson"
                            state={state as any}
                            title={l.title}
                            subtitle={`${l.durationMin}m · +${l.xpReward} XP`}
                          />
                        </Link>
                      );
                    })}
                    {m.quests.map((q) => {
                      const done = progress.completedQuests.includes(q.id);
                      const state = done ? "complete" : moduleAvailable ? "available" : "locked";
                      return (
                        <Link key={q.id} href={`/courses/${course.slug}/quest/${q.id}`}>
                          <CourseMapNode
                            kind="quest"
                            state={state as any}
                            title={q.title}
                            subtitle={`${q.kind} · +${q.xpReward} XP`}
                          />
                        </Link>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            );
          })}

          {/* Boss node */}
          <div className="relative pt-6 border-t border-white/5 flex flex-col items-center gap-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-violet-glow font-mono">Final battle</p>
            <Link href={`/courses/${course.slug}/boss`}>
              <CourseMapNode
                kind="boss"
                state={progress.bossDefeated ? "complete" : "available"}
                title={course.boss.title}
                subtitle={`+${course.boss.xpReward} XP · ~${course.boss.estimatedHours}h`}
              />
            </Link>
            <Link href={`/courses/${course.slug}/boss`}>
              <Button variant="violet">Engage boss <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Summary icon={Sword} label="Quests cleared" value={`${progress.completedQuests.length}`} />
        <Summary icon={Sparkles} label="Lessons watched" value={`${progress.completedLessons.length}`} />
        <Summary icon={Compass} label="Modules unlocked" value={`${Math.min(course.modules.length, course.modules.filter((m, i) => {
          if (i === 0) return true;
          return course.modules.slice(0, i).every((p) =>
            p.lessons.every((l) => progress.completedLessons.includes(l.id)),
          );
        }).length)}`} />
      </div>
    </div>
  );
}

function Summary({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <Card className="p-5 flex items-center gap-3">
      <div className="grid place-items-center h-11 w-11 rounded-xl bg-rune-500/10 border border-rune-400/30 text-rune-300">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-display text-xl font-semibold">{value}</p>
        <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">{label}</p>
      </div>
    </Card>
  );
}
