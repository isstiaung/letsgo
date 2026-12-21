import { useEffect, useState } from "react";
import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { Layers, Heart, Lightbulb, ListOrdered, UserRound, Activity, Sparkles, CircleHelp, Bell, Brain, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMe, useUnread } from "@/lib/hooks";

/** Tabs mirror the funnel: swipe → what matched → generated opportunities → ideas → ranked shortlist. */
const tabs = [
  { to: "/", label: "Swipe", icon: Layers },
  { to: "/matches", label: "Matches", icon: Heart },
  { to: "/opportunities", label: "Opportunities", icon: Sparkles },
  { to: "/ideas", label: "Ideas", icon: Lightbulb },
  { to: "/shortlist", label: "Shortlist", icon: ListOrdered },
];
const secondary = [
  { to: "/activity", label: "Activity", icon: Bell },
  { to: "/dump", label: "Mind dump", icon: Brain },
  { to: "/taste", label: "Your taste", icon: Fingerprint },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/help", label: "How it works", icon: CircleHelp },
  { to: "/health", label: "Harness", icon: Activity },
];

/** The Swipe tab covers "/" and every "/swipe/*" deck route. */
function useIsActive() {
  const { pathname } = useLocation();
  return (to: string, isActive: boolean) => isActive || (to === "/" && pathname.startsWith("/swipe"));
}

export function Layout() {
  const me = useMe();
  const active = useIsActive();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[220px_1fr]">
      <a href="#main" className="skip-link">Skip to content</a>
      <aside className="hidden md:flex flex-col gap-1 border-r border-line bg-card/60 p-4 sticky top-0 h-dvh" aria-label="Primary">
        <div className="display text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="inline-flex" aria-hidden="true"><span className="h-3.5 w-3.5 rounded-full bg-me" /><span className="h-3.5 w-3.5 rounded-full bg-them -ml-1" /></span>letsgo
        </div>
        {tabs.map((t) => <SideLink key={t.to} {...t} />)}
        <div className="mt-auto flex flex-col gap-1">
          {secondary.map((t) => <SideLink key={t.to} {...t} />)}
        </div>
        {me.data && (
          <div className="text-xs text-ink-3 px-3 pt-3 border-t border-line mt-2">
            <span className="inline-block h-2 w-2 rounded-full bg-me mr-1.5" aria-hidden="true" />{me.data.me.name}
            {me.data.other && <><br /><span className="inline-block h-2 w-2 rounded-full bg-them mr-1.5" aria-hidden="true" />{me.data.other.name}</>}
          </div>
        )}
      </aside>
      <main id="main" className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-8 min-w-0">
        <Outlet />
      </main>
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-card/95 backdrop-blur pb-[env(safe-area-inset-bottom)]" aria-label="Primary">
        <div className="grid grid-cols-5">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === "/"} className={({ isActive }) => cn("flex flex-col items-center gap-0.5 py-2 text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-me rounded-lg", active(t.to, isActive) ? "text-ink font-medium" : "text-ink-3")}>
              <t.icon size={20} aria-hidden="true" /> {t.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

function UnreadBadge({ className }: { className?: string }) {
  const u = useUnread();
  const n = u.data?.unread ?? 0;
  if (!n) return null;
  return <span className={cn("min-w-[18px] h-[18px] px-1 rounded-full bg-me text-white text-[11px] font-medium flex items-center justify-center", className)}><span aria-hidden="true">{n > 99 ? "99+" : n}</span><span className="sr-only">, {n} unread</span></span>;
}

function SideLink({ to, label, icon: Icon }: { to: string; label: string; icon: any }) {
  const active = useIsActive();
  return (
    <NavLink to={to} end={to === "/"} className={({ isActive }) => cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me", active(to, isActive) ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper")}>
      <Icon size={18} aria-hidden="true" /> {label}{to === "/activity" && <UnreadBadge className="ml-auto" />}
    </NavLink>
  );
}

/** Mobile-only bell in the page header with the unread count. */
function BellLink() {
  const n = useUnread().data?.unread ?? 0;
  return (
    <Link to="/activity" className="relative md:hidden h-9 w-9 rounded-full bg-card border border-line flex items-center justify-center text-ink-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me" aria-label={n ? `Activity, ${n} unread` : "Activity"}>
      <Bell size={18} aria-hidden="true" />
      <UnreadBadge className="absolute -top-1 -right-1" />
    </Link>
  );
}

/** Mobile-only account menu in the page header: profile, help, harness. */
function AccountMenu() {
  const me = useMe();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open]);
  return (
    <div className="relative md:hidden">
      <button onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" className="h-9 w-9 rounded-full bg-me text-white display font-semibold text-sm flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
        {(me.data?.me.name ?? "?").charAt(0)}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
          <div role="menu" className="absolute right-0 top-11 z-50 surface p-1.5 w-48">
            {secondary.filter((t) => t.to !== "/activity").map((t) => (
              <Link key={t.to} to={t.to} role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-paper focus-visible:outline-none focus-visible:bg-paper">
                <t.icon size={16} aria-hidden="true" /> {t.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Page({ title, subtitle, actions, children, wide }: { title: string; subtitle?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={cn("px-4 py-5 md:px-8 md:py-8 mx-auto", wide ? "max-w-6xl" : "max-w-2xl")}>
      <header className="mb-5">
        <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 display text-xl sm:text-2xl md:text-3xl font-semibold leading-tight break-words">{title}</h1>
          <div className="flex items-center gap-2 shrink-0">{actions}<BellLink /><AccountMenu /></div>
        </div>
        {/* Under the row, not beside the buttons: on a phone they would squeeze it into a narrow column. */}
        {subtitle && <p className="text-sm text-ink-2 mt-1 max-w-3xl">{subtitle}</p>}
      </header>
      {children}
    </div>
  );
}
