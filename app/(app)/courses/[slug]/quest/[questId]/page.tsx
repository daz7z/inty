"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, FlaskConical, Puzzle, Send, Sparkles, Sword } from "lucide-react";
import { findCourseBySlug } from "@/db/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AImentorChat } from "@/components/ai/ai-mentor-chat";
import { useGameStore, useCourseProgress } from "@/store/useGameStore";
import { evaluateSubmission } from "@/ai/mentor";

const kindIcon = { quiz: Puzzle, practical: Sword, puzzle: FlaskConical } as const;

export default function QuestPage() {
  const params = useParams<{ slug: string; questId: string }>();
  const courseMaybe = findCourseBySlug(params.slug);
  if (!courseMaybe) return notFound();
  const course = courseMaybe;
  const found = course.modules
    .flatMap((m) => m.quests.map((q) => ({ m, q })))
    .find((x) => x.q.id === params.questId);
  if (!found) return notFound();
  const { m: module, q: quest } = found;
  const Icon = kindIcon[quest.kind];

  const progress = useCourseProgress(course.id);
  const completeQuest = useGameStore((s) => s.completeQuest);
  const done = progress.completedQuests.includes(quest.id);

  const [notes, setNotes] = useState("");
  const [artifact, setArtifact] = useState("");
  const [result, setResult] = useState<{ score: number; feedback: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setSubmitting(true);
    try {
      const r = await evaluateSubmission({ questPrompt: quest.prompt, artifactNotes: notes });
      setResult(r);
      if (!done) completeQuest(course.id, quest.id, quest.xpReward);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/courses" className="hover:text-foreground">Catalog</Link>
        <span>/</span>
        <Link href={`/courses/${course.slug}/map`} className="hover:text-foreground">{course.title}</Link>
        <span>/</span>
        <span>Quest</span>
      </div>

      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-6">
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-rune-500/10 border border-rune-400/30 text-rune-300">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="rune">{quest.kind}</Badge>
                  <span className="text-xs font-mono text-muted-foreground">{module.title}</span>
                </div>
                <h1 className="font-display text-2xl font-semibold">{quest.title}</h1>
              </div>
              <div className="ml-auto text-right">
                <p className="font-display text-xl font-semibold rune-text">+{quest.xpReward}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">XP reward</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono mb-2">
                Quest brief
              </p>
              <p className="text-sm leading-relaxed">{quest.prompt}</p>
            </div>

            <ul className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
              <Tile label="Estimated" value={`~${quest.estimatedMin}m`} />
              <Tile label="XP" value={`+${quest.xpReward}`} accent="text-rune-300" />
              <Tile label="Status" value={done ? "Completed" : "Open"} accent={done ? "text-emerald-rune" : ""} />
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <Send className="h-4 w-4 text-rune-300" /> Submit your work
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="artifact">Artifact URL (optional)</Label>
                <Input
                  id="artifact"
                  placeholder="https://github.com/your-handle/quest-result"
                  value={artifact}
                  onChange={(e) => setArtifact(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="notes">Notes for the mentor</Label>
                <Textarea
                  id="notes"
                  rows={6}
                  placeholder="Describe what you built, the tradeoffs you made, and where you got stuck."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  Submissions are scored by the AI mentor and stored as portfolio artifacts.
                </p>
                <Button
                  variant="rune"
                  onClick={submit}
                  disabled={submitting || !notes.trim()}
                >
                  {submitting ? "Reviewing…" : "Submit for review"}
                </Button>
              </div>

              {result && (
                <div className="rounded-xl border border-emerald-rune/30 bg-emerald-rune/5 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-rune">
                      <CheckCircle2 className="h-4 w-4" />
                      <p className="font-medium">Mentor review</p>
                    </div>
                    <p className="font-display text-xl font-semibold rune-text">{result.score}</p>
                  </div>
                  <p className="mt-2 text-sm">{result.feedback}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-rune-300">
                    <Sparkles className="h-3 w-3" /> +{quest.xpReward} XP awarded
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="h-[600px] xl:h-auto xl:sticky xl:top-24">
          <AImentorChat
            context={{
              courseTitle: course.title,
              questPrompt: quest.prompt,
              mentorName: course.mentor.name,
              mentorPersona: course.mentor.persona,
            }}
            suggestions={[
              "Plan this in 3 steps",
              "Give me a hint, not the answer",
              "What would 95-score look like?",
            ]}
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
}

function Tile({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <li className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <p className={"font-display text-lg font-semibold " + (accent ?? "")}>{value}</p>
      <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">{label}</p>
    </li>
  );
}
