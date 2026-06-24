import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Bell,
  Activity,
  Zap,
  Wrench,
  Network,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const portfolioNav = [
  { to: "/commercial", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/commercial/sites", label: "Multi-site management", icon: Building2 },
  { to: "/commercial/alarms", label: "Alarms & thresholds", icon: Bell },
  { to: "/commercial/diagnostics", label: "Remote diagnostics", icon: Activity },
  { to: "/commercial/energy", label: "Energy management", icon: Zap },
  { to: "/commercial/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/commercial/bms", label: "BMS integration", icon: Network },
  { to: "/commercial/settings", label: "System settings", icon: Settings },
];

const siteNav = [
  { id: "layout", label: "Layout view" },
  { id: "equipment", label: "Equipment list" },
  { id: "monitoring", label: "Monitoring" },
  { id: "control", label: "Remote setpoints" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "alarms", label: "Alarms" },
];

interface SidebarProps {
  siteName?: string;
  siteSection?: string;
  onSiteSection?: (s: string) => void;
  onBack?: () => void;
}

export function Sidebar({ siteName, siteSection, onSiteSection, onBack }: SidebarProps) {
  const isSite = Boolean(siteName);

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-[hsl(220,14%,8%)]">
      <div className="border-b border-border px-5 py-5">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-primary text-xs font-extrabold text-white">
          BDR
        </div>
        <div className="text-sm font-bold text-foreground">Connect Portal</div>
        <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          BDR Thermea Group
        </div>
      </div>

      <div className="border-b border-border px-4 py-3 text-xs text-muted-foreground">
        {isSite ? (
          <>
            <span>Current site</span>
            <div className="mt-0.5 font-semibold text-foreground">{siteName}</div>
          </>
        ) : (
          <>
            <span>Portfolio</span>
            <div className="mt-0.5 font-semibold text-foreground">Nordhaven Commercial</div>
          </>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        {isSite ? (
          <>
            {siteNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSiteSection?.(item.id)}
                className={cn(
                  "block w-full border-l-[3px] px-5 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide transition-colors",
                  siteSection === item.id
                    ? "border-l-white bg-primary text-white"
                    : "border-l-transparent text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
            <div className="mx-4 my-2 h-px bg-border" />
            <button
              type="button"
              onClick={onBack}
              className="flex w-full items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to portfolio
            </button>
          </>
        ) : (
          portfolioNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "block border-l-[3px] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide transition-colors",
                  isActive
                    ? "border-l-white bg-primary text-white"
                    : "border-l-transparent text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )
              }
            >
              <span className="flex items-center gap-2">
                <item.icon className="h-4 w-4 opacity-70" />
                {item.label}
              </span>
            </NavLink>
          ))
        )}
      </nav>

      <div className="border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
        Cloud connected · sync 12s ago
      </div>
    </aside>
  );
}
