import { Link, useLocation } from "react-router-dom";
import { Check, LayoutGrid, Building2, Activity, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: "overview", label: "Overview", path: "/commercial", icon: LayoutGrid },
  { id: "sites", label: "Sites", path: "/commercial/sites", icon: Building2 },
  { id: "monitoring", label: "Monitoring", path: "/commercial/alarms", icon: Activity },
  { id: "operations", label: "Operations", path: "/commercial/diagnostics", icon: Wrench, badge: "04" },
];

export function StepperNav() {
  const { pathname } = useLocation();

  const activeIdx = steps.findIndex((s) =>
    s.path === "/commercial" ? pathname === "/commercial" : pathname.startsWith(s.path)
  );
  const current = activeIdx >= 0 ? activeIdx : 0;

  return (
    <div className="flex overflow-hidden rounded-lg border border-border bg-[#0f1520]">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        const Icon = step.icon;
        return (
          <Link
            key={step.id}
            to={step.path}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 border-r border-border px-4 py-3 text-[11px] font-bold uppercase tracking-wider last:border-r-0 transition-colors",
              active && "bg-primary text-white",
              !active && done && "text-primary",
              !active && !done && "text-muted-foreground hover:bg-muted/50"
            )}
          >
            {done && !active ? (
              <Check className="h-4 w-4" />
            ) : active && step.badge ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-[10px]">
                {step.badge}
              </span>
            ) : (
              <Icon className="h-4 w-4 opacity-80" />
            )}
            {step.label}
          </Link>
        );
      })}
    </div>
  );
}
