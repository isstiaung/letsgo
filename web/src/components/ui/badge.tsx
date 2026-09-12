import { cn } from "@/lib/utils";
export function Badge({ className, tone = "neutral", children, title }: { className?: string; tone?: "neutral" | "yes" | "no" | "me" | "them" | "warn"; children: React.ReactNode; title?: string }) {
  const tones = {
    neutral: "bg-paper text-ink-2 border-line",
    yes: "bg-yes/10 text-yes border-yes/30",
    no: "bg-no/10 text-no border-no/30",
    me: "bg-me/10 text-me border-me/30",
    them: "bg-them/15 text-[#8a5f00] dark:text-them border-them/40",
    warn: "bg-them/15 text-[#8a5f00] dark:text-them border-them/40",
  };
  return <span title={title} className={cn("inline-flex items-center rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none", tones[tone], className)}>{children}</span>;
}
