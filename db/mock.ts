import type {
  Badge,
  Character,
  Course,
  InventoryItem,
  Module,
  SkillNode,
  Submission,
  User,
  XPLog,
} from "@/types";

export const mockUser: User = {
  id: "u_001",
  email: "rune@inty.dev",
  displayName: "Rune Vex",
  avatarUrl: "https://api.dicebear.com/9.x/glass/svg?seed=rune-vex",
  createdAt: "2026-02-12T08:30:00Z",
};

export const mockCharacter: Character = {
  id: "c_001",
  userId: "u_001",
  name: "Rune Vex",
  class: "Codeweaver",
  level: 7,
  xp: 3140,
  streak: 12,
  stats: {
    intellect: 18,
    creativity: 14,
    precision: 16,
    endurance: 11,
    charisma: 9,
  },
  equipped: { weapon: "i_keyblade", cloak: "i_cloak_void", sigil: "i_sigil_logic" },
};

export const mockBadges: Badge[] = [
  { id: "b_first_quest", name: "First Quest", description: "Complete your first quest.", rarity: "common", icon: "Sparkles", earnedAt: "2026-02-14T09:00:00Z" },
  { id: "b_streak_7", name: "Seven-Day Vow", description: "Maintain a 7-day streak.", rarity: "rare", icon: "Flame", earnedAt: "2026-03-01T07:11:00Z" },
  { id: "b_quiz_master", name: "Quiz Master", description: "Score 100% on five quizzes.", rarity: "rare", icon: "Brain", earnedAt: "2026-03-10T18:11:00Z" },
  { id: "b_boss_slayer", name: "Boss Slayer", description: "Defeat your first boss project.", rarity: "epic", icon: "Swords", earnedAt: "2026-04-02T20:33:00Z" },
  { id: "b_artisan", name: "Artisan", description: "Ship 10 portfolio artifacts.", rarity: "epic", icon: "Hammer" },
  { id: "b_mythic_path", name: "Mythic Path", description: "Complete a full learning path.", rarity: "legendary", icon: "Crown" },
  { id: "b_oracle", name: "Oracle's Favor", description: "Receive an AI score of 95+ on three quests.", rarity: "epic", icon: "Eye", earnedAt: "2026-04-19T12:00:00Z" },
  { id: "b_ascendant", name: "Ascendant", description: "Reach Rank VI.", rarity: "mythic", icon: "Star" },
];

export const mockInventory: InventoryItem[] = [
  { id: "i_keyblade", name: "Keyblade of Syntax", type: "weapon", rarity: "rare", description: "+2 Precision when writing TypeScript.", bonus: { precision: 2 }, icon: "Sword" },
  { id: "i_cloak_void", name: "Void Cloak", type: "cloak", rarity: "epic", description: "+3 Endurance during long study sessions.", bonus: { endurance: 3 }, icon: "Shirt" },
  { id: "i_sigil_logic", name: "Sigil of Pure Logic", type: "sigil", rarity: "epic", description: "+4 Intellect, +1 Precision.", bonus: { intellect: 4, precision: 1 }, icon: "Hexagon" },
  { id: "i_focus_brew", name: "Focus Brew", type: "consumable", rarity: "common", description: "Restores 1 streak day if missed.", icon: "FlaskConical" },
  { id: "i_aether_lens", name: "Aether Lens", type: "sigil", rarity: "legendary", description: "Reveals hidden quests on the course map.", icon: "Glasses" },
];

