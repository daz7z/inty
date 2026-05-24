import { cn } from "@/lib/utils";

export function Logo({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="relative grid place-items-center rounded-md"
        style={{ height: size, width: size }}
      >
        <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
          <defs>
            <linearGradient id="rune-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c5ff3d" />
              <stop offset="60%" stopColor="#b4ff00" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <path
            d="M5 5 L13 5 L13 27 L5 27 Z M16 5 L24 5 L27 11 L24 27 L16 27 Z"
            fill="url(#rune-grad)"
          />
          <rect x="7" y="2" width="4" height="2.2" fill="url(#rune-grad)" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        <span className="rune-text">inty</span>
      </span>
    </span>
  );
}
