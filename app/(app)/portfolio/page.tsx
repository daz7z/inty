"use client";

import Link from "next/link";
import { Calendar, ExternalLink, Sparkles, Star } from "lucide-react";
import { mockBadges, mockSubmissions } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BadgeGrid } from "@/components/game/badge-grid";

export default function PortfolioPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Portfolio</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Artifacts of the realm</h1>
          <p className="text-muted-foreground">A public record of everything you've forged.</p>
        </div>
        <Link href="/character" className="text-sm text-rune-300 hover:text-rune-200">View character →</Link>
      </div>

      <Card className="p-6">
        <h2 className="font-display text-xl font-semibold mb-4">Trophy hall</h2>
        <BadgeGrid badges={mockBadges} />
      </Card>

      <section>
        <h2 className="font-display text-xl font-semibold mb-4">Submissions</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {mockSubmissions.map((s) => (
            <Card key={s.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge variant={s.status === "approved" ? "emerald" : "rune"}>{s.status}</Badge>
                  <span className="text-xs font-mono text-muted-foreground inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(s.submittedAt).toLocaleDateString()}
                  </span>
                </div>
                {s.aiScore !== undefined && (
                  <div className="text-right">
                    <p className="font-display text-xl font-semibold rune-text">{s.aiScore}</p>
                    <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">AI score</p>
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm">{s.notes}</p>
              {s.aiFeedback && (
                <div className="mt-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm">
                  <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground mb-1">Mentor feedback</p>
                  <p>{s.aiFeedback}</p>
                </div>
              )}
              <div className="mt-4 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Star className="h-3 w-3 text-gold-rune" />
                  <span>Pinned to public portfolio</span>
                </div>
                {s.artifactUrl && (
                  <a
                    href={s.artifactUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-rune-300 hover:text-rune-200"
                  >
                    Open artifact <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-rune-300" />
          <p className="font-display text-xl font-semibold">Share your portfolio</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Your public profile lives at <code className="text-rune-300">inty.dev/runevex</code>.
          Recruiters and peers see your forged artifacts, badges, and ranks.
        </p>
      </Card>
    </div>
  );
}