export const mockSkillTree: SkillNode[] = [
  // Logic branch
  { id: "s_logic_1", branch: "logic", title: "Pattern Sight", description: "Recognize coding patterns 20% faster.", cost: 1, unlocked: true, position: { x: 50, y: 50 } },
  { id: "s_logic_2", branch: "logic", title: "Recursion Mind", description: "Unlock recursive challenges.", cost: 2, unlocked: true, requires: ["s_logic_1"], position: { x: 50, y: 150 } },
  { id: "s_logic_3", branch: "logic", title: "Type Whisperer", description: "Boost TypeScript quest XP +15%.", cost: 3, unlocked: false, requires: ["s_logic_2"], position: { x: 50, y: 250 } },
  // Craft branch
  { id: "s_craft_1", branch: "craft", title: "Steady Hand", description: "+10 craft XP per quest.", cost: 1, unlocked: true, position: { x: 200, y: 50 } },
  { id: "s_craft_2", branch: "craft", title: "Refactor Smith", description: "Unlock refactoring boss room.", cost: 2, unlocked: false, requires: ["s_craft_1"], position: { x: 200, y: 150 } },
  { id: "s_craft_3", branch: "craft", title: "Architect's Eye", description: "Reveal architecture hints.", cost: 3, unlocked: false, requires: ["s_craft_2"], position: { x: 200, y: 250 } },
  // Vision branch
  { id: "s_vision_1", branch: "vision", title: "Color Theory", description: "+1 Creativity.", cost: 1, unlocked: true, position: { x: 350, y: 50 } },
  { id: "s_vision_2", branch: "vision", title: "Composition Sense", description: "Reveal critique hints on quests.", cost: 2, unlocked: false, requires: ["s_vision_1"], position: { x: 350, y: 150 } },
  { id: "s_vision_3", branch: "vision", title: "Pixel Mastery", description: "Boost design quest XP +20%.", cost: 3, unlocked: false, requires: ["s_vision_2"], position: { x: 350, y: 250 } },
  // Voice branch
  { id: "s_voice_1", branch: "voice", title: "Clear Signal", description: "+1 Charisma.", cost: 1, unlocked: false, position: { x: 500, y: 50 } },
  { id: "s_voice_2", branch: "voice", title: "Narrative Weave", description: "Unlock storytelling quests.", cost: 2, unlocked: false, requires: ["s_voice_1"], position: { x: 500, y: 150 } },
  { id: "s_voice_3", branch: "voice", title: "Echo of the Crowd", description: "AI mentor mimics audience feedback.", cost: 3, unlocked: false, requires: ["s_voice_2"], position: { x: 500, y: 250 } },
];

// Helpers for building modules
function makeModule(opts: {
  courseId: string;
  index: number;
  title: string;
  summary: string;
  lessons: { title: string; description: string; durationMin: number; xp: number }[];
  quests: { title: string; kind: "quiz" | "practical" | "puzzle"; prompt: string; xp: number; min: number }[];
}): Module {
  const moduleId = `${opts.courseId}_m${opts.index}`;
  return {
    id: moduleId,
    courseId: opts.courseId,
    index: opts.index,
    title: opts.title,
    summary: opts.summary,
    lessons: opts.lessons.map((l, i) => ({
      id: `${moduleId}_l${i + 1}`,
      moduleId,
      title: l.title,
      description: l.description,
      kind: "video",
      durationMin: l.durationMin,
      xpReward: l.xp,
      videoUrl: "/mock/lesson.mp4",
    })),
    quests: opts.quests.map((q, i) => ({
      id: `${moduleId}_q${i + 1}`,
      lessonId: `${moduleId}_l${Math.min(i + 1, opts.lessons.length)}`,
      title: q.title,
      kind: q.kind,
      prompt: q.prompt,
      xpReward: q.xp,
      estimatedMin: q.min,
    })),
  };
}

