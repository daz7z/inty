"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowRight, BookOpenCheck, CheckCircle2, Sparkles } from "lucide-react";
import { findCourseBySlug } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VideoPlayer } from "@/components/course/video-player";
import { AImentorChat } from "@/components/ai/ai-mentor-chat";
import { useGameStore, useCourseProgress } from "@/store/useGameStore";

export default function LessonPage() {
  const params = useParams<{ slug: string; lessonId: string }>();
  const course = findCourseBySlug(params.slug);
  if (!course) return notFound();
  const found = course.modules
    .flatMap((m) => m.lessons.map((l) => ({ m, l })))
    .find((x) => x.l.id === params.lessonId);
  if (!found) return notFound();
  const { m: module, l: lesson } = found;
  const progress = useCourseProgress(course.id);
  const completeLesson = useGameStore((s) => s.completeLesson);
  const done = progress.completedLessons.includes(lesson.id);

  const moduleLessons = module.lessons;
  const idx = moduleLessons.findIndex((x) => x.id === lesson.id);
  const nextLesson = moduleLessons[idx + 1];
  const nextQuest = module.quests[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/courses" className="hover:text-foreground">Catalog</Link>
        <span>/</span>
        <Link href={`/courses/${course.slug}/map`} className="hover:text-foreground">{course.title}</Link>
        <span>/</span>
        <span>{module.title}</span>
      </div>

      <div className="grid xl:grid-cols-[1.6fr_1fr] gap-6">
        <div className="space-y-5">
          <VideoPlayer
            title={lesson.title}
            durationMin={lesson.durationMin}
            onComplete={() => !done && completeLesson(course.id, lesson.id, lesson.xpReward)}
          />

          <Card className="p-6">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <Badge variant="rune"><Sparkles className="h-3 w-3" /> +{lesson.xpReward} XP</Badge>
                <h1 className="mt-2 font-display text-2xl font-semibold">{lesson.title}</h1>
                <p className="text-sm text-muted-foreground mt-1">{lesson.description}</p>
              </div>
              <Button
                variant={done ? "outline" : "rune"}
                onClick={() => !done && completeLesson(course.id, lesson.id, lesson.xpReward)}
                disabled={done}
              >
                {done ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-rune" /> Completed
                  </>
                ) : (
                  <>
                    Mark complete <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Module</p>
                <p className="mt-1 font-medium">{module.title}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Mentor</p>
                <p className="mt-1 font-medium">{course.mentor.name}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Lesson kind</p>
                <p className="mt-1 font-medium capitalize">{lesson.kind}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold mb-3">Notes from Lyric</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><Sparkles className="h-4 w-4 text-rune-300 shrink-0 mt-0.5" /> Aim for the mental model first. Syntax is the easy half.</li>
              <li className="flex gap-2"><Sparkles className="h-4 w-4 text-rune-300 shrink-0 mt-0.5" /> Write the test you'd accept before you write the function.</li>
              <li className="flex gap-2"><Sparkles className="h-4 w-4 text-rune-300 shrink-0 mt-0.5" /> When stuck, change the level of abstraction.</li>
            </ul>
          </Card>

          <Card className="p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Up next</p>
              <p className="font-medium">{nextLesson ? nextLesson.title : nextQuest?.title}</p>
            </div>
            <div className="flex items-center gap-2">
              {nextLesson && (
                <Link href={`/courses/${course.slug}/lesson/${nextLesson.id}`}>
                  <Button variant="outline">Next lesson <ArrowRight className="h-4 w-4" /></Button>
                </Link>
              )}
              {nextQuest && (
                <Link href={`/courses/${course.slug}/quest/${nextQuest.id}`}>
                  <Button variant="rune"><BookOpenCheck className="h-4 w-4" /> Take quest</Button>
                </Link>
              )}
            </div>
          </Card>
        </div>

        <div className="h-[600px] xl:h-auto xl:sticky xl:top-24">
          <AImentorChat
            context={{
              courseTitle: course.title,
              lessonTitle: lesson.title,
              mentorName: course.mentor.name,
              mentorPersona: course.mentor.persona,
            }}
            suggestions={[
              "Explain this in 3 layers",
              "Give me a hint, not the answer",
              "What's the most common trap here?",
            ]}
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
}
