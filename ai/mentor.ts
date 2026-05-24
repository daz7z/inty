/**
 * AI mentor scaffolding. Designed to plug into Vercel AI SDK + OpenRouter.
 *
 * Real wiring would look like:
 *
 *   import { createOpenRouter } from "@openrouter/ai-sdk-provider";
 *   import { streamText } from "ai";
 *   const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY! });
 *   export const mentorModel = openrouter("anthropic/claude-3.5-sonnet");
 *
 * For the MVP we ship a streaming mock that returns scripted replies so the UI
 * flows feel real without keys configured.
 */

export interface MentorMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}

export interface MentorContext {
  courseTitle?: string;
  lessonTitle?: string;
  questPrompt?: string;
  mentorName?: string;
  mentorPersona?: string;
}

const reflections = [
  "Pause before you answer. What is the smallest input that would prove your idea wrong?",
  "Name the constraint you're refusing to see. Solutions usually live inside it.",
  "Sketch the worst version first. The good one hides in the contrast.",
  "What would a senior on your team say in two sentences? Write it down — that's the standard.",
  "Look for the boring move. Half of mastery is preferring it.",
];

const hints = [
  "Start with the data shape. Code follows from it.",
  "Reduce a hard problem to three smaller, named ones.",
  "Try writing the test first — even informally.",
  "If you're stuck, change the level of abstraction.",
  "Read the error literally before guessing.",
];

function scripted(prompt: string, ctx: MentorContext): string {
  const lower = prompt.toLowerCase();
  const persona = ctx.mentorPersona ? ` (${ctx.mentorPersona})` : "";
  const name = ctx.mentorName ?? "Mentor";

  if (lower.includes("review") || lower.includes("feedback")) {
    return `${name}${persona}: I'll review what you've written. Share the artifact link or paste the code, and I'll give you a 3-bullet critique and one concrete next move.`;
  }
  if (lower.includes("hint") || lower.includes("stuck")) {
    return `${name}: ${hints[Math.floor(Math.random() * hints.length)]}`;
  }
  if (lower.includes("explain")) {
    return `${name}: Let's go layer by layer.\n\n1. The big idea — why this concept exists.\n2. The mechanics — how it actually works.\n3. The trap — what beginners get wrong.\n\nTell me which layer you want first.`;
  }
  if (ctx.questPrompt && lower.includes("quest")) {
    return `${name}: Your current quest is "${ctx.questPrompt}". Draft a 3-step plan and I'll critique it before you start coding.`;
  }
  return `${name}: ${reflections[Math.floor(Math.random() * reflections.length)]}`;
}

export async function* streamMentorReply(
  prompt: string,
  ctx: MentorContext,
): AsyncGenerator<string> {
  const full = scripted(prompt, ctx);
  const tokens = full.split(/(\s+)/);
  for (const t of tokens) {
    await new Promise((r) => setTimeout(r, 20 + Math.random() * 35));
    yield t;
  }
}

export async function evaluateSubmission(input: {
  questPrompt: string;
  artifactNotes: string;
}): Promise<{ score: number; feedback: string }> {
  // Mock scoring
  const len = input.artifactNotes.trim().length;
  const score = Math.min(98, 60 + Math.floor(len / 18));
  const feedback =
    len < 80
      ? "Add more detail on tradeoffs and what you'd change next time."
      : "Strong submission. Tighten the intro and lead with the outcome.";
  return { score, feedback };
}
