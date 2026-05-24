"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { streamMentorReply, type MentorContext, type MentorMessage } from "@/ai/mentor";

interface AImentorChatProps {
  context: MentorContext;
  className?: string;
  suggestions?: string[];
}

export function AImentorChat({ context, className, suggestions }: AImentorChatProps) {
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: "intro",
      role: "assistant",
      createdAt: new Date().toISOString(),
      content: `Hi — I'm ${context.mentorName ?? "your mentor"}. Ask me anything about ${
        context.lessonTitle ?? context.courseTitle ?? "this lesson"
      }, or request a hint, critique, or explanation.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(text: string) {
    if (!text.trim() || streaming) return;
    const userMsg: MentorMessage = {
      id: Math.random().toString(36).slice(2),
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    const assistantMsg: MentorMessage = {
      id: Math.random().toString(36).slice(2),
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg, assistantMsg]);
    setInput("");
    setStreaming(true);
    try {
      let acc = "";
      for await (const token of streamMentorReply(text, context)) {
        acc += token;
        setMessages((m) =>
          m.map((msg) => (msg.id === assistantMsg.id ? { ...msg, content: acc } : msg)),
        );
      }
    } finally {
      setStreaming(false);
    }
  }

  return (
    <div className={cn("flex flex-col h-full glass rounded-2xl overflow-hidden", className)}>
      <div className="flex items-center gap-3 border-b border-white/5 p-4">
        <div className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-violet-glow to-rune-400 text-graphite">
          <Wand2 className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display font-semibold">{context.mentorName ?? "Mentor"}</p>
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            AI mentor · {context.lessonTitle ?? context.courseTitle ?? "Free chat"}
          </p>
        </div>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-2 max-w-[90%]",
                m.role === "user" ? "ml-auto flex-row-reverse" : "",
              )}
            >
              <div
                className={cn(
                  "grid place-items-center h-7 w-7 shrink-0 rounded-lg",
                  m.role === "user"
                    ? "bg-rune-500 text-graphite"
                    : "bg-violet-glow/15 text-violet-glow",
                )}
              >
                {m.role === "user" ? (
                  <span className="text-xs font-bold">U</span>
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
              </div>
              <div
                className={cn(
                  "rounded-xl px-3 py-2 text-sm whitespace-pre-wrap",
                  m.role === "user"
                    ? "bg-rune-500/15 border border-rune-400/30"
                    : "bg-white/[0.03] border border-white/5",
                )}
              >
                {m.content || (
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rune-300 animate-pulse" />
                    <span className="h-1.5 w-1.5 rounded-full bg-rune-300 animate-pulse [animation-delay:.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-rune-300 animate-pulse [animation-delay:.3s]" />
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {suggestions && suggestions.length > 0 && (
        <div className="flex gap-2 px-4 pb-2 flex-wrap">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="text-xs px-2.5 py-1 rounded-full border border-white/10 hover:border-rune-400/40 hover:bg-rune-500/10 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        className="border-t border-white/5 p-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for a hint, critique, or explanation…"
          disabled={streaming}
        />
        <Button type="submit" variant="rune" size="icon" disabled={streaming || !input.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
