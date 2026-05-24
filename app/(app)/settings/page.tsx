"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { CreditCard, Lock, Moon, Save, Sun, UserCog, Wand2 } from "lucide-react";
import { useGameStore } from "@/store/useGameStore";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsPage() {
  const character = useGameStore((s) => s.character);
  const { theme, setTheme } = useTheme();
  const [reduceMotion, setReduceMotion] = useState(false);
  const [notif, setNotif] = useState(true);
  const [model, setModel] = useState("anthropic/claude-3.5-sonnet");

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-rune-300 font-mono">Settings</p>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Tune your realm</h1>
        <p className="text-muted-foreground">Account, appearance, mentor, and billing.</p>
      </div>

      <Card className="p-6">
        <SectionHead icon={UserCog} title="Identity" subtitle="What appears on your profile and on quests." />
        <div className="grid sm:grid-cols-2 gap-4 mt-5">
          <Field label="Display name">
            <Input defaultValue={character.name} />
          </Field>
          <Field label="Email">
            <Input defaultValue="rune@inty.dev" />
          </Field>
          <Field label="Character class">
            <Select defaultValue={character.class}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Codeweaver">Codeweaver</SelectItem>
                <SelectItem value="Pixelmancer">Pixelmancer</SelectItem>
                <SelectItem value="Logicaster">Logicaster</SelectItem>
                <SelectItem value="Storysmith">Storysmith</SelectItem>
                <SelectItem value="Synthwright">Synthwright</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="Pronouns">
            <Input placeholder="they/them" />
          </Field>
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="rune"><Save className="h-4 w-4" /> Save identity</Button>
        </div>
      </Card>

      <Card className="p-6">
        <SectionHead icon={theme === "dark" ? Moon : Sun} title="Appearance" subtitle="Light mode is gentler before sunrise." />
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <Row label="Theme">
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">Dark (default)</SelectItem>
                <SelectItem value="light">Light</SelectItem>
              </SelectContent>
            </Select>
          </Row>
          <Row label="Reduce motion">
            <Switch checked={reduceMotion} onCheckedChange={setReduceMotion} />
          </Row>
          <Row label="Animated XP toasts">
            <Switch defaultChecked />
          </Row>
          <Row label="Compact cards">
            <Switch />
          </Row>
        </div>
      </Card>

      <Card className="p-6">
        <SectionHead icon={Wand2} title="AI mentor" subtitle="Model and tone. Bring your own key when you're ready." />
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <Field label="Provider routing">
            <Select defaultValue="openrouter">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="openrouter">OpenRouter (default)</SelectItem>
                <SelectItem value="anthropic">Anthropic direct</SelectItem>
                <SelectItem value="openai">OpenAI direct</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="Model">
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="anthropic/claude-3.5-sonnet">Claude 3.5 Sonnet</SelectItem>
                <SelectItem value="anthropic/claude-3-opus">Claude 3 Opus</SelectItem>
                <SelectItem value="openai/gpt-4o">GPT-4o</SelectItem>
                <SelectItem value="meta/llama-3.1-70b">Llama 3.1 70B</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="Mentor tone">
            <Select defaultValue="kind">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="kind">Kind & curious</SelectItem>
                <SelectItem value="direct">Direct & terse</SelectItem>
                <SelectItem value="socratic">Socratic</SelectItem>
                <SelectItem value="playful">Playful</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="OpenRouter API key (optional)">
            <Input placeholder="sk-or-…" type="password" />
          </Field>
        </div>
        <Separator className="my-5" />
        <Row label="Email me daily quest digest">
          <Switch checked={notif} onCheckedChange={setNotif} />
        </Row>
        <Row label="Show mentor critique inline">
          <Switch defaultChecked />
        </Row>
      </Card>

      <Card className="p-6">
        <SectionHead icon={CreditCard} title="Billing" subtitle="You can change paths any time." />
        <div className="mt-5 flex items-center justify-between rounded-xl border border-rune-400/30 bg-rune-500/5 p-4">
          <div>
            <p className="font-medium">Adept · $18 / mo</p>
            <p className="text-xs text-muted-foreground">Renews 2026-06-12. Current period XP boost: +5%.</p>
          </div>
          <Badge variant="rune">Active</Badge>
        </div>
        <div className="mt-5 flex gap-2">
          <Button variant="outline">Switch plan</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </Card>

      <Card className="p-6">
        <SectionHead icon={Lock} title="Security" subtitle="Strong passwords, please." />
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <Field label="Current password">
            <Input type="password" />
          </Field>
          <Field label="New password">
            <Input type="password" />
          </Field>
        </div>
        <div className="mt-5 flex justify-end">
          <Button>Update password</Button>
        </div>
      </Card>
    </div>
  );
}

function SectionHead({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid place-items-center h-10 w-10 rounded-xl bg-rune-500/10 border border-rune-400/30 text-rune-300">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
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

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-3">
      <span className="text-sm">{label}</span>
      {children}
    </div>
  );
}
