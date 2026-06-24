import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getSite,
  getSiteAssets,
  getActiveAlarms,
  getAsset,
  type Asset,
} from "@/data/fleet";
import { cn } from "@/lib/utils";

function FloorPlan({
  assets,
  selectedId,
  onSelect,
}: {
  assets: Asset[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const selected = selectedId ? getAsset(selectedId) : null;

  return (
    <div className="relative min-h-[380px] overflow-hidden rounded-lg border border-border bg-[hsl(220,12%,10%)]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect width="100" height="100" fill="hsl(220,12%,12%)" />
        <line x1="50" y1="2" x2="50" y2="98" stroke="hsl(var(--border))" strokeWidth="0.3" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="hsl(var(--border))" strokeWidth="0.3" />
        <rect x="5" y="5" width="40" height="40" fill="hsl(220,12%,14%)" stroke="hsl(var(--border))" strokeWidth="0.2" rx="1" />
        <rect x="55" y="5" width="40" height="40" fill="hsl(220,12%,14%)" stroke="hsl(var(--border))" strokeWidth="0.2" rx="1" />
        <rect x="5" y="55" width="40" height="40" fill="hsl(220,12%,14%)" stroke="hsl(var(--border))" strokeWidth="0.2" rx="1" />
        <rect x="55" y="55" width="40" height="40" fill="hsl(220,12%,14%)" stroke="hsl(var(--border))" strokeWidth="0.2" rx="1" />
      </svg>
      {assets.map((a) => (
        <button
          key={a.id}
          type="button"
          onClick={() => onSelect(a.id)}
          className={cn(
            "absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border-2 border-white text-[10px] font-extrabold text-white shadow-md transition-transform hover:scale-110",
            a.type === "boiler" ? "bg-[hsl(220,40%,25%)]" : "bg-primary",
            a.status === "fault" && "animate-pulse",
            selectedId === a.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"
          )}
          style={{ left: `${a.lx}%`, top: `${a.ly}%` }}
        >
          {a.type === "boiler" ? "B" : "HP"}
        </button>
      ))}
      {selected && (
        <div
          className="pointer-events-none absolute z-20 min-w-[160px] rounded-lg border border-border bg-card p-3 text-xs shadow-xl"
          style={{ left: `${selected.lx}%`, top: `${selected.ly - 14}%`, transform: "translateX(-50%)" }}
        >
          <div className="font-bold">{selected.name}</div>
          <div className="text-muted-foreground">{selected.zone}</div>
          <div className="mt-2 flex gap-3">
            <div>
              <div className="text-base font-bold">{selected.setpoint}°</div>
              <div className="text-[10px] text-muted-foreground">Setpoint</div>
            </div>
            <div>
              <div className="text-base font-bold">{selected.flowTemp}°</div>
              <div className="text-[10px] text-muted-foreground">Flow</div>
            </div>
          </div>
          <Badge status={selected.status} className="mt-2">
            {selected.status}
          </Badge>
        </div>
      )}
    </div>
  );
}

export function SiteDetailPage({
  section,
  onSectionChange,
}: {
  section: string;
  onSectionChange: (s: string) => void;
}) {
  const { siteId } = useParams<{ siteId: string }>();
  const navigate = useNavigate();
  const site = siteId ? getSite(siteId) : undefined;
  const assets = siteId ? getSiteAssets(siteId) : [];
  const [selectedAsset, setSelectedAsset] = useState<string | null>(assets[0]?.id ?? null);

  if (!site) {
    return <p className="text-muted-foreground">Site not found</p>;
  }

  const selected = selectedAsset ? getAsset(selectedAsset) : null;
  const alarms = getActiveAlarms(site.id);

  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold">{site.name}</h1>
          <p className="text-sm text-muted-foreground">
            {site.city} · {site.type} · {site.bmsConnected ? site.bms : "Portal only"} ·{" "}
            {assets.length} assets
          </p>
        </div>
        <Badge status={site.status}>{site.status}</Badge>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {[
          { label: "Uptime", val: `${(assets.reduce((s, a) => s + a.uptime, 0) / assets.length).toFixed(1)}%` },
          { label: "Alarms", val: String(alarms.length) },
          { label: "Assets", val: String(assets.length) },
        ].map((k) => (
          <div key={k.label} className="rounded-lg border border-border bg-card px-4 py-2 text-xs">
            {k.label}
            <strong className="mt-0.5 block text-base text-foreground">{k.val}</strong>
          </div>
        ))}
      </div>

      {section === "layout" && (
        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <FloorPlan assets={assets} selectedId={selectedAsset} onSelect={setSelectedAsset} />
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Equipment at site</CardTitle>
              </CardHeader>
              <CardBody className="divide-y divide-border p-0">
                {assets.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setSelectedAsset(a.id)}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-muted",
                      selectedAsset === a.id && "bg-primary/10"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        a.status === "healthy" && "bg-success",
                        a.status === "fault" && "bg-destructive",
                        a.status === "warning" && "bg-warning",
                        a.status === "maintenance" && "bg-accent"
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{a.name}</div>
                      <div className="text-xs text-muted-foreground">{a.zone}</div>
                    </div>
                    <span className="font-semibold">{a.flowTemp}°</span>
                  </button>
                ))}
              </CardBody>
            </Card>
            {selected && (
              <Card>
                <CardBody>
                  <h3 className="font-bold">{selected.model}</h3>
                  <p className="text-xs text-muted-foreground">{selected.zone}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-md bg-muted p-2">
                      Uptime <strong className="block text-sm">{selected.uptime}%</strong>
                    </div>
                    <div className="rounded-md bg-muted p-2">
                      Runtime <strong className="block text-sm">{(selected.runtime / 1000).toFixed(1)}k h</strong>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm">Diagnostics</Button>
                    <Button size="sm" variant="secondary">
                      Setpoints
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        </div>
      )}

      {section === "equipment" && (
        <Card>
          <CardBody className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">Asset</th>
                  <th className="px-4 py-3">Zone</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Flow</th>
                  <th className="px-4 py-3">Setpoint</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((a) => (
                  <tr
                    key={a.id}
                    className="cursor-pointer border-b border-border hover:bg-muted/50"
                    onClick={() => {
                      onSectionChange("layout");
                      setSelectedAsset(a.id);
                    }}
                  >
                    <td className="px-4 py-3 font-semibold">{a.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.zone}</td>
                    <td className="px-4 py-3">
                      <Badge status={a.status}>{a.status}</Badge>
                    </td>
                    <td className="px-4 py-3">{a.flowTemp}°C</td>
                    <td className="px-4 py-3">{a.setpoint}°C</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}

      {section === "alarms" && (
        <Card>
          <CardBody className="divide-y divide-border">
            {alarms.length === 0 ? (
              <p className="text-sm text-muted-foreground">No active alarms at this site</p>
            ) : (
              alarms.map((a) => (
                <div key={a.id} className="py-3 text-sm">
                  <strong>{a.title}</strong>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                </div>
              ))
            )}
          </CardBody>
        </Card>
      )}

      {!["layout", "equipment", "alarms"].includes(section) && (
        <Card>
          <CardBody>
            <p className="text-sm text-muted-foreground">
              {section.charAt(0).toUpperCase() + section.slice(1)} view — connected to live telemetry
              (prototype).
            </p>
            <Button size="sm" className="mt-3" onClick={() => navigate(`/commercial/sites/${site.id}`)}>
              Back to layout
            </Button>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
