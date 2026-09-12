import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export function DialogContent({ className, children, title }: { className?: string; children: React.ReactNode; title: string }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" />
      <D.Content className={cn("fixed z-50 left-1/2 -translate-x-1/2 bottom-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-full sm:max-w-lg bg-card rounded-t-2xl sm:rounded-2xl border border-line p-5 shadow-xl max-h-[90vh] overflow-y-auto", className)}>
        <div className="flex items-center justify-between mb-3">
          <D.Title className="display text-lg font-semibold">{title}</D.Title>
          <D.Close className="rounded-full p-1 text-ink-3 hover:text-ink" aria-label="Close"><X size={18} /></D.Close>
        </div>
        {children}
      </D.Content>
    </D.Portal>
  );
}