export const mockCourses: Course[] = [
  {
    id: "course_frontend_hero",
    slug: "frontend-hero",
    title: "Frontend Hero",
    subtitle: "Forge interfaces of light and motion",
    description:
      "Master the trinity of HTML, CSS, and TypeScript. Build pixel-tight interfaces, animations, and accessibility-first components.",
    difficulty: "Adept",
    durationHours: 32,
    xpReward: 4800,
    tag: "Web",
    hue: "rune",
    mentor: { name: "Lyric", persona: "calm, sharp, design-aware" },
    modules: [
      makeModule({
        courseId: "course_frontend_hero",
        index: 1,
        title: "Realm of Markup",
        summary: "Semantic HTML, accessibility, and the document outline.",
        lessons: [
          { title: "The Sacred Document", description: "What HTML really represents.", durationMin: 14, xp: 80 },
          { title: "Forms as Spells", description: "Inputs, labels, and validation.", durationMin: 18, xp: 90 },
          { title: "Accessibility Wards", description: "ARIA, focus, contrast.", durationMin: 22, xp: 120 },
        ],
        quests: [
          { title: "Audit a Landing Scroll", kind: "practical", prompt: "Take an HTML page and rewrite it with semantic tags + ARIA.", xp: 150, min: 35 },
          { title: "Markup Quiz", kind: "quiz", prompt: "Five questions on semantic HTML.", xp: 60, min: 8 },
        ],
      }),
      makeModule({
        courseId: "course_frontend_hero",
        index: 2,
        title: "The Cascade",
        summary: "CSS architecture, layout, and motion.",
        lessons: [
          { title: "Box & Flow", description: "Flow, flex, grid in one mental model.", durationMin: 20, xp: 100 },
          { title: "Design Tokens", description: "Variables, themes, scales.", durationMin: 16, xp: 90 },
          { title: "Motion with Purpose", description: "Easing, choreography, reduced-motion.", durationMin: 18, xp: 110 },
        ],
        quests: [
          { title: "Recreate a Dashboard Layout", kind: "practical", prompt: "Build a 3-pane dashboard with CSS grid.", xp: 220, min: 60 },
          { title: "Cascade Puzzle", kind: "puzzle", prompt: "Resolve five specificity conflicts.", xp: 90, min: 12 },
        ],
      }),
      makeModule({
        courseId: "course_frontend_hero",
        index: 3,
        title: "Reactive Forms",
        summary: "React, state, and effects.",
        lessons: [
          { title: "Components & Props", description: "Composition over inheritance.", durationMin: 18, xp: 100 },
          { title: "State & Effects", description: "When to lift, when to memo.", durationMin: 22, xp: 130 },
          { title: "Forms with Zod", description: "Validation as a domain.", durationMin: 24, xp: 140 },
        ],
        quests: [
          { title: "Build a Checkout Drawer", kind: "practical", prompt: "Implement an accessible drawer with focus traps.", xp: 250, min: 75 },
          { title: "React Quiz", kind: "quiz", prompt: "Ten questions on hooks.", xp: 80, min: 10 },
        ],
      }),
    ],
    boss: {
      id: "boss_frontend_hero",
      courseId: "course_frontend_hero",
      title: "The Archon of Pixels",
      brief:
        "A glassy product dashboard awakens in the cathedral of frames. Shape it into something usable and beautiful.",
      objective:
        "Ship a responsive, accessible product dashboard with charts, table, filters, and dark/light themes.",
      xpReward: 1600,
      estimatedHours: 14,
      rewards: { badgeId: "b_boss_slayer", itemId: "i_aether_lens", title: "Pixelblade of the Archon" },
      acceptanceCriteria: [
        "Lighthouse 95+ across Perf, A11y, BP, SEO",
        "Keyboard-only navigation works everywhere",
        "Both themes pass WCAG AA",
        "Original component library, no copy-paste from Shadcn examples",
      ],
    },
  },
  {
    id: "course_fullstack_builder",
    slug: "full-stack-builder",
    title: "Full-Stack Builder",
    subtitle: "From schema to ship: end-to-end product craft",
    description:
      "Design databases, ship APIs, integrate auth & payments, and deploy. Build a complete SaaS-grade product.",
    difficulty: "Master",
    durationHours: 64,
    xpReward: 9200,
    tag: "Engineering",
    hue: "violet",
    mentor: { name: "Orin", persona: "pragmatic, systemic, kind" },
    modules: [
      makeModule({
        courseId: "course_fullstack_builder",
        index: 1,
        title: "The Schema Forge",
        summary: "Data modeling, relations, migrations.",
        lessons: [
          { title: "Entities & Relations", description: "Thinking in nouns and edges.", durationMin: 22, xp: 130 },
          { title: "Migrations & Drift", description: "Drizzle/Prisma workflows.", durationMin: 20, xp: 120 },
          { title: "Indexes & Locks", description: "Postgres performance basics.", durationMin: 26, xp: 160 },
        ],
        quests: [
          { title: "Design a Booking Schema", kind: "practical", prompt: "Model availability, bookings, payments.", xp: 260, min: 70 },
          { title: "Schema Quiz", kind: "quiz", prompt: "Five questions on normalization.", xp: 70, min: 9 },
        ],
      }),
      makeModule({
        courseId: "course_fullstack_builder",
        index: 2,
        title: "API Tides",
        summary: "REST, RPC, validation, errors.",
        lessons: [
          { title: "Contracts First", description: "Zod, OpenAPI, types.", durationMin: 22, xp: 140 },
          { title: "Auth Flows", description: "Sessions, JWT, OAuth.", durationMin: 24, xp: 150 },
          { title: "Errors Done Right", description: "Problem details, retry, idempotency.", durationMin: 18, xp: 110 },
        ],
        quests: [
          { title: "Ship an Auth Service", kind: "practical", prompt: "Build login, signup, and session refresh.", xp: 320, min: 95 },
          { title: "HTTP Puzzle", kind: "puzzle", prompt: "Debug three failing endpoint flows.", xp: 100, min: 18 },
        ],
      }),
      makeModule({
        courseId: "course_fullstack_builder",
        index: 3,
        title: "Deploy & Observe",
        summary: "CI/CD, secrets, telemetry.",
        lessons: [
          { title: "Pipelines", description: "From commit to canary.", durationMin: 20, xp: 130 },
          { title: "Observability", description: "Logs, traces, dashboards.", durationMin: 22, xp: 140 },
          { title: "Incidents", description: "Runbooks, postmortems.", durationMin: 18, xp: 110 },
        ],
        quests: [
          { title: "Wire a Tracing Stack", kind: "practical", prompt: "OpenTelemetry to a free backend.", xp: 280, min: 80 },
          { title: "Ops Quiz", kind: "quiz", prompt: "Seven questions on SLOs and alerts.", xp: 90, min: 10 },
        ],
      }),
    ],
    boss: {
      id: "boss_fullstack_builder",
      courseId: "course_fullstack_builder",
      title: "The Leviathan Stack",
      brief: "A SaaS leviathan stirs in the deep ports. Tame it into a shippable product.",
      objective:
        "Deliver a fully-deployed SaaS with auth, billing, multi-tenant data, and observability.",
      xpReward: 3000,
      estimatedHours: 28,
      rewards: { badgeId: "b_boss_slayer", title: "Lord Architect" },
      acceptanceCriteria: [
        "Public production URL with HTTPS",
        "Multi-tenant data isolation",
        "Stripe-style billing flow with webhook handling",
        "Dashboards and alerts in place",
      ],
    },
  },
  {
    id: "course_ai_agent_engineer",
    slug: "ai-agent-engineer",
    title: "AI Agent Engineer",
    subtitle: "Conjure agents that think, plan, and act",
    description:
      "Build agentic systems with tools, memory, and evaluations. Ship production-grade AI applications.",
    difficulty: "Master",
    durationHours: 48,
    xpReward: 7600,
    tag: "AI",
    hue: "emerald",
    mentor: { name: "Sable", persona: "curious, rigorous, slightly cryptic" },
    modules: [
      makeModule({
        courseId: "course_ai_agent_engineer",
        index: 1,
        title: "Conjuring Foundations",
        summary: "Prompting, structured outputs, latency.",
        lessons: [
          { title: "Prompts as Programs", description: "Systems, schemas, contracts.", durationMin: 20, xp: 130 },
          { title: "Tools & Schemas", description: "Function calling and JSON modes.", durationMin: 22, xp: 140 },
          { title: "Latency Wards", description: "Streaming, caching, parallel calls.", durationMin: 18, xp: 110 },
        ],
        quests: [
          { title: "Build a Typed Extractor", kind: "practical", prompt: "Extract structured invoices from PDFs.", xp: 280, min: 80 },
          { title: "Prompt Puzzle", kind: "puzzle", prompt: "Reduce token use 40% while keeping accuracy.", xp: 120, min: 25 },
        ],
      }),
      makeModule({
        courseId: "course_ai_agent_engineer",
        index: 2,
        title: "Agents & Memory",
        summary: "Planning loops, tool use, persistent memory.",
        lessons: [
          { title: "Plan & Act", description: "Reflexion, ReAct, the loop pattern.", durationMin: 22, xp: 150 },
          { title: "Long Memory", description: "Vector DBs and recall scoring.", durationMin: 24, xp: 160 },
          { title: "Multi-Agent Trust", description: "Coordinating specialists.", durationMin: 20, xp: 140 },
        ],
        quests: [
          { title: "Ship a Research Agent", kind: "practical", prompt: "Build an agent that drafts a research brief.", xp: 320, min: 100 },
          { title: "Agent Quiz", kind: "quiz", prompt: "Eight questions on agent patterns.", xp: 90, min: 12 },
        ],
      }),
      makeModule({
        courseId: "course_ai_agent_engineer",
        index: 3,
        title: "Evals & Guardrails",
        summary: "Measuring quality and safety.",
        lessons: [
          { title: "Designing Evals", description: "Golden sets, rubrics, LLM-as-judge.", durationMin: 24, xp: 160 },
          { title: "Guardrails", description: "Policies, refusals, jailbreaks.", durationMin: 18, xp: 120 },
          { title: "Cost Wards", description: "Tracking spend at scale.", durationMin: 16, xp: 100 },
        ],
        quests: [
          { title: "Build an Eval Harness", kind: "practical", prompt: "Wire CI evals for an agent project.", xp: 300, min: 90 },
          { title: "Safety Quiz", kind: "quiz", prompt: "Six questions on red-teaming.", xp: 80, min: 10 },
        ],
      }),
    ],
    boss: {
      id: "boss_ai_agent_engineer",
      courseId: "course_ai_agent_engineer",
      title: "The Eidolon Engine",
      brief: "A nameless engine waits to be given purpose. Shape an agent worthy of production.",
      objective:
        "Ship an agentic application with tools, memory, evals, and a deployed UI.",
      xpReward: 2600,
      estimatedHours: 22,
      rewards: { badgeId: "b_oracle", title: "Eidolon's Architect" },
      acceptanceCriteria: [
        "End-to-end traced runs",
        "Eval suite with 30+ cases and pass thresholds",
        "Cost dashboard and rate limits",
        "Live deployed prototype",
      ],
    },
  },
  {
    id: "course_uiux_designer",
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    subtitle: "Compose interfaces that feel inevitable",
    description:
      "Master research, IA, visual systems, and prototyping. Build a portfolio of interfaces with intent.",
    difficulty: "Adept",
    durationHours: 28,
    xpReward: 4200,
    tag: "Design",
    hue: "violet",
    mentor: { name: "Vera", persona: "warm, critical, taste-forward" },
    modules: [
      makeModule({
        courseId: "course_uiux_designer",
        index: 1,
        title: "Research & IA",
        summary: "Interviews, journeys, sitemaps.",
        lessons: [
          { title: "Listening Loudly", description: "Interview craft.", durationMin: 16, xp: 100 },
          { title: "Maps of Meaning", description: "Card sorting and IA.", durationMin: 18, xp: 110 },
          { title: "Journey Cartography", description: "Story-led flows.", durationMin: 14, xp: 90 },
        ],
        quests: [
          { title: "Interview a Real User", kind: "practical", prompt: "Conduct and synthesize one interview.", xp: 220, min: 60 },
          { title: "IA Puzzle", kind: "puzzle", prompt: "Reorganize a 60-item menu.", xp: 90, min: 18 },
        ],
      }),
      makeModule({
        courseId: "course_uiux_designer",
        index: 2,
        title: "Visual Systems",
        summary: "Typography, color, scale, density.",
        lessons: [
          { title: "Type as Voice", description: "Pairings, scale, rhythm.", durationMin: 18, xp: 120 },
          { title: "Color with Reason", description: "Tokens, contrast, mood.", durationMin: 20, xp: 130 },
          { title: "Density & Air", description: "Reading rhythm.", durationMin: 16, xp: 100 },
        ],
        quests: [
          { title: "Design a Token Library", kind: "practical", prompt: "Ship a Figma library with tokens.", xp: 260, min: 80 },
          { title: "Type Quiz", kind: "quiz", prompt: "Six questions on typography.", xp: 70, min: 9 },
        ],
      }),
      makeModule({
        courseId: "course_uiux_designer",
        index: 3,
        title: "Prototype & Test",
        summary: "Flows, micro-interactions, usability.",
        lessons: [
          { title: "Flows in Motion", description: "Prototyping in Figma & Framer.", durationMin: 18, xp: 120 },
          { title: "Micro-interactions", description: "Feedback that delights.", durationMin: 14, xp: 100 },
          { title: "Usability Rituals", description: "Five-user testing.", durationMin: 16, xp: 110 },
        ],
        quests: [
          { title: "Run a Usability Test", kind: "practical", prompt: "Test a checkout with 5 users.", xp: 260, min: 75 },
          { title: "Design Critique", kind: "puzzle", prompt: "Critique three real interfaces.", xp: 100, min: 20 },
        ],
      }),
    ],
    boss: {
      id: "boss_uiux_designer",
      courseId: "course_uiux_designer",
      title: "The Mirror of Form",
      brief: "A reflective monolith asks: can you design something inevitable?",
      objective: "Design a complete product from research to high-fidelity prototype.",
      xpReward: 1800,
      estimatedHours: 16,
      rewards: { badgeId: "b_artisan", title: "Mirror Maker" },
      acceptanceCriteria: [
        "Research summary with 5+ user signals",
        "Visual system in tokens",
        "Interactive prototype",
        "Critique notes addressed",
      ],
    },
  },
  {
    id: "course_content_creator",
    slug: "content-creator",
    title: "Content Creator",
    subtitle: "Shape a voice the algorithm can't fake",
    description:
      "Build a content engine: ideation, scripting, capture, edit, ship. Grow a real audience through craft.",
    difficulty: "Initiate",
    durationHours: 20,
    xpReward: 2800,
    tag: "Creator",
    hue: "gold",
    mentor: { name: "Kade", persona: "playful, candid, ruthlessly honest" },
    modules: [
      makeModule({
        courseId: "course_content_creator",
        index: 1,
        title: "Voice & Niche",
        summary: "Find the intersection you'd defend.",
        lessons: [
          { title: "Voice Audit", description: "Map your taste and tells.", durationMin: 14, xp: 90 },
          { title: "Niche Geometry", description: "Where 3 truths meet.", durationMin: 16, xp: 100 },
          { title: "Avatars & Reach", description: "Who you talk to.", durationMin: 12, xp: 80 },
        ],
        quests: [
          { title: "Pitch in 3 Lines", kind: "practical", prompt: "Write a 3-line audience pitch.", xp: 140, min: 30 },
          { title: "Voice Quiz", kind: "quiz", prompt: "Five questions on tone.", xp: 50, min: 6 },
        ],
      }),
      makeModule({
        courseId: "course_content_creator",
        index: 2,
        title: "Capture & Edit",
        summary: "Hooks, pacing, restraint.",
        lessons: [
          { title: "Hook Theory", description: "First 3 seconds.", durationMin: 14, xp: 90 },
          { title: "Edit as Storytelling", description: "Cuts that mean something.", durationMin: 18, xp: 120 },
          { title: "Sound as Texture", description: "Layered audio.", durationMin: 12, xp: 80 },
        ],
        quests: [
          { title: "Ship a 45-second Short", kind: "practical", prompt: "Hook, body, payoff, 45s.", xp: 220, min: 60 },
          { title: "Edit Critique", kind: "puzzle", prompt: "Recut a provided rough edit.", xp: 110, min: 25 },
        ],
      }),
      makeModule({
        courseId: "course_content_creator",
        index: 3,
        title: "Distribution & Loop",
        summary: "Publishing rhythm, analytics, growth.",
        lessons: [
          { title: "Cadence", description: "What weekly looks like.", durationMin: 12, xp: 80 },
          { title: "Analytics That Matter", description: "Signal vs vanity.", durationMin: 14, xp: 90 },
          { title: "Community Loops", description: "Reply, remix, ritualize.", durationMin: 10, xp: 70 },
        ],
        quests: [
          { title: "Publish Three Posts", kind: "practical", prompt: "Ship and reflect on results.", xp: 180, min: 60 },
          { title: "Growth Quiz", kind: "quiz", prompt: "Five questions on platform mechanics.", xp: 60, min: 7 },
        ],
      }),
    ],
    boss: {
      id: "boss_content_creator",
      courseId: "course_content_creator",
      title: "The Signal Crown",
      brief: "Cut through noise. Build a small audience that actually listens.",
      objective: "Ship a content series of 5 pieces and a written reflection on what worked.",
      xpReward: 1200,
      estimatedHours: 12,
      rewards: { badgeId: "b_artisan", title: "Crown Bearer" },
      acceptanceCriteria: [
        "5 published pieces with unified voice",
        "Analytics screenshots with takeaways",
        "Public reflection write-up",
      ],
    },
  },
];

