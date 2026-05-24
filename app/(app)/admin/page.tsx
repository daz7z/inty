"use client";

import { useState } from "react";
import { Plus, Save, Sparkles, Trash2, Wand2 } from "lucide-react";
import { mockCourses } from "@/db/mock";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminPage() {
  const [activeId, setActiveId] = useState(mockCourses[0].id);
  const course = mockCourses.find((c) => c.id === activeId)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Admin</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Course Forge</h1>
          <p className="text-muted-foreground">
            Edit courses, modules, lessons, quests, and the boss arena.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Wand2 className="h-4 w-4" /> AI co-author</Button>
          <Button variant="rune"><Save className="h-4 w-4" /> Publish draft</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <Card className="p-3 h-fit">
          <div className="px-3 pt-2 pb-3 flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Courses</p>
            <Button size="icon" variant="ghost"><Plus className="h-4 w-4" /></Button>
          </div>
          <ul className="space-y-1">
            {mockCourses.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setActiveId(c.id)}
                  className={
                    "w-full text-left rounded-lg px-3 py-2 transition-colors text-sm flex items-center justify-between gap-2 " +
                    (c.id === activeId
                      ? "bg-rune-500/10 border border-rune-400/30 text-rune-300"
                      : "border border-transparent hover:bg-white/5")
                  }
                >
                  <span className="truncate">{c.title}</span>
                  <Badge variant="muted">{c.difficulty}</Badge>
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5">
          <Card className="p-6">
            <h2 className="font-display text-xl font-semibold mb-4">Meta</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Title">
                <Input defaultValue={course.title} />
              </Field>
              <Field label="Slug">
                <Input defaultValue={course.slug} />
              </Field>
              <Field label="Subtitle">
                <Input defaultValue={course.subtitle} />
              </Field>
              <Field label="Tag">
                <Input defaultValue={course.tag} />
              </Field>
              <Field label="Difficulty">
                <Select defaultValue={course.difficulty}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Initiate">Initiate</SelectItem>
                    <SelectItem value="Adept">Adept</SelectItem>
                    <SelectItem value="Master">Master</SelectItem>
                    <SelectItem value="Archon">Archon</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Duration (hours)">
                <Input type="number" defaultValue={course.durationHours} />
              </Field>
              <Field label="XP reward">
                <Input type="number" defaultValue={course.xpReward} />
              </Field>
              <Field label="Hue">
                <Select defaultValue={course.hue}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rune">Rune (lime)</SelectItem>
                    <SelectItem value="violet">Violet</SelectItem>
                    <SelectItem value="emerald">Emerald</SelectItem>
                    <SelectItem value="gold">Gold</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Description">
                <Textarea defaultValue={course.description} rows={3} />
              </Field>
            </div>
          </Card>

          <Card className="p-6">
            <Tabs defaultValue="modules">
              <TabsList>
                <TabsTrigger value="modules">Modules & Lessons</TabsTrigger>
                <TabsTrigger value="quests">Quests</TabsTrigger>
                <TabsTrigger value="boss">Boss</TabsTrigger>
              </TabsList>

              <TabsContent value="modules" className="mt-5 space-y-4">
                {course.modules.map((m, i) => (
                  <div key={m.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2">
                      <span className="grid place-items-center h-8 w-8 rounded-lg bg-rune-500/10 border border-rune-400/30 text-rune-300 text-sm font-mono">
                        {i + 1}
                      </span>
                      <Input defaultValue={m.title} className="flex-1" />
                      <Button size="icon" variant="ghost"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                    <Textarea className="mt-2" rows={2} defaultValue={m.summary} />
                    <div className="mt-3 space-y-2">
                      {m.lessons.map((l) => (
                        <div key={l.id} className="flex items-center gap-2">
                          <Sparkles className="h-3.5 w-3.5 text-rune-300 shrink-0" />
                          <Input defaultValue={l.title} className="flex-1" />
                          <Input className="w-20" type="number" defaultValue={l.durationMin} />
                          <Input className="w-20" type="number" defaultValue={l.xpReward} />
                          <Button size="icon" variant="ghost"><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      ))}
                      <Button size="sm" variant="ghost"><Plus className="h-3.5 w-3.5" /> Add lesson</Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline"><Plus className="h-4 w-4" /> Add module</Button>
              </TabsContent>

              <TabsContent value="quests" className="mt-5 space-y-3">
                {course.modules.flatMap((m) =>
                  m.quests.map((q) => (
                    <div key={q.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4 grid sm:grid-cols-[1fr_140px_100px_100px_auto] gap-2 items-center">
                      <Input defaultValue={q.title} />
                      <Select defaultValue={q.kind}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quiz">Quiz</SelectItem>
                          <SelectItem value="practical">Practical</SelectItem>
                          <SelectItem value="puzzle">Puzzle</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input type="number" defaultValue={q.xpReward} />
                      <Input type="number" defaultValue={q.estimatedMin} />
                      <Button size="icon" variant="ghost"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  )),
                )}
                <Button variant="outline"><Plus className="h-4 w-4" /> Add quest</Button>
              </TabsContent>

              <TabsContent value="boss" className="mt-5 space-y-4">
                <Field label="Boss title">
                  <Input defaultValue={course.boss.title} />
                </Field>
                <Field label="Brief">
                  <Textarea rows={2} defaultValue={course.boss.brief} />
                </Field>
                <Field label="Objective">
                  <Textarea rows={2} defaultValue={course.boss.objective} />
                </Field>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="XP reward">
                    <Input type="number" defaultValue={course.boss.xpReward} />
                  </Field>
                  <Field label="Estimated hours">
                    <Input type="number" defaultValue={course.boss.estimatedHours} />
                  </Field>
                </div>
                <Field label="Acceptance criteria (one per line)">
                  <Textarea rows={4} defaultValue={course.boss.acceptanceCriteria.join("\n")} />
                </Field>
              </TabsContent>
            </Tabs>
          </Card>

          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-rune-300" /> AI co-author
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              Generate a lesson outline, quest pool, or boss criteria from a single prompt.
            </p>
            <div className="grid sm:grid-cols-[1fr_auto] gap-2">
              <Input placeholder="e.g. Generate 3 quests for module 2 of Frontend Hero" />
              <Button variant="rune"><Wand2 className="h-4 w-4" /> Generate</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
