import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Compass,
  Crown,
  Gauge,
  Github,
  Layers,
  Map,
  ShieldCheck,
  Sparkles,
  Swords,
  Wand2,
  Workflow,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { mockCourses } from "@/db/mock";

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* nav */}
      <header className="relative z-20">
        <div className="container flex items-center justify-between py-5">
          <Logo />
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <Link href="#paths" className="hover:text-foreground">Paths</Link>
            <Link href="#mechanics" className="hover:text-foreground">Mechanics</Link>
            <Link href="#mentor" className="hover:text-foreground">AI Mentor</Link>
            <Link href="#pricing" className="hover:text-foreground">Pricing</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/auth" className="hidden sm:block">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/auth?mode=signup">
              <Button variant="rune" size="sm">Start free</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-rune-500/25 blur-3xl animate-float" />
          <div className="absolute top-40 right-1/4 h-72 w-72 rounded-full bg-violet-glow/25 blur-3xl animate-float" />
        </div>
        <div className="container relative pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="max-w-3xl">
            <Badge variant="rune" className="mb-6">
              <Sparkles className="h-3 w-3" /> New season · The Aether Update
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
              Learn like you're <span className="rune-text">levelling a character.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Inty turns world-class courses into a learning RPG. Quests instead of homework, skill trees
              instead of syllabi, boss projects instead of exams — with an AI mentor in your party.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/auth?mode=signup">
                <Button size="xl" variant="rune">
                  Forge your character <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="xl" variant="outline">
                  Tour the realm
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-rune" /> Free initiate tier</span>
              <span className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-rune-300" /> Real practitioner critique</span>
              <span className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-violet-glow" /> Portfolio-grade outputs</span>
            </div>
          </div>

          {/* showcase */}
          <div className="mt-16 grid lg:grid-cols-[1.2fr_1fr] gap-6">
            <ShowcaseMap />
            <ShowcaseQuests />
          </div>
        </div>
      </section>

      {/* mechanics */}
      <section id="mechanics" className="relative py-24 border-t border-white/5">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">The Mechanics</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold">
              Earned XP. Real skill.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Inty is built on systems that feel like a game and behave like a curriculum. Every reward maps to a measurable craft.
            </p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Map,
                title: "Course as adventure map",
                copy:
                  "Each course is a hand-illustrated path of lessons, quests, and a final boss project. Routes branch by skill, not by playlist order.",
              },
              {
                icon: Swords,
                title: "Quests instead of homework",
                copy:
                  "Quizzes, puzzles, and practical builds — each scored by AI and reviewed against acceptance criteria.",
              },
              {
                icon: Crown,
                title: "Boss projects",
                copy:
                  "Every course ends in a boss battle: a portfolio-grade project graded against the criteria of a senior practitioner.",
              },
              {
                icon: Workflow,
                title: "Skill trees that branch",
                copy:
                  "Spend skill points across Logic, Craft, Vision, and Voice. Specialise — or stay a generalist.",
              },
              {
                icon: Wand2,
                title: "AI mentor in your party",
                copy:
                  "An always-on tutor that grades quests, runs critiques, and explains anything in three precise sentences.",
              },
              {
                icon: Brain,
                title: "Character that grows with you",
                copy:
                  "Stats, badges, inventory items, and ranks evolve with every quest. Your profile is a real record of skill.",
              },
            ].map((m) => (
              <Card key={m.title} className="p-6">
                <div className="h-10 w-10 grid place-items-center rounded-xl bg-rune-500/10 border border-rune-400/30 text-rune-300">
                  <m.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{m.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{m.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* paths */}
      <section id="paths" className="relative py-24 border-t border-white/5">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-glow font-mono">Five Paths</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold">
                Pick the realm you'll master next.
              </h2>
            </div>
            <Link href="/courses">
              <Button variant="outline">Browse all <ArrowRight className="h-3.5 w-3.5" /></Button>
            </Link>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mockCourses.map((c, i) => (
              <Card
                key={c.id}
                className="group p-6 hover:shadow-glow-rune transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <Badge variant={i % 2 === 0 ? "rune" : "violet"}>{c.tag}</Badge>
                  <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
                    {c.difficulty}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{c.subtitle}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono">{c.durationHours}h · {c.modules.length} modules</span>
                  <span className="font-mono text-rune-300">+{c.xpReward.toLocaleString()} XP</span>
                </div>
                <Link
                  href={`/courses/${c.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-sm text-rune-300 hover:text-rune-200"
                >
                  Open path <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* mentor */}
      <section id="mentor" className="relative py-24 border-t border-white/5">
        <div className="container grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-rune font-mono">AI Mentor</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold">
              A tutor who's read every textbook, but only speaks to you.
            </h2>
            <p className="mt-4 text-muted-foreground">
              The Inty mentor lives in every lesson. It explains concepts to your level, critiques your
              quests, grades your boss projects, and remembers what tripped you up last week.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Explains anything in 3 layers: idea, mechanics, trap.",
                "Critiques quests with concrete next-moves, not vague praise.",
                "Streams responses, supports tool use, runs eval suites under the hood.",
                "Built on Vercel AI SDK · OpenRouter-ready provider routing.",
              ].map((s) => (
                <li key={s} className="flex gap-2">
                  <Sparkles className="h-4 w-4 text-rune-300 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/courses/frontend-hero/lesson/course_frontend_hero_m1_l1">
                <Button variant="rune">See the mentor in a lesson</Button>
              </Link>
              <Link href="https://github.com" target="_blank" rel="noreferrer">
                <Button variant="outline"><Github className="h-4 w-4" /> Read the spec</Button>
              </Link>
            </div>
          </div>
          <ShowcaseMentor />
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="relative py-24 border-t border-white/5">
        <div className="container">
          <p className="text-xs uppercase tracking-[0.2em] text-gold-rune font-mono text-center">Pricing</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold text-center max-w-2xl mx-auto">
            Free to forge. Pay only when you ship.
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              {
                name: "Initiate",
                price: "Free",
                features: ["First module of every path", "AI mentor (limited)", "Public portfolio"],
                cta: "Start free",
                variant: "outline" as const,
              },
              {
                name: "Adept",
                price: "$18 /mo",
                features: ["All courses + boss battles", "Unlimited AI mentor", "Skill tree + inventory"],
                cta: "Begin season",
                variant: "rune" as const,
                highlight: true,
              },
              {
                name: "Archon",
                price: "$48 /mo",
                features: ["Live critique from senior mentors", "Job-ready portfolio reviews", "Private cohort guilds"],
                cta: "Apply",
                variant: "violet" as const,
              },
            ].map((p) => (
              <Card
                key={p.name}
                className={
                  "p-7 " +
                  (p.highlight ? "ring-1 ring-rune-400/40 shadow-glow-rune" : "")
                }
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl">{p.name}</p>
                  {p.highlight && <Badge variant="rune">Most chosen</Badge>}
                </div>
                <p className="mt-3 font-display text-3xl font-semibold">{p.price}</p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Sparkles className="h-4 w-4 text-rune-300 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/auth?mode=signup" className="mt-6 inline-block w-full">
                  <Button variant={p.variant} className="w-full">{p.cta}</Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-12">
        <div className="container flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-muted-foreground">
          <Logo />
          <p>© 2026 Inty Labs · Forge your craft.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Status</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ShowcaseMap() {
  return (
    <Card className="relative p-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-rune-300" />
            <p className="font-display font-semibold">Frontend Hero · Map</p>
          </div>
          <Badge variant="muted">Live preview</Badge>
        </div>

        <svg viewBox="0 0 600 320" className="w-full h-auto" aria-hidden="true">
          <defs>
            <linearGradient id="path-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#b4ff00" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            d="M 40 250 Q 140 150 220 200 T 380 120 T 560 60"
            stroke="url(#path-grad)"
            strokeWidth="2"
            strokeDasharray="6 6"
            fill="none"
          />
          {[
            { x: 40, y: 250, label: "Markup", state: "done" },
            { x: 220, y: 200, label: "Cascade", state: "done" },
            { x: 380, y: 120, label: "Reactive", state: "active" },
            { x: 560, y: 60, label: "Boss", state: "locked", boss: true },
          ].map((n) => (
            <g key={n.label}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.boss ? 22 : 16}
                fill={
                  n.state === "done"
                    ? "rgba(52, 211, 153, 0.15)"
                    : n.state === "active"
                    ? "rgba(180, 255, 0, 0.18)"
                    : "rgba(255,255,255,0.04)"
                }
                stroke={
                  n.state === "done"
                    ? "#34d399"
                    : n.state === "active"
                    ? "#b4ff00"
                    : "rgba(255,255,255,0.15)"
                }
                strokeWidth="1.5"
              />
              <text
                x={n.x}
                y={n.y + (n.boss ? 42 : 36)}
                textAnchor="middle"
                fontSize="11"
                fill="rgba(255,255,255,0.7)"
                fontFamily="JetBrains Mono"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <Stat label="Modules" value="3 / 3" />
          <Stat label="Quests" value="7 / 9" accent="text-rune-300" />
          <Stat label="Boss" value="Sealed" accent="text-violet-glow" />
        </div>
      </div>
    </Card>
  );
}

function ShowcaseQuests() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="font-display font-semibold">Today's quests</p>
        <Badge variant="rune">+440 XP available</Badge>
      </div>
      <ul className="space-y-3">
        {[
          { title: "Quiz: Hooks deep dive", xp: 80, tag: "Quiz", color: "text-rune-300" },
          { title: "Build: Accessible Drawer", xp: 250, tag: "Practical", color: "text-violet-glow" },
          { title: "Critique: Token library", xp: 110, tag: "Critique", color: "text-emerald-rune" },
        ].map((q) => (
          <li key={q.title} className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3">
            <div>
              <p className="text-sm font-medium">{q.title}</p>
              <p className={`text-[10px] uppercase tracking-wider font-mono ${q.color}`}>{q.tag}</p>
            </div>
            <span className="font-mono text-sm text-rune-300">+{q.xp}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Streak shields: 2 / 3</p>
        <Link href="/dashboard" className="text-xs text-rune-300 hover:text-rune-200">Open dashboard →</Link>
      </div>
    </Card>
  );
}

function ShowcaseMentor() {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 pb-3 border-b border-white/5">
        <div className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-violet-glow to-rune-400 text-graphite">
          <Wand2 className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display font-semibold">Lyric</p>
          <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
            Frontend mentor · streaming
          </p>
        </div>
      </div>
      <div className="space-y-3 mt-4">
        <Bubble who="user">Why does my flex grid keep collapsing on mobile?</Bubble>
        <Bubble who="ai">
          Two layers: min-content sizing collapses children below a px width, and your gap doesn't count toward
          the basis. Try <code className="text-rune-300">grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))</code>.
        </Bubble>
        <Bubble who="user">Can you grade my drawer quest?</Bubble>
        <Bubble who="ai">
          Sure — share the artifact URL. I'll review against the rubric (focus trap, ESC, scroll lock) and return a 3-bullet critique.
        </Bubble>
      </div>
    </Card>
  );
}

function Bubble({ who, children }: { who: "user" | "ai"; children: React.ReactNode }) {
  return (
    <div className={"flex " + (who === "user" ? "justify-end" : "justify-start")}>
      <div
        className={
          "rounded-xl px-3 py-2 text-sm max-w-[85%] " +
          (who === "user"
            ? "bg-rune-500/15 border border-rune-400/30"
            : "bg-white/[0.03] border border-white/5")
        }
      >
        {children}
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2">
      <p className={"font-display text-lg font-semibold " + (accent ?? "")}>{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
