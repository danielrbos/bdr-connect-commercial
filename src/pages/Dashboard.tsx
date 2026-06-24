import { useNavigate } from "react-router-dom";
import { Zap, Cpu, Camera, FileText, AlertTriangle, Sparkles } from "lucide-react";
import { ASSETS, SITES, getActiveAlarms } from "@/data/fleet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DashboardPage() {
  const navigate = useNavigate();
  const healthy = ASSETS.filter((a) => a.status === "healthy").length;
  const atRisk = ASSETS.filter((a) => a.status === "warning" || a.status === "maintenance").length;
  const faults = ASSETS.filter((a) => a.status === "fault").length;
  const alarms = getActiveAlarms();
  const critical = alarms.find((a) => a.severity === "critical");

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Commercial portfolio · {ASSETS.length} assets
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {SITES.length} sites connected · {alarms.length} active alarms · 3 maintenance reminders
            due
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatPill label="Fleet healthy" value={healthy} tone="success" />
          <StatPill label="At risk" value={atRisk} tone="warning" />
          <StatPill label="Active faults" value={faults} tone="danger" />
        </div>
      </div>

      <div className="space-y-4">
        <ActionCard
          icon={<Zap className="h-5 w-5 text-primary" />}
          label="Remote diagnostics"
          badge="2 ready"
          badgeTone="success"
          title="Run fleet diagnostics — pre-filled fault context, one click"
          description="Diagnostic codes, live telemetry, threshold history and BMS status auto-attached. Average remote resolution: 38 min without site visit."
          actions={[
            { icon: <Cpu className="h-3.5 w-3.5" />, label: "Diagnostic logs" },
            { icon: <Camera className="h-3.5 w-3.5" />, label: "Asset history" },
            { icon: <FileText className="h-3.5 w-3.5" />, label: "Service tickets" },
          ]}
          onPrimary={() => navigate("/commercial/diagnostics")}
        />

        {critical && (
          <ActionCard
            icon={<AlertTriangle className="h-5 w-5 text-destructive" />}
            label="Fleet alert · Confirmed fault"
            title={`${SITES.find((s) => s.id === critical.siteId)?.name} — ${critical.title}`}
            description={critical.desc}
            variant="danger"
            onPrimary={() => navigate("/commercial/alarms")}
          />
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Portfolio map
            </div>
            <div className="relative h-48 overflow-hidden rounded-lg bg-[#0a1018]">
              <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 300">
                <path
                  fill="#1e3a5f"
                  d="M60,40 Q120,20 200,35 Q280,25 350,50 L360,120 Q340,180 300,220 Q250,260 180,270 Q100,275 50,230 Q30,150 60,40Z"
                />
              </svg>
              {SITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => navigate(`/commercial/sites/${s.id}`)}
                  className={cn(
                    "absolute h-3 w-3 -translate-x-1/2 -translate-y-full rounded-sm border border-white/80 shadow",
                    s.status === "fault" && "bg-destructive",
                    s.status === "warning" && "bg-warning",
                    s.status === "healthy" && "bg-primary",
                    s.status === "maintenance" && "bg-accent"
                  )}
                  style={{ left: `${s.mapX}%`, top: `${s.mapY}%` }}
                  title={s.name}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Click a site to open layout view</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Live alarms
            </div>
            <ul className="space-y-3">
              {alarms.slice(0, 4).map((a) => (
                <li key={a.id} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <div className="text-sm font-semibold">{a.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {SITES.find((s) => s.id === a.siteId)?.name} · {a.code}
                  </div>
                </li>
              ))}
            </ul>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => navigate("/commercial/alarms")}
            >
              View all alarms
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatPill({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "success" | "warning" | "danger";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-2 text-center min-w-[100px]",
        tone === "success" && "border-success/30 bg-success/10",
        tone === "warning" && "border-warning/30 bg-warning/10",
        tone === "danger" && "border-destructive/30 bg-destructive/10"
      )}
    >
      <div
        className={cn(
          "text-xl font-bold",
          tone === "success" && "text-success",
          tone === "warning" && "text-warning",
          tone === "danger" && "text-destructive"
        )}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
    </div>
  );
}

function ActionCard({
  icon,
  label,
  badge,
  badgeTone,
  title,
  description,
  actions,
  variant = "default",
  onPrimary,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  badgeTone?: "success";
  title: string;
  description: string;
  actions?: { icon: React.ReactNode; label: string }[];
  variant?: "default" | "danger";
  onPrimary?: () => void;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6",
        variant === "danger" ? "border-destructive/40" : "border-border"
      )}
    >
      <div className="mb-4 flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            variant === "danger" ? "bg-destructive/15" : "bg-primary/15"
          )}
        >
          {icon}
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-[10px] font-bold uppercase tracking-wider",
              variant === "danger" ? "text-destructive" : "text-primary"
            )}
          >
            {label}
          </span>
          {badge && (
            <span className="rounded-full bg-success/20 px-2 py-0.5 text-[10px] font-bold text-success">
              {badge}
            </span>
          )}
        </div>
      </div>
      <h2 className="text-lg font-semibold leading-snug">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {actions && (
        <div className="mt-5 flex flex-wrap gap-2">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={onPrimary}
              className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {a.icon}
              {a.label}
            </button>
          ))}
        </div>
      )}
      {variant === "danger" && onPrimary && (
        <Button size="sm" className="mt-4" variant="destructive" onClick={onPrimary}>
          View fault details →
        </Button>
      )}
    </div>
  );
}
