import { NavLink, Outlet } from "react-router-dom";
import { Layers, Heart, Lightbulb, ListOrdered, UserRound, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMe } from "@/lib/hooks";

const tabs = [
  { to: "/", label: "Swipe", icon: Layers },
  { to: "/matches", label: "Matches", icon: Heart },
  { to: "/ideas", label: "Ideas", icon: Lightbulb },
  { to: "/shortlist", label: "Shortlist", icon: ListOrdered },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export function Layout() {
  const me = useMe();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[220px_1fr]">
      <aside className="hidden md:flex flex-col gap-1 border-r border-line bg-card/60 p-4 sticky top-0 h-dvh">
        <div className="display text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="inline-flex"><span className="h-3.5 w-3.5 rounded-full bg-me" /><span className="h-3.5 w-3.5 rounded-full bg-them -ml-1" /></span>letsgo
        </div>
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.to === "/"} className={({ isActive }) => cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm", isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper")}>
            <t.icon size={18} /> {t.label}
          </NavLink>
        ))}
        <NavLink to="/health" className={({ isActive }) => cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm mt-auto", isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper")}>
          <Activity size={18} /> Harness
        </NavLink>
        {me.data && (
          <div className="text-xs text-ink-3 px-3 pt-3 border-t border-line mt-2">
            <span className="inline-block h-2 w-2 rounded-full bg-me mr-1.5" />{me.data.me.name}
            {me.data.other && <><br /><span className="inline-block h-2 w-2 rounded-full bg-them mr-1.5" />{me.data.other.name}</>}
          </div>
        )}
      </aside>
      <main className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-8 min-w-0">
        <Outlet />
      </main>
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-line bg-card/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === "/"} className={({ isActive }) => cn("flex flex-col items-center gap-0.5 py-2 text-[10px]", isActive ? "text-ink" : "text-ink-3")}>
              <t.icon size={20} /> {t.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

export function Page({ title, subtitle, actions, children, wide }: { title: string; subtitle?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={cn("px-4 py-5 md:px-8 md:py-8 mx-auto", wide ? "max-w-6xl" : "max-w-2xl")}>
      <header className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="display text-2xl md:text-3xl font-semibold leading-tight">{title}</h1>
          {subtitle && <p className="text-sm text-ink-2 mt-1">{subtitle}</p>}
        </div>
        {actions}
      </header>
      {children}
    </div>
  );
}
