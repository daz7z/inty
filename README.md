# Inty — AI Learning RPG Platform

Premium learning platform that turns world-class courses into a roleplaying game.
Quests instead of homework, skill trees instead of syllabi, boss projects instead of exams,
with an AI mentor in every lesson.

## Stack

- **Next.js 14** App Router · TypeScript · Tailwind CSS
- **shadcn/ui** primitives built directly on **Radix UI**
- **Framer Motion** for choreography
- **Lucide React** iconography
- **Zustand** for client game state (XP, progress, rewards)
- **React Hook Form + Zod** for forms
- **Vercel AI SDK / OpenRouter-ready** mentor scaffolding (see `ai/mentor.ts`)
- **Supabase** Auth · Postgres · Storage (server scaffolding in `server/auth.ts`)
- Drizzle/Prisma-shaped mock schema in `db/schema.ts`

## Run

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 — landing page, then `/dashboard` for the authenticated shell.

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing |
| `/auth` | Sign in / forge character |
| `/dashboard` | Daily hub: streak, character, quests, XP timeline |
| `/courses` | Catalog with filters |
| `/courses/[slug]` | Course curriculum |
| `/courses/[slug]/map` | Adventure map (lessons → quests → boss) |
| `/courses/[slug]/lesson/[lessonId]` | Lesson player + AI mentor |
| `/courses/[slug]/quest/[questId]` | Quest submission with AI scoring |
| `/courses/[slug]/boss` | Boss battle arena (brief → strategy → submission → victory) |
| `/character` | Character sheet, badges, inventory, timeline |
| `/skills` | Four-branch skill tree |
| `/portfolio` | Public artifacts and trophy hall |
| `/settings` | Account, appearance, mentor, billing, security |
| `/admin` | Course Forge — admin editor for courses, modules, lessons, quests, bosses |

## Five mock learning paths

1. Frontend Hero · Adept
2. Full-Stack Builder · Master
3. AI Agent Engineer · Master
4. UI/UX Designer · Adept
5. Content Creator · Initiate

Each path has 3 modules with lessons + quests, and ends in a boss battle with acceptance criteria.

## Architecture

```
app/                  Next.js routes (app router)
components/ui/        shadcn-style primitives
components/game/      XPBar, LevelBadge, CharacterCard, QuestCard, BossBattleCard, …
components/course/    VideoPlayer
components/ai/        AImentorChat (streaming)
components/layout/    AppSidebar, TopBar, Logo, ThemeProvider
lib/                  utils (cn, xp/level math, ranks)
hooks/                (reserved)
store/                useGameStore (Zustand + persist)
db/                   schema.ts (drizzle-shape), mock.ts (courses, badges, skills, items)
server/               auth.ts (Supabase scaffold)
ai/                   mentor.ts (streaming mock, OpenRouter-ready)
types/                shared TS types
```

## Visual language

- **Rune lime** as primary accent (brand)
- Deep graphite + midnight blue base
- Violet glow for AI / skill tree
- Emerald success
- Gold for streaks and legendary rewards
- Soft light theme available via the theme toggle (top bar)

## Wiring real backends

- Replace mock data in `db/mock.ts` with a real Drizzle/Prisma client against Supabase Postgres.
- Replace `server/auth.ts` with `@supabase/ssr` server client.
- Replace `ai/mentor.ts` `streamMentorReply` with `streamText` from the Vercel AI SDK using the
  OpenRouter provider; pipe through a server route handler (`app/api/mentor/route.ts`).
