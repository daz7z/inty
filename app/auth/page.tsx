"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Github, Mail, Sparkles, Wand2 } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const signinSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
});

const signupSchema = z.object({
  name: z.string().min(2, "Tell us what to call you"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
});

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthInner />
    </Suspense>
  );
}

function AuthInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const initial = sp.get("mode") === "signup" ? "signup" : "signin";
  const [tab, setTab] = useState(initial);

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* left art */}
      <aside className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden bg-graphite-deep">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-rune-500/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-glow/30 blur-3xl" />
        <Link href="/"><Logo /></Link>
        <div className="relative">
          <Badge variant="rune" className="mb-4"><Wand2 className="h-3 w-3" /> Season II</Badge>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Your character is waiting.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md">
            Inty's AI mentor remembers what stumped you yesterday, what you mastered last week,
            and what to forge next.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-rune-300" /> 5 learning paths, 13 boss battles</li>
            <li className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-rune-300" /> Skill tree across Logic, Craft, Vision, Voice</li>
            <li className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-rune-300" /> Portfolio-grade outputs from day one</li>
          </ul>
        </div>
        <p className="relative text-xs text-muted-foreground font-mono uppercase tracking-wider">
          "Knowing is half. Doing is the spell."
        </p>
      </aside>

      {/* right form */}
      <section className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6">
            <Link href="/"><Logo /></Link>
          </div>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full grid grid-cols-2 h-11">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Forge character</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <SignInForm onSuccess={() => router.push("/dashboard")} />
            </TabsContent>
            <TabsContent value="signup">
              <SignUpForm onSuccess={() => router.push("/dashboard")} />
            </TabsContent>
          </Tabs>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            By continuing you agree to the {" "}
            <Link href="#" className="underline hover:text-foreground">Pact</Link>{" "}
            and{" "}
            <Link href="#" className="underline hover:text-foreground">Privacy</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}

function SignInForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: "rune@inty.dev", password: "demo-pass" },
  });

  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={handleSubmit(async () => {
        await new Promise((r) => setTimeout(r, 500));
        onSuccess();
      })}
    >
      <h1 className="font-display text-2xl font-semibold">Welcome back, traveller.</h1>
      <p className="text-sm text-muted-foreground">Resume your path where you left it.</p>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="current-password" {...register("password")} />
        {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
      </div>

      <Button type="submit" variant="rune" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Opening portal…" : "Enter the realm"} <ArrowRight className="h-4 w-4" />
      </Button>

      <Divider />

      <Button type="button" variant="outline" className="w-full" onClick={onSuccess}>
        <Mail className="h-4 w-4" /> Continue with email link
      </Button>
      <Button type="button" variant="outline" className="w-full" onClick={onSuccess}>
        <Github className="h-4 w-4" /> Continue with GitHub
      </Button>
    </form>
  );
}

function SignUpForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
  });
  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={handleSubmit(async () => {
        await new Promise((r) => setTimeout(r, 500));
        onSuccess();
      })}
    >
      <h1 className="font-display text-2xl font-semibold">Forge a character.</h1>
      <p className="text-sm text-muted-foreground">Choose a name now. You can rebrand at any tier.</p>

      <div className="space-y-1.5">
        <Label htmlFor="name">Character name</Label>
        <Input id="name" placeholder="e.g. Rune Vex" {...register("name")} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="signup-email">Email</Label>
        <Input id="signup-email" type="email" autoComplete="email" {...register("email")} />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="signup-password">Password</Label>
        <Input id="signup-password" type="password" autoComplete="new-password" {...register("password")} />
        {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
      </div>

      <Button type="submit" variant="rune" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Casting…" : "Forge character"} <Sparkles className="h-4 w-4" />
      </Button>

      <Divider />

      <Button type="button" variant="outline" className="w-full" onClick={onSuccess}>
        <Github className="h-4 w-4" /> Continue with GitHub
      </Button>
    </form>
  );
}

function Divider() {
  return (
    <div className="relative my-2">
      <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
      <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
        <span className="bg-background px-2">or</span>
      </div>
    </div>
  );
}
