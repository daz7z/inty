"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Crown, ScrollText, Send, ShieldHalf, Sparkles, Swords } from "lucide-react";
import { findCourseBySlug } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useGameStore, useCourseProgress } from "@/store/useGameStore";
import { evaluateSubmission } from "@/ai/mentor";

export default function BossPage() {
  const params = useParams<{ slug: string }>();
  const courseMaybe = findCourseBySlug(params.slug);
  if (!courseMaybe) return notFound();
  const course = courseMaybe;
  const boss = course.boss;
  const progress = useCourseProgress(course.id);
  const defeatBoss = useGameStore((s) => s.defeatBoss);

  const [artifact, setArtifact] = useState("");
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState<{ score: number; feedback: string } | null>(null);
  const [phase, setPhase] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  async function engage() {
    setSubmitting(true);
    try {
      const r = await evaluateSubmission({ questPrompt: boss.objective, artifactNotes: notes });
      setResult(r);
      setPhase(3);
      if (!progress.bossDefeated) defeatBoss(course.id, boss.xpReward);
    } finally {
      setSubmitting(false);
    }
  }

  const phases = [
    { name: "Brief", icon: ScrollText },
    { name: "Strategy", icon: ShieldHalf },
    { name: "Submission", icon: Send },
    { name: "Victory", icon: Crown },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/courses" className="hover:text-foreground">Catalog</Link>
        <span>/</span>
        <Link href={`/courses/${course.slug}/map`} className="hover:text-foreground">{course.title}</Link>
        <span>/</span>
        <span>Boss</span>
      </div>

      {/* hero */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <motion.div
          className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-violet-glow/25 blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-rune-500/25 blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <div className="relative p-6 md:p-10">
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="violet"><Crown className="h-3 w-3" /> Boss Battle</Badge>
            {progress.bossDefeated && <Badge variant="emerald">Defeated</Badge>}
          </div>
          <h1 className="mt-3 font-display text-3xl md:text-5xl font-semibold tracking-tight">{boss.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{boss.brief}</p>

          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <Stat label="XP" value={`+${boss.xpReward}`} accent="text-rune-300" />
            <Stat label="Estimated" value={`~${boss.estimatedHours}h`} accent="text-violet-glow" />
            <Stat label="Reward" value={boss.rewards.title ?? "Legendary"} accent="text-gold-rune" />
          </div>

          <div className="mt-8 flex items-center gap-2 flex-wrap">
            {phases.map((p, i) => {
              const Icon = p.icon;
              const active = phase === i;
              const past = phase > i;
              return (
                <button
                  key={p.name}
                  onClick={() => setPhase(i)}
                  className={
                    "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border transition-colors " +
                    (active
                      ? "border-rune-400/40 bg-rune-500/10 text-rune-300"
                      : past
                      ? "border-emerald-rune/30 bg-emerald-rune/5 text-emerald-rune"
                      : "border-white/10 text-muted-foreground hover:border-white/20")
                  }
                >
                  <Icon className="h-3.5 w-3.5" /> {p.name}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {phase === 0 && (
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold">Objective</h2>
          <p className="mt-2 text-muted-foreground">{boss.objective}</p>

          <h3 className="mt-6 font-display text-base font-semibold">Acceptance criteria</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {boss.acceptanceCriteria.map((c) => (
              <li key={c} className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-rune-300 shrink-0 mt-0.5" /> {c}
              </li>
            ))}
          </ul>
          <Button variant="rune" className="mt-6" onClick={() => setPhase(1)}>
            Ready strategy <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      )}

      {phase === 1 && (
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold">Strategy</h2>
          <p className="mt-2 text-muted-foreground">
            Before you submit, sketch a 3-step plan. The mentor will critique it before you commit.
          </p>
          <Textarea
            rows={6}
            placeholder="1) ... 2) ... 3) ..."
            className="mt-4"
          />
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Tip: scope to the smallest version that meets the criteria. Then iterate.
            </p>
            <Button variant="rune" onClick={() => setPhase(2)}>
              Move to submission <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      {phase === 2 && (
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold flex items-center gap-2">
            <Swords className="h-4 w-4 text-rune-300" /> Submission
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Drop the artifact and explain how you addressed each criterion.
          </p>
          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="boss-artifact">Artifact URL</Label>
              <Input
                id="boss-artifact"
                placeholder="https://your-deployed-app.example.com"
                value={artifact}
                onChange={(e) => setArtifact(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="boss-notes">Defense write-up</Label>
              <Textarea
                id="boss-notes"
                rows={8}
                placeholder="Address each acceptance criterion. Add what you'd improve given another week."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div className="flex items-center justify-end">
              <Button variant="rune" onClick={engage} disabled={submitting || !notes.trim()}>
                {submitting ? "Engaging…" : "Engage boss"}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {phase === 3 && result && (
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="grid place-items-center h-16 w-16 rounded-2xl bg-gradient-to-br from-rune-400 to-violet-glow text-graphite shadow-glow-rune"
            >
              <Crown className="h-7 w-7" />
            </motion.div>
            <div className="flex-1">
              <Badge variant="emerald">Victory</Badge>
              <h2 className="mt-2 font-display text-2xl font-semibold">Boss defeated.</h2>
              <p className="mt-1 text-muted-foreground">{result.feedback}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider font-mono text-muted-foreground">
                  <span>Mentor score</span>
                  <span>{result.score}/100</span>
                </div>
                <Progress value={result.score} className="mt-1.5" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge variant="rune"><Sparkles className="h-3 w-3" /> +{boss.xpReward} XP</Badge>
                <Badge variant="gold">{boss.rewards.title ?? "Legendary reward"}</Badge>
                <Badge variant="violet">New badge: Boss Slayer</Badge>
              </div>
            </div>
          </div>
        </Card>
      )}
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
