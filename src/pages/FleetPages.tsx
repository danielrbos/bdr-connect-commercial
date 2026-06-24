import { useNavigate } from "react-router-dom";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITES, getSiteAssets, getActiveAlarms } from "@/data/fleet";

export function SitesPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Multi-site management</h1>
      <Card>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-3">Site</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Assets</th>
                <th className="px-4 py-3">BMS</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {SITES.map((s) => (
                <tr key={s.id} className="border-b border-border hover:bg-muted/30">
                  <td className="px-4 py-3 font-semibold">{s.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.city}</td>
                  <td className="px-4 py-3">{s.type}</td>
                  <td className="px-4 py-3">{getSiteAssets(s.id).length}</td>
                  <td className="px-4 py-3 text-xs">{s.bmsConnected ? s.bms : "Portal only"}</td>
                  <td className="px-4 py-3">
                    <Badge status={s.status}>{s.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Button size="sm" onClick={() => navigate(`/commercial/sites/${s.id}`)}>
                      Open site
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}

export function AlarmsPage() {
  const alarms = getActiveAlarms();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Monitoring · Alarms</h1>
      <Card>
        <CardBody className="divide-y divide-border">
          {alarms.map((a) => {
            const site = SITES.find((s) => s.id === a.siteId);
            return (
              <div key={a.id} className="py-4">
                <div className="text-sm font-semibold">{a.title}</div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {site?.name} · {a.code} · {a.desc}
                </p>
                <span className="mt-2 inline-block text-[10px] text-muted-foreground">{a.time}</span>
              </div>
            );
          })}
        </CardBody>
      </Card>
    </div>
  );
}

export function GenericPage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">{title}</h1>
      <Card>
        <CardBody>{children ?? <p className="text-sm text-muted-foreground">Prototype data connected.</p>}</CardBody>
      </Card>
    </div>
  );
}