export const mockProgress = {
  userId: mockCharacter.userId,
  courseId: mockCourses[0].id,
  completedLessons: [
    "course_frontend_hero_m1_l1",
    "course_frontend_hero_m1_l2",
    "course_frontend_hero_m1_l3",
    "course_frontend_hero_m2_l1",
  ],
  completedQuests: [
    "course_frontend_hero_m1_q1",
    "course_frontend_hero_m1_q2",
  ],
  bossDefeated: false,
  startedAt: "2026-03-04T10:00:00Z",
};

export const mockXPLog: XPLog[] = [
  { id: "x1", userId: "u_001", amount: 80, reason: "Lesson: The Sacred Document", at: "2026-05-22T11:12:00Z" },
  { id: "x2", userId: "u_001", amount: 60, reason: "Quest: Markup Quiz", at: "2026-05-22T11:32:00Z" },
  { id: "x3", userId: "u_001", amount: 150, reason: "Quest: Audit a Landing Scroll", at: "2026-05-22T12:55:00Z" },
  { id: "x4", userId: "u_001", amount: 90, reason: "Lesson: Forms as Spells", at: "2026-05-23T09:11:00Z" },
  { id: "x5", userId: "u_001", amount: 120, reason: "Lesson: Accessibility Wards", at: "2026-05-23T10:02:00Z" },
  { id: "x6", userId: "u_001", amount: 100, reason: "Lesson: Box & Flow", at: "2026-05-24T08:40:00Z" },
];

