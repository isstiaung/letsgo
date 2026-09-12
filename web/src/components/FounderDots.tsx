import { cn } from "@/lib/utils";
import type { SwipeDirection } from "@letsgo/shared";

/** The recurring device: two dots, me (cobalt) and them (amber). Filled = yes, ring = super, hollow = no, faint = not yet. */
export function FounderDots({ mine, theirs, size = "sm", className }: { mine: SwipeDirection | null | boolean; theirs: SwipeDirection | null | boolean; size?: "sm" | "md"; className?: string }) {
  const dot = (v: SwipeDirection | null | boolean, color: string) => {
    const state = v === true ? "yes" : v === false ? null : v;
    const d = size === "sm" ? "h-2.5 w-2.5" : "h-3.5 w-3.5";
    if (!state) return <span className={cn(d, "rounded-full border border-line bg-transparent")} />;
    if (state === "no") return <span className={cn(d, "rounded-full border-2 bg-transparent opacity-40")} style={{ borderColor: color }} />;
    if (state === "super") return <span className={cn(d, "rounded-full ring-2 ring-offset-1 ring-offset-card")} style={{ background: color, ["--tw-ring-color" as any]: color }} />;
    return <span className={cn(d, "rounded-full")} style={{ background: color }} />;
  };
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label="founder swipes">
      {dot(mine, "var(--color-me)")}
      {dot(theirs, "var(--color-them)")}
    </span>
  );
}
