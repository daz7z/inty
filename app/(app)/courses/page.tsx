"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Filter, Search, Sparkles } from "lucide-react";
import { mockCourses } from "@/db/mock";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tags = ["All", "Web", "Engineering", "AI", "Design", "Creator"];
const difficulties = ["All", "Initiate", "Adept", "Master", "Archon"];

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const [diff, setDiff] = useState("All");

  const filtered = useMemo(() => {
    return mockCourses.filter((c) => {
      if (tag !== "All" && c.tag !== tag) return false;
      if (diff !== "All" && c.difficulty !== diff) return false;
      if (query && !`${c.title} ${c.subtitle} ${c.description}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, tag, diff]);

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Catalog</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Paths of the realm</h1>
          <p className="text-muted-foreground">
            Choose your route. Each path ends in a portfolio-grade boss project.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Search paths…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="space-y-3">
        <Tabs value={tag} onValueChange={setTag}>
          <TabsList>
            {tags.map((t) => (
              <TabsTrigger key={t} value={t}>{t}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Tabs value={diff} onValueChange={setDiff}>
          <TabsList>
            {difficulties.map((t) => (
              <TabsTrigger key={t} value={t}>{t}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* featured */}
      {filtered[0] && (
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -top-32 -right-20 h-72 w-72 rounded-full bg-rune-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-violet-glow/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-6 p-6 md:p-8">
            <div>
              <Badge variant="rune">Featured</Badge>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold">{filtered[0].title}</h2>
              <p className="mt-2 text-muted-foreground max-w-xl">{filtered[0].description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                <Pill>{filtered[0].difficulty}</Pill>
                <Pill>{filtered[0].durationHours}h</Pill>
                <Pill>{filtered[0].modules.length} modules</Pill>
                <Pill className="text-rune-300">+{filtered[0].xpReward.toLocaleString()} XP</Pill>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/courses/${filtered[0].slug}/map`}><Button variant="rune">Open path <ArrowRight className="h-4 w-4" /></Button></Link>
                <Link href={`/courses/${filtered[0].slug}`}><Button variant="outline">Curriculum</Button></Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {filtered[0].modules.slice(0, 4).map((m, i) => (
                <div key={m.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <p className="text-[10px] uppercase tracking-wider font-mono text-rune-300">Module {i + 1}</p>
                  <p className="text-sm font-medium leading-tight mt-1">{m.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{m.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <Link href={`/courses/${c.slug}/map`} key={c.id} className="group">
            <Card className="p-6 h-full hover:shadow-glow-rune transition-shadow">
              <div className="flex items-start justify-between">
                <Badge variant={c.hue === "violet" ? "violet" : c.hue === "emerald" ? "emerald" : c.hue === "gold" ? "gold" : "rune"}>
                  {c.tag}
                </Badge>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{c.difficulty}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{c.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{c.subtitle}</p>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{c.description}</p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <span className="font-mono text-muted-foreground">{c.durationHours}h · {c.modules.length} modules</span>
                <span className="font-mono text-rune-300 inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> +{c.xpReward.toLocaleString()}</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={"px-2 py-1 rounded-full border border-white/10 bg-white/[0.02] font-mono " + (className ?? "")}>
      {children}
    </span>
  );
}
