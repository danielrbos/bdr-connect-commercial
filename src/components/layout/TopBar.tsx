import { Search } from "lucide-react";
import { Link } from "react-router-dom";

interface TopBarProps {
  crumbs: { label: string; to?: string }[];
}

export function TopBar({ crumbs }: TopBarProps) {
  return (
    <header className="flex h-[52px] shrink-0 items-center gap-4 border-b border-border bg-card px-6">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        {crumbs.map((c, i) => (
          <span key={c.label} className="flex items-center gap-2">
            {i > 0 && <span className="opacity-40">›</span>}
            {c.to ? (
              <Link to={c.to} className="font-medium text-primary hover:underline">
                {c.label}
              </Link>
            ) : (
              <span className="font-semibold text-foreground">{c.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search sites, assets…"
            className="h-8 w-52 rounded-md border border-border bg-muted pl-8 pr-3 text-xs outline-none focus:border-primary"
          />
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary py-1 pl-1 pr-3 text-white">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
            MV
          </div>
          <div>
            <div className="text-xs font-semibold leading-tight">Marc van Dijk</div>
            <div className="text-[10px] opacity-80">Facility Manager</div>
          </div>
        </div>
      </div>
    </header>
  );
}