export const mockSubmissions: Submission[] = [
  {
    id: "sub_1",
    userId: "u_001",
    questId: "course_frontend_hero_m1_q1",
    artifactUrl: "https://example.com/landing-scroll-audit",
    notes:
      "Refactored the original page to use header/nav/main/footer, added aria-label on landmarks and labels for all inputs.",
    status: "approved",
    aiScore: 92,
    aiFeedback: "Strong semantic restructure. Consider a more descriptive aria-label for the search input.",
    submittedAt: "2026-05-22T13:01:00Z",
  },
  {
    id: "sub_2",
    userId: "u_001",
    questId: "course_frontend_hero_m2_q1",
    artifactUrl: "https://example.com/grid-dashboard",
    notes: "3-pane grid with sidebar, content, and inspector. Mobile collapses to stacked layout.",
    status: "approved",
    aiScore: 88,
    aiFeedback: "Good responsive logic. Try named grid lines for clarity.",
    submittedAt: "2026-05-23T19:11:00Z",
  },
];

export function findCourseBySlug(slug: string) {
  return mockCourses.find((c) => c.slug === slug);
}
export function findLessonById(lessonId: string) {
  for (const c of mockCourses) {
    for (const m of c.modules) {
      const l = m.lessons.find((x) => x.id === lessonId);
      if (l) return { course: c, module: m, lesson: l };
    }
  }
  return null;
}
export function findQuestById(questId: string) {
  for (const c of mockCourses) {
    for (const m of c.modules) {
      const q = m.quests.find((x) => x.id === questId);
      if (q) return { course: c, module: m, quest: q };
    }
  }
  return null;
}
