import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-white/5 text-foreground",
        rune: "border-rune-400/30 bg-rune-500/10 text-rune-300",
        violet: "border-violet-glow/30 bg-violet-glow/10 text-violet-glow",
        emerald: "border-emerald-rune/30 bg-emerald-rune/10 text-emerald-rune",
        gold: "border-gold-rune/30 bg-gold-rune/10 text-gold-rune",
        muted: "border-white/10 bg-white/[0.03] text-muted-foreground",
        outline: "border-white/15 text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
