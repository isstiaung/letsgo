import { useMe } from "@/lib/hooks";

/** The two devices used everywhere: founder dots and level colours. Shown once per page that uses them. */
export function DotsLegend({ levels }: { levels?: boolean }) {
  const me = useMe();
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-ink-2 mb-4" aria-label="Legend">
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-me" /> {me.data?.me.name ?? "you"}</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-them" /> {me.data?.other?.name ?? "cofounder"}</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-me ring-2 ring-me ring-offset-1 ring-offset-paper" /> super yes</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border-2 border-me opacity-40" /> no</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-line" /> not swiped yet</span>
      {levels && (
        <>
          <span className="w-px h-3 bg-line hidden sm:block" />
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-l1" /> industry</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-l2" /> sub-sector / customer</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-l3" /> opportunity</span>
        </>
      )}
    </div>
  );
}
